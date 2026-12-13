import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');
for(const m of h.matchAll(/<script\b[^>]*type=["']module["'][^>]*>([\s\S]*?)<\/script>/g))new Function(m[1].replace(/^import .*?;\s*$/gm,''));
assert.ok(h.includes('model.battle?.protocol===BATTLE_BUNDLE_PROTOCOL'));assert.ok(h.includes('validateBattleBundle(rounds,side,b.ownConvoys||[],result)'));assert.ok(h.includes('if(draft.amphibious)issues.push'));assert.ok(h.includes("strategic-range-v318.js?v=3.19"));
console.log('Bundle UI syntax, protocol guard, legacy imports passed');
