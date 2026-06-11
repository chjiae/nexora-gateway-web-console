import{d as B,i as c,j as Je,s as Qe,k as eo,l as we,m as Q,n as h,p as S,S as Te,q as ne,t as U,v as Ae,x as le,y as b,r as E,z as X,A as v,C as I,N as Me,D,E as F,F as re,G as Z,H as oo,I as W,J as ge,K as ue,L as to,M as ae,O as ro,V as no,P as Ie,Q as lo,R as io,T as ao,u as so,U as co,w as K,o as Se,a as O,e as J,W as Y,c as uo,X as vo,Y as Re,B as ho,Z as mo,$ as go,b as po}from"./index-CNKoLl3Y.js";import{N as se}from"./Icon-D7g92Z_M.js";import{C as fo,N as bo,_ as Ne}from"./Dropdown-B10hUnPA.js";import{f as ce,u as ve}from"./get--L176CxE.js";import{V as xo,u as yo,c as de}from"./Popover-P2OvhyUE.js";import"./next-frame-once-C5Ksf8W7.js";const Co=B({name:"ChevronDownFilled",render(){return c("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},c("path",{d:"M3.20041 5.73966C3.48226 5.43613 3.95681 5.41856 4.26034 5.70041L8 9.22652L11.7397 5.70041C12.0432 5.41856 12.5177 5.43613 12.7996 5.73966C13.0815 6.0432 13.0639 6.51775 12.7603 6.7996L8.51034 10.7996C8.22258 11.0668 7.77743 11.0668 7.48967 10.7996L3.23966 6.7996C2.93613 6.51775 2.91856 6.0432 3.20041 5.73966Z",fill:"currentColor"}))}});function zo(e){const{baseColor:o,textColor2:r,bodyColor:a,cardColor:i,dividerColor:l,actionColor:s,scrollbarColor:g,scrollbarColorHover:d,invertedColor:p}=e;return{textColor:r,textColorInverted:"#FFF",color:a,colorEmbedded:s,headerColor:i,headerColorInverted:p,footerColor:s,footerColorInverted:p,headerBorderColor:l,headerBorderColorInverted:p,footerBorderColor:l,footerBorderColorInverted:p,siderBorderColor:l,siderBorderColorInverted:p,siderColor:i,siderColorInverted:p,siderToggleButtonBorder:`1px solid ${l}`,siderToggleButtonColor:o,siderToggleButtonIconColor:r,siderToggleButtonIconColorInverted:r,siderToggleBarColor:we(a,g),siderToggleBarColorHover:we(a,d),__invertScrollbar:"true"}}const pe=Je({name:"Layout",common:eo,peers:{Scrollbar:Qe},self:zo}),He=Q("n-layout-sider"),fe={type:String,default:"static"},wo=h("layout",`
 color: var(--n-text-color);
 background-color: var(--n-color);
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 flex: auto;
 overflow: hidden;
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
`,[h("layout-scroll-container",`
 overflow-x: hidden;
 box-sizing: border-box;
 height: 100%;
 `),S("absolute-positioned",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)]),Io={embedded:Boolean,position:fe,nativeScrollbar:{type:Boolean,default:!0},scrollbarProps:Object,onScroll:Function,contentClass:String,contentStyle:{type:[String,Object],default:""},hasSider:Boolean,siderPlacement:{type:String,default:"left"}},Be=Q("n-layout");function Oe(e){return B({name:e?"LayoutContent":"Layout",props:Object.assign(Object.assign({},U.props),Io),setup(o){const r=E(null),a=E(null),{mergedClsPrefixRef:i,inlineThemeDisabled:l}=ne(o),s=U("Layout","-layout",wo,pe,o,i);function g(x,_){if(o.nativeScrollbar){const{value:A}=r;A&&(_===void 0?A.scrollTo(x):A.scrollTo(x,_))}else{const{value:A}=a;A&&A.scrollTo(x,_)}}X(Be,o);let d=0,p=0;const M=x=>{var _;const A=x.target;d=A.scrollLeft,p=A.scrollTop,(_=o.onScroll)===null||_===void 0||_.call(o,x)};Ae(()=>{if(o.nativeScrollbar){const x=r.value;x&&(x.scrollTop=p,x.scrollLeft=d)}});const C={display:"flex",flexWrap:"nowrap",width:"100%",flexDirection:"row"},u={scrollTo:g},R=b(()=>{const{common:{cubicBezierEaseInOut:x},self:_}=s.value;return{"--n-bezier":x,"--n-color":o.embedded?_.colorEmbedded:_.color,"--n-text-color":_.textColor}}),P=l?le("layout",b(()=>o.embedded?"e":""),R,o):void 0;return Object.assign({mergedClsPrefix:i,scrollableElRef:r,scrollbarInstRef:a,hasSiderStyle:C,mergedTheme:s,handleNativeElScroll:M,cssVars:l?void 0:R,themeClass:P==null?void 0:P.themeClass,onRender:P==null?void 0:P.onRender},u)},render(){var o;const{mergedClsPrefix:r,hasSider:a}=this;(o=this.onRender)===null||o===void 0||o.call(this);const i=a?this.hasSiderStyle:void 0,l=[this.themeClass,e&&`${r}-layout-content`,`${r}-layout`,`${r}-layout--${this.position}-positioned`];return c("div",{class:l,style:this.cssVars},this.nativeScrollbar?c("div",{ref:"scrollableElRef",class:[`${r}-layout-scroll-container`,this.contentClass],style:[this.contentStyle,i],onScroll:this.handleNativeElScroll},this.$slots):c(Te,Object.assign({},this.scrollbarProps,{onScroll:this.onScroll,ref:"scrollbarInstRef",theme:this.mergedTheme.peers.Scrollbar,themeOverrides:this.mergedTheme.peerOverrides.Scrollbar,contentClass:this.contentClass,contentStyle:[this.contentStyle,i]}),this.$slots))}})}const So=Oe(!1),Ro=Oe(!0),_o=h("layout-header",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 box-sizing: border-box;
 width: 100%;
 background-color: var(--n-color);
 color: var(--n-text-color);
`,[S("absolute-positioned",`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 `),S("bordered",`
 border-bottom: solid 1px var(--n-border-color);
 `)]),ko={position:fe,inverted:Boolean,bordered:{type:Boolean,default:!1}},Po=B({name:"LayoutHeader",props:Object.assign(Object.assign({},U.props),ko),setup(e){const{mergedClsPrefixRef:o,inlineThemeDisabled:r}=ne(e),a=U("Layout","-layout-header",_o,pe,e,o),i=b(()=>{const{common:{cubicBezierEaseInOut:s},self:g}=a.value,d={"--n-bezier":s};return e.inverted?(d["--n-color"]=g.headerColorInverted,d["--n-text-color"]=g.textColorInverted,d["--n-border-color"]=g.headerBorderColorInverted):(d["--n-color"]=g.headerColor,d["--n-text-color"]=g.textColor,d["--n-border-color"]=g.headerBorderColor),d}),l=r?le("layout-header",b(()=>e.inverted?"a":"b"),i,e):void 0;return{mergedClsPrefix:o,cssVars:r?void 0:i,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender}},render(){var e;const{mergedClsPrefix:o}=this;return(e=this.onRender)===null||e===void 0||e.call(this),c("div",{class:[`${o}-layout-header`,this.themeClass,this.position&&`${o}-layout-header--${this.position}-positioned`,this.bordered&&`${o}-layout-header--bordered`],style:this.cssVars},this.$slots)}}),To=h("layout-sider",`
 flex-shrink: 0;
 box-sizing: border-box;
 position: relative;
 z-index: 1;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier),
 min-width .3s var(--n-bezier),
 max-width .3s var(--n-bezier),
 transform .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 background-color: var(--n-color);
 display: flex;
 justify-content: flex-end;
`,[S("bordered",[v("border",`
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 width: 1px;
 background-color: var(--n-border-color);
 transition: background-color .3s var(--n-bezier);
 `)]),v("left-placement",[S("bordered",[v("border",`
 right: 0;
 `)])]),S("right-placement",`
 justify-content: flex-start;
 `,[S("bordered",[v("border",`
 left: 0;
 `)]),S("collapsed",[h("layout-toggle-button",[h("base-icon",`
 transform: rotate(180deg);
 `)]),h("layout-toggle-bar",[I("&:hover",[v("top",{transform:"rotate(-12deg) scale(1.15) translateY(-2px)"}),v("bottom",{transform:"rotate(12deg) scale(1.15) translateY(2px)"})])])]),h("layout-toggle-button",`
 left: 0;
 transform: translateX(-50%) translateY(-50%);
 `,[h("base-icon",`
 transform: rotate(0);
 `)]),h("layout-toggle-bar",`
 left: -28px;
 transform: rotate(180deg);
 `,[I("&:hover",[v("top",{transform:"rotate(12deg) scale(1.15) translateY(-2px)"}),v("bottom",{transform:"rotate(-12deg) scale(1.15) translateY(2px)"})])])]),S("collapsed",[h("layout-toggle-bar",[I("&:hover",[v("top",{transform:"rotate(-12deg) scale(1.15) translateY(-2px)"}),v("bottom",{transform:"rotate(12deg) scale(1.15) translateY(2px)"})])]),h("layout-toggle-button",[h("base-icon",`
 transform: rotate(0);
 `)])]),h("layout-toggle-button",`
 transition:
 color .3s var(--n-bezier),
 right .3s var(--n-bezier),
 left .3s var(--n-bezier),
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 cursor: pointer;
 width: 24px;
 height: 24px;
 position: absolute;
 top: 50%;
 right: 0;
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 font-size: 18px;
 color: var(--n-toggle-button-icon-color);
 border: var(--n-toggle-button-border);
 background-color: var(--n-toggle-button-color);
 box-shadow: 0 2px 4px 0px rgba(0, 0, 0, .06);
 transform: translateX(50%) translateY(-50%);
 z-index: 1;
 `,[h("base-icon",`
 transition: transform .3s var(--n-bezier);
 transform: rotate(180deg);
 `)]),h("layout-toggle-bar",`
 cursor: pointer;
 height: 72px;
 width: 32px;
 position: absolute;
 top: calc(50% - 36px);
 right: -28px;
 `,[v("top, bottom",`
 position: absolute;
 width: 4px;
 border-radius: 2px;
 height: 38px;
 left: 14px;
 transition: 
 background-color .3s var(--n-bezier),
 transform .3s var(--n-bezier);
 `),v("bottom",`
 position: absolute;
 top: 34px;
 `),I("&:hover",[v("top",{transform:"rotate(12deg) scale(1.15) translateY(-2px)"}),v("bottom",{transform:"rotate(-12deg) scale(1.15) translateY(2px)"})]),v("top, bottom",{backgroundColor:"var(--n-toggle-bar-color)"}),I("&:hover",[v("top, bottom",{backgroundColor:"var(--n-toggle-bar-color-hover)"})])]),v("border",`
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 width: 1px;
 transition: background-color .3s var(--n-bezier);
 `),h("layout-sider-scroll-container",`
 flex-grow: 1;
 flex-shrink: 0;
 box-sizing: border-box;
 height: 100%;
 opacity: 0;
 transition: opacity .3s var(--n-bezier);
 max-width: 100%;
 `),S("show-content",[h("layout-sider-scroll-container",{opacity:1})]),S("absolute-positioned",`
 position: absolute;
 left: 0;
 top: 0;
 bottom: 0;
 `)]),Ao=B({props:{clsPrefix:{type:String,required:!0},onClick:Function},render(){const{clsPrefix:e}=this;return c("div",{onClick:this.onClick,class:`${e}-layout-toggle-bar`},c("div",{class:`${e}-layout-toggle-bar__top`}),c("div",{class:`${e}-layout-toggle-bar__bottom`}))}}),Mo=B({name:"LayoutToggleButton",props:{clsPrefix:{type:String,required:!0},onClick:Function},render(){const{clsPrefix:e}=this;return c("div",{class:`${e}-layout-toggle-button`,onClick:this.onClick},c(Me,{clsPrefix:e},{default:()=>c(fo,null)}))}}),No={position:fe,bordered:Boolean,collapsedWidth:{type:Number,default:48},width:{type:[Number,String],default:272},contentClass:String,contentStyle:{type:[String,Object],default:""},collapseMode:{type:String,default:"transform"},collapsed:{type:Boolean,default:void 0},defaultCollapsed:Boolean,showCollapsedContent:{type:Boolean,default:!0},showTrigger:{type:[Boolean,String],default:!1},nativeScrollbar:{type:Boolean,default:!0},inverted:Boolean,scrollbarProps:Object,triggerClass:String,triggerStyle:[String,Object],collapsedTriggerClass:String,collapsedTriggerStyle:[String,Object],"onUpdate:collapsed":[Function,Array],onUpdateCollapsed:[Function,Array],onAfterEnter:Function,onAfterLeave:Function,onExpand:[Function,Array],onCollapse:[Function,Array],onScroll:Function},Ho=B({name:"LayoutSider",props:Object.assign(Object.assign({},U.props),No),setup(e){const o=D(Be),r=E(null),a=E(null),i=E(e.defaultCollapsed),l=ve(re(e,"collapsed"),i),s=b(()=>ce(l.value?e.collapsedWidth:e.width)),g=b(()=>e.collapseMode!=="transform"?{}:{minWidth:ce(e.width)}),d=b(()=>o?o.siderPlacement:"left");function p(k,z){if(e.nativeScrollbar){const{value:w}=r;w&&(z===void 0?w.scrollTo(k):w.scrollTo(k,z))}else{const{value:w}=a;w&&w.scrollTo(k,z)}}function M(){const{"onUpdate:collapsed":k,onUpdateCollapsed:z,onExpand:w,onCollapse:V}=e,{value:j}=l;z&&F(z,!j),k&&F(k,!j),i.value=!j,j?w&&F(w):V&&F(V)}let C=0,u=0;const R=k=>{var z;const w=k.target;C=w.scrollLeft,u=w.scrollTop,(z=e.onScroll)===null||z===void 0||z.call(e,k)};Ae(()=>{if(e.nativeScrollbar){const k=r.value;k&&(k.scrollTop=u,k.scrollLeft=C)}}),X(He,{collapsedRef:l,collapseModeRef:re(e,"collapseMode")});const{mergedClsPrefixRef:P,inlineThemeDisabled:x}=ne(e),_=U("Layout","-layout-sider",To,pe,e,P);function A(k){var z,w;k.propertyName==="max-width"&&(l.value?(z=e.onAfterLeave)===null||z===void 0||z.call(e):(w=e.onAfterEnter)===null||w===void 0||w.call(e))}const G={scrollTo:p},L=b(()=>{const{common:{cubicBezierEaseInOut:k},self:z}=_.value,{siderToggleButtonColor:w,siderToggleButtonBorder:V,siderToggleBarColor:j,siderToggleBarColorHover:ie}=z,H={"--n-bezier":k,"--n-toggle-button-color":w,"--n-toggle-button-border":V,"--n-toggle-bar-color":j,"--n-toggle-bar-color-hover":ie};return e.inverted?(H["--n-color"]=z.siderColorInverted,H["--n-text-color"]=z.textColorInverted,H["--n-border-color"]=z.siderBorderColorInverted,H["--n-toggle-button-icon-color"]=z.siderToggleButtonIconColorInverted,H.__invertScrollbar=z.__invertScrollbar):(H["--n-color"]=z.siderColor,H["--n-text-color"]=z.textColor,H["--n-border-color"]=z.siderBorderColor,H["--n-toggle-button-icon-color"]=z.siderToggleButtonIconColor),H}),N=x?le("layout-sider",b(()=>e.inverted?"a":"b"),L,e):void 0;return Object.assign({scrollableElRef:r,scrollbarInstRef:a,mergedClsPrefix:P,mergedTheme:_,styleMaxWidth:s,mergedCollapsed:l,scrollContainerStyle:g,siderPlacement:d,handleNativeElScroll:R,handleTransitionend:A,handleTriggerClick:M,inlineThemeDisabled:x,cssVars:L,themeClass:N==null?void 0:N.themeClass,onRender:N==null?void 0:N.onRender},G)},render(){var e;const{mergedClsPrefix:o,mergedCollapsed:r,showTrigger:a}=this;return(e=this.onRender)===null||e===void 0||e.call(this),c("aside",{class:[`${o}-layout-sider`,this.themeClass,`${o}-layout-sider--${this.position}-positioned`,`${o}-layout-sider--${this.siderPlacement}-placement`,this.bordered&&`${o}-layout-sider--bordered`,r&&`${o}-layout-sider--collapsed`,(!r||this.showCollapsedContent)&&`${o}-layout-sider--show-content`],onTransitionend:this.handleTransitionend,style:[this.inlineThemeDisabled?void 0:this.cssVars,{maxWidth:this.styleMaxWidth,width:ce(this.width)}]},this.nativeScrollbar?c("div",{class:[`${o}-layout-sider-scroll-container`,this.contentClass],onScroll:this.handleNativeElScroll,style:[this.scrollContainerStyle,{overflow:"auto"},this.contentStyle],ref:"scrollableElRef"},this.$slots):c(Te,Object.assign({},this.scrollbarProps,{onScroll:this.onScroll,ref:"scrollbarInstRef",style:this.scrollContainerStyle,contentStyle:this.contentStyle,contentClass:this.contentClass,theme:this.mergedTheme.peers.Scrollbar,themeOverrides:this.mergedTheme.peerOverrides.Scrollbar,builtinThemeOverrides:this.inverted&&this.cssVars.__invertScrollbar==="true"?{colorHover:"rgba(255, 255, 255, .4)",color:"rgba(255, 255, 255, .3)"}:void 0}),this.$slots),a?a==="bar"?c(Ao,{clsPrefix:o,class:r?this.collapsedTriggerClass:this.triggerClass,style:r?this.collapsedTriggerStyle:this.triggerStyle,onClick:this.handleTriggerClick}):c(Mo,{clsPrefix:o,class:r?this.collapsedTriggerClass:this.triggerClass,style:r?this.collapsedTriggerStyle:this.triggerStyle,onClick:this.handleTriggerClick}):null,this.bordered?c("div",{class:`${o}-layout-sider__border`}):null)}}),ee=Q("n-menu"),Ee=Q("n-submenu"),be=Q("n-menu-item-group"),_e=[I("&::before","background-color: var(--n-item-color-hover);"),v("arrow",`
 color: var(--n-arrow-color-hover);
 `),v("icon",`
 color: var(--n-item-icon-color-hover);
 `),h("menu-item-content-header",`
 color: var(--n-item-text-color-hover);
 `,[I("a",`
 color: var(--n-item-text-color-hover);
 `),v("extra",`
 color: var(--n-item-text-color-hover);
 `)])],ke=[v("icon",`
 color: var(--n-item-icon-color-hover-horizontal);
 `),h("menu-item-content-header",`
 color: var(--n-item-text-color-hover-horizontal);
 `,[I("a",`
 color: var(--n-item-text-color-hover-horizontal);
 `),v("extra",`
 color: var(--n-item-text-color-hover-horizontal);
 `)])],Bo=I([h("menu",`
 background-color: var(--n-color);
 color: var(--n-item-text-color);
 overflow: hidden;
 transition: background-color .3s var(--n-bezier);
 box-sizing: border-box;
 font-size: var(--n-font-size);
 padding-bottom: 6px;
 `,[S("horizontal",`
 max-width: 100%;
 width: 100%;
 display: flex;
 overflow: hidden;
 padding-bottom: 0;
 `,[h("submenu","margin: 0;"),h("menu-item","margin: 0;"),h("menu-item-content",`
 padding: 0 20px;
 border-bottom: 2px solid #0000;
 `,[I("&::before","display: none;"),S("selected","border-bottom: 2px solid var(--n-border-color-horizontal)")]),h("menu-item-content",[S("selected",[v("icon","color: var(--n-item-icon-color-active-horizontal);"),h("menu-item-content-header",`
 color: var(--n-item-text-color-active-horizontal);
 `,[I("a","color: var(--n-item-text-color-active-horizontal);"),v("extra","color: var(--n-item-text-color-active-horizontal);")])]),S("child-active",`
 border-bottom: 2px solid var(--n-border-color-horizontal);
 `,[h("menu-item-content-header",`
 color: var(--n-item-text-color-child-active-horizontal);
 `,[I("a",`
 color: var(--n-item-text-color-child-active-horizontal);
 `),v("extra",`
 color: var(--n-item-text-color-child-active-horizontal);
 `)]),v("icon",`
 color: var(--n-item-icon-color-child-active-horizontal);
 `)]),Z("disabled",[Z("selected, child-active",[I("&:focus-within",ke)]),S("selected",[q(null,[v("icon","color: var(--n-item-icon-color-active-hover-horizontal);"),h("menu-item-content-header",`
 color: var(--n-item-text-color-active-hover-horizontal);
 `,[I("a","color: var(--n-item-text-color-active-hover-horizontal);"),v("extra","color: var(--n-item-text-color-active-hover-horizontal);")])])]),S("child-active",[q(null,[v("icon","color: var(--n-item-icon-color-child-active-hover-horizontal);"),h("menu-item-content-header",`
 color: var(--n-item-text-color-child-active-hover-horizontal);
 `,[I("a","color: var(--n-item-text-color-child-active-hover-horizontal);"),v("extra","color: var(--n-item-text-color-child-active-hover-horizontal);")])])]),q("border-bottom: 2px solid var(--n-border-color-horizontal);",ke)]),h("menu-item-content-header",[I("a","color: var(--n-item-text-color-horizontal);")])])]),Z("responsive",[h("menu-item-content-header",`
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),S("collapsed",[h("menu-item-content",[S("selected",[I("&::before",`
 background-color: var(--n-item-color-active-collapsed) !important;
 `)]),h("menu-item-content-header","opacity: 0;"),v("arrow","opacity: 0;"),v("icon","color: var(--n-item-icon-color-collapsed);")])]),h("menu-item",`
 height: var(--n-item-height);
 margin-top: 6px;
 position: relative;
 `),h("menu-item-content",`
 box-sizing: border-box;
 line-height: 1.75;
 height: 100%;
 display: grid;
 grid-template-areas: "icon content arrow";
 grid-template-columns: auto 1fr auto;
 align-items: center;
 cursor: pointer;
 position: relative;
 padding-right: 18px;
 transition:
 background-color .3s var(--n-bezier),
 padding-left .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[I("> *","z-index: 1;"),I("&::before",`
 z-index: auto;
 content: "";
 background-color: #0000;
 position: absolute;
 left: 8px;
 right: 8px;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),S("disabled",`
 opacity: .45;
 cursor: not-allowed;
 `),S("collapsed",[v("arrow","transform: rotate(0);")]),S("selected",[I("&::before","background-color: var(--n-item-color-active);"),v("arrow","color: var(--n-arrow-color-active);"),v("icon","color: var(--n-item-icon-color-active);"),h("menu-item-content-header",`
 color: var(--n-item-text-color-active);
 `,[I("a","color: var(--n-item-text-color-active);"),v("extra","color: var(--n-item-text-color-active);")])]),S("child-active",[h("menu-item-content-header",`
 color: var(--n-item-text-color-child-active);
 `,[I("a",`
 color: var(--n-item-text-color-child-active);
 `),v("extra",`
 color: var(--n-item-text-color-child-active);
 `)]),v("arrow",`
 color: var(--n-arrow-color-child-active);
 `),v("icon",`
 color: var(--n-item-icon-color-child-active);
 `)]),Z("disabled",[Z("selected, child-active",[I("&:focus-within",_e)]),S("selected",[q(null,[v("arrow","color: var(--n-arrow-color-active-hover);"),v("icon","color: var(--n-item-icon-color-active-hover);"),h("menu-item-content-header",`
 color: var(--n-item-text-color-active-hover);
 `,[I("a","color: var(--n-item-text-color-active-hover);"),v("extra","color: var(--n-item-text-color-active-hover);")])])]),S("child-active",[q(null,[v("arrow","color: var(--n-arrow-color-child-active-hover);"),v("icon","color: var(--n-item-icon-color-child-active-hover);"),h("menu-item-content-header",`
 color: var(--n-item-text-color-child-active-hover);
 `,[I("a","color: var(--n-item-text-color-child-active-hover);"),v("extra","color: var(--n-item-text-color-child-active-hover);")])])]),S("selected",[q(null,[I("&::before","background-color: var(--n-item-color-active-hover);")])]),q(null,_e)]),v("icon",`
 grid-area: icon;
 color: var(--n-item-icon-color);
 transition:
 color .3s var(--n-bezier),
 font-size .3s var(--n-bezier),
 margin-right .3s var(--n-bezier);
 box-sizing: content-box;
 display: inline-flex;
 align-items: center;
 justify-content: center;
 `),v("arrow",`
 grid-area: arrow;
 font-size: 16px;
 color: var(--n-arrow-color);
 transform: rotate(180deg);
 opacity: 1;
 transition:
 color .3s var(--n-bezier),
 transform 0.2s var(--n-bezier),
 opacity 0.2s var(--n-bezier);
 `),h("menu-item-content-header",`
 grid-area: content;
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 opacity: 1;
 white-space: nowrap;
 color: var(--n-item-text-color);
 `,[I("a",`
 outline: none;
 text-decoration: none;
 transition: color .3s var(--n-bezier);
 color: var(--n-item-text-color);
 `,[I("&::before",`
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)]),v("extra",`
 font-size: .93em;
 color: var(--n-group-text-color);
 transition: color .3s var(--n-bezier);
 `)])]),h("submenu",`
 cursor: pointer;
 position: relative;
 margin-top: 6px;
 `,[h("menu-item-content",`
 height: var(--n-item-height);
 `),h("submenu-children",`
 overflow: hidden;
 padding: 0;
 `,[oo({duration:".2s"})])]),h("menu-item-group",[h("menu-item-group-title",`
 margin-top: 6px;
 color: var(--n-group-text-color);
 cursor: default;
 font-size: .93em;
 height: 36px;
 display: flex;
 align-items: center;
 transition:
 padding-left .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)])]),h("menu-tooltip",[I("a",`
 color: inherit;
 text-decoration: none;
 `)]),h("menu-divider",`
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-divider-color);
 height: 1px;
 margin: 6px 18px;
 `)]);function q(e,o){return[S("hover",e,o),I("&:hover",e,o)]}const $e=B({name:"MenuOptionContent",props:{collapsed:Boolean,disabled:Boolean,title:[String,Function],icon:Function,extra:[String,Function],showArrow:Boolean,childActive:Boolean,hover:Boolean,paddingLeft:Number,selected:Boolean,maxIconSize:{type:Number,required:!0},activeIconSize:{type:Number,required:!0},iconMarginRight:{type:Number,required:!0},clsPrefix:{type:String,required:!0},onClick:Function,tmNode:{type:Object,required:!0},isEllipsisPlaceholder:Boolean},setup(e){const{props:o}=D(ee);return{menuProps:o,style:b(()=>{const{paddingLeft:r}=e;return{paddingLeft:r&&`${r}px`}}),iconStyle:b(()=>{const{maxIconSize:r,activeIconSize:a,iconMarginRight:i}=e;return{width:`${r}px`,height:`${r}px`,fontSize:`${a}px`,marginRight:`${i}px`}})}},render(){const{clsPrefix:e,tmNode:o,menuProps:{renderIcon:r,renderLabel:a,renderExtra:i,expandIcon:l}}=this,s=r?r(o.rawNode):W(this.icon);return c("div",{onClick:g=>{var d;(d=this.onClick)===null||d===void 0||d.call(this,g)},role:"none",class:[`${e}-menu-item-content`,{[`${e}-menu-item-content--selected`]:this.selected,[`${e}-menu-item-content--collapsed`]:this.collapsed,[`${e}-menu-item-content--child-active`]:this.childActive,[`${e}-menu-item-content--disabled`]:this.disabled,[`${e}-menu-item-content--hover`]:this.hover}],style:this.style},s&&c("div",{class:`${e}-menu-item-content__icon`,style:this.iconStyle,role:"none"},[s]),c("div",{class:`${e}-menu-item-content-header`,role:"none"},this.isEllipsisPlaceholder?this.title:a?a(o.rawNode):W(this.title),this.extra||i?c("span",{class:`${e}-menu-item-content-header__extra`}," ",i?i(o.rawNode):W(this.extra)):null),this.showArrow?c(Me,{ariaHidden:!0,class:`${e}-menu-item-content__arrow`,clsPrefix:e},{default:()=>l?l(o.rawNode):c(Co,null)}):null)}}),te=8;function xe(e){const o=D(ee),{props:r,mergedCollapsedRef:a}=o,i=D(Ee,null),l=D(be,null),s=b(()=>r.mode==="horizontal"),g=b(()=>s.value?r.dropdownPlacement:"tmNodes"in e?"right-start":"right"),d=b(()=>{var u;return Math.max((u=r.collapsedIconSize)!==null&&u!==void 0?u:r.iconSize,r.iconSize)}),p=b(()=>{var u;return!s.value&&e.root&&a.value&&(u=r.collapsedIconSize)!==null&&u!==void 0?u:r.iconSize}),M=b(()=>{if(s.value)return;const{collapsedWidth:u,indent:R,rootIndent:P}=r,{root:x,isGroup:_}=e,A=P===void 0?R:P;return x?a.value?u/2-d.value/2:A:l&&typeof l.paddingLeftRef.value=="number"?R/2+l.paddingLeftRef.value:i&&typeof i.paddingLeftRef.value=="number"?(_?R/2:R)+i.paddingLeftRef.value:0}),C=b(()=>{const{collapsedWidth:u,indent:R,rootIndent:P}=r,{value:x}=d,{root:_}=e;return s.value||!_||!a.value?te:(P===void 0?R:P)+x+te-(u+x)/2});return{dropdownPlacement:g,activeIconSize:p,maxIconSize:d,paddingLeft:M,iconMarginRight:C,NMenu:o,NSubmenu:i,NMenuOptionGroup:l}}const ye={internalKey:{type:[String,Number],required:!0},root:Boolean,isGroup:Boolean,level:{type:Number,required:!0},title:[String,Function],extra:[String,Function]},Oo=B({name:"MenuDivider",setup(){const e=D(ee),{mergedClsPrefixRef:o,isHorizontalRef:r}=e;return()=>r.value?null:c("div",{class:`${o.value}-menu-divider`})}}),Fe=Object.assign(Object.assign({},ye),{tmNode:{type:Object,required:!0},disabled:Boolean,icon:Function,onClick:Function}),Eo=ge(Fe),$o=B({name:"MenuOption",props:Fe,setup(e){const o=xe(e),{NSubmenu:r,NMenu:a,NMenuOptionGroup:i}=o,{props:l,mergedClsPrefixRef:s,mergedCollapsedRef:g}=a,d=r?r.mergedDisabledRef:i?i.mergedDisabledRef:{value:!1},p=b(()=>d.value||e.disabled);function M(u){const{onClick:R}=e;R&&R(u)}function C(u){p.value||(a.doSelect(e.internalKey,e.tmNode.rawNode),M(u))}return{mergedClsPrefix:s,dropdownPlacement:o.dropdownPlacement,paddingLeft:o.paddingLeft,iconMarginRight:o.iconMarginRight,maxIconSize:o.maxIconSize,activeIconSize:o.activeIconSize,mergedTheme:a.mergedThemeRef,menuProps:l,dropdownEnabled:ue(()=>e.root&&g.value&&l.mode!=="horizontal"&&!p.value),selected:ue(()=>a.mergedValueRef.value===e.internalKey),mergedDisabled:p,handleClick:C}},render(){const{mergedClsPrefix:e,mergedTheme:o,tmNode:r,menuProps:{renderLabel:a,nodeProps:i}}=this,l=i==null?void 0:i(r.rawNode);return c("div",Object.assign({},l,{role:"menuitem",class:[`${e}-menu-item`,l==null?void 0:l.class]}),c(bo,{theme:o.peers.Tooltip,themeOverrides:o.peerOverrides.Tooltip,trigger:"hover",placement:this.dropdownPlacement,disabled:!this.dropdownEnabled||this.title===void 0,internalExtraClass:["menu-tooltip"]},{default:()=>a?a(r.rawNode):W(this.title),trigger:()=>c($e,{tmNode:r,clsPrefix:e,paddingLeft:this.paddingLeft,iconMarginRight:this.iconMarginRight,maxIconSize:this.maxIconSize,activeIconSize:this.activeIconSize,selected:this.selected,title:this.title,extra:this.extra,disabled:this.mergedDisabled,icon:this.icon,onClick:this.handleClick})}))}}),Le=Object.assign(Object.assign({},ye),{tmNode:{type:Object,required:!0},tmNodes:{type:Array,required:!0}}),Fo=ge(Le),Lo=B({name:"MenuOptionGroup",props:Le,setup(e){const o=xe(e),{NSubmenu:r}=o,a=b(()=>r!=null&&r.mergedDisabledRef.value?!0:e.tmNode.disabled);X(be,{paddingLeftRef:o.paddingLeft,mergedDisabledRef:a});const{mergedClsPrefixRef:i,props:l}=D(ee);return function(){const{value:s}=i,g=o.paddingLeft.value,{nodeProps:d}=l,p=d==null?void 0:d(e.tmNode.rawNode);return c("div",{class:`${s}-menu-item-group`,role:"group"},c("div",Object.assign({},p,{class:[`${s}-menu-item-group-title`,p==null?void 0:p.class],style:[(p==null?void 0:p.style)||"",g!==void 0?`padding-left: ${g}px;`:""]}),W(e.title),e.extra?c(to,null," ",W(e.extra)):null),c("div",null,e.tmNodes.map(M=>Ce(M,l))))}}});function he(e){return e.type==="divider"||e.type==="render"}function jo(e){return e.type==="divider"}function Ce(e,o){const{rawNode:r}=e,{show:a}=r;if(a===!1)return null;if(he(r))return jo(r)?c(Oo,Object.assign({key:e.key},r.props)):null;const{labelField:i}=o,{key:l,level:s,isGroup:g}=e,d=Object.assign(Object.assign({},r),{title:r.title||r[i],extra:r.titleExtra||r.extra,key:l,internalKey:l,level:s,root:s===0,isGroup:g});return e.children?e.isGroup?c(Lo,ae(d,Fo,{tmNode:e,tmNodes:e.children,key:l})):c(me,ae(d,Ko,{key:l,rawNodes:r[o.childrenField],tmNodes:e.children,tmNode:e})):c($o,ae(d,Eo,{key:l,tmNode:e}))}const je=Object.assign(Object.assign({},ye),{rawNodes:{type:Array,default:()=>[]},tmNodes:{type:Array,default:()=>[]},tmNode:{type:Object,required:!0},disabled:Boolean,icon:Function,onClick:Function,domId:String,virtualChildActive:{type:Boolean,default:void 0},isEllipsisPlaceholder:Boolean}),Ko=ge(je),me=B({name:"Submenu",props:je,setup(e){const o=xe(e),{NMenu:r,NSubmenu:a}=o,{props:i,mergedCollapsedRef:l,mergedThemeRef:s}=r,g=b(()=>{const{disabled:u}=e;return a!=null&&a.mergedDisabledRef.value||i.disabled?!0:u}),d=E(!1);X(Ee,{paddingLeftRef:o.paddingLeft,mergedDisabledRef:g}),X(be,null);function p(){const{onClick:u}=e;u&&u()}function M(){g.value||(l.value||r.toggleExpand(e.internalKey),p())}function C(u){d.value=u}return{menuProps:i,mergedTheme:s,doSelect:r.doSelect,inverted:r.invertedRef,isHorizontal:r.isHorizontalRef,mergedClsPrefix:r.mergedClsPrefixRef,maxIconSize:o.maxIconSize,activeIconSize:o.activeIconSize,iconMarginRight:o.iconMarginRight,dropdownPlacement:o.dropdownPlacement,dropdownShow:d,paddingLeft:o.paddingLeft,mergedDisabled:g,mergedValue:r.mergedValueRef,childActive:ue(()=>{var u;return(u=e.virtualChildActive)!==null&&u!==void 0?u:r.activePathRef.value.includes(e.internalKey)}),collapsed:b(()=>i.mode==="horizontal"?!1:l.value?!0:!r.mergedExpandedKeysRef.value.includes(e.internalKey)),dropdownEnabled:b(()=>!g.value&&(i.mode==="horizontal"||l.value)),handlePopoverShowChange:C,handleClick:M}},render(){var e;const{mergedClsPrefix:o,menuProps:{renderIcon:r,renderLabel:a}}=this,i=()=>{const{isHorizontal:s,paddingLeft:g,collapsed:d,mergedDisabled:p,maxIconSize:M,activeIconSize:C,title:u,childActive:R,icon:P,handleClick:x,menuProps:{nodeProps:_},dropdownShow:A,iconMarginRight:G,tmNode:L,mergedClsPrefix:N,isEllipsisPlaceholder:k,extra:z}=this,w=_==null?void 0:_(L.rawNode);return c("div",Object.assign({},w,{class:[`${N}-menu-item`,w==null?void 0:w.class],role:"menuitem"}),c($e,{tmNode:L,paddingLeft:g,collapsed:d,disabled:p,iconMarginRight:G,maxIconSize:M,activeIconSize:C,title:u,extra:z,showArrow:!s,childActive:R,clsPrefix:N,icon:P,hover:A,onClick:x,isEllipsisPlaceholder:k}))},l=()=>c(ro,null,{default:()=>{const{tmNodes:s,collapsed:g}=this;return g?null:c("div",{class:`${o}-submenu-children`,role:"menu"},s.map(d=>Ce(d,this.menuProps)))}});return this.root?c(Ne,Object.assign({size:"large",trigger:"hover"},(e=this.menuProps)===null||e===void 0?void 0:e.dropdownProps,{themeOverrides:this.mergedTheme.peerOverrides.Dropdown,theme:this.mergedTheme.peers.Dropdown,builtinThemeOverrides:{fontSizeLarge:"14px",optionIconSizeLarge:"18px"},value:this.mergedValue,disabled:!this.dropdownEnabled,placement:this.dropdownPlacement,keyField:this.menuProps.keyField,labelField:this.menuProps.labelField,childrenField:this.menuProps.childrenField,onUpdateShow:this.handlePopoverShowChange,options:this.rawNodes,onSelect:this.doSelect,inverted:this.inverted,renderIcon:r,renderLabel:a}),{default:()=>c("div",{class:`${o}-submenu`,role:"menu","aria-expanded":!this.collapsed,id:this.domId},i(),this.isHorizontal?null:l())}):c("div",{class:`${o}-submenu`,role:"menu","aria-expanded":!this.collapsed,id:this.domId},i(),l())}}),Vo=Object.assign(Object.assign({},U.props),{options:{type:Array,default:()=>[]},collapsed:{type:Boolean,default:void 0},collapsedWidth:{type:Number,default:48},iconSize:{type:Number,default:20},collapsedIconSize:{type:Number,default:24},rootIndent:Number,indent:{type:Number,default:32},labelField:{type:String,default:"label"},keyField:{type:String,default:"key"},childrenField:{type:String,default:"children"},disabledField:{type:String,default:"disabled"},defaultExpandAll:Boolean,defaultExpandedKeys:Array,expandedKeys:Array,value:[String,Number],defaultValue:{type:[String,Number],default:null},mode:{type:String,default:"vertical"},watchProps:{type:Array,default:void 0},disabled:Boolean,show:{type:Boolean,default:!0},inverted:Boolean,"onUpdate:expandedKeys":[Function,Array],onUpdateExpandedKeys:[Function,Array],onUpdateValue:[Function,Array],"onUpdate:value":[Function,Array],expandIcon:Function,renderIcon:Function,renderLabel:Function,renderExtra:Function,dropdownProps:Object,accordion:Boolean,nodeProps:Function,dropdownPlacement:{type:String,default:"bottom"},responsive:Boolean,items:Array,onOpenNamesChange:[Function,Array],onSelect:[Function,Array],onExpandedNamesChange:[Function,Array],expandedNames:Array,defaultExpandedNames:Array}),Do=B({name:"Menu",inheritAttrs:!1,props:Vo,setup(e){const{mergedClsPrefixRef:o,inlineThemeDisabled:r}=ne(e),a=U("Menu","-menu",Bo,ao,e,o),i=D(He,null),l=b(()=>{var m;const{collapsed:y}=e;if(y!==void 0)return y;if(i){const{collapseModeRef:t,collapsedRef:f}=i;if(t.value==="width")return(m=f.value)!==null&&m!==void 0?m:!1}return!1}),s=b(()=>{const{keyField:m,childrenField:y,disabledField:t}=e;return de(e.items||e.options,{getIgnored(f){return he(f)},getChildren(f){return f[y]},getDisabled(f){return f[t]},getKey(f){var T;return(T=f[m])!==null&&T!==void 0?T:f.name}})}),g=b(()=>new Set(s.value.treeNodes.map(m=>m.key))),{watchProps:d}=e,p=E(null);d!=null&&d.includes("defaultValue")?Ie(()=>{p.value=e.defaultValue}):p.value=e.defaultValue;const M=re(e,"value"),C=ve(M,p),u=E([]),R=()=>{u.value=e.defaultExpandAll?s.value.getNonLeafKeys():e.defaultExpandedNames||e.defaultExpandedKeys||s.value.getPath(C.value,{includeSelf:!1}).keyPath};d!=null&&d.includes("defaultExpandedKeys")?Ie(R):R();const P=yo(e,["expandedNames","expandedKeys"]),x=ve(P,u),_=b(()=>s.value.treeNodes),A=b(()=>s.value.getPath(C.value).keyPath);X(ee,{props:e,mergedCollapsedRef:l,mergedThemeRef:a,mergedValueRef:C,mergedExpandedKeysRef:x,activePathRef:A,mergedClsPrefixRef:o,isHorizontalRef:b(()=>e.mode==="horizontal"),invertedRef:re(e,"inverted"),doSelect:G,toggleExpand:N});function G(m,y){const{"onUpdate:value":t,onUpdateValue:f,onSelect:T}=e;f&&F(f,m,y),t&&F(t,m,y),T&&F(T,m,y),p.value=m}function L(m){const{"onUpdate:expandedKeys":y,onUpdateExpandedKeys:t,onExpandedNamesChange:f,onOpenNamesChange:T}=e;y&&F(y,m),t&&F(t,m),f&&F(f,m),T&&F(T,m),u.value=m}function N(m){const y=Array.from(x.value),t=y.findIndex(f=>f===m);if(~t)y.splice(t,1);else{if(e.accordion&&g.value.has(m)){const f=y.findIndex(T=>g.value.has(T));f>-1&&y.splice(f,1)}y.push(m)}L(y)}const k=m=>{const y=s.value.getPath(m??C.value,{includeSelf:!1}).keyPath;if(!y.length)return;const t=Array.from(x.value),f=new Set([...t,...y]);e.accordion&&g.value.forEach(T=>{f.has(T)&&!y.includes(T)&&f.delete(T)}),L(Array.from(f))},z=b(()=>{const{inverted:m}=e,{common:{cubicBezierEaseInOut:y},self:t}=a.value,{borderRadius:f,borderColorHorizontal:T,fontSize:We,itemHeight:Xe,dividerColor:Ze}=t,n={"--n-divider-color":Ze,"--n-bezier":y,"--n-font-size":We,"--n-border-color-horizontal":T,"--n-border-radius":f,"--n-item-height":Xe};return m?(n["--n-group-text-color"]=t.groupTextColorInverted,n["--n-color"]=t.colorInverted,n["--n-item-text-color"]=t.itemTextColorInverted,n["--n-item-text-color-hover"]=t.itemTextColorHoverInverted,n["--n-item-text-color-active"]=t.itemTextColorActiveInverted,n["--n-item-text-color-child-active"]=t.itemTextColorChildActiveInverted,n["--n-item-text-color-child-active-hover"]=t.itemTextColorChildActiveInverted,n["--n-item-text-color-active-hover"]=t.itemTextColorActiveHoverInverted,n["--n-item-icon-color"]=t.itemIconColorInverted,n["--n-item-icon-color-hover"]=t.itemIconColorHoverInverted,n["--n-item-icon-color-active"]=t.itemIconColorActiveInverted,n["--n-item-icon-color-active-hover"]=t.itemIconColorActiveHoverInverted,n["--n-item-icon-color-child-active"]=t.itemIconColorChildActiveInverted,n["--n-item-icon-color-child-active-hover"]=t.itemIconColorChildActiveHoverInverted,n["--n-item-icon-color-collapsed"]=t.itemIconColorCollapsedInverted,n["--n-item-text-color-horizontal"]=t.itemTextColorHorizontalInverted,n["--n-item-text-color-hover-horizontal"]=t.itemTextColorHoverHorizontalInverted,n["--n-item-text-color-active-horizontal"]=t.itemTextColorActiveHorizontalInverted,n["--n-item-text-color-child-active-horizontal"]=t.itemTextColorChildActiveHorizontalInverted,n["--n-item-text-color-child-active-hover-horizontal"]=t.itemTextColorChildActiveHoverHorizontalInverted,n["--n-item-text-color-active-hover-horizontal"]=t.itemTextColorActiveHoverHorizontalInverted,n["--n-item-icon-color-horizontal"]=t.itemIconColorHorizontalInverted,n["--n-item-icon-color-hover-horizontal"]=t.itemIconColorHoverHorizontalInverted,n["--n-item-icon-color-active-horizontal"]=t.itemIconColorActiveHorizontalInverted,n["--n-item-icon-color-active-hover-horizontal"]=t.itemIconColorActiveHoverHorizontalInverted,n["--n-item-icon-color-child-active-horizontal"]=t.itemIconColorChildActiveHorizontalInverted,n["--n-item-icon-color-child-active-hover-horizontal"]=t.itemIconColorChildActiveHoverHorizontalInverted,n["--n-arrow-color"]=t.arrowColorInverted,n["--n-arrow-color-hover"]=t.arrowColorHoverInverted,n["--n-arrow-color-active"]=t.arrowColorActiveInverted,n["--n-arrow-color-active-hover"]=t.arrowColorActiveHoverInverted,n["--n-arrow-color-child-active"]=t.arrowColorChildActiveInverted,n["--n-arrow-color-child-active-hover"]=t.arrowColorChildActiveHoverInverted,n["--n-item-color-hover"]=t.itemColorHoverInverted,n["--n-item-color-active"]=t.itemColorActiveInverted,n["--n-item-color-active-hover"]=t.itemColorActiveHoverInverted,n["--n-item-color-active-collapsed"]=t.itemColorActiveCollapsedInverted):(n["--n-group-text-color"]=t.groupTextColor,n["--n-color"]=t.color,n["--n-item-text-color"]=t.itemTextColor,n["--n-item-text-color-hover"]=t.itemTextColorHover,n["--n-item-text-color-active"]=t.itemTextColorActive,n["--n-item-text-color-child-active"]=t.itemTextColorChildActive,n["--n-item-text-color-child-active-hover"]=t.itemTextColorChildActiveHover,n["--n-item-text-color-active-hover"]=t.itemTextColorActiveHover,n["--n-item-icon-color"]=t.itemIconColor,n["--n-item-icon-color-hover"]=t.itemIconColorHover,n["--n-item-icon-color-active"]=t.itemIconColorActive,n["--n-item-icon-color-active-hover"]=t.itemIconColorActiveHover,n["--n-item-icon-color-child-active"]=t.itemIconColorChildActive,n["--n-item-icon-color-child-active-hover"]=t.itemIconColorChildActiveHover,n["--n-item-icon-color-collapsed"]=t.itemIconColorCollapsed,n["--n-item-text-color-horizontal"]=t.itemTextColorHorizontal,n["--n-item-text-color-hover-horizontal"]=t.itemTextColorHoverHorizontal,n["--n-item-text-color-active-horizontal"]=t.itemTextColorActiveHorizontal,n["--n-item-text-color-child-active-horizontal"]=t.itemTextColorChildActiveHorizontal,n["--n-item-text-color-child-active-hover-horizontal"]=t.itemTextColorChildActiveHoverHorizontal,n["--n-item-text-color-active-hover-horizontal"]=t.itemTextColorActiveHoverHorizontal,n["--n-item-icon-color-horizontal"]=t.itemIconColorHorizontal,n["--n-item-icon-color-hover-horizontal"]=t.itemIconColorHoverHorizontal,n["--n-item-icon-color-active-horizontal"]=t.itemIconColorActiveHorizontal,n["--n-item-icon-color-active-hover-horizontal"]=t.itemIconColorActiveHoverHorizontal,n["--n-item-icon-color-child-active-horizontal"]=t.itemIconColorChildActiveHorizontal,n["--n-item-icon-color-child-active-hover-horizontal"]=t.itemIconColorChildActiveHoverHorizontal,n["--n-arrow-color"]=t.arrowColor,n["--n-arrow-color-hover"]=t.arrowColorHover,n["--n-arrow-color-active"]=t.arrowColorActive,n["--n-arrow-color-active-hover"]=t.arrowColorActiveHover,n["--n-arrow-color-child-active"]=t.arrowColorChildActive,n["--n-arrow-color-child-active-hover"]=t.arrowColorChildActiveHover,n["--n-item-color-hover"]=t.itemColorHover,n["--n-item-color-active"]=t.itemColorActive,n["--n-item-color-active-hover"]=t.itemColorActiveHover,n["--n-item-color-active-collapsed"]=t.itemColorActiveCollapsed),n}),w=r?le("menu",b(()=>e.inverted?"a":"b"),z,e):void 0,V=lo(),j=E(null),ie=E(null);let H=!0;const ze=()=>{var m;H?H=!1:(m=j.value)===null||m===void 0||m.sync({showAllItemsBeforeCalculate:!0})};function Ke(){return document.getElementById(V)}const oe=E(-1);function Ve(m){oe.value=e.options.length-m}function De(m){m||(oe.value=-1)}const Ue=b(()=>{const m=oe.value;return{children:m===-1?[]:e.options.slice(m)}}),Ge=b(()=>{const{childrenField:m,disabledField:y,keyField:t}=e;return de([Ue.value],{getIgnored(f){return he(f)},getChildren(f){return f[m]},getDisabled(f){return f[y]},getKey(f){var T;return(T=f[t])!==null&&T!==void 0?T:f.name}})}),qe=b(()=>de([{}]).treeNodes[0]);function Ye(){var m;if(oe.value===-1)return c(me,{root:!0,level:0,key:"__ellpisisGroupPlaceholder__",internalKey:"__ellpisisGroupPlaceholder__",title:"···",tmNode:qe.value,domId:V,isEllipsisPlaceholder:!0});const y=Ge.value.treeNodes[0],t=A.value,f=!!(!((m=y.children)===null||m===void 0)&&m.some(T=>t.includes(T.key)));return c(me,{level:0,root:!0,key:"__ellpisisGroup__",internalKey:"__ellpisisGroup__",title:"···",virtualChildActive:f,tmNode:y,domId:V,rawNodes:y.rawNode.children||[],tmNodes:y.children||[],isEllipsisPlaceholder:!0})}return{mergedClsPrefix:o,controlledExpandedKeys:P,uncontrolledExpanededKeys:u,mergedExpandedKeys:x,uncontrolledValue:p,mergedValue:C,activePath:A,tmNodes:_,mergedTheme:a,mergedCollapsed:l,cssVars:r?void 0:z,themeClass:w==null?void 0:w.themeClass,overflowRef:j,counterRef:ie,updateCounter:()=>{},onResize:ze,onUpdateOverflow:De,onUpdateCount:Ve,renderCounter:Ye,getCounter:Ke,onRender:w==null?void 0:w.onRender,showOption:k,deriveResponsiveState:ze}},render(){const{mergedClsPrefix:e,mode:o,themeClass:r,onRender:a}=this;a==null||a();const i=()=>this.tmNodes.map(d=>Ce(d,this.$props)),s=o==="horizontal"&&this.responsive,g=()=>c("div",io(this.$attrs,{role:o==="horizontal"?"menubar":"menu",class:[`${e}-menu`,r,`${e}-menu--${o}`,s&&`${e}-menu--responsive`,this.mergedCollapsed&&`${e}-menu--collapsed`],style:this.cssVars}),s?c(xo,{ref:"overflowRef",onUpdateOverflow:this.onUpdateOverflow,getCounter:this.getCounter,onUpdateCount:this.onUpdateCount,updateCounter:this.updateCounter,style:{width:"100%",display:"flex",overflow:"hidden"}},{default:i,counter:this.renderCounter}):i());return s?c(no,{onResize:this.onResize},{default:g}):g()}});/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pe={outline:{xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},filled:{xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"}};/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=(e,o,r,a)=>({color:i="currentColor",size:l=24,stroke:s=2,title:g,class:d,...p},{attrs:M,slots:C})=>{let u=[...a.map(R=>c(...R)),...C.default?[C.default()]:[]];return g&&(u=[c("title",g),...u]),c("svg",{...Pe[e],width:l,height:l,...M,class:["tabler-icon",`tabler-icon-${o}`],...e==="filled"?{fill:i}:{"stroke-width":s??Pe[e]["stroke-width"],stroke:i},...p},u)};/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uo=$("outline","activity","Activity",[["path",{d:"M3 12h4l3 8l4 -16l3 8h4",key:"svg-0"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Go=$("outline","building","Building",[["path",{d:"M3 21l18 0",key:"svg-0"}],["path",{d:"M9 8l1 0",key:"svg-1"}],["path",{d:"M9 12l1 0",key:"svg-2"}],["path",{d:"M9 16l1 0",key:"svg-3"}],["path",{d:"M14 8l1 0",key:"svg-4"}],["path",{d:"M14 12l1 0",key:"svg-5"}],["path",{d:"M14 16l1 0",key:"svg-6"}],["path",{d:"M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16",key:"svg-7"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var qo=$("outline","chevron-down","ChevronDown",[["path",{d:"M6 9l6 6l6 -6",key:"svg-0"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yo=$("outline","code","Code",[["path",{d:"M7 8l-4 4l4 4",key:"svg-0"}],["path",{d:"M17 8l4 4l-4 4",key:"svg-1"}],["path",{d:"M14 4l-4 16",key:"svg-2"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wo=$("outline","flask","Flask",[["path",{d:"M9 3l6 0",key:"svg-0"}],["path",{d:"M10 9l4 0",key:"svg-1"}],["path",{d:"M10 3v6l-4 11a.7 .7 0 0 0 .5 1h11a.7 .7 0 0 0 .5 -1l-4 -11v-6",key:"svg-2"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xo=$("outline","key","Key",[["path",{d:"M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0",key:"svg-0"}],["path",{d:"M15 9h.01",key:"svg-1"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zo=$("outline","layout-dashboard","LayoutDashboard",[["path",{d:"M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1",key:"svg-0"}],["path",{d:"M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1",key:"svg-1"}],["path",{d:"M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1",key:"svg-2"}],["path",{d:"M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1",key:"svg-3"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jo=$("outline","logout","Logout",[["path",{d:"M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2",key:"svg-0"}],["path",{d:"M9 12h12l-3 -3",key:"svg-1"}],["path",{d:"M18 15l3 -3",key:"svg-2"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qo=$("outline","message-circle","MessageCircle",[["path",{d:"M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1",key:"svg-0"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var et=$("outline","plug-connected","PlugConnected",[["path",{d:"M7 12l5 5l-1.5 1.5a3.536 3.536 0 1 1 -5 -5l1.5 -1.5",key:"svg-0"}],["path",{d:"M17 12l-5 -5l1.5 -1.5a3.536 3.536 0 1 1 5 5l-1.5 1.5",key:"svg-1"}],["path",{d:"M3 21l2.5 -2.5",key:"svg-2"}],["path",{d:"M18.5 5.5l2.5 -2.5",key:"svg-3"}],["path",{d:"M10 11l-2 2",key:"svg-4"}],["path",{d:"M13 14l-2 2",key:"svg-5"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var ot=$("outline","route","Route",[["path",{d:"M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-0"}],["path",{d:"M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4",key:"svg-1"}],["path",{d:"M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5",key:"svg-2"}]]);/**
 * @license @tabler/icons-vue v3.44.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */var tt=$("outline","server","Server",[["path",{d:"M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3",key:"svg-0"}],["path",{d:"M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2",key:"svg-1"}],["path",{d:"M7 8l0 .01",key:"svg-2"}],["path",{d:"M7 16l0 .01",key:"svg-3"}]]);const rt={class:"flex items-center gap-2 px-4 py-4"},nt={key:0,class:"text-base font-semibold whitespace-nowrap"},lt={class:"flex items-center gap-2"},it={class:"text-sm text-gray-400"},at={class:"flex items-center gap-3"},st={class:"text-sm"},gt=B({__name:"MainLayout",setup(e){const o=po(),r=mo(),a=so(),i=E(!1),l=b(()=>r.path);function s(C){return()=>c(se,null,{default:()=>c(C)})}const g=b(()=>{var C,u,R,P;return[{label:"Overview",key:"/dashboard",icon:s(Zo)},{label:"Chat",key:"/chat",icon:s(Qo)},{label:"Playground",key:"/playground",icon:s(Yo)},{label:"Endpoint Test",key:"/endpoint-test",icon:s(Wo)},{label:"API Keys",key:"/api-keys",icon:s(Xo)},...(u=(C=a.user)==null?void 0:C.roles)!=null&&u.some(x=>x.includes("PLATFORM")||x.includes("TENANT"))?[{label:"Providers",key:"/providers",icon:s(tt)},{label:"Endpoints",key:"/endpoints",icon:s(et)},{label:"Model Routes",key:"/routes",icon:s(ot)}]:[],...(P=(R=a.user)==null?void 0:R.roles)!=null&&P.some(x=>x.includes("PLATFORM_SUPER"))?[{label:"Tenants",key:"/tenants",icon:s(Go)}]:[]]}),d=[{label:"Logout",key:"logout",icon:s(Jo)}];function p(C){o.push(C)}function M(C){C==="logout"&&(a.logout(),o.push("/login"))}return(C,u)=>{const R=Do,P=Ho,x=ho,_=Ne,A=Po,G=go("router-view"),L=Ro,N=So;return Se(),co(N,{"has-sider":"",class:"h-screen"},{default:K(()=>[O(P,{bordered:"","collapse-mode":"width","collapsed-width":64,width:240,collapsed:i.value,"show-trigger":"",onCollapse:u[0]||(u[0]=k=>i.value=!0),onExpand:u[1]||(u[1]=k=>i.value=!1)},{default:K(()=>[J("div",rt,[O(Y(se),{size:"24",color:"#6366f1"},{default:K(()=>[O(Y(Uo))]),_:1}),i.value?vo("",!0):(Se(),uo("span",nt," Nexora Gateway "))]),O(R,{collapsed:i.value,value:l.value,options:g.value,"onUpdate:value":p},null,8,["collapsed","value","options"])]),_:1},8,["collapsed"]),O(N,null,{default:K(()=>[O(A,{bordered:"",class:"h-14 flex items-center justify-between px-6"},{default:K(()=>[J("div",lt,[J("span",it,Re(Y(r).meta.title||""),1)]),J("div",at,[O(_,{options:d,onSelect:M},{default:K(()=>[O(x,{text:""},{default:K(()=>{var k;return[J("span",st,Re(((k=Y(a).user)==null?void 0:k.username)||"User"),1),O(Y(se),{size:"18",class:"ml-1"},{default:K(()=>[O(Y(qo))]),_:1})]}),_:1})]),_:1})])]),_:1}),O(L,{class:"p-6"},{default:K(()=>[O(G)]),_:1})]),_:1})]),_:1})}}});export{gt as default};
