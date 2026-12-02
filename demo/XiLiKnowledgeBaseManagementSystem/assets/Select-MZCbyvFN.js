import{aj as Ce,s as _,R as I,aP as st,d as se,w as ft,m as d,e2 as pt,n as vn,eq as Ft,er as Ot,o as De,c8 as gn,ca as pn,dI as dt,dC as bn,es as qe,ap as ee,v as Ee,D as ht,cq as mn,et as ot,y as Se,A as Mt,j as Ye,l as $,a9 as D,k as ue,am as It,p as Xe,q as we,ag as Pt,ab as Ze,t as pe,ac as vt,dw as wn,dD as Me,eu as gt,aB as kt,aa as ae,a8 as ut,at as _t,af as bt,dF as xn,e0 as yn,al as Cn,ak as Bt,aW as Ae,dM as Sn,dH as Le,ev as Rn,aY as zn,dx as Oe,ew as Tn,ex as Fn,V as it,F as On,b1 as Mn,ey as mt,z as In,ax as Pn,ay as kn,az as _n,aA as ct,a1 as Bn,a2 as $n,du as wt,ai as xt,ah as En,aC as An,dv as Ln,el as Dn,ez as Nn,aq as he,dL as Wn}from"./index-BC0mkE_A.js";function yt(e){return e&-e}class $t{constructor(n,o){this.l=n,this.min=o;const i=new Array(n+1);for(let l=0;l<n+1;++l)i[l]=0;this.ft=i}add(n,o){if(o===0)return;const{l:i,ft:l}=this;for(n+=1;n<=i;)l[n]+=o,n+=yt(n)}get(n){return this.sum(n+1)-this.sum(n)}sum(n){if(n===void 0&&(n=this.l),n<=0)return 0;const{ft:o,min:i,l}=this;if(n>l)throw new Error("[FinweckTree.sum]: `i` is larger than length.");let c=n*i;for(;n>0;)c+=o[n],n-=yt(n);return c}getBound(n){let o=0,i=this.l;for(;i>o;){const l=Math.floor((o+i)/2),c=this.sum(l);if(c>n){i=l;continue}else if(c<n){if(o===l)return this.sum(o+1)<=n?o+1:l;o=l}else return l}return o}}let Ue;function Hn(){return typeof document>"u"?!1:(Ue===void 0&&("matchMedia"in window?Ue=window.matchMedia("(pointer:coarse)").matches:Ue=!1),Ue)}let lt;function Ct(){return typeof document>"u"?1:(lt===void 0&&(lt="chrome"in window?window.devicePixelRatio:1),lt)}const Et="VVirtualListXScroll";function Vn({columnsRef:e,renderColRef:n,renderItemWithColsRef:o}){const i=I(0),l=I(0),c=_(()=>{const p=e.value;if(p.length===0)return null;const v=new $t(p.length,0);return p.forEach((x,R)=>{v.add(R,x.width)}),v}),f=Ce(()=>{const p=c.value;return p!==null?Math.max(p.getBound(l.value)-1,0):0}),r=p=>{const v=c.value;return v!==null?v.sum(p):0},w=Ce(()=>{const p=c.value;return p!==null?Math.min(p.getBound(l.value+i.value)+1,e.value.length-1):0});return st(Et,{startIndexRef:f,endIndexRef:w,columnsRef:e,renderColRef:n,renderItemWithColsRef:o,getLeft:r}),{listWidthRef:i,scrollLeftRef:l}}const St=se({name:"VirtualListRow",props:{index:{type:Number,required:!0},item:{type:Object,required:!0}},setup(){const{startIndexRef:e,endIndexRef:n,columnsRef:o,getLeft:i,renderColRef:l,renderItemWithColsRef:c}=ft(Et);return{startIndex:e,endIndex:n,columns:o,renderCol:l,renderItemWithCols:c,getLeft:i}},render(){const{startIndex:e,endIndex:n,columns:o,renderCol:i,renderItemWithCols:l,getLeft:c,item:f}=this;if(l!=null)return l({itemIndex:this.index,startColIndex:e,endColIndex:n,allColumns:o,item:f,getLeft:c});if(i!=null){const r=[];for(let w=e;w<=n;++w){const p=o[w];r.push(i({column:p,left:c(w),item:f}))}return r}return null}}),jn=qe(".v-vl",{maxHeight:"inherit",height:"100%",overflow:"auto",minWidth:"1px"},[qe("&:not(.v-vl--show-scrollbar)",{scrollbarWidth:"none"},[qe("&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb",{width:0,height:0,display:"none"})])]),Kn=se({name:"VirtualList",inheritAttrs:!1,props:{showScrollbar:{type:Boolean,default:!0},columns:{type:Array,default:()=>[]},renderCol:Function,renderItemWithCols:Function,items:{type:Array,default:()=>[]},itemSize:{type:Number,required:!0},itemResizable:Boolean,itemsStyle:[String,Object],visibleItemsTag:{type:[String,Object],default:"div"},visibleItemsProps:Object,ignoreItemResize:Boolean,onScroll:Function,onWheel:Function,onResize:Function,defaultScrollKey:[Number,String],defaultScrollIndex:Number,keyField:{type:String,default:"key"},paddingTop:{type:[Number,String],default:0},paddingBottom:{type:[Number,String],default:0}},setup(e){const n=Ft();jn.mount({id:"vueuc/virtual-list",head:!0,anchorMetaName:Ot,ssr:n}),De(()=>{const{defaultScrollIndex:u,defaultScrollKey:y}=e;u!=null?A({index:u}):y!=null&&A({key:y})});let o=!1,i=!1;gn(()=>{if(o=!1,!i){i=!0;return}A({top:S.value,left:f.value})}),pn(()=>{o=!0,i||(i=!0)});const l=Ce(()=>{if(e.renderCol==null&&e.renderItemWithCols==null||e.columns.length===0)return;let u=0;return e.columns.forEach(y=>{u+=y.width}),u}),c=_(()=>{const u=new Map,{keyField:y}=e;return e.items.forEach((E,W)=>{u.set(E[y],W)}),u}),{scrollLeftRef:f,listWidthRef:r}=Vn({columnsRef:ee(e,"columns"),renderColRef:ee(e,"renderCol"),renderItemWithColsRef:ee(e,"renderItemWithCols")}),w=I(null),p=I(void 0),v=new Map,x=_(()=>{const{items:u,itemSize:y,keyField:E}=e,W=new $t(u.length,y);return u.forEach((j,G)=>{const V=j[E],U=v.get(V);U!==void 0&&W.add(G,U)}),W}),R=I(0),S=I(0),b=Ce(()=>Math.max(x.value.getBound(S.value-dt(e.paddingTop))-1,0)),k=_(()=>{const{value:u}=p;if(u===void 0)return[];const{items:y,itemSize:E}=e,W=b.value,j=Math.min(W+Math.ceil(u/E+1),y.length-1),G=[];for(let V=W;V<=j;++V)G.push(y[V]);return G}),A=(u,y)=>{if(typeof u=="number"){N(u,y,"auto");return}const{left:E,top:W,index:j,key:G,position:V,behavior:U,debounce:q=!0}=u;if(E!==void 0||W!==void 0)N(E,W,U);else if(j!==void 0)O(j,U,q);else if(G!==void 0){const ne=c.value.get(G);ne!==void 0&&O(ne,U,q)}else V==="bottom"?N(0,Number.MAX_SAFE_INTEGER,U):V==="top"&&N(0,0,U)};let F,z=null;function O(u,y,E){const{value:W}=x,j=W.sum(u)+dt(e.paddingTop);if(!E)w.value.scrollTo({left:0,top:j,behavior:y});else{F=u,z!==null&&window.clearTimeout(z),z=window.setTimeout(()=>{F=void 0,z=null},16);const{scrollTop:G,offsetHeight:V}=w.value;if(j>G){const U=W.get(u);j+U<=G+V||w.value.scrollTo({left:0,top:j+U-V,behavior:y})}else w.value.scrollTo({left:0,top:j,behavior:y})}}function N(u,y,E){w.value.scrollTo({left:u,top:y,behavior:E})}function H(u,y){var E,W,j;if(o||e.ignoreItemResize||te(y.target))return;const{value:G}=x,V=c.value.get(u),U=G.get(V),q=(j=(W=(E=y.borderBoxSize)===null||E===void 0?void 0:E[0])===null||W===void 0?void 0:W.blockSize)!==null&&j!==void 0?j:y.contentRect.height;if(q===U)return;q-e.itemSize===0?v.delete(u):v.set(u,q-e.itemSize);const le=q-U;if(le===0)return;G.add(V,le);const a=w.value;if(a!=null){if(F===void 0){const g=G.sum(V);a.scrollTop>g&&a.scrollBy(0,le)}else if(V<F)a.scrollBy(0,le);else if(V===F){const g=G.sum(V);q+g>a.scrollTop+a.offsetHeight&&a.scrollBy(0,le)}Q()}R.value++}const L=!Hn();let K=!1;function Z(u){var y;(y=e.onScroll)===null||y===void 0||y.call(e,u),(!L||!K)&&Q()}function oe(u){var y;if((y=e.onWheel)===null||y===void 0||y.call(e,u),L){const E=w.value;if(E!=null){if(u.deltaX===0&&(E.scrollTop===0&&u.deltaY<=0||E.scrollTop+E.offsetHeight>=E.scrollHeight&&u.deltaY>=0))return;u.preventDefault(),E.scrollTop+=u.deltaY/Ct(),E.scrollLeft+=u.deltaX/Ct(),Q(),K=!0,bn(()=>{K=!1})}}}function ie(u){if(o||te(u.target))return;if(e.renderCol==null&&e.renderItemWithCols==null){if(u.contentRect.height===p.value)return}else if(u.contentRect.height===p.value&&u.contentRect.width===r.value)return;p.value=u.contentRect.height,r.value=u.contentRect.width;const{onResize:y}=e;y!==void 0&&y(u)}function Q(){const{value:u}=w;u!=null&&(S.value=u.scrollTop,f.value=u.scrollLeft)}function te(u){let y=u;for(;y!==null;){if(y.style.display==="none")return!0;y=y.parentElement}return!1}return{listHeight:p,listStyle:{overflow:"auto"},keyToIndex:c,itemsStyle:_(()=>{const{itemResizable:u}=e,y=Ee(x.value.sum());return R.value,[e.itemsStyle,{boxSizing:"content-box",width:Ee(l.value),height:u?"":y,minHeight:u?y:"",paddingTop:Ee(e.paddingTop),paddingBottom:Ee(e.paddingBottom)}]}),visibleItemsStyle:_(()=>(R.value,{transform:`translateY(${Ee(x.value.sum(b.value))})`})),viewportItems:k,listElRef:w,itemsElRef:I(null),scrollTo:A,handleListResize:ie,handleListScroll:Z,handleListWheel:oe,handleItemResize:H}},render(){const{itemResizable:e,keyField:n,keyToIndex:o,visibleItemsTag:i}=this;return d(pt,{onResize:this.handleListResize},{default:()=>{var l,c;return d("div",vn(this.$attrs,{class:["v-vl",this.showScrollbar&&"v-vl--show-scrollbar"],onScroll:this.handleListScroll,onWheel:this.handleListWheel,ref:"listElRef"}),[this.items.length!==0?d("div",{ref:"itemsElRef",class:"v-vl-items",style:this.itemsStyle},[d(i,Object.assign({class:"v-vl-visible-items",style:this.visibleItemsStyle},this.visibleItemsProps),{default:()=>{const{renderCol:f,renderItemWithCols:r}=this;return this.viewportItems.map(w=>{const p=w[n],v=o.get(p),x=f!=null?d(St,{index:v,item:w}):void 0,R=r!=null?d(St,{index:v,item:w}):void 0,S=this.$slots.default({item:w,renderedCols:x,renderedItemWithCols:R,index:v})[0];return e?d(pt,{key:p,onResize:b=>this.handleItemResize(p,b)},{default:()=>S}):(S.key=p,S)})}})]):(c=(l=this.$slots).empty)===null||c===void 0?void 0:c.call(l)])}})}}),ge="v-hidden",Un=qe("[v-hidden]",{display:"none!important"}),Rt=se({name:"Overflow",props:{getCounter:Function,getTail:Function,updateCounter:Function,onUpdateCount:Function,onUpdateOverflow:Function},setup(e,{slots:n}){const o=I(null),i=I(null);function l(f){const{value:r}=o,{getCounter:w,getTail:p}=e;let v;if(w!==void 0?v=w():v=i.value,!r||!v)return;v.hasAttribute(ge)&&v.removeAttribute(ge);const{children:x}=r;if(f.showAllItemsBeforeCalculate)for(const O of x)O.hasAttribute(ge)&&O.removeAttribute(ge);const R=r.offsetWidth,S=[],b=n.tail?p==null?void 0:p():null;let k=b?b.offsetWidth:0,A=!1;const F=r.children.length-(n.tail?1:0);for(let O=0;O<F-1;++O){if(O<0)continue;const N=x[O];if(A){N.hasAttribute(ge)||N.setAttribute(ge,"");continue}else N.hasAttribute(ge)&&N.removeAttribute(ge);const H=N.offsetWidth;if(k+=H,S[O]=H,k>R){const{updateCounter:L}=e;for(let K=O;K>=0;--K){const Z=F-1-K;L!==void 0?L(Z):v.textContent=`${Z}`;const oe=v.offsetWidth;if(k-=S[K],k+oe<=R||K===0){A=!0,O=K-1,b&&(O===-1?(b.style.maxWidth=`${R-oe}px`,b.style.boxSizing="border-box"):b.style.maxWidth="");const{onUpdateCount:ie}=e;ie&&ie(Z);break}}}}const{onUpdateOverflow:z}=e;A?z!==void 0&&z(!0):(z!==void 0&&z(!1),v.setAttribute(ge,""))}const c=Ft();return Un.mount({id:"vueuc/overflow",head:!0,anchorMetaName:Ot,ssr:c}),De(()=>l({showAllItemsBeforeCalculate:!1})),{selfRef:o,counterRef:i,sync:l}},render(){const{$slots:e}=this;return ht(()=>this.sync({showAllItemsBeforeCalculate:!1})),d("div",{class:"v-overflow",ref:"selfRef"},[mn(e,"default"),e.counter?e.counter():d("span",{style:{display:"inline-block"},ref:"counterRef"}),e.tail?e.tail():null])}});function At(e,n){n&&(De(()=>{const{value:o}=e;o&&ot.registerHandler(o,n)}),Se(e,(o,i)=>{i&&ot.unregisterHandler(i)},{deep:!1}),Mt(()=>{const{value:o}=e;o&&ot.unregisterHandler(o)}))}function rt(e){const n=e.filter(o=>o!==void 0);if(n.length!==0)return n.length===1?n[0]:o=>{e.forEach(i=>{i&&i(o)})}}const qn=se({name:"Checkmark",render(){return d("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16"},d("g",{fill:"none"},d("path",{d:"M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032z",fill:"currentColor"})))}}),Gn=se({name:"Empty",render(){return d("svg",{viewBox:"0 0 28 28",fill:"none",xmlns:"http://www.w3.org/2000/svg"},d("path",{d:"M26 7.5C26 11.0899 23.0899 14 19.5 14C15.9101 14 13 11.0899 13 7.5C13 3.91015 15.9101 1 19.5 1C23.0899 1 26 3.91015 26 7.5ZM16.8536 4.14645C16.6583 3.95118 16.3417 3.95118 16.1464 4.14645C15.9512 4.34171 15.9512 4.65829 16.1464 4.85355L18.7929 7.5L16.1464 10.1464C15.9512 10.3417 15.9512 10.6583 16.1464 10.8536C16.3417 11.0488 16.6583 11.0488 16.8536 10.8536L19.5 8.20711L22.1464 10.8536C22.3417 11.0488 22.6583 11.0488 22.8536 10.8536C23.0488 10.6583 23.0488 10.3417 22.8536 10.1464L20.2071 7.5L22.8536 4.85355C23.0488 4.65829 23.0488 4.34171 22.8536 4.14645C22.6583 3.95118 22.3417 3.95118 22.1464 4.14645L19.5 6.79289L16.8536 4.14645Z",fill:"currentColor"}),d("path",{d:"M25 22.75V12.5991C24.5572 13.0765 24.053 13.4961 23.5 13.8454V16H17.5L17.3982 16.0068C17.0322 16.0565 16.75 16.3703 16.75 16.75C16.75 18.2688 15.5188 19.5 14 19.5C12.4812 19.5 11.25 18.2688 11.25 16.75L11.2432 16.6482C11.1935 16.2822 10.8797 16 10.5 16H4.5V7.25C4.5 6.2835 5.2835 5.5 6.25 5.5H12.2696C12.4146 4.97463 12.6153 4.47237 12.865 4H6.25C4.45507 4 3 5.45507 3 7.25V22.75C3 24.5449 4.45507 26 6.25 26H21.75C23.5449 26 25 24.5449 25 22.75ZM4.5 22.75V17.5H9.81597L9.85751 17.7041C10.2905 19.5919 11.9808 21 14 21L14.215 20.9947C16.2095 20.8953 17.842 19.4209 18.184 17.5H23.5V22.75C23.5 23.7165 22.7165 24.5 21.75 24.5H6.25C5.2835 24.5 4.5 23.7165 4.5 22.75Z",fill:"currentColor"}))}}),Yn=se({props:{onFocus:Function,onBlur:Function},setup(e){return()=>d("div",{style:"width: 0; height: 0",tabindex:0,onFocus:e.onFocus,onBlur:e.onBlur})}}),Xn={iconSizeTiny:"28px",iconSizeSmall:"34px",iconSizeMedium:"40px",iconSizeLarge:"46px",iconSizeHuge:"52px"};function Zn(e){const{textColorDisabled:n,iconColor:o,textColor2:i,fontSizeTiny:l,fontSizeSmall:c,fontSizeMedium:f,fontSizeLarge:r,fontSizeHuge:w}=e;return Object.assign(Object.assign({},Xn),{fontSizeTiny:l,fontSizeSmall:c,fontSizeMedium:f,fontSizeLarge:r,fontSizeHuge:w,textColor:n,iconColor:o,extraTextColor:i})}const Lt={name:"Empty",common:Ye,self:Zn},Jn=$("empty",`
 display: flex;
 flex-direction: column;
 align-items: center;
 font-size: var(--n-font-size);
`,[D("icon",`
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 line-height: var(--n-icon-size);
 color: var(--n-icon-color);
 transition:
 color .3s var(--n-bezier);
 `,[ue("+",[D("description",`
 margin-top: 8px;
 `)])]),D("description",`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),D("extra",`
 text-align: center;
 transition: color .3s var(--n-bezier);
 margin-top: 12px;
 color: var(--n-extra-text-color);
 `)]),Qn=Object.assign(Object.assign({},we.props),{description:String,showDescription:{type:Boolean,default:!0},showIcon:{type:Boolean,default:!0},size:{type:String,default:"medium"},renderIcon:Function}),eo=se({name:"Empty",props:Qn,slots:Object,setup(e){const{mergedClsPrefixRef:n,inlineThemeDisabled:o,mergedComponentPropsRef:i}=Xe(e),l=we("Empty","-empty",Jn,Lt,e,n),{localeRef:c}=Pt("Empty"),f=_(()=>{var v,x,R;return(v=e.description)!==null&&v!==void 0?v:(R=(x=i==null?void 0:i.value)===null||x===void 0?void 0:x.Empty)===null||R===void 0?void 0:R.description}),r=_(()=>{var v,x;return((x=(v=i==null?void 0:i.value)===null||v===void 0?void 0:v.Empty)===null||x===void 0?void 0:x.renderIcon)||(()=>d(Gn,null))}),w=_(()=>{const{size:v}=e,{common:{cubicBezierEaseInOut:x},self:{[pe("iconSize",v)]:R,[pe("fontSize",v)]:S,textColor:b,iconColor:k,extraTextColor:A}}=l.value;return{"--n-icon-size":R,"--n-font-size":S,"--n-bezier":x,"--n-text-color":b,"--n-icon-color":k,"--n-extra-text-color":A}}),p=o?Ze("empty",_(()=>{let v="";const{size:x}=e;return v+=x[0],v}),w,e):void 0;return{mergedClsPrefix:n,mergedRenderIcon:r,localizedDescription:_(()=>f.value||c.value.description),cssVars:o?void 0:w,themeClass:p==null?void 0:p.themeClass,onRender:p==null?void 0:p.onRender}},render(){const{$slots:e,mergedClsPrefix:n,onRender:o}=this;return o==null||o(),d("div",{class:[`${n}-empty`,this.themeClass],style:this.cssVars},this.showIcon?d("div",{class:`${n}-empty__icon`},e.icon?e.icon():d(It,{clsPrefix:n},{default:this.mergedRenderIcon})):null,this.showDescription?d("div",{class:`${n}-empty__description`},e.default?e.default():this.localizedDescription):null,e.extra?d("div",{class:`${n}-empty__extra`},e.extra()):null)}}),to={height:"calc(var(--n-option-height) * 7.6)",paddingTiny:"4px 0",paddingSmall:"4px 0",paddingMedium:"4px 0",paddingLarge:"4px 0",paddingHuge:"4px 0",optionPaddingTiny:"0 12px",optionPaddingSmall:"0 12px",optionPaddingMedium:"0 12px",optionPaddingLarge:"0 12px",optionPaddingHuge:"0 12px",loadingSize:"18px"};function no(e){const{borderRadius:n,popoverColor:o,textColor3:i,dividerColor:l,textColor2:c,primaryColorPressed:f,textColorDisabled:r,primaryColor:w,opacityDisabled:p,hoverColor:v,fontSizeTiny:x,fontSizeSmall:R,fontSizeMedium:S,fontSizeLarge:b,fontSizeHuge:k,heightTiny:A,heightSmall:F,heightMedium:z,heightLarge:O,heightHuge:N}=e;return Object.assign(Object.assign({},to),{optionFontSizeTiny:x,optionFontSizeSmall:R,optionFontSizeMedium:S,optionFontSizeLarge:b,optionFontSizeHuge:k,optionHeightTiny:A,optionHeightSmall:F,optionHeightMedium:z,optionHeightLarge:O,optionHeightHuge:N,borderRadius:n,color:o,groupHeaderTextColor:i,actionDividerColor:l,optionTextColor:c,optionTextColorPressed:f,optionTextColorDisabled:r,optionTextColorActive:w,optionOpacityDisabled:p,optionCheckColor:w,optionColorPending:v,optionColorActive:"rgba(0, 0, 0, 0)",optionColorActivePending:v,actionTextColor:c,loadingColor:w})}const Dt=vt({name:"InternalSelectMenu",common:Ye,peers:{Scrollbar:wn,Empty:Lt},self:no}),zt=se({name:"NBaseSelectGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{renderLabelRef:e,renderOptionRef:n,labelFieldRef:o,nodePropsRef:i}=ft(gt);return{labelField:o,nodeProps:i,renderLabel:e,renderOption:n}},render(){const{clsPrefix:e,renderLabel:n,renderOption:o,nodeProps:i,tmNode:{rawNode:l}}=this,c=i==null?void 0:i(l),f=n?n(l,!1):Me(l[this.labelField],l,!1),r=d("div",Object.assign({},c,{class:[`${e}-base-select-group-header`,c==null?void 0:c.class]}),f);return l.render?l.render({node:r,option:l}):o?o({node:r,option:l,selected:!1}):r}});function oo(e,n){return d(kt,{name:"fade-in-scale-up-transition"},{default:()=>e?d(It,{clsPrefix:n,class:`${n}-base-select-option__check`},{default:()=>d(qn)}):null})}const Tt=se({name:"NBaseSelectOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(e){const{valueRef:n,pendingTmNodeRef:o,multipleRef:i,valueSetRef:l,renderLabelRef:c,renderOptionRef:f,labelFieldRef:r,valueFieldRef:w,showCheckmarkRef:p,nodePropsRef:v,handleOptionClick:x,handleOptionMouseEnter:R}=ft(gt),S=Ce(()=>{const{value:F}=o;return F?e.tmNode.key===F.key:!1});function b(F){const{tmNode:z}=e;z.disabled||x(F,z)}function k(F){const{tmNode:z}=e;z.disabled||R(F,z)}function A(F){const{tmNode:z}=e,{value:O}=S;z.disabled||O||R(F,z)}return{multiple:i,isGrouped:Ce(()=>{const{tmNode:F}=e,{parent:z}=F;return z&&z.rawNode.type==="group"}),showCheckmark:p,nodeProps:v,isPending:S,isSelected:Ce(()=>{const{value:F}=n,{value:z}=i;if(F===null)return!1;const O=e.tmNode.rawNode[w.value];if(z){const{value:N}=l;return N.has(O)}else return F===O}),labelField:r,renderLabel:c,renderOption:f,handleMouseMove:A,handleMouseEnter:k,handleClick:b}},render(){const{clsPrefix:e,tmNode:{rawNode:n},isSelected:o,isPending:i,isGrouped:l,showCheckmark:c,nodeProps:f,renderOption:r,renderLabel:w,handleClick:p,handleMouseEnter:v,handleMouseMove:x}=this,R=oo(o,e),S=w?[w(n,o),c&&R]:[Me(n[this.labelField],n,o),c&&R],b=f==null?void 0:f(n),k=d("div",Object.assign({},b,{class:[`${e}-base-select-option`,n.class,b==null?void 0:b.class,{[`${e}-base-select-option--disabled`]:n.disabled,[`${e}-base-select-option--selected`]:o,[`${e}-base-select-option--grouped`]:l,[`${e}-base-select-option--pending`]:i,[`${e}-base-select-option--show-checkmark`]:c}],style:[(b==null?void 0:b.style)||"",n.style||""],onClick:rt([p,b==null?void 0:b.onClick]),onMouseenter:rt([v,b==null?void 0:b.onMouseenter]),onMousemove:rt([x,b==null?void 0:b.onMousemove])}),d("div",{class:`${e}-base-select-option__content`},S));return n.render?n.render({node:k,option:n,selected:o}):r?r({node:k,option:n,selected:o}):k}}),io=$("base-select-menu",`
 line-height: 1.5;
 outline: none;
 z-index: 0;
 position: relative;
 border-radius: var(--n-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-color);
`,[$("scrollbar",`
 max-height: var(--n-height);
 `),$("virtual-list",`
 max-height: var(--n-height);
 `),$("base-select-option",`
 min-height: var(--n-option-height);
 font-size: var(--n-option-font-size);
 display: flex;
 align-items: center;
 `,[D("content",`
 z-index: 1;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 `)]),$("base-select-group-header",`
 min-height: var(--n-option-height);
 font-size: .93em;
 display: flex;
 align-items: center;
 `),$("base-select-menu-option-wrapper",`
 position: relative;
 width: 100%;
 `),D("loading, empty",`
 display: flex;
 padding: 12px 32px;
 flex: 1;
 justify-content: center;
 `),D("loading",`
 color: var(--n-loading-color);
 font-size: var(--n-loading-size);
 `),D("header",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),D("action",`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-top: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),$("base-select-group-header",`
 position: relative;
 cursor: default;
 padding: var(--n-option-padding);
 color: var(--n-group-header-text-color);
 `),$("base-select-option",`
 cursor: pointer;
 position: relative;
 padding: var(--n-option-padding);
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 box-sizing: border-box;
 color: var(--n-option-text-color);
 opacity: 1;
 `,[ae("show-checkmark",`
 padding-right: calc(var(--n-option-padding-right) + 20px);
 `),ue("&::before",`
 content: "";
 position: absolute;
 left: 4px;
 right: 4px;
 top: 0;
 bottom: 0;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),ue("&:active",`
 color: var(--n-option-text-color-pressed);
 `),ae("grouped",`
 padding-left: calc(var(--n-option-padding-left) * 1.5);
 `),ae("pending",[ue("&::before",`
 background-color: var(--n-option-color-pending);
 `)]),ae("selected",`
 color: var(--n-option-text-color-active);
 `,[ue("&::before",`
 background-color: var(--n-option-color-active);
 `),ae("pending",[ue("&::before",`
 background-color: var(--n-option-color-active-pending);
 `)])]),ae("disabled",`
 cursor: not-allowed;
 `,[ut("selected",`
 color: var(--n-option-text-color-disabled);
 `),ae("selected",`
 opacity: var(--n-option-opacity-disabled);
 `)]),D("check",`
 font-size: 16px;
 position: absolute;
 right: calc(var(--n-option-padding-right) - 4px);
 top: calc(50% - 7px);
 color: var(--n-option-check-color);
 transition: color .3s var(--n-bezier);
 `,[_t({enterScale:"0.5"})])])]),lo=se({name:"InternalSelectMenu",props:Object.assign(Object.assign({},we.props),{clsPrefix:{type:String,required:!0},scrollable:{type:Boolean,default:!0},treeMate:{type:Object,required:!0},multiple:Boolean,size:{type:String,default:"medium"},value:{type:[String,Number,Array],default:null},autoPending:Boolean,virtualScroll:{type:Boolean,default:!0},show:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},loading:Boolean,focusable:Boolean,renderLabel:Function,renderOption:Function,nodeProps:Function,showCheckmark:{type:Boolean,default:!0},onMousedown:Function,onScroll:Function,onFocus:Function,onBlur:Function,onKeyup:Function,onKeydown:Function,onTabOut:Function,onMouseenter:Function,onMouseleave:Function,onResize:Function,resetMenuOnOptionsChange:{type:Boolean,default:!0},inlineThemeDisabled:Boolean,scrollbarProps:Object,onToggle:Function}),setup(e){const{mergedClsPrefixRef:n,mergedRtlRef:o,mergedComponentPropsRef:i}=Xe(e),l=Bt("InternalSelectMenu",o,n),c=we("InternalSelectMenu","-internal-select-menu",io,Dt,e,ee(e,"clsPrefix")),f=I(null),r=I(null),w=I(null),p=_(()=>e.treeMate.getFlattenedNodes()),v=_(()=>Sn(p.value)),x=I(null);function R(){const{treeMate:a}=e;let g=null;const{value:Y}=e;Y===null?g=a.getFirstAvailableNode():(e.multiple?g=a.getNode((Y||[])[(Y||[]).length-1]):g=a.getNode(Y),(!g||g.disabled)&&(g=a.getFirstAvailableNode())),W(g||null)}function S(){const{value:a}=x;a&&!e.treeMate.getNode(a.key)&&(x.value=null)}let b;Se(()=>e.show,a=>{a?b=Se(()=>e.treeMate,()=>{e.resetMenuOnOptionsChange?(e.autoPending?R():S(),ht(j)):S()},{immediate:!0}):b==null||b()},{immediate:!0}),Mt(()=>{b==null||b()});const k=_(()=>dt(c.value.self[pe("optionHeight",e.size)])),A=_(()=>Le(c.value.self[pe("padding",e.size)])),F=_(()=>e.multiple&&Array.isArray(e.value)?new Set(e.value):new Set),z=_(()=>{const a=p.value;return a&&a.length===0}),O=_(()=>{var a,g;return(g=(a=i==null?void 0:i.value)===null||a===void 0?void 0:a.Select)===null||g===void 0?void 0:g.renderEmpty});function N(a){const{onToggle:g}=e;g&&g(a)}function H(a){const{onScroll:g}=e;g&&g(a)}function L(a){var g;(g=w.value)===null||g===void 0||g.sync(),H(a)}function K(){var a;(a=w.value)===null||a===void 0||a.sync()}function Z(){const{value:a}=x;return a||null}function oe(a,g){g.disabled||W(g,!1)}function ie(a,g){g.disabled||N(g)}function Q(a){var g;Ae(a,"action")||(g=e.onKeyup)===null||g===void 0||g.call(e,a)}function te(a){var g;Ae(a,"action")||(g=e.onKeydown)===null||g===void 0||g.call(e,a)}function u(a){var g;(g=e.onMousedown)===null||g===void 0||g.call(e,a),!e.focusable&&a.preventDefault()}function y(){const{value:a}=x;a&&W(a.getNext({loop:!0}),!0)}function E(){const{value:a}=x;a&&W(a.getPrev({loop:!0}),!0)}function W(a,g=!1){x.value=a,g&&j()}function j(){var a,g;const Y=x.value;if(!Y)return;const ce=v.value(Y.key);ce!==null&&(e.virtualScroll?(a=r.value)===null||a===void 0||a.scrollTo({index:ce}):(g=w.value)===null||g===void 0||g.scrollTo({index:ce,elSize:k.value}))}function G(a){var g,Y;!((g=f.value)===null||g===void 0)&&g.contains(a.target)&&((Y=e.onFocus)===null||Y===void 0||Y.call(e,a))}function V(a){var g,Y;!((g=f.value)===null||g===void 0)&&g.contains(a.relatedTarget)||(Y=e.onBlur)===null||Y===void 0||Y.call(e,a)}st(gt,{handleOptionMouseEnter:oe,handleOptionClick:ie,valueSetRef:F,pendingTmNodeRef:x,nodePropsRef:ee(e,"nodeProps"),showCheckmarkRef:ee(e,"showCheckmark"),multipleRef:ee(e,"multiple"),valueRef:ee(e,"value"),renderLabelRef:ee(e,"renderLabel"),renderOptionRef:ee(e,"renderOption"),labelFieldRef:ee(e,"labelField"),valueFieldRef:ee(e,"valueField")}),st(Rn,f),De(()=>{const{value:a}=w;a&&a.sync()});const U=_(()=>{const{size:a}=e,{common:{cubicBezierEaseInOut:g},self:{height:Y,borderRadius:ce,color:Re,groupHeaderTextColor:ve,actionDividerColor:re,optionTextColorPressed:ze,optionTextColor:be,optionTextColorDisabled:Ie,optionTextColorActive:Pe,optionOpacityDisabled:ke,optionCheckColor:xe,actionTextColor:ye,optionColorPending:_e,optionColorActive:Be,loadingColor:$e,loadingSize:Te,optionColorActivePending:Fe,[pe("optionFontSize",a)]:de,[pe("optionHeight",a)]:s,[pe("optionPadding",a)]:m}}=c.value;return{"--n-height":Y,"--n-action-divider-color":re,"--n-action-text-color":ye,"--n-bezier":g,"--n-border-radius":ce,"--n-color":Re,"--n-option-font-size":de,"--n-group-header-text-color":ve,"--n-option-check-color":xe,"--n-option-color-pending":_e,"--n-option-color-active":Be,"--n-option-color-active-pending":Fe,"--n-option-height":s,"--n-option-opacity-disabled":ke,"--n-option-text-color":be,"--n-option-text-color-active":Pe,"--n-option-text-color-disabled":Ie,"--n-option-text-color-pressed":ze,"--n-option-padding":m,"--n-option-padding-left":Le(m,"left"),"--n-option-padding-right":Le(m,"right"),"--n-loading-color":$e,"--n-loading-size":Te}}),{inlineThemeDisabled:q}=e,ne=q?Ze("internal-select-menu",_(()=>e.size[0]),U,e):void 0,le={selfRef:f,next:y,prev:E,getPendingTmNode:Z};return At(f,e.onResize),Object.assign({mergedTheme:c,mergedClsPrefix:n,rtlEnabled:l,virtualListRef:r,scrollbarRef:w,itemSize:k,padding:A,flattenedNodes:p,empty:z,mergedRenderEmpty:O,virtualListContainer(){const{value:a}=r;return a==null?void 0:a.listElRef},virtualListContent(){const{value:a}=r;return a==null?void 0:a.itemsElRef},doScroll:H,handleFocusin:G,handleFocusout:V,handleKeyUp:Q,handleKeyDown:te,handleMouseDown:u,handleVirtualListResize:K,handleVirtualListScroll:L,cssVars:q?void 0:U,themeClass:ne==null?void 0:ne.themeClass,onRender:ne==null?void 0:ne.onRender},le)},render(){const{$slots:e,virtualScroll:n,clsPrefix:o,mergedTheme:i,themeClass:l,onRender:c}=this;return c==null||c(),d("div",{ref:"selfRef",tabindex:this.focusable?0:-1,class:[`${o}-base-select-menu`,`${o}-base-select-menu--${this.size}-size`,this.rtlEnabled&&`${o}-base-select-menu--rtl`,l,this.multiple&&`${o}-base-select-menu--multiple`],style:this.cssVars,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onKeyup:this.handleKeyUp,onKeydown:this.handleKeyDown,onMousedown:this.handleMouseDown,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},bt(e.header,f=>f&&d("div",{class:`${o}-base-select-menu__header`,"data-header":!0,key:"header"},f)),this.loading?d("div",{class:`${o}-base-select-menu__loading`},d(xn,{clsPrefix:o,strokeWidth:20})):this.empty?d("div",{class:`${o}-base-select-menu__empty`,"data-empty":!0},Cn(e.empty,()=>{var f;return[((f=this.mergedRenderEmpty)===null||f===void 0?void 0:f.call(this))||d(eo,{theme:i.peers.Empty,themeOverrides:i.peerOverrides.Empty,size:this.size})]})):d(yn,Object.assign({ref:"scrollbarRef",theme:i.peers.Scrollbar,themeOverrides:i.peerOverrides.Scrollbar,scrollable:this.scrollable,container:n?this.virtualListContainer:void 0,content:n?this.virtualListContent:void 0,onScroll:n?void 0:this.doScroll},this.scrollbarProps),{default:()=>n?d(Kn,{ref:"virtualListRef",class:`${o}-virtual-list`,items:this.flattenedNodes,itemSize:this.itemSize,showScrollbar:!1,paddingTop:this.padding.top,paddingBottom:this.padding.bottom,onResize:this.handleVirtualListResize,onScroll:this.handleVirtualListScroll,itemResizable:!0},{default:({item:f})=>f.isGroup?d(zt,{key:f.key,clsPrefix:o,tmNode:f}):f.ignored?null:d(Tt,{clsPrefix:o,key:f.key,tmNode:f})}):d("div",{class:`${o}-base-select-menu-option-wrapper`,style:{paddingTop:this.padding.top,paddingBottom:this.padding.bottom}},this.flattenedNodes.map(f=>f.isGroup?d(zt,{key:f.key,clsPrefix:o,tmNode:f}):d(Tt,{clsPrefix:o,key:f.key,tmNode:f})))}),bt(e.action,f=>f&&[d("div",{class:`${o}-base-select-menu__action`,"data-action":!0,key:"action"},f),d(Yn,{onFocus:this.onTabOut,key:"focus-detector"})]))}}),ro={paddingSingle:"0 26px 0 12px",paddingMultiple:"3px 26px 0 12px",clearSize:"16px",arrowSize:"16px"};function ao(e){const{borderRadius:n,textColor2:o,textColorDisabled:i,inputColor:l,inputColorDisabled:c,primaryColor:f,primaryColorHover:r,warningColor:w,warningColorHover:p,errorColor:v,errorColorHover:x,borderColor:R,iconColor:S,iconColorDisabled:b,clearColor:k,clearColorHover:A,clearColorPressed:F,placeholderColor:z,placeholderColorDisabled:O,fontSizeTiny:N,fontSizeSmall:H,fontSizeMedium:L,fontSizeLarge:K,heightTiny:Z,heightSmall:oe,heightMedium:ie,heightLarge:Q,fontWeight:te}=e;return Object.assign(Object.assign({},ro),{fontSizeTiny:N,fontSizeSmall:H,fontSizeMedium:L,fontSizeLarge:K,heightTiny:Z,heightSmall:oe,heightMedium:ie,heightLarge:Q,borderRadius:n,fontWeight:te,textColor:o,textColorDisabled:i,placeholderColor:z,placeholderColorDisabled:O,color:l,colorDisabled:c,colorActive:l,border:`1px solid ${R}`,borderHover:`1px solid ${r}`,borderActive:`1px solid ${f}`,borderFocus:`1px solid ${r}`,boxShadowHover:"none",boxShadowActive:`0 0 0 2px ${Oe(f,{alpha:.2})}`,boxShadowFocus:`0 0 0 2px ${Oe(f,{alpha:.2})}`,caretColor:f,arrowColor:S,arrowColorDisabled:b,loadingColor:f,borderWarning:`1px solid ${w}`,borderHoverWarning:`1px solid ${p}`,borderActiveWarning:`1px solid ${w}`,borderFocusWarning:`1px solid ${p}`,boxShadowHoverWarning:"none",boxShadowActiveWarning:`0 0 0 2px ${Oe(w,{alpha:.2})}`,boxShadowFocusWarning:`0 0 0 2px ${Oe(w,{alpha:.2})}`,colorActiveWarning:l,caretColorWarning:w,borderError:`1px solid ${v}`,borderHoverError:`1px solid ${x}`,borderActiveError:`1px solid ${v}`,borderFocusError:`1px solid ${x}`,boxShadowHoverError:"none",boxShadowActiveError:`0 0 0 2px ${Oe(v,{alpha:.2})}`,boxShadowFocusError:`0 0 0 2px ${Oe(v,{alpha:.2})}`,colorActiveError:l,caretColorError:v,clearColor:k,clearColorHover:A,clearColorPressed:F})}const Nt=vt({name:"InternalSelection",common:Ye,peers:{Popover:zn},self:ao}),so=ue([$("base-selection",`
 --n-padding-single: var(--n-padding-single-top) var(--n-padding-single-right) var(--n-padding-single-bottom) var(--n-padding-single-left);
 --n-padding-multiple: var(--n-padding-multiple-top) var(--n-padding-multiple-right) var(--n-padding-multiple-bottom) var(--n-padding-multiple-left);
 position: relative;
 z-index: auto;
 box-shadow: none;
 width: 100%;
 max-width: 100%;
 display: inline-block;
 vertical-align: bottom;
 border-radius: var(--n-border-radius);
 min-height: var(--n-height);
 line-height: 1.5;
 font-size: var(--n-font-size);
 `,[$("base-loading",`
 color: var(--n-loading-color);
 `),$("base-selection-tags","min-height: var(--n-height);"),D("border, state-border",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border: var(--n-border);
 border-radius: inherit;
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),D("state-border",`
 z-index: 1;
 border-color: #0000;
 `),$("base-suffix",`
 cursor: pointer;
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 right: 10px;
 `,[D("arrow",`
 font-size: var(--n-arrow-size);
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 `)]),$("base-selection-overlay",`
 display: flex;
 align-items: center;
 white-space: nowrap;
 pointer-events: none;
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 padding: var(--n-padding-single);
 transition: color .3s var(--n-bezier);
 `,[D("wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),$("base-selection-placeholder",`
 color: var(--n-placeholder-color);
 `,[D("inner",`
 max-width: 100%;
 overflow: hidden;
 `)]),$("base-selection-tags",`
 cursor: pointer;
 outline: none;
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 display: flex;
 padding: var(--n-padding-multiple);
 flex-wrap: wrap;
 align-items: center;
 width: 100%;
 vertical-align: bottom;
 background-color: var(--n-color);
 border-radius: inherit;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),$("base-selection-label",`
 height: var(--n-height);
 display: inline-flex;
 width: 100%;
 vertical-align: bottom;
 cursor: pointer;
 outline: none;
 z-index: auto;
 box-sizing: border-box;
 position: relative;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 border-radius: inherit;
 background-color: var(--n-color);
 align-items: center;
 `,[$("base-selection-input",`
 font-size: inherit;
 line-height: inherit;
 outline: none;
 cursor: pointer;
 box-sizing: border-box;
 border:none;
 width: 100%;
 padding: var(--n-padding-single);
 background-color: #0000;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 caret-color: var(--n-caret-color);
 `,[D("content",`
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap; 
 `)]),D("render-label",`
 color: var(--n-text-color);
 `)]),ut("disabled",[ue("&:hover",[D("state-border",`
 box-shadow: var(--n-box-shadow-hover);
 border: var(--n-border-hover);
 `)]),ae("focus",[D("state-border",`
 box-shadow: var(--n-box-shadow-focus);
 border: var(--n-border-focus);
 `)]),ae("active",[D("state-border",`
 box-shadow: var(--n-box-shadow-active);
 border: var(--n-border-active);
 `),$("base-selection-label","background-color: var(--n-color-active);"),$("base-selection-tags","background-color: var(--n-color-active);")])]),ae("disabled","cursor: not-allowed;",[D("arrow",`
 color: var(--n-arrow-color-disabled);
 `),$("base-selection-label",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[$("base-selection-input",`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 `),D("render-label",`
 color: var(--n-text-color-disabled);
 `)]),$("base-selection-tags",`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `),$("base-selection-placeholder",`
 cursor: not-allowed;
 color: var(--n-placeholder-color-disabled);
 `)]),$("base-selection-input-tag",`
 height: calc(var(--n-height) - 6px);
 line-height: calc(var(--n-height) - 6px);
 outline: none;
 display: none;
 position: relative;
 margin-bottom: 3px;
 max-width: 100%;
 vertical-align: bottom;
 `,[D("input",`
 font-size: inherit;
 font-family: inherit;
 min-width: 1px;
 padding: 0;
 background-color: #0000;
 outline: none;
 border: none;
 max-width: 100%;
 overflow: hidden;
 width: 1em;
 line-height: inherit;
 cursor: pointer;
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 `),D("mirror",`
 position: absolute;
 left: 0;
 top: 0;
 white-space: pre;
 visibility: hidden;
 user-select: none;
 -webkit-user-select: none;
 opacity: 0;
 `)]),["warning","error"].map(e=>ae(`${e}-status`,[D("state-border",`border: var(--n-border-${e});`),ut("disabled",[ue("&:hover",[D("state-border",`
 box-shadow: var(--n-box-shadow-hover-${e});
 border: var(--n-border-hover-${e});
 `)]),ae("active",[D("state-border",`
 box-shadow: var(--n-box-shadow-active-${e});
 border: var(--n-border-active-${e});
 `),$("base-selection-label",`background-color: var(--n-color-active-${e});`),$("base-selection-tags",`background-color: var(--n-color-active-${e});`)]),ae("focus",[D("state-border",`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),$("base-selection-popover",`
 margin-bottom: -3px;
 display: flex;
 flex-wrap: wrap;
 margin-right: -8px;
 `),$("base-selection-tag-wrapper",`
 max-width: 100%;
 display: inline-flex;
 padding: 0 7px 3px 0;
 `,[ue("&:last-child","padding-right: 0;"),$("tag",`
 font-size: 14px;
 max-width: 100%;
 `,[D("content",`
 line-height: 1.25;
 text-overflow: ellipsis;
 overflow: hidden;
 `)])])]),uo=se({name:"InternalSelection",props:Object.assign(Object.assign({},we.props),{clsPrefix:{type:String,required:!0},bordered:{type:Boolean,default:void 0},active:Boolean,pattern:{type:String,default:""},placeholder:String,selectedOption:{type:Object,default:null},selectedOptions:{type:Array,default:null},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},multiple:Boolean,filterable:Boolean,clearable:Boolean,disabled:Boolean,size:{type:String,default:"medium"},loading:Boolean,autofocus:Boolean,showArrow:{type:Boolean,default:!0},inputProps:Object,focused:Boolean,renderTag:Function,onKeydown:Function,onClick:Function,onBlur:Function,onFocus:Function,onDeleteOption:Function,maxTagCount:[String,Number],ellipsisTagPopoverProps:Object,onClear:Function,onPatternInput:Function,onPatternFocus:Function,onPatternBlur:Function,renderLabel:Function,status:String,inlineThemeDisabled:Boolean,ignoreComposition:{type:Boolean,default:!0},onResize:Function}),setup(e){const{mergedClsPrefixRef:n,mergedRtlRef:o}=Xe(e),i=Bt("InternalSelection",o,n),l=I(null),c=I(null),f=I(null),r=I(null),w=I(null),p=I(null),v=I(null),x=I(null),R=I(null),S=I(null),b=I(!1),k=I(!1),A=I(!1),F=we("InternalSelection","-internal-selection",so,Nt,e,ee(e,"clsPrefix")),z=_(()=>e.clearable&&!e.disabled&&(A.value||e.active)),O=_(()=>e.selectedOption?e.renderTag?e.renderTag({option:e.selectedOption,handleClose:()=>{}}):e.renderLabel?e.renderLabel(e.selectedOption,!0):Me(e.selectedOption[e.labelField],e.selectedOption,!0):e.placeholder),N=_(()=>{const s=e.selectedOption;if(s)return s[e.labelField]}),H=_(()=>e.multiple?!!(Array.isArray(e.selectedOptions)&&e.selectedOptions.length):e.selectedOption!==null);function L(){var s;const{value:m}=l;if(m){const{value:X}=c;X&&(X.style.width=`${m.offsetWidth}px`,e.maxTagCount!=="responsive"&&((s=R.value)===null||s===void 0||s.sync({showAllItemsBeforeCalculate:!1})))}}function K(){const{value:s}=S;s&&(s.style.display="none")}function Z(){const{value:s}=S;s&&(s.style.display="inline-block")}Se(ee(e,"active"),s=>{s||K()}),Se(ee(e,"pattern"),()=>{e.multiple&&ht(L)});function oe(s){const{onFocus:m}=e;m&&m(s)}function ie(s){const{onBlur:m}=e;m&&m(s)}function Q(s){const{onDeleteOption:m}=e;m&&m(s)}function te(s){const{onClear:m}=e;m&&m(s)}function u(s){const{onPatternInput:m}=e;m&&m(s)}function y(s){var m;(!s.relatedTarget||!(!((m=f.value)===null||m===void 0)&&m.contains(s.relatedTarget)))&&oe(s)}function E(s){var m;!((m=f.value)===null||m===void 0)&&m.contains(s.relatedTarget)||ie(s)}function W(s){te(s)}function j(){A.value=!0}function G(){A.value=!1}function V(s){!e.active||!e.filterable||s.target!==c.value&&s.preventDefault()}function U(s){Q(s)}const q=I(!1);function ne(s){if(s.key==="Backspace"&&!q.value&&!e.pattern.length){const{selectedOptions:m}=e;m!=null&&m.length&&U(m[m.length-1])}}let le=null;function a(s){const{value:m}=l;if(m){const X=s.target.value;m.textContent=X,L()}e.ignoreComposition&&q.value?le=s:u(s)}function g(){q.value=!0}function Y(){q.value=!1,e.ignoreComposition&&u(le),le=null}function ce(s){var m;k.value=!0,(m=e.onPatternFocus)===null||m===void 0||m.call(e,s)}function Re(s){var m;k.value=!1,(m=e.onPatternBlur)===null||m===void 0||m.call(e,s)}function ve(){var s,m;if(e.filterable)k.value=!1,(s=p.value)===null||s===void 0||s.blur(),(m=c.value)===null||m===void 0||m.blur();else if(e.multiple){const{value:X}=r;X==null||X.blur()}else{const{value:X}=w;X==null||X.blur()}}function re(){var s,m,X;e.filterable?(k.value=!1,(s=p.value)===null||s===void 0||s.focus()):e.multiple?(m=r.value)===null||m===void 0||m.focus():(X=w.value)===null||X===void 0||X.focus()}function ze(){const{value:s}=c;s&&(Z(),s.focus())}function be(){const{value:s}=c;s&&s.blur()}function Ie(s){const{value:m}=v;m&&m.setTextContent(`+${s}`)}function Pe(){const{value:s}=x;return s}function ke(){return c.value}let xe=null;function ye(){xe!==null&&window.clearTimeout(xe)}function _e(){e.active||(ye(),xe=window.setTimeout(()=>{H.value&&(b.value=!0)},100))}function Be(){ye()}function $e(s){s||(ye(),b.value=!1)}Se(H,s=>{s||(b.value=!1)}),De(()=>{In(()=>{const s=p.value;s&&(e.disabled?s.removeAttribute("tabindex"):s.tabIndex=k.value?-1:0)})}),At(f,e.onResize);const{inlineThemeDisabled:Te}=e,Fe=_(()=>{const{size:s}=e,{common:{cubicBezierEaseInOut:m},self:{fontWeight:X,borderRadius:Je,color:Qe,placeholderColor:et,textColor:Ne,paddingSingle:We,paddingMultiple:He,caretColor:tt,colorDisabled:nt,textColorDisabled:Ve,placeholderColorDisabled:me,colorActive:t,boxShadowFocus:h,boxShadowActive:C,boxShadowHover:P,border:T,borderFocus:M,borderHover:B,borderActive:J,arrowColor:fe,arrowColorDisabled:Ht,loadingColor:Vt,colorActiveWarning:jt,boxShadowFocusWarning:Kt,boxShadowActiveWarning:Ut,boxShadowHoverWarning:qt,borderWarning:Gt,borderFocusWarning:Yt,borderHoverWarning:Xt,borderActiveWarning:Zt,colorActiveError:Jt,boxShadowFocusError:Qt,boxShadowActiveError:en,boxShadowHoverError:tn,borderError:nn,borderFocusError:on,borderHoverError:ln,borderActiveError:rn,clearColor:an,clearColorHover:sn,clearColorPressed:dn,clearSize:un,arrowSize:cn,[pe("height",s)]:fn,[pe("fontSize",s)]:hn}}=F.value,je=Le(We),Ke=Le(He);return{"--n-bezier":m,"--n-border":T,"--n-border-active":J,"--n-border-focus":M,"--n-border-hover":B,"--n-border-radius":Je,"--n-box-shadow-active":C,"--n-box-shadow-focus":h,"--n-box-shadow-hover":P,"--n-caret-color":tt,"--n-color":Qe,"--n-color-active":t,"--n-color-disabled":nt,"--n-font-size":hn,"--n-height":fn,"--n-padding-single-top":je.top,"--n-padding-multiple-top":Ke.top,"--n-padding-single-right":je.right,"--n-padding-multiple-right":Ke.right,"--n-padding-single-left":je.left,"--n-padding-multiple-left":Ke.left,"--n-padding-single-bottom":je.bottom,"--n-padding-multiple-bottom":Ke.bottom,"--n-placeholder-color":et,"--n-placeholder-color-disabled":me,"--n-text-color":Ne,"--n-text-color-disabled":Ve,"--n-arrow-color":fe,"--n-arrow-color-disabled":Ht,"--n-loading-color":Vt,"--n-color-active-warning":jt,"--n-box-shadow-focus-warning":Kt,"--n-box-shadow-active-warning":Ut,"--n-box-shadow-hover-warning":qt,"--n-border-warning":Gt,"--n-border-focus-warning":Yt,"--n-border-hover-warning":Xt,"--n-border-active-warning":Zt,"--n-color-active-error":Jt,"--n-box-shadow-focus-error":Qt,"--n-box-shadow-active-error":en,"--n-box-shadow-hover-error":tn,"--n-border-error":nn,"--n-border-focus-error":on,"--n-border-hover-error":ln,"--n-border-active-error":rn,"--n-clear-size":un,"--n-clear-color":an,"--n-clear-color-hover":sn,"--n-clear-color-pressed":dn,"--n-arrow-size":cn,"--n-font-weight":X}}),de=Te?Ze("internal-selection",_(()=>e.size[0]),Fe,e):void 0;return{mergedTheme:F,mergedClearable:z,mergedClsPrefix:n,rtlEnabled:i,patternInputFocused:k,filterablePlaceholder:O,label:N,selected:H,showTagsPanel:b,isComposing:q,counterRef:v,counterWrapperRef:x,patternInputMirrorRef:l,patternInputRef:c,selfRef:f,multipleElRef:r,singleElRef:w,patternInputWrapperRef:p,overflowRef:R,inputTagElRef:S,handleMouseDown:V,handleFocusin:y,handleClear:W,handleMouseEnter:j,handleMouseLeave:G,handleDeleteOption:U,handlePatternKeyDown:ne,handlePatternInputInput:a,handlePatternInputBlur:Re,handlePatternInputFocus:ce,handleMouseEnterCounter:_e,handleMouseLeaveCounter:Be,handleFocusout:E,handleCompositionEnd:Y,handleCompositionStart:g,onPopoverUpdateShow:$e,focus:re,focusInput:ze,blur:ve,blurInput:be,updateCounter:Ie,getCounter:Pe,getTail:ke,renderLabel:e.renderLabel,cssVars:Te?void 0:Fe,themeClass:de==null?void 0:de.themeClass,onRender:de==null?void 0:de.onRender}},render(){const{status:e,multiple:n,size:o,disabled:i,filterable:l,maxTagCount:c,bordered:f,clsPrefix:r,ellipsisTagPopoverProps:w,onRender:p,renderTag:v,renderLabel:x}=this;p==null||p();const R=c==="responsive",S=typeof c=="number",b=R||S,k=d(Tn,null,{default:()=>d(Fn,{clsPrefix:r,loading:this.loading,showArrow:this.showArrow,showClear:this.mergedClearable&&this.selected,onClear:this.handleClear},{default:()=>{var F,z;return(z=(F=this.$slots).arrow)===null||z===void 0?void 0:z.call(F)}})});let A;if(n){const{labelField:F}=this,z=u=>d("div",{class:`${r}-base-selection-tag-wrapper`,key:u.value},v?v({option:u,handleClose:()=>{this.handleDeleteOption(u)}}):d(it,{size:o,closable:!u.disabled,disabled:i,onClose:()=>{this.handleDeleteOption(u)},internalCloseIsButtonTag:!1,internalCloseFocusable:!1},{default:()=>x?x(u,!0):Me(u[F],u,!0)})),O=()=>(S?this.selectedOptions.slice(0,c):this.selectedOptions).map(z),N=l?d("div",{class:`${r}-base-selection-input-tag`,ref:"inputTagElRef",key:"__input-tag__"},d("input",Object.assign({},this.inputProps,{ref:"patternInputRef",tabindex:-1,disabled:i,value:this.pattern,autofocus:this.autofocus,class:`${r}-base-selection-input-tag__input`,onBlur:this.handlePatternInputBlur,onFocus:this.handlePatternInputFocus,onKeydown:this.handlePatternKeyDown,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),d("span",{ref:"patternInputMirrorRef",class:`${r}-base-selection-input-tag__mirror`},this.pattern)):null,H=R?()=>d("div",{class:`${r}-base-selection-tag-wrapper`,ref:"counterWrapperRef"},d(it,{size:o,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,onMouseleave:this.handleMouseLeaveCounter,disabled:i})):void 0;let L;if(S){const u=this.selectedOptions.length-c;u>0&&(L=d("div",{class:`${r}-base-selection-tag-wrapper`,key:"__counter__"},d(it,{size:o,ref:"counterRef",onMouseenter:this.handleMouseEnterCounter,disabled:i},{default:()=>`+${u}`})))}const K=R?l?d(Rt,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,getTail:this.getTail,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:O,counter:H,tail:()=>N}):d(Rt,{ref:"overflowRef",updateCounter:this.updateCounter,getCounter:this.getCounter,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:O,counter:H}):S&&L?O().concat(L):O(),Z=b?()=>d("div",{class:`${r}-base-selection-popover`},R?O():this.selectedOptions.map(z)):void 0,oe=b?Object.assign({show:this.showTagsPanel,trigger:"hover",overlap:!0,placement:"top",width:"trigger",onUpdateShow:this.onPopoverUpdateShow,theme:this.mergedTheme.peers.Popover,themeOverrides:this.mergedTheme.peerOverrides.Popover},w):null,Q=(this.selected?!1:this.active?!this.pattern&&!this.isComposing:!0)?d("div",{class:`${r}-base-selection-placeholder ${r}-base-selection-overlay`},d("div",{class:`${r}-base-selection-placeholder__inner`},this.placeholder)):null,te=l?d("div",{ref:"patternInputWrapperRef",class:`${r}-base-selection-tags`},K,R?null:N,k):d("div",{ref:"multipleElRef",class:`${r}-base-selection-tags`,tabindex:i?void 0:0},K,k);A=d(On,null,b?d(Mn,Object.assign({},oe,{scrollable:!0,style:"max-height: calc(var(--v-target-height) * 6.6);"}),{trigger:()=>te,default:Z}):te,Q)}else if(l){const F=this.pattern||this.isComposing,z=this.active?!F:!this.selected,O=this.active?!1:this.selected;A=d("div",{ref:"patternInputWrapperRef",class:`${r}-base-selection-label`,title:this.patternInputFocused?void 0:mt(this.label)},d("input",Object.assign({},this.inputProps,{ref:"patternInputRef",class:`${r}-base-selection-input`,value:this.active?this.pattern:"",placeholder:"",readonly:i,disabled:i,tabindex:-1,autofocus:this.autofocus,onFocus:this.handlePatternInputFocus,onBlur:this.handlePatternInputBlur,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),O?d("div",{class:`${r}-base-selection-label__render-label ${r}-base-selection-overlay`,key:"input"},d("div",{class:`${r}-base-selection-overlay__wrapper`},v?v({option:this.selectedOption,handleClose:()=>{}}):x?x(this.selectedOption,!0):Me(this.label,this.selectedOption,!0))):null,z?d("div",{class:`${r}-base-selection-placeholder ${r}-base-selection-overlay`,key:"placeholder"},d("div",{class:`${r}-base-selection-overlay__wrapper`},this.filterablePlaceholder)):null,k)}else A=d("div",{ref:"singleElRef",class:`${r}-base-selection-label`,tabindex:this.disabled?void 0:0},this.label!==void 0?d("div",{class:`${r}-base-selection-input`,title:mt(this.label),key:"input"},d("div",{class:`${r}-base-selection-input__content`},v?v({option:this.selectedOption,handleClose:()=>{}}):x?x(this.selectedOption,!0):Me(this.label,this.selectedOption,!0))):d("div",{class:`${r}-base-selection-placeholder ${r}-base-selection-overlay`,key:"placeholder"},d("div",{class:`${r}-base-selection-placeholder__inner`},this.placeholder)),k);return d("div",{ref:"selfRef",class:[`${r}-base-selection`,this.rtlEnabled&&`${r}-base-selection--rtl`,this.themeClass,e&&`${r}-base-selection--${e}-status`,{[`${r}-base-selection--active`]:this.active,[`${r}-base-selection--selected`]:this.selected||this.active&&this.pattern,[`${r}-base-selection--disabled`]:this.disabled,[`${r}-base-selection--multiple`]:this.multiple,[`${r}-base-selection--focus`]:this.focused}],style:this.cssVars,onClick:this.onClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onKeydown:this.onKeydown,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onMousedown:this.handleMouseDown},A,f?d("div",{class:`${r}-base-selection__border`}):null,f?d("div",{class:`${r}-base-selection__state-border`}):null)}});function Ge(e){return e.type==="group"}function Wt(e){return e.type==="ignored"}function at(e,n){try{return!!(1+n.toString().toLowerCase().indexOf(e.trim().toLowerCase()))}catch{return!1}}function co(e,n){return{getIsGroup:Ge,getIgnored:Wt,getKey(i){return Ge(i)?i.name||i.key||"key-required":i[e]},getChildren(i){return i[n]}}}function fo(e,n,o,i){if(!n)return e;function l(c){if(!Array.isArray(c))return[];const f=[];for(const r of c)if(Ge(r)){const w=l(r[i]);w.length&&f.push(Object.assign({},r,{[i]:w}))}else{if(Wt(r))continue;n(o,r)&&f.push(r)}return f}return l(e)}function ho(e,n,o){const i=new Map;return e.forEach(l=>{Ge(l)?l[o].forEach(c=>{i.set(c[n],c)}):i.set(l[n],l)}),i}function vo(e){const{boxShadow2:n}=e;return{menuBoxShadow:n}}const go=vt({name:"Select",common:Ye,peers:{InternalSelection:Nt,InternalSelectMenu:Dt},self:vo}),po=ue([$("select",`
 z-index: auto;
 outline: none;
 width: 100%;
 position: relative;
 font-weight: var(--n-font-weight);
 `),$("select-menu",`
 margin: 4px 0;
 box-shadow: var(--n-menu-box-shadow);
 `,[_t({originalTransition:"background-color .3s var(--n-bezier), box-shadow .3s var(--n-bezier)"})])]),bo=Object.assign(Object.assign({},we.props),{to:ct.propTo,bordered:{type:Boolean,default:void 0},clearable:Boolean,clearCreatedOptionsOnClear:{type:Boolean,default:!0},clearFilterAfterSelect:{type:Boolean,default:!0},options:{type:Array,default:()=>[]},defaultValue:{type:[String,Number,Array],default:null},keyboard:{type:Boolean,default:!0},value:[String,Number,Array],placeholder:String,menuProps:Object,multiple:Boolean,size:String,menuSize:{type:String},filterable:Boolean,disabled:{type:Boolean,default:void 0},remote:Boolean,loading:Boolean,filter:Function,placement:{type:String,default:"bottom-start"},widthMode:{type:String,default:"trigger"},tag:Boolean,onCreate:Function,fallbackOption:{type:[Function,Boolean],default:void 0},show:{type:Boolean,default:void 0},showArrow:{type:Boolean,default:!0},maxTagCount:[Number,String],ellipsisTagPopoverProps:Object,consistentMenuWidth:{type:Boolean,default:!0},virtualScroll:{type:Boolean,default:!0},labelField:{type:String,default:"label"},valueField:{type:String,default:"value"},childrenField:{type:String,default:"children"},renderLabel:Function,renderOption:Function,renderTag:Function,"onUpdate:value":[Function,Array],inputProps:Object,nodeProps:Function,ignoreComposition:{type:Boolean,default:!0},showOnFocus:Boolean,onUpdateValue:[Function,Array],onBlur:[Function,Array],onClear:[Function,Array],onFocus:[Function,Array],onScroll:[Function,Array],onSearch:[Function,Array],onUpdateShow:[Function,Array],"onUpdate:show":[Function,Array],displayDirective:{type:String,default:"show"},resetMenuOnOptionsChange:{type:Boolean,default:!0},status:String,showCheckmark:{type:Boolean,default:!0},scrollbarProps:Object,onChange:[Function,Array],items:Array}),wo=se({name:"Select",props:bo,slots:Object,setup(e){const{mergedClsPrefixRef:n,mergedBorderedRef:o,namespaceRef:i,inlineThemeDisabled:l,mergedComponentPropsRef:c}=Xe(e),f=we("Select","-select",po,go,e,n),r=I(e.defaultValue),w=ee(e,"value"),p=xt(w,r),v=I(!1),x=I(""),R=Nn(e,["items","options"]),S=I([]),b=I([]),k=_(()=>b.value.concat(S.value).concat(R.value)),A=_(()=>{const{filter:t}=e;if(t)return t;const{labelField:h,valueField:C}=e;return(P,T)=>{if(!T)return!1;const M=T[h];if(typeof M=="string")return at(P,M);const B=T[C];return typeof B=="string"?at(P,B):typeof B=="number"?at(P,String(B)):!1}}),F=_(()=>{if(e.remote)return R.value;{const{value:t}=k,{value:h}=x;return!h.length||!e.filterable?t:fo(t,A.value,h,e.childrenField)}}),z=_(()=>{const{valueField:t,childrenField:h}=e,C=co(t,h);return Wn(F.value,C)}),O=_(()=>ho(k.value,e.valueField,e.childrenField)),N=I(!1),H=xt(ee(e,"show"),N),L=I(null),K=I(null),Z=I(null),{localeRef:oe}=Pt("Select"),ie=_(()=>{var t;return(t=e.placeholder)!==null&&t!==void 0?t:oe.value.placeholder}),Q=[],te=I(new Map),u=_(()=>{const{fallbackOption:t}=e;if(t===void 0){const{labelField:h,valueField:C}=e;return P=>({[h]:String(P),[C]:P})}return t===!1?!1:h=>Object.assign(t(h),{value:h})});function y(t){const h=e.remote,{value:C}=te,{value:P}=O,{value:T}=u,M=[];return t.forEach(B=>{if(P.has(B))M.push(P.get(B));else if(h&&C.has(B))M.push(C.get(B));else if(T){const J=T(B);J&&M.push(J)}}),M}const E=_(()=>{if(e.multiple){const{value:t}=p;return Array.isArray(t)?y(t):[]}return null}),W=_(()=>{const{value:t}=p;return!e.multiple&&!Array.isArray(t)?t===null?null:y([t])[0]||null:null}),j=En(e,{mergedSize:t=>{var h,C;const{size:P}=e;if(P)return P;const{mergedSize:T}=t||{};if(T!=null&&T.value)return T.value;const M=(C=(h=c==null?void 0:c.value)===null||h===void 0?void 0:h.Select)===null||C===void 0?void 0:C.size;return M||"medium"}}),{mergedSizeRef:G,mergedDisabledRef:V,mergedStatusRef:U}=j;function q(t,h){const{onChange:C,"onUpdate:value":P,onUpdateValue:T}=e,{nTriggerFormChange:M,nTriggerFormInput:B}=j;C&&he(C,t,h),T&&he(T,t,h),P&&he(P,t,h),r.value=t,M(),B()}function ne(t){const{onBlur:h}=e,{nTriggerFormBlur:C}=j;h&&he(h,t),C()}function le(){const{onClear:t}=e;t&&he(t)}function a(t){const{onFocus:h,showOnFocus:C}=e,{nTriggerFormFocus:P}=j;h&&he(h,t),P(),C&&ve()}function g(t){const{onSearch:h}=e;h&&he(h,t)}function Y(t){const{onScroll:h}=e;h&&he(h,t)}function ce(){var t;const{remote:h,multiple:C}=e;if(h){const{value:P}=te;if(C){const{valueField:T}=e;(t=E.value)===null||t===void 0||t.forEach(M=>{P.set(M[T],M)})}else{const T=W.value;T&&P.set(T[e.valueField],T)}}}function Re(t){const{onUpdateShow:h,"onUpdate:show":C}=e;h&&he(h,t),C&&he(C,t),N.value=t}function ve(){V.value||(Re(!0),N.value=!0,e.filterable&&He())}function re(){Re(!1)}function ze(){x.value="",b.value=Q}const be=I(!1);function Ie(){e.filterable&&(be.value=!0)}function Pe(){e.filterable&&(be.value=!1,H.value||ze())}function ke(){V.value||(H.value?e.filterable?He():re():ve())}function xe(t){var h,C;!((C=(h=Z.value)===null||h===void 0?void 0:h.selfRef)===null||C===void 0)&&C.contains(t.relatedTarget)||(v.value=!1,ne(t),re())}function ye(t){a(t),v.value=!0}function _e(){v.value=!0}function Be(t){var h;!((h=L.value)===null||h===void 0)&&h.$el.contains(t.relatedTarget)||(v.value=!1,ne(t),re())}function $e(){var t;(t=L.value)===null||t===void 0||t.focus(),re()}function Te(t){var h;H.value&&(!((h=L.value)===null||h===void 0)&&h.$el.contains(Ln(t))||re())}function Fe(t){if(!Array.isArray(t))return[];if(u.value)return Array.from(t);{const{remote:h}=e,{value:C}=O;if(h){const{value:P}=te;return t.filter(T=>C.has(T)||P.has(T))}else return t.filter(P=>C.has(P))}}function de(t){s(t.rawNode)}function s(t){if(V.value)return;const{tag:h,remote:C,clearFilterAfterSelect:P,valueField:T}=e;if(h&&!C){const{value:M}=b,B=M[0]||null;if(B){const J=S.value;J.length?J.push(B):S.value=[B],b.value=Q}}if(C&&te.value.set(t[T],t),e.multiple){const M=Fe(p.value),B=M.findIndex(J=>J===t[T]);if(~B){if(M.splice(B,1),h&&!C){const J=m(t[T]);~J&&(S.value.splice(J,1),P&&(x.value=""))}}else M.push(t[T]),P&&(x.value="");q(M,y(M))}else{if(h&&!C){const M=m(t[T]);~M?S.value=[S.value[M]]:S.value=Q}We(),re(),q(t[T],t)}}function m(t){return S.value.findIndex(C=>C[e.valueField]===t)}function X(t){H.value||ve();const{value:h}=t.target;x.value=h;const{tag:C,remote:P}=e;if(g(h),C&&!P){if(!h){b.value=Q;return}const{onCreate:T}=e,M=T?T(h):{[e.labelField]:h,[e.valueField]:h},{valueField:B,labelField:J}=e;R.value.some(fe=>fe[B]===M[B]||fe[J]===M[J])||S.value.some(fe=>fe[B]===M[B]||fe[J]===M[J])?b.value=Q:b.value=[M]}}function Je(t){t.stopPropagation();const{multiple:h,tag:C,remote:P,clearCreatedOptionsOnClear:T}=e;!h&&e.filterable&&re(),C&&!P&&T&&(S.value=Q),le(),h?q([],[]):q(null,null)}function Qe(t){!Ae(t,"action")&&!Ae(t,"empty")&&!Ae(t,"header")&&t.preventDefault()}function et(t){Y(t)}function Ne(t){var h,C,P,T,M;if(!e.keyboard){t.preventDefault();return}switch(t.key){case" ":if(e.filterable)break;t.preventDefault();case"Enter":if(!(!((h=L.value)===null||h===void 0)&&h.isComposing)){if(H.value){const B=(C=Z.value)===null||C===void 0?void 0:C.getPendingTmNode();B?de(B):e.filterable||(re(),We())}else if(ve(),e.tag&&be.value){const B=b.value[0];if(B){const J=B[e.valueField],{value:fe}=p;e.multiple&&Array.isArray(fe)&&fe.includes(J)||s(B)}}}t.preventDefault();break;case"ArrowUp":if(t.preventDefault(),e.loading)return;H.value&&((P=Z.value)===null||P===void 0||P.prev());break;case"ArrowDown":if(t.preventDefault(),e.loading)return;H.value?(T=Z.value)===null||T===void 0||T.next():ve();break;case"Escape":H.value&&(Dn(t),re()),(M=L.value)===null||M===void 0||M.focus();break}}function We(){var t;(t=L.value)===null||t===void 0||t.focus()}function He(){var t;(t=L.value)===null||t===void 0||t.focusInput()}function tt(){var t;H.value&&((t=K.value)===null||t===void 0||t.syncPosition())}ce(),Se(ee(e,"options"),ce);const nt={focus:()=>{var t;(t=L.value)===null||t===void 0||t.focus()},focusInput:()=>{var t;(t=L.value)===null||t===void 0||t.focusInput()},blur:()=>{var t;(t=L.value)===null||t===void 0||t.blur()},blurInput:()=>{var t;(t=L.value)===null||t===void 0||t.blurInput()}},Ve=_(()=>{const{self:{menuBoxShadow:t}}=f.value;return{"--n-menu-box-shadow":t}}),me=l?Ze("select",void 0,Ve,e):void 0;return Object.assign(Object.assign({},nt),{mergedStatus:U,mergedClsPrefix:n,mergedBordered:o,namespace:i,treeMate:z,isMounted:An(),triggerRef:L,menuRef:Z,pattern:x,uncontrolledShow:N,mergedShow:H,adjustedTo:ct(e),uncontrolledValue:r,mergedValue:p,followerRef:K,localizedPlaceholder:ie,selectedOption:W,selectedOptions:E,mergedSize:G,mergedDisabled:V,focused:v,activeWithoutMenuOpen:be,inlineThemeDisabled:l,onTriggerInputFocus:Ie,onTriggerInputBlur:Pe,handleTriggerOrMenuResize:tt,handleMenuFocus:_e,handleMenuBlur:Be,handleMenuTabOut:$e,handleTriggerClick:ke,handleToggle:de,handleDeleteOption:s,handlePatternInput:X,handleClear:Je,handleTriggerBlur:xe,handleTriggerFocus:ye,handleKeydown:Ne,handleMenuAfterLeave:ze,handleMenuClickOutside:Te,handleMenuScroll:et,handleMenuKeydown:Ne,handleMenuMousedown:Qe,mergedTheme:f,cssVars:l?void 0:Ve,themeClass:me==null?void 0:me.themeClass,onRender:me==null?void 0:me.onRender})},render(){return d("div",{class:`${this.mergedClsPrefix}-select`},d(Pn,null,{default:()=>[d(kn,null,{default:()=>d(uo,{ref:"triggerRef",inlineThemeDisabled:this.inlineThemeDisabled,status:this.mergedStatus,inputProps:this.inputProps,clsPrefix:this.mergedClsPrefix,showArrow:this.showArrow,maxTagCount:this.maxTagCount,ellipsisTagPopoverProps:this.ellipsisTagPopoverProps,bordered:this.mergedBordered,active:this.activeWithoutMenuOpen||this.mergedShow,pattern:this.pattern,placeholder:this.localizedPlaceholder,selectedOption:this.selectedOption,selectedOptions:this.selectedOptions,multiple:this.multiple,renderTag:this.renderTag,renderLabel:this.renderLabel,filterable:this.filterable,clearable:this.clearable,disabled:this.mergedDisabled,size:this.mergedSize,theme:this.mergedTheme.peers.InternalSelection,labelField:this.labelField,valueField:this.valueField,themeOverrides:this.mergedTheme.peerOverrides.InternalSelection,loading:this.loading,focused:this.focused,onClick:this.handleTriggerClick,onDeleteOption:this.handleDeleteOption,onPatternInput:this.handlePatternInput,onClear:this.handleClear,onBlur:this.handleTriggerBlur,onFocus:this.handleTriggerFocus,onKeydown:this.handleKeydown,onPatternBlur:this.onTriggerInputBlur,onPatternFocus:this.onTriggerInputFocus,onResize:this.handleTriggerOrMenuResize,ignoreComposition:this.ignoreComposition},{arrow:()=>{var e,n;return[(n=(e=this.$slots).arrow)===null||n===void 0?void 0:n.call(e)]}})}),d(_n,{ref:"followerRef",show:this.mergedShow,to:this.adjustedTo,teleportDisabled:this.adjustedTo===ct.tdkey,containerClass:this.namespace,width:this.consistentMenuWidth?"target":void 0,minWidth:"target",placement:this.placement},{default:()=>d(kt,{name:"fade-in-scale-up-transition",appear:this.isMounted,onAfterLeave:this.handleMenuAfterLeave},{default:()=>{var e,n,o;return this.mergedShow||this.displayDirective==="show"?((e=this.onRender)===null||e===void 0||e.call(this),Bn(d(lo,Object.assign({},this.menuProps,{ref:"menuRef",onResize:this.handleTriggerOrMenuResize,inlineThemeDisabled:this.inlineThemeDisabled,virtualScroll:this.consistentMenuWidth&&this.virtualScroll,class:[`${this.mergedClsPrefix}-select-menu`,this.themeClass,(n=this.menuProps)===null||n===void 0?void 0:n.class],clsPrefix:this.mergedClsPrefix,focusable:!0,labelField:this.labelField,valueField:this.valueField,autoPending:!0,nodeProps:this.nodeProps,theme:this.mergedTheme.peers.InternalSelectMenu,themeOverrides:this.mergedTheme.peerOverrides.InternalSelectMenu,treeMate:this.treeMate,multiple:this.multiple,size:this.menuSize,renderOption:this.renderOption,renderLabel:this.renderLabel,value:this.mergedValue,style:[(o=this.menuProps)===null||o===void 0?void 0:o.style,this.cssVars],onToggle:this.handleToggle,onScroll:this.handleMenuScroll,onFocus:this.handleMenuFocus,onBlur:this.handleMenuBlur,onKeydown:this.handleMenuKeydown,onTabOut:this.handleMenuTabOut,onMousedown:this.handleMenuMousedown,show:this.mergedShow,showCheckmark:this.showCheckmark,resetMenuOnOptionsChange:this.resetMenuOnOptionsChange,scrollbarProps:this.scrollbarProps}),{empty:()=>{var i,l;return[(l=(i=this.$slots).empty)===null||l===void 0?void 0:l.call(i)]},header:()=>{var i,l;return[(l=(i=this.$slots).header)===null||l===void 0?void 0:l.call(i)]},action:()=>{var i,l;return[(l=(i=this.$slots).action)===null||l===void 0?void 0:l.call(i)]}}),this.displayDirective==="show"?[[$n,this.mergedShow],[wt,this.handleMenuClickOutside,void 0,{capture:!0}]]:[[wt,this.handleMenuClickOutside,void 0,{capture:!0}]])):null}})})]}))}});export{Yn as F,eo as N,Kn as V,wo as _,lo as a,co as c,Lt as e,Dt as i,rt as m,go as s};
