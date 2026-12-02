# Mare Nostrum — preflight v2.51, READ ONLY. No plan, save, result, token or personal data exported.
$ErrorActionPreference='Stop'
$secure=Read-Host 'Hasura Admin Secret (input nascosto)' -AsSecureString
$ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try { $secret=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
$headers=@{'x-hasura-admin-secret'=$secret}
$endpoint='https://cgvqfhgnajimlwpeqvjy.hasura.eu-central-1.nhost.run/v2/query'
$sql=@'
SELECT 'functions' AS section, coalesce(jsonb_agg(jsonb_build_object('schema',n.nspname,'name',p.proname,'arguments',pg_get_function_identity_arguments(p.oid),'hash',md5(pg_get_functiondef(p.oid)),'definition',pg_get_functiondef(p.oid)) ORDER BY n.nspname,p.proname),'[]')::text AS data
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE p.prokind='f' AND ((n.nspname='campaign_private' AND p.proname IN ('v2_contacts','v2_validate_plan','v2_generate_contacts','v24_wing_in_zone','v2_entry_wings','v2_catalog_validate_unit','v2_clone_campaign','v2_capture_campaign','v2_airfield_owner','v2_entry_groups','v2_validate_battle_result','v2_session_transfers')) OR (n.nspname='public' AND p.proname IN ('campaign_v2_bootstrap','campaign_v2_read','campaign_v2_battle_status','campaign_v2_submit_battle')))
UNION ALL
SELECT 'aircraft_models',coalesce(jsonb_agg(q ORDER BY q->>'side',q->>'nome'),'[]')::text FROM (
 SELECT DISTINCT jsonb_build_object('side',s.side,'nome',u->>'nome','tipo',u->>'tipo','base',u->>'base','anno',u->'anno','ritirato',u->'ritirato','carrierOnly',u->'carrierOnly','profileKey',u->'profileKey','airRadiusKm',u->'airRadiusKm') q
 FROM campaign_private.v2_sides s JOIN campaign_private.v2_sessions c ON c.id=s.session_id
 CROSS JOIN LATERAL jsonb_array_elements(s.catalog_aircraft) u WHERE c.lifecycle='draft'
) x
UNION ALL
SELECT 'airfields',coalesce(jsonb_agg(jsonb_build_object('id',id,'zoneId',zone_id,'slots',slots) ORDER BY id),'[]')::text FROM campaign_private.v2_airfields
UNION ALL
SELECT 'zones',coalesce(jsonb_agg(id ORDER BY id),'[]')::text FROM campaign_private.v2_zones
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
 $out=Join-Path $PWD '095_preflight_aereo.txt'
 [System.IO.File]::WriteAllText($out,($result|ConvertTo-Json -Depth 100),[System.Text.UTF8Encoding]::new($false))
 Write-Host "Preflight completato (sola lettura): $out" -ForegroundColor Green
} finally { Remove-Variable secret,headers -ErrorAction SilentlyContinue }
