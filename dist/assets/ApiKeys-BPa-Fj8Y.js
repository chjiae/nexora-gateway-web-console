import{k as Q,ae as X,l as P,af as z,n as a,A as u,p as M,H as Z,C as v,d as F,i as c,R as ee,ag as oe,a7 as te,N as re,ah as ne,ai as se,aj as ae,ak as le,a0 as ie,O as ce,q as D,t as U,a1 as de,x as ue,y as O,r as $,al as pe,aa as x,am as me,ab as be,ac as V,c as fe,e as K,a as d,w as m,W as N,B as A,ad as ge,o as he,g as E,_ as ve,Y as Ce,h as ye}from"./index-CNKoLl3Y.js";import{a as _e}from"./Select-Ba0YjGsA.js";import{u as xe,_ as Ie}from"./use-message-BFY_oAvZ.js";import{_ as we}from"./DataTable-hxgGR4tK.js";import{_ as ke,a as Pe}from"./FormItem-CnbmSYGf.js";import"./Popover-P2OvhyUE.js";import"./get--L176CxE.js";import"./next-frame-once-C5Ksf8W7.js";import"./Suffix-BHTDfAS4.js";import"./Checkmark-N_VeJHPt.js";import"./Dropdown-B10hUnPA.js";import"./Icon-D7g92Z_M.js";import"./get-slot-Bk_rJcZu.js";function ze(n){const{lineHeight:o,borderRadius:b,fontWeightStrong:C,baseColor:s,dividerColor:f,actionColor:S,textColor1:g,textColor2:l,closeColorHover:p,closeColorPressed:I,closeIconColor:y,closeIconColorHover:k,closeIconColorPressed:i,infoColor:t,successColor:r,warningColor:e,errorColor:h,fontSize:T}=n;return Object.assign(Object.assign({},X),{fontSize:T,lineHeight:o,titleFontWeight:C,borderRadius:b,border:`1px solid ${f}`,color:S,titleTextColor:g,iconColor:l,contentTextColor:l,closeBorderRadius:b,closeColorHover:p,closeColorPressed:I,closeIconColor:y,closeIconColorHover:k,closeIconColorPressed:i,borderInfo:`1px solid ${P(s,z(t,{alpha:.25}))}`,colorInfo:P(s,z(t,{alpha:.08})),titleTextColorInfo:g,iconColorInfo:t,contentTextColorInfo:l,closeColorHoverInfo:p,closeColorPressedInfo:I,closeIconColorInfo:y,closeIconColorHoverInfo:k,closeIconColorPressedInfo:i,borderSuccess:`1px solid ${P(s,z(r,{alpha:.25}))}`,colorSuccess:P(s,z(r,{alpha:.08})),titleTextColorSuccess:g,iconColorSuccess:r,contentTextColorSuccess:l,closeColorHoverSuccess:p,closeColorPressedSuccess:I,closeIconColorSuccess:y,closeIconColorHoverSuccess:k,closeIconColorPressedSuccess:i,borderWarning:`1px solid ${P(s,z(e,{alpha:.33}))}`,colorWarning:P(s,z(e,{alpha:.08})),titleTextColorWarning:g,iconColorWarning:e,contentTextColorWarning:l,closeColorHoverWarning:p,closeColorPressedWarning:I,closeIconColorWarning:y,closeIconColorHoverWarning:k,closeIconColorPressedWarning:i,borderError:`1px solid ${P(s,z(h,{alpha:.25}))}`,colorError:P(s,z(h,{alpha:.08})),titleTextColorError:g,iconColorError:h,contentTextColorError:l,closeColorHoverError:p,closeColorPressedError:I,closeIconColorError:y,closeIconColorHoverError:k,closeIconColorPressedError:i})}const $e={common:Q,self:ze},Se=a("alert",`
 line-height: var(--n-line-height);
 border-radius: var(--n-border-radius);
 position: relative;
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-color);
 text-align: start;
 word-break: break-word;
`,[u("border",`
 border-radius: inherit;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 transition: border-color .3s var(--n-bezier);
 border: var(--n-border);
 pointer-events: none;
 `),M("closable",[a("alert-body",[u("title",`
 padding-right: 24px;
 `)])]),u("icon",{color:"var(--n-icon-color)"}),a("alert-body",{padding:"var(--n-padding)"},[u("title",{color:"var(--n-title-text-color)"}),u("content",{color:"var(--n-content-text-color)"})]),Z({originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.9)"}}),u("icon",`
 position: absolute;
 left: 0;
 top: 0;
 align-items: center;
 justify-content: center;
 display: flex;
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 margin: var(--n-icon-margin);
 `),u("close",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 right: 0;
 top: 0;
 margin: var(--n-close-margin);
 `),M("show-icon",[a("alert-body",{paddingLeft:"calc(var(--n-icon-margin-left) + var(--n-icon-size) + var(--n-icon-margin-right))"})]),M("right-adjust",[a("alert-body",{paddingRight:"calc(var(--n-close-size) + var(--n-padding) + 2px)"})]),a("alert-body",`
 border-radius: var(--n-border-radius);
 transition: border-color .3s var(--n-bezier);
 `,[u("title",`
 transition: color .3s var(--n-bezier);
 font-size: 16px;
 line-height: 19px;
 font-weight: var(--n-title-font-weight);
 `,[v("& +",[u("content",{marginTop:"9px"})])]),u("content",{transition:"color .3s var(--n-bezier)",fontSize:"var(--n-font-size)"})]),u("icon",{transition:"color .3s var(--n-bezier)"})]),Te=Object.assign(Object.assign({},U.props),{title:String,showIcon:{type:Boolean,default:!0},type:{type:String,default:"default"},bordered:{type:Boolean,default:!0},closable:Boolean,onClose:Function,onAfterLeave:Function,onAfterHide:Function}),Ae=F({name:"Alert",inheritAttrs:!1,props:Te,slots:Object,setup(n){const{mergedClsPrefixRef:o,mergedBorderedRef:b,inlineThemeDisabled:C,mergedRtlRef:s}=D(n),f=U("Alert","-alert",Se,$e,n,o),S=de("Alert",s,o),g=O(()=>{const{common:{cubicBezierEaseInOut:i},self:t}=f.value,{fontSize:r,borderRadius:e,titleFontWeight:h,lineHeight:T,iconSize:W,iconMargin:R,iconMarginRtl:H,closeIconSize:B,closeBorderRadius:j,closeSize:L,closeMargin:w,closeMarginRtl:G,padding:q}=t,{type:_}=n,{left:Y,right:J}=pe(R);return{"--n-bezier":i,"--n-color":t[x("color",_)],"--n-close-icon-size":B,"--n-close-border-radius":j,"--n-close-color-hover":t[x("closeColorHover",_)],"--n-close-color-pressed":t[x("closeColorPressed",_)],"--n-close-icon-color":t[x("closeIconColor",_)],"--n-close-icon-color-hover":t[x("closeIconColorHover",_)],"--n-close-icon-color-pressed":t[x("closeIconColorPressed",_)],"--n-icon-color":t[x("iconColor",_)],"--n-border":t[x("border",_)],"--n-title-text-color":t[x("titleTextColor",_)],"--n-content-text-color":t[x("contentTextColor",_)],"--n-line-height":T,"--n-border-radius":e,"--n-font-size":r,"--n-title-font-weight":h,"--n-icon-size":W,"--n-icon-margin":R,"--n-icon-margin-rtl":H,"--n-close-size":L,"--n-close-margin":w,"--n-close-margin-rtl":G,"--n-padding":q,"--n-icon-margin-left":Y,"--n-icon-margin-right":J}}),l=C?ue("alert",O(()=>n.type[0]),g,n):void 0,p=$(!0),I=()=>{const{onAfterLeave:i,onAfterHide:t}=n;i&&i(),t&&t()};return{rtlEnabled:S,mergedClsPrefix:o,mergedBordered:b,visible:p,handleCloseClick:()=>{var i;Promise.resolve((i=n.onClose)===null||i===void 0?void 0:i.call(n)).then(t=>{t!==!1&&(p.value=!1)})},handleAfterLeave:()=>{I()},mergedTheme:f,cssVars:C?void 0:g,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender}},render(){var n;return(n=this.onRender)===null||n===void 0||n.call(this),c(ce,{onAfterLeave:this.handleAfterLeave},{default:()=>{const{mergedClsPrefix:o,$slots:b}=this,C={class:[`${o}-alert`,this.themeClass,this.closable&&`${o}-alert--closable`,this.showIcon&&`${o}-alert--show-icon`,!this.title&&this.closable&&`${o}-alert--right-adjust`,this.rtlEnabled&&`${o}-alert--rtl`],style:this.cssVars,role:"alert"};return this.visible?c("div",Object.assign({},ee(this.$attrs,C)),this.closable&&c(oe,{clsPrefix:o,class:`${o}-alert__close`,onClick:this.handleCloseClick}),this.bordered&&c("div",{class:`${o}-alert__border`}),this.showIcon&&c("div",{class:`${o}-alert__icon`,"aria-hidden":"true"},te(b.icon,()=>[c(re,{clsPrefix:o},{default:()=>{switch(this.type){case"success":return c(le,null);case"info":return c(ae,null);case"warning":return c(se,null);case"error":return c(ne,null);default:return null}}})])),c("div",{class:[`${o}-alert-body`,this.mergedBordered&&`${o}-alert-body--bordered`]},ie(b.header,s=>{const f=s||this.title;return f?c("div",{class:`${o}-alert-body__title`},f):null}),b.default&&c("div",{class:`${o}-alert-body__content`},b))):null}})}}),Ee=a("input-group",`
 display: inline-flex;
 width: 100%;
 flex-wrap: nowrap;
 vertical-align: bottom;
`,[v(">",[a("input",[v("&:not(:last-child)",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),v("&:not(:first-child)",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 margin-left: -1px!important;
 `)]),a("button",[v("&:not(:last-child)",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `,[u("state-border, border",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `)]),v("&:not(:first-child)",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `,[u("state-border, border",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `)])]),v("*",[v("&:not(:last-child)",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `,[v(">",[a("input",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),a("base-selection",[a("base-selection-label",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),a("base-selection-tags",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `),u("box-shadow, border, state-border",`
 border-top-right-radius: 0!important;
 border-bottom-right-radius: 0!important;
 `)])])]),v("&:not(:first-child)",`
 margin-left: -1px!important;
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `,[v(">",[a("input",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `),a("base-selection",[a("base-selection-label",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `),a("base-selection-tags",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `),u("box-shadow, border, state-border",`
 border-top-left-radius: 0!important;
 border-bottom-left-radius: 0!important;
 `)])])])])])]),Re={},He=F({name:"InputGroup",props:Re,setup(n){const{mergedClsPrefixRef:o}=D(n);return me("-input-group",Ee,o),{mergedClsPrefix:o}},render(){const{mergedClsPrefix:n}=this;return c("div",{class:`${n}-input-group`},this.$slots)}}),Be={class:"flex items-center justify-between mb-6"},Ke={class:"mt-2 text-xs text-gray-400"},Je=F({__name:"ApiKeys",setup(n){const o=xe(),b=$([]),C=$(!1),s=$(!1),f=$(!1),S=$(!1),g=$(""),l=$(""),p=ye({keyName:""}),I=[{title:"Name",key:"keyName",width:200},{title:"Prefix",key:"keyPrefix",width:160},{title:"Status",key:"status",width:100,render:r=>c(_e,{type:r.status==="ACTIVE"?"success":"error"},()=>r.status)},{title:"Created",key:"createTime",width:180},{title:"Actions",key:"actions",width:120,render:r=>c(A,{size:"small",type:"error",secondary:!0,disabled:r.status!=="ACTIVE",onClick:()=>i(r.id)},()=>"Disable")}];be(()=>y());async function y(){var r;C.value=!0;try{const e=await V.get("/api/api-keys");b.value=((r=e.data.data)==null?void 0:r.records)||[]}finally{C.value=!1}}async function k(){var r,e;S.value=!0;try{const h=await V.post("/api/api-keys",{keyName:p.keyName});g.value=h.data.data.rawKey,l.value=h.data.data.prefix,s.value=!1,f.value=!0,p.keyName="",y()}catch(h){o.error(((e=(r=h.response)==null?void 0:r.data)==null?void 0:e.message)||"Failed to create key")}finally{S.value=!1}}async function i(r){try{await V.put(`/api/api-keys/${r}/disable`),o.success("Key disabled"),y()}catch{o.error("Failed to disable key")}}function t(){navigator.clipboard.writeText(g.value),o.success("Key copied to clipboard")}return(r,e)=>{const h=we,T=Ie,W=Pe,R=ke,H=ve,B=ge,j=Ae,L=He;return he(),fe("div",null,[K("div",Be,[e[6]||(e[6]=K("h2",{class:"text-xl font-semibold"},"API Keys",-1)),d(N(A),{type:"primary",onClick:e[0]||(e[0]=w=>s.value=!0)},{default:m(()=>[...e[5]||(e[5]=[E("Create Key",-1)])]),_:1})]),d(h,{columns:I,data:b.value,loading:C.value,pagination:{pageSize:20}},null,8,["data","loading"]),d(B,{show:s.value,"onUpdate:show":e[2]||(e[2]=w=>s.value=w),title:"Create API Key"},{default:m(()=>[d(H,{style:{width:"500px"},bordered:!1},{footer:m(()=>[d(N(A),{type:"primary",loading:S.value,onClick:k},{default:m(()=>[...e[7]||(e[7]=[E("Create",-1)])]),_:1},8,["loading"])]),default:m(()=>[d(R,{model:p,"label-placement":"top"},{default:m(()=>[d(W,{label:"Key Name"},{default:m(()=>[d(T,{value:p.keyName,"onUpdate:value":e[1]||(e[1]=w=>p.keyName=w),placeholder:"My API Key"},null,8,["value"])]),_:1})]),_:1},8,["model"])]),_:1})]),_:1},8,["show"]),d(B,{show:f.value,"onUpdate:show":e[4]||(e[4]=w=>f.value=w),title:"API Key Created","mask-closable":!1},{default:m(()=>[d(H,{style:{width:"540px"},bordered:!1},{footer:m(()=>[d(N(A),{onClick:e[3]||(e[3]=w=>f.value=!1)},{default:m(()=>[...e[10]||(e[10]=[E("Done",-1)])]),_:1})]),default:m(()=>[d(j,{type:"warning",class:"mb-4"},{default:m(()=>[...e[8]||(e[8]=[E(" Store this key securely. ",-1),K("strong",null,"It will not be shown again.",-1)])]),_:1}),d(L,null,{default:m(()=>[d(T,{value:g.value,readonly:""},null,8,["value"]),d(N(A),{type:"primary",onClick:t},{default:m(()=>[...e[9]||(e[9]=[E("Copy",-1)])]),_:1})]),_:1}),K("div",Ke," Prefix: "+Ce(l.value),1)]),_:1})]),_:1},8,["show"])])}}});export{Je as default};
