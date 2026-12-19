/* Only the two in-module navigation links; never the landing page, forms or iframe content. */
(function(){
'use strict';
let pending=false;
function mark(){
 pending=false;
 const host=document.querySelector('#ga-content .module-tabs > .module-tabs-inner');
 if(!host||host.hasAttribute('data-vrt-menu-order'))return;
 const links=[...host.children];
 if(links.length!==2||!links.every(a=>a.matches('a[data-route]')))return;
 const first=links[0].dataset.route,second=links[1].dataset.route;
 if(!/^[a-z0-9_.-]+$/.test(first)||second!==first+'/records')return;
 links[0].setAttribute('data-vrt-menu-key','operations');
 links[1].setAttribute('data-vrt-menu-key','records');
 host.setAttribute('data-vrt-menu-order','psjgas-module:'+first);
}
function queue(){if(!pending){pending=true;requestAnimationFrame(mark);}}
const root=document.getElementById('app')||document.body;
new MutationObserver(events=>{
 if(events.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.matches('.module-tabs,.module-tabs-inner')||n.querySelector('.module-tabs-inner')))))queue();
}).observe(root,{childList:true,subtree:true});
queue();
})();
