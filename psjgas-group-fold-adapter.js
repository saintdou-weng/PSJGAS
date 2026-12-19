/* Layout-only adapter for opted-in PSJGAS workbench views. Never touches source records. */
(function(){
'use strict';
let pending=false;
const marks={
  filter:'.ga-facet-fields:has(.ga-facet)',
  cards:'.stats,.currency-grid',
  list:'.source-table,.board',
  charts:'.panel:has(> .panel-head .chart-head-legend)'
};
function scan(){
 pending=false;
 const view=document.getElementById('ga-content');
 if(!view)return;
 const route=location.hash.slice(1);
 const workbench=/^(?:overview|tasks|records|reports|security|environment|facilities|finance|[-a-z0-9_.]+\/records)$/.test(route||'overview');
 const ready=workbench&&view.querySelector('.ga-facets')&&!view.querySelector('#vrtCosmic')&&!document.querySelector('main.is-original');
 if(!ready){view.removeAttribute('data-vrt-fold-root');view.removeAttribute('data-vrt-fold-explicit');return;}
 for(const [kind,selector] of Object.entries(marks))for(const node of view.querySelectorAll(selector)){
   if(!node.closest('dialog,form,iframe,nav')&&node.getAttribute('data-vrt-fold-kind')!==kind)node.setAttribute('data-vrt-fold-kind',kind);
 }
 const key='psjgas-'+(route||'overview');
 if(view.getAttribute('data-vrt-fold-root')!==key)view.setAttribute('data-vrt-fold-root',key);
 if(!view.hasAttribute('data-vrt-fold-explicit'))view.setAttribute('data-vrt-fold-explicit','');
 window.VRTGroupFold?.refresh?.();
}
function queue(){if(!pending){pending=true;requestAnimationFrame(scan);}}
new MutationObserver(ms=>{if(ms.some(m=>m.type==='childList'&&([...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&!n.matches?.('.vrt-gf-global,.vrt-gf-head')))))queue();}).observe(document.body,{subtree:true,childList:true});
window.addEventListener('hashchange',queue);
window.addEventListener('popstate',queue);
queue();
})();
