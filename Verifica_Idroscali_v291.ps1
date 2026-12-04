# Mare Nostrum 098 candidato — preflight idroscali, SOLA LETTURA.
# Non esporta dati dei giocatori, piani, risultati, token o segreti.
$ErrorActionPreference='Stop'
$secure=Read-Host 'Hasura Admin Secret (input nascosto)' -AsSecureString
$ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try { $secret=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
$headers=@{'x-hasura-admin-secret'=$secret}
$endpoint='https://cgvqfhgnajimlwpeqvjy.hasura.eu-central-1.nhost.run/v2/query'
$sql=@'
SELECT 'functions' AS section, coalesce(jsonb_agg(jsonb_build_object('schema',n.nspname,'name',p.proname,'arguments',pg_get_function_identity_arguments(p.oid),'hash',md5(pg_get_functiondef(p.oid)),'definition',pg_get_functiondef(p.oid)) ORDER BY n.nspname,p.proname,pg_get_function_identity_arguments(p.oid)),'[]')::text AS data
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE p.prokind='f' AND ((n.nspname='campaign_private' AND p.proname LIKE 'v2%') OR (n.nspname='public' AND p.proname LIKE 'campaign_v2%'))
UNION ALL
SELECT 'columns',coalesce(jsonb_agg(jsonb_build_object('table',table_name,'column',column_name,'type',data_type,'nullable',is_nullable) ORDER BY table_name,ordinal_position),'[]')::text FROM information_schema.columns WHERE table_schema='campaign_private' AND table_name LIKE 'v2%'
UNION ALL
SELECT 'triggers',coalesce(jsonb_agg(jsonb_build_object('table',c.relname,'name',t.tgname,'definition',pg_get_triggerdef(t.oid)) ORDER BY c.relname,t.tgname),'[]')::text FROM pg_trigger t JOIN pg_class c ON c.oid=t.tgrelid JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='campaign_private' AND NOT t.tgisinternal
UNION ALL
SELECT 'airfields',coalesce(jsonb_agg(to_jsonb(f) ORDER BY f.id),'[]')::text FROM campaign_private.v2_airfields f
UNION ALL
SELECT 'reference_tables',coalesce(jsonb_agg(jsonb_build_object('table',table_name,'column',column_name,'type',data_type) ORDER BY table_name,ordinal_position),'[]')::text FROM information_schema.columns WHERE table_schema='campaign_private' AND (table_name ILIKE '%air%' OR table_name ILIKE '%zone%')
UNION ALL
SELECT 'idro_models',coalesce(jsonb_agg(q ORDER BY q->>'side',q->>'nome'),'[]')::text FROM (
 SELECT DISTINCT jsonb_build_object('side',s.side,'nome',u->>'nome','tipo',u->>'tipo','base',u->>'base','airRadiusKm',u->'airRadiusKm') q
 FROM campaign_private.v2_sides s JOIN campaign_private.v2_sessions c ON c.id=s.session_id
 CROSS JOIN LATERAL jsonb_array_elements(s.catalog_aircraft) u WHERE c.lifecycle='draft' AND upper(trim(u->>'base'))='IDRO'
) x
UNION ALL
SELECT 'planning_preflight',jsonb_build_object('activeSessions',count(*),'notPlanning',count(*) FILTER(WHERE phase<>'planning'),'submittedSides',(SELECT count(*) FROM campaign_private.v2_sides s JOIN campaign_private.v2_sessions c ON c.id=s.session_id WHERE c.lifecycle='draft' AND s.submitted),'savedCampaignCount',(SELECT count(*) FROM campaign_private.v2_campaign_saves))::text FROM campaign_private.v2_sessions WHERE lifecycle='draft';
'@
try {
 $body=@{type='run_sql';args=@{source='default';sql=$sql;read_only=$true}}
 $bytes=[System.Text.Encoding]::UTF8.GetBytes(($body|ConvertTo-Json -Depth 20 -Compress))
 $r=Invoke-RestMethod -Uri $endpoint -Method Post -Headers $headers -ContentType 'application/json; charset=utf-8' -Body $bytes -TimeoutSec 120
 if($r.result_type -ne 'TuplesOk'){throw 'Risposta SQL inattesa'}
 $result=[ordered]@{}
 foreach($row in ($r.result|Select-Object -Skip 1)){$result[$row[0]]=($row[1]|ConvertFrom-Json)}
 $out=Join-Path $PWD '098_preflight_idroscali_PRIVATO.txt'
 [System.IO.File]::WriteAllText($out,($result|ConvertTo-Json -Depth 100),[System.Text.UTF8Encoding]::new($false))
 Write-Host "Preflight completato (sola lettura): $out" -ForegroundColor Green
 Write-Host 'Inviare il file solo nella chat privata; non pubblicarlo su GitHub.'
} finally { Remove-Variable secret,headers -ErrorAction SilentlyContinue }
