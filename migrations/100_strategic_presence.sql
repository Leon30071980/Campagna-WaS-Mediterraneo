-- Migration 100, v3.4. Presence only; never alters campaign plans or revisions.
BEGIN;
SET LOCAL lock_timeout='8s';
CREATE TABLE IF NOT EXISTS campaign_private.v34_presence (
 session_id uuid NOT NULL REFERENCES campaign_private.v2_sessions(id) ON DELETE CASCADE,
 side text NOT NULL CHECK(side IN ('axis','allies')),
 tab_id uuid NOT NULL,
 owner_user_id uuid NOT NULL,
 last_seen timestamptz NOT NULL,
 online boolean NOT NULL,
 PRIMARY KEY(session_id,side,tab_id)
);
REVOKE ALL ON campaign_private.v34_presence FROM PUBLIC;
CREATE OR REPLACE FUNCTION public.campaign_v2_presence(p_session_id uuid,p_tab_id uuid,p_offline boolean,hasura_session json)
RETURNS SETOF public.campaign_v2_response
LANGUAGE plpgsql VOLATILE SECURITY DEFINER
SET search_path TO 'pg_catalog','pg_temp'
AS $function$
DECLARE s text; uid uuid; opponent text; d campaign_private.v2_sides; c campaign_private.v2_sessions; seen timestamptz; live boolean; stamp timestamptz:=clock_timestamp();
BEGIN
 s:=campaign_private.management_side(hasura_session);
 uid:=(hasura_session->>'x-hasura-user-id')::uuid;
 IF uid IS NULL OR p_tab_id IS NULL OR p_offline IS NULL OR s NOT IN ('axis','allies') THEN RAISE EXCEPTION 'Richiesta presenza non valida'; END IF;
 SELECT * INTO c FROM campaign_private.v2_sessions WHERE id=p_session_id AND lifecycle='draft';
 IF NOT FOUND THEN RAISE EXCEPTION 'Sessione non disponibile'; END IF;
 SELECT * INTO d FROM campaign_private.v2_sides WHERE session_id=p_session_id AND owner_user_id=uid AND side=s;
 IF NOT FOUND THEN RAISE EXCEPTION 'Sessione non disponibile'; END IF;
 opponent:=CASE WHEN s='axis' THEN 'allies' ELSE 'axis' END;
 -- Bound stale rows without touching game state. Offline tombstones prevent late pings reviving a logged-out tab.
 DELETE FROM campaign_private.v34_presence WHERE session_id=p_session_id AND last_seen<stamp-interval '1 day';
 INSERT INTO campaign_private.v34_presence AS p(session_id,side,tab_id,owner_user_id,last_seen,online)
 VALUES(p_session_id,s,p_tab_id,uid,stamp,NOT p_offline)
 ON CONFLICT(session_id,side,tab_id) DO UPDATE SET last_seen=EXCLUDED.last_seen,online=EXCLUDED.online
 WHERE p.owner_user_id=uid AND (p.online OR p_offline);
 SELECT max(p.last_seen),coalesce(bool_or(p.online AND p.last_seen>=stamp-interval '90 seconds'),false) INTO seen,live
 FROM campaign_private.v34_presence p
 JOIN campaign_private.v2_sides v ON v.session_id=p.session_id AND v.side=p.side AND v.owner_user_id=p.owner_user_id
 WHERE p.session_id=p_session_id AND p.side=opponent;
 RETURN QUERY SELECT d.session_id,d.side,c.turn_index::integer,d.revision,jsonb_build_object('side',opponent,'online',live,'last_seen',seen);
END;$function$;
REVOKE ALL ON FUNCTION public.campaign_v2_presence(uuid,uuid,boolean,json) FROM PUBLIC;
-- Use the same DB execute grants as the existing authenticated save_plan mutation.
DO $grant$
DECLARE r record; 
BEGIN
 FOR r IN SELECT DISTINCT roles.rolname FROM pg_proc p CROSS JOIN LATERAL aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) a JOIN pg_roles roles ON roles.oid=a.grantee WHERE p.oid='public.campaign_v2_save_plan(uuid,jsonb,bigint,json)'::regprocedure AND a.privilege_type='EXECUTE' LOOP
 EXECUTE format('GRANT EXECUTE ON FUNCTION public.campaign_v2_presence(uuid,uuid,boolean,json) TO %I',r.rolname);
 END LOOP;
END;$grant$;
COMMIT;
