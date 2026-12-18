import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

export const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8');

// Missing boundaries must fail the test, not silently select the rest of the page.
export function between(start,end,source=html){
 const i=source.indexOf(start),j=source.indexOf(end,i+start.length);
 assert(i>=0&&j>i,'Blocco non trovato: '+start+' ... '+end);
 return source.slice(i,j);
}

// Exercise the page's actual handlers with local inputs. No account, storage or network.
export function evaluate(source,dependencies,expression){
 return new Function(...Object.keys(dependencies),'"use strict";\n'+source+'\nreturn ('+expression+');')(...Object.values(dependencies));
}

export function el(tag,label='',cls=''){
 const classes=new Set(cls.split(/\s+/).filter(Boolean));
 return {
  tag,label,textContent:label,classes,attrs:{},
  style:{setProperty(k,v){this[k]=v},getPropertyValue(k){return this[k]||''}},
  dataset:{},children:[],value:'',disabled:false,
  classList:{toggle(k,on){if(on)classes.add(k);else classes.delete(k)}},
  setAttribute(k,v){this.attrs[k]=String(v)},
  append(...nodes){for(const node of nodes)node.parentElement=this;this.children.push(...nodes)},
  after(node){const siblings=this.parentElement.children;siblings.splice(siblings.indexOf(this)+1,0,node)},
  querySelector(selector){
   if(selector.startsWith(':scope > '))return this.children.find(n=>n.tag===selector.slice(9));
   assert(selector.startsWith('.'),selector);
   for(const node of this.children){
    if(node.classes.has(selector.slice(1)))return node;
    const match=node.querySelector(selector);if(match)return match;
   }
   return null;
  },
  prepend(...nodes){this.children.unshift(...nodes)},
  replaceChildren(...nodes){this.children=nodes;this.value=''},
  click(){if(!this.disabled)this.onclick?.()},
  addEventListener(){},remove(){},showModal(){this.open=true},close(){this.open=false}
 };
}
export function add(parent,tag,text,cls){
 const n=el(tag,text,cls);parent.append(n);return n;
}
export function button(parent,label,fn,cls,disabled=false){
 const b=add(parent,'button',label,cls);b.disabled=disabled;b.onclick=fn;return b;
}
export function select(parent,label,choices,value,change){
 const s=add(parent,'select',label);
 for(const [key,text] of choices)add(s,'option',text).value=key;
 s.value=value;
 if(change)s.onchange=()=>change(s.value);
 return s;
}
export function find(n,label){
 if(!n)return;
 if(n.label===label||n.attrs?.['aria-label']===label)return n;
 for(const child of n.children||[]){const result=find(child,label);if(result)return result}
}
