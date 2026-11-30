-- Sola lettura. Eseguire privatamente nel database Nhost tramite psql.
-- Non contiene dati delle partite, password o credenziali.
\set ON_ERROR_STOP on
BEGIN READ ONLY;
SELECT current_database(), version();
SELECT n.nspname AS schema,p.proname,pg_get_function_identity_arguments(p.oid) AS args,pg_get_functiondef(p.oid) AS definition
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE n.nspname IN ('campaign_private','public') AND p.prokind='f'
AND (p.proname LIKE 'v2\_%' ESCAPE '\' OR p.proname LIKE 'campaign\_v2\_%' ESCAPE '\') ORDER BY 1,2,3;
SELECT table_schema,table_name,column_name,data_type,is_nullable FROM information_schema.columns WHERE table_schema='campaign_private' AND table_name LIKE 'v2\_%' ESCAPE '\' ORDER BY table_name,ordinal_position;
ROLLBACK;
