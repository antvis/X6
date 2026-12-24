import{i}from"./rolldown-runtime.9C0vUP4u.js";import{t}from"./jsx-runtime.BiaiHU_4.js";import{V as n,g as r}from"./src.BnH3frfM.js";import{st as e}from"./es.BOvKP6nN.js";import{t as a}from"./insert-css.Doh5FHhz.js";import{t as o}from"./client.DEtKwx8g.js";var s=i(t()),c=i(a()),l=i(o());new r({container:document.getElementById(`container`),grid:!0,onPortRendered(i){let t=i.contentSelectors,n=t&&t.foContent;n&&l.createRoot(n).render(s.jsx(e,{title:`port`,children:s.jsx(`div`,{className:`my-port`})}))}}).addNode({x:100,y:60,width:280,height:120,attrs:{body:{fill:`#f5f5f5`,stroke:`#d9d9d9`,strokeWidth:1}},portMarkup:[n.getForeignObjectMarkup()],ports:{items:[{group:`in`,id:`in1`},{group:`in`,id:`in2`},{group:`out`,id:`out1`},{group:`out`,id:`out2`}],groups:{in:{position:{name:`top`},attrs:{fo:{width:12,height:12,x:-6,y:-6,magnet:`true`}},zIndex:1},out:{position:{name:`bottom`},attrs:{fo:{width:12,height:12,x:-6,y:-6,magnet:`true`}},zIndex:1}}}}),(0,c.default)(`
  .my-port {
    width: 100%;
    height: 100%;
    border: 2px solid #31d0c6;
    border-radius: 100%;
    background: #fff;
  }
`);