-- 076 preflight v2.4. SOLA LETTURA. Nessun dato di partita esportato.
-- Eseguire privatamente tramite psql con il ruolo amministrativo Nhost.
\set ON_ERROR_STOP on
BEGIN READ ONLY;
SELECT current_database(),version();
SELECT n.nspname AS schema,p.proname,pg_get_function_identity_arguments(p.oid) AS args,
 pg_get_functiondef(p.oid) AS definition
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE n.nspname IN ('campaign_private','public')
 AND (p.proname LIKE 'v2\_%' ESCAPE '\' OR p.proname LIKE 'campaign\_v2\_%' ESCAPE '\')
 AND p.prokind='f'
ORDER BY n.nspname,p.proname,args;
SELECT table_schema,table_name,column_name,data_type,is_nullable
FROM information_schema.columns
WHERE table_schema='campaign_private' AND table_name LIKE 'v2\_%' ESCAPE '\'
ORDER BY table_name,ordinal_position;
SELECT lifecycle,phase,count(*) FROM campaign_private.v2_sessions GROUP BY lifecycle,phase;
ROLLBACK;
