import{i as e}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./jsx-runtime.BiaiHU_4.js";import{t as n}from"./er.pDd5gxdR.js";import{t as r}from"./react.D5ZSopNm.js";import{g as i}from"./src.BnH3frfM.js";import{t as a}from"./insert-css.Doh5FHhz.js";import{n as o}from"./es.Dj6dmOCL.js";var s=e(t()),c=e(r()),l=e(a()),u={primary:`🔑`,foreign:`🔗`,unique:`⭐`},d=c.memo(({node:e})=>{let{name:t,fields:n=[]}=e.getData(),r=36+n.length*24+12;return s.jsxs(`div`,{className:`er-table`,style:{height:r},children:[s.jsx(`div`,{className:`er-table-header`,children:t}),s.jsx(`div`,{className:`er-table-fields`,children:n.length===0?s.jsx(`div`,{className:`er-table-empty`,children:`No fields`}):n.map((e,t)=>s.jsxs(`div`,{className:`er-table-field ${t%2==0?`even`:`odd`} ${e.keyType||``}`,children:[s.jsx(`span`,{className:`er-field-icon`,children:e.keyType?u[e.keyType]:``}),s.jsx(`span`,{className:`er-field-name`,children:e.name}),s.jsx(`span`,{className:`er-field-type`,children:e.type})]},e.name))})]})});o({shape:`er-table`,width:240,height:300,component:d,effect:[`data`],ports:{groups:{top:{position:`top`,attrs:{circle:{r:4,magnet:!0,stroke:`#1890ff`,fill:`#fff`}}},right:{position:`right`,attrs:{circle:{r:4,magnet:!0,stroke:`#1890ff`,fill:`#fff`}}},bottom:{position:`bottom`,attrs:{circle:{r:4,magnet:!0,stroke:`#1890ff`,fill:`#fff`}}},left:{position:`left`,attrs:{circle:{r:4,magnet:!0,stroke:`#1890ff`,fill:`#fff`}}}},items:[{id:`top`,group:`top`},{id:`right`,group:`right`},{id:`bottom`,group:`bottom`},{id:`left`,group:`left`}]}}),i.unregisterEdge(`er-relationship`),i.registerEdge(`er-relationship`,{inherit:`edge`,attrs:{line:{stroke:`#666`,strokeWidth:2,targetMarker:{name:`classic`,size:8}}},labels:[{attrs:{text:{text:`1:1`,fill:`#666`,fontSize:12,fontWeight:`bold`},rect:{fill:`#fff`,stroke:`#666`,rx:3,ry:3}}}]});var f=new i({container:document.getElementById(`container`),background:{color:`#f8f9fa`},grid:{visible:!0,type:`dot`,args:{color:`#e0e0e0`}},mousewheel:{enabled:!0,modifiers:`ctrl`,minScale:.3,maxScale:2},panning:{enabled:!0,eventTypes:[`leftMouseDown`,`rightMouseDown`]},connecting:{snap:!0,allowBlank:!1,allowLoop:!1,allowMulti:!1,highlight:!0,router:{name:`manhattan`},connector:{name:`rounded`,args:{radius:8}},createEdge:()=>f.createEdge({shape:`er-relationship`,data:{type:`1:1`},labels:[{attrs:{text:{text:`1:1`}}}]}),validateMagnet:({magnet:e})=>e.getAttribute(`port-group`)!==null}}),p=e=>e.reduce((e,t,n)=>{let r=Math.floor(n/2),i=n%2,a=36+t.fields.length*24+12;return e.nodes.push({id:t.id,shape:`er-table`,x:i*340,y:r*(a+100),width:240,height:a,data:t}),t.fields.forEach(n=>{n.keyType===`foreign`&&n.ref&&e.edges.push({id:`${t.id}-${n.ref.table}-${n.name}`,shape:`er-relationship`,source:{cell:t.id,port:`right`},target:{cell:n.ref.table,port:`left`},data:{type:`1:N`},labels:[{attrs:{text:{text:`1:N`}}}]})}),e},{nodes:[],edges:[]}),m=e=>{let t=[`1:1`,`1:N`,`N:N`],n=function(e){let t,n=e[0],r=1;for(;r<e.length;){let i=e[r],a=e[r+1];if(r+=2,(i===`optionalAccess`||i===`optionalCall`)&&n==null)return;i===`access`||i===`optionalAccess`?(t=n,n=a(n)):(i===`call`||i===`optionalCall`)&&(n=a((...e)=>n.call(t,...e)),t=void 0)}return n}([e,`access`,e=>e.getData,`call`,e=>e(),`optionalAccess`,e=>e.type])||`1:1`,r=t[(t.indexOf(n)+1)%t.length];e.setData({...e.getData(),type:r}),e.setLabels([{attrs:{text:{text:r,fill:`#666`,fontSize:12,fontWeight:`bold`},rect:{fill:`#fff`,stroke:`#666`,rx:3,ry:3}},position:.5}])};function h(){return s.jsx(`div`,{id:`container`,style:{width:`100%`,height:`100vh`}})}f.on(`edge:click`,({edge:e,e:t})=>{e.shape===`er-relationship`&&(t.stopPropagation(),m(e))}),f.on(`edge:mouseenter`,({edge:e})=>{e.shape===`er-relationship`&&(e.attr(`line/stroke`,`#1890ff`),e.addTools([{name:`button-remove`,args:{distance:-40,markup:[{tagName:`circle`,selector:`button`,attrs:{r:8,fill:`#ff4d4f`,stroke:`#fff`,strokeWidth:2,cursor:`pointer`}},{tagName:`text`,selector:`icon`,textContent:`×`,attrs:{fill:`#fff`,fontSize:12,fontWeight:`bold`,textAnchor:`middle`,dominantBaseline:`central`}}]}}]))}),f.on(`edge:mouseleave`,({edge:e})=>{e.attr(`line/stroke`,`#666`),e.removeTools()}),(async()=>{let{nodes:e,edges:t}=p(n);f.addNodes(e),f.addEdges(t),f.centerContent()})(),(0,l.default)(`
  .er-table {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
    border: 2px solid #1890ff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    transition: all 0.3s ease;
  }

  .er-table:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }

  .er-table-header {
    background: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
    color: white;
    padding: 8px 12px;
    font-weight: 600;
    font-size: 13px;
    text-align: center;
    border-radius: 6px 6px 0 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  .er-table-fields {
    flex: 1;
    overflow: hidden;
    border-radius: 0 0 6px 6px;
  }
  .er-table-empty { padding: 20px; text-align: center; color: #999; font-style: italic; }

  .er-table-field {
    display: flex;
    align-items: center;
    padding: 4px 8px;
    font-size: 11px;
    border-bottom: 1px solid #e8e8e8;
    transition: background-color 0.2s ease;
  }

  .er-table-field:hover { background-color: #f5f5f5; }
  .er-table-field.even { background-color: #fafafa; }
  .er-table-field:last-child {
    border-bottom: none;
    border-radius: 0 0 6px 6px;
  }
  .er-table-field.primary { background-color: #e6f7ff; }
  .er-table-field.foreign { background-color: #fff7e6; }
  .er-table-field.unique { background-color: #f6ffed; }

  .er-field-icon { margin-right: 4px; font-size: 10px; }
  .er-field-name { flex: 1; font-weight: 500; color: #262626; }
  .er-field-type { color: #666; font-family: 'Monaco', 'Menlo', monospace; font-size: 10px; }
  .er-field-not-null { color: #ff4d4f; font-size: 9px; font-weight: bold; margin-left: 4px; }

  .x6-port-body { opacity: 0; transition: opacity 0.2s ease; }
  .x6-node:hover .x6-port-body { opacity: 1; }
  .x6-port-body circle { fill: #fff; stroke: #1890ff; stroke-width: 2; cursor: crosshair; r: 8; }
  .x6-port:hover .x6-port-body circle { fill: #e6f7ff; stroke: #40a9ff; stroke-width: 3; r: 10; }
  .x6-port-available .x6-port-body circle { fill: #f6ffed; stroke: #52c41a; stroke-width: 3; r: 10; }
  .x6-edge:hover path:nth-child(2) { stroke: #1890ff; }
`);export{h as default};