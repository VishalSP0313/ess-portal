import{b as $r}from"./chunk-SCPW5L52.js";import{f as zr,g as Gt,h as Br,j as Bi}from"./chunk-6BYJ4OLG.js";import{D as qe,E as xr,F as kr,G as Cr,J as Sr,K as Rr,N as Mr,O as Ir,P as Dr,Q as Er,S as Ar,T as Ge,U as Tr,V as Or,X as Qe,a as ar,b as fe,d as sr,e as cr,h as lr,i as dr,j as mr,k as hr,m as ur,o as pr,q as fr,r as vr,s as _r,t as br,v as yr}from"./chunk-OYOOBKU6.js";import{a as Dt,b as ve,f as V}from"./chunk-GTXCIVHX.js";import{A as Fr,B as We,C as Ze,b as Xn,c as He,e as Ve,h as Jn,j as tr,k as er,l as ir,m as nr,n as rr,o as or,q as gr,t as wr,u as Et,v as Lr,w as Nr,x as Pr,y as Ur,z as jr}from"./chunk-R4UHNKMR.js";import{$ as Fe,$a as zn,A as Ai,B as Ti,Bb as pe,C as Dn,Ca as Un,D as Ct,E as Oi,Fb as tt,G as En,Gb as dt,H as St,Hb as et,I as Li,Ib as w,Jb as _t,Kb as ge,Lb as E,Mb as A,N as ce,O as st,P as U,Pa as jn,Qa as D,R as B,Rb as Be,S,Sb as P,T as An,Tb as Gn,Ua as Pi,Ub as b,V as C,Va as he,Vb as Qn,W as pt,Wb as Fi,X as Tn,Xa as Fn,Y as x,Ya as ue,Z as Pt,Za as $,_ as l,_a as Ui,a as h,ac as Mt,b as F,ba as Rt,bb as Bn,ca as Y,cb as ji,d as Pe,da as le,db as R,e as kn,ea as de,eb as vt,ec as Wn,f as Cn,fb as N,gc as M,h as O,ha as gt,hb as ct,hc as zi,i as W,ia as Ut,ib as jt,ic as Zn,ja as Ni,jb as $n,jc as Kn,ka as On,kc as Yn,l as Z,la as rt,lb as Hn,m as K,ma as ft,mb as Vn,n as v,nb as qn,nc as It,o as Sn,oa as ze,ob as lt,p as Ei,pa as y,pb as Vt,q as Rn,qa as Ln,qb as qt,qc as $e,r as I,rb as H,s as Mn,sb as f,t as kt,ta as me,tb as g,u as In,ua as X,ub as ot,v as Ue,va as Nn,wa as J,x as je,xa as Pn,y as z}from"./chunk-YRTN5C3M.js";var u="primary",Ae=Symbol("RouteTitle"),Gi=class{params;constructor(n){this.params=n||{}}has(n){return Object.prototype.hasOwnProperty.call(this.params,n)}get(n){if(this.has(n)){let t=this.params[n];return Array.isArray(t)?t[0]:t}return null}getAll(n){if(this.has(n)){let t=this.params[n];return Array.isArray(t)?t:[t]}return[]}get keys(){return Object.keys(this.params)}};function zt(e){return new Gi(e)}function $i(e,n,t){for(let i=0;i<e.length;i++){let r=e[i],o=n[i];if(r[0]===":")t[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function Kr(e,n,t){let i=t.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>e.length||t.pathMatch==="full"&&(n.hasChildren()||i.length<e.length))return null;let c={},d=e.slice(0,i.length);return $i(i,d,c)?{consumed:d,posParams:c}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>e.length||t.pathMatch==="full"&&n.hasChildren()&&t.path!=="**")return null;let s={};return!$i(o,e.slice(0,o.length),s)||!$i(a,e.slice(e.length-a.length),s)?null:{consumed:e,posParams:s}}function ei(e){return new Promise((n,t)=>{e.pipe(St()).subscribe({next:i=>n(i),error:i=>t(i)})})}function ta(e,n){if(e.length!==n.length)return!1;for(let t=0;t<e.length;++t)if(!mt(e[t],n[t]))return!1;return!0}function mt(e,n){let t=e?Qi(e):void 0,i=n?Qi(n):void 0;if(!t||!i||t.length!=i.length)return!1;let r;for(let o=0;o<t.length;o++)if(r=t[o],!Yr(e[r],n[r]))return!1;return!0}function Qi(e){return[...Object.keys(e),...Object.getOwnPropertySymbols(e)]}function Yr(e,n){if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return!1;let t=[...e].sort(),i=[...n].sort();return t.every((r,o)=>i[o]===r)}else return e===n}function ea(e){return e.length>0?e[e.length-1]:null}function Ht(e){return Ei(e)?e:Hn(e)?K(Promise.resolve(e)):v(e)}function Xr(e){return Ei(e)?ei(e):Promise.resolve(e)}var ia={exact:eo,subset:io},Jr={exact:na,subset:ra,ignored:()=>!0},to={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},Wi={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function Hr(e,n,t){return ia[t.paths](e.root,n.root,t.matrixParams)&&Jr[t.queryParams](e.queryParams,n.queryParams)&&!(t.fragment==="exact"&&e.fragment!==n.fragment)}function na(e,n){return mt(e,n)}function eo(e,n,t){if(!Ft(e.segments,n.segments)||!Xe(e.segments,n.segments,t)||e.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!e.children[i]||!eo(e.children[i],n.children[i],t))return!1;return!0}function ra(e,n){return Object.keys(n).length<=Object.keys(e).length&&Object.keys(n).every(t=>Yr(e[t],n[t]))}function io(e,n,t){return no(e,n,n.segments,t)}function no(e,n,t,i){if(e.segments.length>t.length){let r=e.segments.slice(0,t.length);return!(!Ft(r,t)||n.hasChildren()||!Xe(r,t,i))}else if(e.segments.length===t.length){if(!Ft(e.segments,t)||!Xe(e.segments,t,i))return!1;for(let r in n.children)if(!e.children[r]||!io(e.children[r],n.children[r],i))return!1;return!0}else{let r=t.slice(0,e.segments.length),o=t.slice(e.segments.length);return!Ft(e.segments,r)||!Xe(e.segments,r,i)||!e.children[u]?!1:no(e.children[u],n,o,i)}}function Xe(e,n,t){return n.every((i,r)=>Jr[t](e[r].parameters,i.parameters))}var G=class{root;queryParams;fragment;_queryParamMap;constructor(n=new _([],{}),t={},i=null){this.root=n,this.queryParams=t,this.fragment=i}get queryParamMap(){return this._queryParamMap??=zt(this.queryParams),this._queryParamMap}toString(){return sa.serialize(this)}},_=class{segments;children;parent=null;constructor(n,t){this.segments=n,this.children=t,Object.values(t).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Je(this)}},At=class{path;parameters;_parameterMap;constructor(n,t){this.path=n,this.parameters=t}get parameterMap(){return this._parameterMap??=zt(this.parameters),this._parameterMap}toString(){return oo(this)}};function oa(e,n){return Ft(e,n)&&e.every((t,i)=>mt(t.parameters,n[i].parameters))}function Ft(e,n){return e.length!==n.length?!1:e.every((t,i)=>t.path===n[i].path)}function aa(e,n){let t=[];return Object.entries(e.children).forEach(([i,r])=>{i===u&&(t=t.concat(n(r,i)))}),Object.entries(e.children).forEach(([i,r])=>{i!==u&&(t=t.concat(n(r,i)))}),t}var ee=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:()=>new Tt,providedIn:"root"})}return e})(),Tt=class{parse(n){let t=new Ki(n);return new G(t.parseRootSegment(),t.parseQueryParams(),t.parseFragment())}serialize(n){let t=`/${_e(n.root,!0)}`,i=da(n.queryParams),r=typeof n.fragment=="string"?`#${ca(n.fragment)}`:"";return`${t}${i}${r}`}},sa=new Tt;function Je(e){return e.segments.map(n=>oo(n)).join("/")}function _e(e,n){if(!e.hasChildren())return Je(e);if(n){let t=e.children[u]?_e(e.children[u],!1):"",i=[];return Object.entries(e.children).forEach(([r,o])=>{r!==u&&i.push(`${r}:${_e(o,!1)}`)}),i.length>0?`${t}(${i.join("//")})`:t}else{let t=aa(e,(i,r)=>r===u?[_e(e.children[u],!1)]:[`${r}:${_e(i,!1)}`]);return Object.keys(e.children).length===1&&e.children[u]!=null?`${Je(e)}/${t[0]}`:`${Je(e)}/(${t.join("//")})`}}function ro(e){return encodeURIComponent(e).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Ke(e){return ro(e).replace(/%3B/gi,";")}function ca(e){return encodeURI(e)}function Zi(e){return ro(e).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function ti(e){return decodeURIComponent(e)}function Vr(e){return ti(e.replace(/\+/g,"%20"))}function oo(e){return`${Zi(e.path)}${la(e.parameters)}`}function la(e){return Object.entries(e).map(([n,t])=>`;${Zi(n)}=${Zi(t)}`).join("")}function da(e){let n=Object.entries(e).map(([t,i])=>Array.isArray(i)?i.map(r=>`${Ke(t)}=${Ke(r)}`).join("&"):`${Ke(t)}=${Ke(i)}`).filter(t=>t);return n.length?`?${n.join("&")}`:""}var ma=/^[^\/()?;#]+/;function Hi(e){let n=e.match(ma);return n?n[0]:""}var ha=/^[^\/()?;=#]+/;function ua(e){let n=e.match(ha);return n?n[0]:""}var pa=/^[^=?&#]+/;function ga(e){let n=e.match(pa);return n?n[0]:""}var fa=/^[^&#]+/;function va(e){let n=e.match(fa);return n?n[0]:""}var Ki=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new _([],{}):new _([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new S(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let t=[];for(this.peekStartsWith("(")||t.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),t.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(t.length>0||Object.keys(i).length>0)&&(r[u]=new _(t,i)),r}parseSegment(){let n=Hi(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new S(4009,!1);return this.capture(n),new At(ti(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let t=ua(this.remaining);if(!t)return;this.capture(t);let i="";if(this.consumeOptional("=")){let r=Hi(this.remaining);r&&(i=r,this.capture(i))}n[ti(t)]=ti(i)}parseQueryParam(n){let t=ga(this.remaining);if(!t)return;this.capture(t);let i="";if(this.consumeOptional("=")){let a=va(this.remaining);a&&(i=a,this.capture(i))}let r=Vr(t),o=Vr(i);if(n.hasOwnProperty(r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,t){let i={};for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=Hi(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new S(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=u);let s=this.parseChildren(t+1);i[a??u]=Object.keys(s).length===1&&s[u]?s[u]:new _([],s),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new S(4011,!1)}};function ao(e){return e.segments.length>0?new _([],{[u]:e}):e}function so(e){let n={};for(let[i,r]of Object.entries(e.children)){let o=so(r);if(i===u&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))n[a]=s;else(o.segments.length>0||o.hasChildren())&&(n[i]=o)}let t=new _(e.segments,n);return _a(t)}function _a(e){if(e.numberOfChildren===1&&e.children[u]){let n=e.children[u];return new _(e.segments.concat(n.segments),n.children)}return e}function Ot(e){return e instanceof G}function co(e,n,t=null,i=null,r=new Tt){let o=lo(e);return mo(o,n,t,i,r)}function lo(e){let n;function t(o){let a={};for(let c of o.children){let d=t(c);a[c.outlet]=d}let s=new _(o.url,a);return o===e&&(n=s),s}let i=t(e.root),r=ao(i);return n??r}function mo(e,n,t,i,r){let o=e;for(;o.parent;)o=o.parent;if(n.length===0)return Vi(o,o,o,t,i,r);let a=ba(n);if(a.toRoot())return Vi(o,o,new _([],{}),t,i,r);let s=ya(a,o,e),c=s.processChildren?ye(s.segmentGroup,s.index,a.commands):uo(s.segmentGroup,s.index,a.commands);return Vi(o,s.segmentGroup,c,t,i,r)}function ii(e){return typeof e=="object"&&e!=null&&!e.outlets&&!e.segmentPath}function ke(e){return typeof e=="object"&&e!=null&&e.outlets}function qr(e,n,t){e||="\u0275";let i=new G;return i.queryParams={[e]:n},t.parse(t.serialize(i)).queryParams[e]}function Vi(e,n,t,i,r,o){let a={};for(let[d,m]of Object.entries(i??{}))a[d]=Array.isArray(m)?m.map(p=>qr(d,p,o)):qr(d,m,o);let s;e===n?s=t:s=ho(e,n,t);let c=ao(so(s));return new G(c,a,r)}function ho(e,n,t){let i={};return Object.entries(e.children).forEach(([r,o])=>{o===n?i[r]=t:i[r]=ho(o,n,t)}),new _(e.segments,i)}var ni=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,t,i){if(this.isAbsolute=n,this.numberOfDoubleDots=t,this.commands=i,n&&i.length>0&&ii(i[0]))throw new S(4003,!1);let r=i.find(ke);if(r&&r!==ea(i))throw new S(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function ba(e){if(typeof e[0]=="string"&&e.length===1&&e[0]==="/")return new ni(!0,0,e);let n=0,t=!1,i=e.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([c,d])=>{s[c]=typeof d=="string"?d.split("/"):d}),[...r,{outlets:s}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((s,c)=>{c==0&&s==="."||(c==0&&s===""?t=!0:s===".."?n++:s!=""&&r.push(s))}),r):[...r,o]},[]);return new ni(t,n,i)}var Wt=class{segmentGroup;processChildren;index;constructor(n,t,i){this.segmentGroup=n,this.processChildren=t,this.index=i}};function ya(e,n,t){if(e.isAbsolute)return new Wt(n,!0,0);if(!t)return new Wt(n,!1,NaN);if(t.parent===null)return new Wt(t,!0,0);let i=ii(e.commands[0])?0:1,r=t.segments.length-1+i;return wa(t,r,e.numberOfDoubleDots)}function wa(e,n,t){let i=e,r=n,o=t;for(;o>r;){if(o-=r,i=i.parent,!i)throw new S(4005,!1);r=i.segments.length}return new Wt(i,!1,r-o)}function xa(e){return ke(e[0])?e[0].outlets:{[u]:e}}function uo(e,n,t){if(e??=new _([],{}),e.segments.length===0&&e.hasChildren())return ye(e,n,t);let i=ka(e,n,t),r=t.slice(i.commandIndex);if(i.match&&i.pathIndex<e.segments.length){let o=new _(e.segments.slice(0,i.pathIndex),{});return o.children[u]=new _(e.segments.slice(i.pathIndex),e.children),ye(o,0,r)}else return i.match&&r.length===0?new _(e.segments,{}):i.match&&!e.hasChildren()?Yi(e,n,t):i.match?ye(e,0,r):Yi(e,n,t)}function ye(e,n,t){if(t.length===0)return new _(e.segments,{});{let i=xa(t),r={};if(Object.keys(i).some(o=>o!==u)&&e.children[u]&&e.numberOfChildren===1&&e.children[u].segments.length===0){let o=ye(e.children[u],n,t);return new _(e.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=uo(e.children[o],n,a))}),Object.entries(e.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new _(e.segments,r)}}function ka(e,n,t){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<e.segments.length;){if(i>=t.length)return o;let a=e.segments[r],s=t[i];if(ke(s))break;let c=`${s}`,d=i<t.length-1?t[i+1]:null;if(r>0&&c===void 0)break;if(c&&d&&typeof d=="object"&&d.outlets===void 0){if(!Qr(c,d,a))return o;i+=2}else{if(!Qr(c,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function Yi(e,n,t){let i=e.segments.slice(0,n),r=0;for(;r<t.length;){let o=t[r];if(ke(o)){let c=Ca(o.outlets);return new _(i,c)}if(r===0&&ii(t[0])){let c=e.segments[n];i.push(new At(c.path,Gr(t[0]))),r++;continue}let a=ke(o)?o.outlets[u]:`${o}`,s=r<t.length-1?t[r+1]:null;a&&s&&ii(s)?(i.push(new At(a,Gr(s))),r+=2):(i.push(new At(a,{})),r++)}return new _(i,{})}function Ca(e){let n={};return Object.entries(e).forEach(([t,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[t]=Yi(new _([],{}),0,i))}),n}function Gr(e){let n={};return Object.entries(e).forEach(([t,i])=>n[t]=`${i}`),n}function Qr(e,n,t){return e==t.path&&mt(n,t.parameters)}var we="imperative",T=(function(e){return e[e.NavigationStart=0]="NavigationStart",e[e.NavigationEnd=1]="NavigationEnd",e[e.NavigationCancel=2]="NavigationCancel",e[e.NavigationError=3]="NavigationError",e[e.RoutesRecognized=4]="RoutesRecognized",e[e.ResolveStart=5]="ResolveStart",e[e.ResolveEnd=6]="ResolveEnd",e[e.GuardsCheckStart=7]="GuardsCheckStart",e[e.GuardsCheckEnd=8]="GuardsCheckEnd",e[e.RouteConfigLoadStart=9]="RouteConfigLoadStart",e[e.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",e[e.ChildActivationStart=11]="ChildActivationStart",e[e.ChildActivationEnd=12]="ChildActivationEnd",e[e.ActivationStart=13]="ActivationStart",e[e.ActivationEnd=14]="ActivationEnd",e[e.Scroll=15]="Scroll",e[e.NavigationSkipped=16]="NavigationSkipped",e})(T||{}),Q=class{id;url;constructor(n,t){this.id=n,this.url=t}},Bt=class extends Q{type=T.NavigationStart;navigationTrigger;restoredState;constructor(n,t,i="imperative",r=null){super(n,t),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},nt=class extends Q{urlAfterRedirects;type=T.NavigationEnd;constructor(n,t,i){super(n,t),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},L=(function(e){return e[e.Redirect=0]="Redirect",e[e.SupersededByNewNavigation=1]="SupersededByNewNavigation",e[e.NoDataFromResolver=2]="NoDataFromResolver",e[e.GuardRejected=3]="GuardRejected",e[e.Aborted=4]="Aborted",e})(L||{}),Ce=(function(e){return e[e.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",e[e.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",e})(Ce||{}),it=class extends Q{reason;code;type=T.NavigationCancel;constructor(n,t,i,r){super(n,t),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function po(e){return e instanceof it&&(e.code===L.Redirect||e.code===L.SupersededByNewNavigation)}var yt=class extends Q{reason;code;type=T.NavigationSkipped;constructor(n,t,i,r){super(n,t),this.reason=i,this.code=r}},$t=class extends Q{error;target;type=T.NavigationError;constructor(n,t,i,r){super(n,t),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},Se=class extends Q{urlAfterRedirects;state;type=T.RoutesRecognized;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ri=class extends Q{urlAfterRedirects;state;type=T.GuardsCheckStart;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},oi=class extends Q{urlAfterRedirects;state;shouldActivate;type=T.GuardsCheckEnd;constructor(n,t,i,r,o){super(n,t),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},ai=class extends Q{urlAfterRedirects;state;type=T.ResolveStart;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},si=class extends Q{urlAfterRedirects;state;type=T.ResolveEnd;constructor(n,t,i,r){super(n,t),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ci=class{route;type=T.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},li=class{route;type=T.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},di=class{snapshot;type=T.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},mi=class{snapshot;type=T.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},hi=class{snapshot;type=T.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},ui=class{snapshot;type=T.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var Kt=class{},Re=class{},Yt=class{url;navigationBehaviorOptions;constructor(n,t){this.url=n,this.navigationBehaviorOptions=t}};function Sa(e){return!(e instanceof Kt)&&!(e instanceof Yt)&&!(e instanceof Re)}var pi=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new ie(this.rootInjector)}},ie=(()=>{class e{rootInjector;contexts=new Map;constructor(t){this.rootInjector=t}onChildOutletCreated(t,i){let r=this.getOrCreateContext(t);r.outlet=i,this.contexts.set(t,r)}onChildOutletDestroyed(t){let i=this.getContext(t);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let t=this.contexts;return this.contexts=new Map,t}onOutletReAttached(t){this.contexts=t}getOrCreateContext(t){let i=this.getContext(t);return i||(i=new pi(this.rootInjector),this.contexts.set(t,i)),i}getContext(t){return this.contexts.get(t)||null}static \u0275fac=function(i){return new(i||e)(Pt(Rt))};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),gi=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let t=this.pathFromRoot(n);return t.length>1?t[t.length-2]:null}children(n){let t=Xi(n,this._root);return t?t.children.map(i=>i.value):[]}firstChild(n){let t=Xi(n,this._root);return t&&t.children.length>0?t.children[0].value:null}siblings(n){let t=Ji(n,this._root);return t.length<2?[]:t[t.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return Ji(n,this._root).map(t=>t.value)}};function Xi(e,n){if(e===n.value)return n;for(let t of n.children){let i=Xi(e,t);if(i)return i}return null}function Ji(e,n){if(e===n.value)return[n];for(let t of n.children){let i=Ji(e,t);if(i.length)return i.unshift(n),i}return[]}var q=class{value;children;constructor(n,t){this.value=n,this.children=t}toString(){return`TreeNode(${this.value})`}};function Qt(e){let n={};return e&&e.children.forEach(t=>n[t.value.outlet]=t),n}var Me=class extends gi{snapshot;constructor(n,t){super(n),this.snapshot=t,ln(this,n)}toString(){return this.snapshot.toString()}};function go(e,n){let t=Ra(e,n),i=new W([new At("",{})]),r=new W({}),o=new W({}),a=new W({}),s=new W(""),c=new wt(i,r,a,s,o,u,e,t.root);return c.snapshot=t.root,new Me(new q(c,[]),t)}function Ra(e,n){let t={},i={},r={},a=new Xt([],t,r,"",i,u,e,null,{},n);return new Ie("",new q(a,[]))}var wt=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;constructor(n,t,i,r,o,a,s,c){this.urlSubject=n,this.paramsSubject=t,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=c,this.title=this.dataSubject?.pipe(I(d=>d[Ae]))??v(void 0),this.url=n,this.params=t,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(I(n=>zt(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(I(n=>zt(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}};function cn(e,n,t="emptyOnly"){let i,{routeConfig:r}=e;return n!==null&&(t==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:h(h({},n.params),e.params),data:h(h({},n.data),e.data),resolve:h(h(h(h({},e.data),n.data),r?.data),e._resolvedData)}:i={params:h({},e.params),data:h({},e.data),resolve:h(h({},e.data),e._resolvedData??{})},r&&vo(r)&&(i.resolve[Ae]=r.title),i}var Xt=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;get title(){return this.data?.[Ae]}constructor(n,t,i,r,o,a,s,c,d,m){this.url=n,this.params=t,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=s,this.routeConfig=c,this._resolve=d,this._environmentInjector=m}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=zt(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=zt(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),t=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${t}')`}},Ie=class extends gi{url;constructor(n,t){super(t),this.url=n,ln(this,t)}toString(){return fo(this._root)}};function ln(e,n){n.value._routerState=e,n.children.forEach(t=>ln(e,t))}function fo(e){let n=e.children.length>0?` { ${e.children.map(fo).join(", ")} } `:"";return`${e.value}${n}`}function qi(e){if(e.snapshot){let n=e.snapshot,t=e._futureSnapshot;e.snapshot=t,mt(n.queryParams,t.queryParams)||e.queryParamsSubject.next(t.queryParams),n.fragment!==t.fragment&&e.fragmentSubject.next(t.fragment),mt(n.params,t.params)||e.paramsSubject.next(t.params),ta(n.url,t.url)||e.urlSubject.next(t.url),mt(n.data,t.data)||e.dataSubject.next(t.data)}else e.snapshot=e._futureSnapshot,e.dataSubject.next(e._futureSnapshot.data)}function tn(e,n){let t=mt(e.params,n.params)&&oa(e.url,n.url),i=!e.parent!=!n.parent;return t&&!i&&(!e.parent||tn(e.parent,n.parent))}function vo(e){return typeof e.title=="string"||e.title===null}var _o=new x(""),Te=(()=>{class e{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=u;activateEvents=new rt;deactivateEvents=new rt;attachEvents=new rt;detachEvents=new rt;routerOutletData=Yn();parentContexts=l(ie);location=l(zn);changeDetector=l(It);inputBinder=l(bi,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(t){if(t.name){let{firstChange:i,previousValue:r}=t.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(t){return this.parentContexts.getContext(t)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let t=this.parentContexts.getContext(this.name);t?.route&&(t.attachRef?this.attach(t.attachRef,t.route):this.activateWith(t.route,t.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new S(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new S(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new S(4012,!1);this.location.detach();let t=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(t.instance),t}attach(t,i){this.activated=t,this._activatedRoute=i,this.location.insert(t.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.attachEvents.emit(t.instance)}deactivate(){if(this.activated){let t=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(t)}}activateWith(t,i){if(this.isActivated)throw new S(4013,!1);this._activatedRoute=t;let r=this.location,a=t.snapshot.component,s=this.parentContexts.getOrCreateContext(this.name).children,c=new en(t,s,r.injector,this.routerOutletData);this.activated=r.createComponent(a,{index:r.length,injector:c,environmentInjector:i}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[me]})}return e})(),en=class{route;childContexts;parent;outletData;constructor(n,t,i,r){this.route=n,this.childContexts=t,this.parent=i,this.outletData=r}get(n,t){return n===wt?this.route:n===ie?this.childContexts:n===_o?this.outletData:this.parent.get(n,t)}},bi=new x("");var dn=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275cmp=R({type:e,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&ot(0,"router-outlet")},dependencies:[Te],encapsulation:2})}return e})();function mn(e){let n=e.children&&e.children.map(mn),t=n?F(h({},e),{children:n}):h({},e);return!t.component&&!t.loadComponent&&(n||t.loadChildren)&&t.outlet&&t.outlet!==u&&(t.component=dn),t}function Ma(e,n,t){let i=De(e,n._root,t?t._root:void 0);return new Me(i,n)}function De(e,n,t){if(t&&e.shouldReuseRoute(n.value,t.value.snapshot)){let i=t.value;i._futureSnapshot=n.value;let r=Ia(e,n,t);return new q(i,r)}else{if(e.shouldAttach(n.value)){let o=e.retrieve(n.value);if(o!==null){let a=o.route;return a.value._futureSnapshot=n.value,a.children=n.children.map(s=>De(e,s)),a}}let i=Da(n.value),r=n.children.map(o=>De(e,o));return new q(i,r)}}function Ia(e,n,t){return n.children.map(i=>{for(let r of t.children)if(e.shouldReuseRoute(i.value,r.value.snapshot))return De(e,i,r);return De(e,i)})}function Da(e){return new wt(new W(e.url),new W(e.params),new W(e.queryParams),new W(e.fragment),new W(e.data),e.outlet,e.component,e)}var Jt=class{redirectTo;navigationBehaviorOptions;constructor(n,t){this.redirectTo=n,this.navigationBehaviorOptions=t}},bo="ngNavigationCancelingError";function fi(e,n){let{redirectTo:t,navigationBehaviorOptions:i}=Ot(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,r=yo(!1,L.Redirect);return r.url=t,r.navigationBehaviorOptions=i,r}function yo(e,n){let t=new Error(`NavigationCancelingError: ${e||""}`);return t[bo]=!0,t.cancellationCode=n,t}function Ea(e){return wo(e)&&Ot(e.url)}function wo(e){return!!e&&e[bo]}var nn=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,t,i,r,o){this.routeReuseStrategy=n,this.futureState=t,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){let t=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(t,i,n),qi(this.futureState.root),this.activateChildRoutes(t,i,n)}deactivateChildRoutes(n,t,i){let r=Qt(t);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,t,i){let r=n.value,o=t?t.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,t,a.children)}else this.deactivateChildRoutes(n,t,i);else o&&this.deactivateRouteAndItsChildren(t,i)}deactivateRouteAndItsChildren(n,t){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,t):this.deactivateRouteAndOutlet(n,t)}detachAndStoreRouteSubtree(n,t){let i=t.getContext(n.value.outlet),r=i&&n.value.component?i.children:t,o=Qt(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),s=i.children.onOutletDeactivated();this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:s})}}deactivateRouteAndOutlet(n,t){let i=t.getContext(n.value.outlet),r=i&&n.value.component?i.children:t,o=Qt(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null)}activateChildRoutes(n,t,i){let r=Qt(t);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new ui(o.value.snapshot))}),n.children.length&&this.forwardEvent(new mi(n.value.snapshot))}activateRoutes(n,t,i){let r=n.value,o=t?t.value:null;if(qi(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);this.activateChildRoutes(n,t,a.children)}else this.activateChildRoutes(n,t,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),qi(s.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},vi=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},Zt=class{component;route;constructor(n,t){this.component=n,this.route=t}};function Aa(e,n,t){let i=e._root,r=n?n._root:null;return be(i,r,t,[i.value])}function Ta(e){let n=e.routeConfig?e.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:e,guards:n}}function ne(e,n){let t=Symbol(),i=n.get(e,t);return i===t?typeof e=="function"&&!Tn(e)?e:n.get(e):i}function be(e,n,t,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=Qt(n);return e.children.forEach(a=>{Oa(a,o[a.value.outlet],t,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>xe(s,t.getContext(a),r)),r}function Oa(e,n,t,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=e.value,a=n?n.value:null,s=t?t.getContext(e.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let c=La(a,o,o.routeConfig.runGuardsAndResolvers);c?r.canActivateChecks.push(new vi(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?be(e,n,s?s.children:null,i,r):be(e,n,t,i,r),c&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new Zt(s.outlet.component,a))}else a&&xe(n,s,r),r.canActivateChecks.push(new vi(i)),o.component?be(e,null,s?s.children:null,i,r):be(e,null,t,i,r);return r}function La(e,n,t){if(typeof t=="function")return Y(n._environmentInjector,()=>t(e,n));switch(t){case"pathParamsChange":return!Ft(e.url,n.url);case"pathParamsOrQueryParamsChange":return!Ft(e.url,n.url)||!mt(e.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!tn(e,n)||!mt(e.queryParams,n.queryParams);default:return!tn(e,n)}}function xe(e,n,t){let i=Qt(e),r=e.value;Object.entries(i).forEach(([o,a])=>{r.component?n?xe(a,n.children.getContext(o),t):xe(a,null,t):xe(a,n,t)}),r.component?n&&n.outlet&&n.outlet.isActivated?t.canDeactivateChecks.push(new Zt(n.outlet.component,r)):t.canDeactivateChecks.push(new Zt(null,r)):t.canDeactivateChecks.push(new Zt(null,r))}function Oe(e){return typeof e=="function"}function Na(e){return typeof e=="boolean"}function Pa(e){return e&&Oe(e.canLoad)}function Ua(e){return e&&Oe(e.canActivate)}function ja(e){return e&&Oe(e.canActivateChild)}function Fa(e){return e&&Oe(e.canDeactivate)}function za(e){return e&&Oe(e.canMatch)}function xo(e){return e instanceof Rn||e?.name==="EmptyError"}var Ye=Symbol("INITIAL_VALUE");function te(){return st(e=>Mn(e.map(n=>n.pipe(Ct(1),ce(Ye)))).pipe(I(n=>{for(let t of n)if(t!==!0){if(t===Ye)return Ye;if(t===!1||Ba(t))return t}return!0}),z(n=>n!==Ye),Ct(1)))}function Ba(e){return Ot(e)||e instanceof Jt}function ko(e){return e.aborted?v(void 0).pipe(Ct(1)):new Cn(n=>{let t=()=>{n.next(),n.complete()};return e.addEventListener("abort",t),()=>e.removeEventListener("abort",t)})}function Co(e){return U(ko(e))}function $a(e){return kt(n=>{let{targetSnapshot:t,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?v(F(h({},n),{guardsResult:!0})):Ha(o,t,i).pipe(kt(a=>a&&Na(a)?Va(t,r,e):v(a)),I(a=>F(h({},n),{guardsResult:a})))})}function Ha(e,n,t){return K(e).pipe(kt(i=>Za(i.component,i.route,t,n)),St(i=>i!==!0,!0))}function Va(e,n,t){return K(n).pipe(Ti(i=>In(Ga(i.route.parent,t),qa(i.route,t),Wa(e,i.path),Qa(e,i.route))),St(i=>i!==!0,!0))}function qa(e,n){return e!==null&&n&&n(new hi(e)),v(!0)}function Ga(e,n){return e!==null&&n&&n(new di(e)),v(!0)}function Qa(e,n){let t=n.routeConfig?n.routeConfig.canActivate:null;if(!t||t.length===0)return v(!0);let i=t.map(r=>Ue(()=>{let o=n._environmentInjector,a=ne(r,o),s=Ua(a)?a.canActivate(n,e):Y(o,()=>a(n,e));return Ht(s).pipe(St())}));return v(i).pipe(te())}function Wa(e,n){let t=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>Ta(o)).filter(o=>o!==null).map(o=>Ue(()=>{let a=o.guards.map(s=>{let c=o.node._environmentInjector,d=ne(s,c),m=ja(d)?d.canActivateChild(t,e):Y(c,()=>d(t,e));return Ht(m).pipe(St())});return v(a).pipe(te())}));return v(r).pipe(te())}function Za(e,n,t,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return v(!0);let o=r.map(a=>{let s=n._environmentInjector,c=ne(a,s),d=Fa(c)?c.canDeactivate(e,n,t,i):Y(s,()=>c(e,n,t,i));return Ht(d).pipe(St())});return v(o).pipe(te())}function Ka(e,n,t,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return v(!0);let a=o.map(s=>{let c=ne(s,e),d=Pa(c)?c.canLoad(n,t):Y(e,()=>c(n,t)),m=Ht(d);return r?m.pipe(Co(r)):m});return v(a).pipe(te(),So(i))}function So(e){return kn(B(n=>{if(typeof n!="boolean")throw fi(e,n)}),I(n=>n===!0))}function Ya(e,n,t,i,r,o){let a=n.canMatch;if(!a||a.length===0)return v(!0);let s=a.map(c=>{let d=ne(c,e),m=za(d)?d.canMatch(n,t,r):Y(e,()=>d(n,t,r));return Ht(m).pipe(Co(o))});return v(s).pipe(te(),So(i))}var bt=class e extends Error{segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,e.prototype)}},Ee=class e extends Error{urlTree;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,e.prototype)}};function Xa(e){throw new S(4e3,!1)}function Ja(e){throw yo(!1,L.GuardRejected)}var rn=class{urlSerializer;urlTree;constructor(n,t){this.urlSerializer=n,this.urlTree=t}async lineralizeSegments(n,t){let i=[],r=t.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[u])throw Xa(`${n.redirectTo}`);r=r.children[u]}}async applyRedirectCommands(n,t,i,r,o){let a=await ts(t,r,o);if(a instanceof G)throw new Ee(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);if(a[0]==="/")throw new Ee(s);return s}applyRedirectCreateUrlTree(n,t,i,r){let o=this.createSegmentGroup(n,t.root,i,r);return new G(o,this.createQueryParams(t.queryParams,this.urlTree.queryParams),t.fragment)}createQueryParams(n,t){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);i[r]=t[s]}else i[r]=o}),i}createSegmentGroup(n,t,i,r){let o=this.createSegments(n,t.segments,i,r),a={};return Object.entries(t.children).forEach(([s,c])=>{a[s]=this.createSegmentGroup(n,c,i,r)}),new _(o,a)}createSegments(n,t,i,r){return t.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,t,i){let r=i[t.path.substring(1)];if(!r)throw new S(4001,!1);return r}findOrReturn(n,t){let i=0;for(let r of t){if(r.path===n.path)return t.splice(i),r;i++}return n}};function ts(e,n,t){if(typeof e=="string")return Promise.resolve(e);let i=e;return ei(Ht(Y(t,()=>i(n))))}function es(e,n){return e.providers&&!e._injector&&(e._injector=ji(e.providers,n,`Route: ${e.path}`)),e._injector??n}function at(e){return e.outlet||u}function is(e,n){let t=e.filter(i=>at(i)===n);return t.push(...e.filter(i=>at(i)!==n)),t}var on={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Ro(e){return{routeConfig:e.routeConfig,url:e.url,params:e.params,queryParams:e.queryParams,fragment:e.fragment,data:e.data,outlet:e.outlet,title:e.title,paramMap:e.paramMap,queryParamMap:e.queryParamMap}}function ns(e,n,t,i,r,o,a){let s=Mo(e,n,t);if(!s.matched)return v(s);let c=Ro(o(s));return i=es(n,i),Ya(i,n,t,r,c,a).pipe(I(d=>d===!0?s:h({},on)))}function Mo(e,n,t){if(n.path==="")return n.pathMatch==="full"&&(e.hasChildren()||t.length>0)?h({},on):{matched:!0,consumedSegments:[],remainingSegments:t,parameters:{},positionalParamSegments:{}};let r=(n.matcher||Kr)(t,e,n);if(!r)return h({},on);let o={};Object.entries(r.posParams??{}).forEach(([s,c])=>{o[s]=c.path});let a=r.consumed.length>0?h(h({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:t.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function Wr(e,n,t,i,r){return t.length>0&&as(e,t,i,r)?{segmentGroup:new _(n,os(i,new _(t,e.children))),slicedSegments:[]}:t.length===0&&ss(e,t,i)?{segmentGroup:new _(e.segments,rs(e,t,i,e.children)),slicedSegments:t}:{segmentGroup:new _(e.segments,e.children),slicedSegments:t}}function rs(e,n,t,i){let r={};for(let o of t)if(yi(e,n,o)&&!i[at(o)]){let a=new _([],{});r[at(o)]=a}return h(h({},i),r)}function os(e,n){let t={};t[u]=n;for(let i of e)if(i.path===""&&at(i)!==u){let r=new _([],{});t[at(i)]=r}return t}function as(e,n,t,i){return t.some(r=>!yi(e,n,r)||!(at(r)!==u)?!1:!(i!==void 0&&at(r)===i))}function ss(e,n,t){return t.some(i=>yi(e,n,i))}function yi(e,n,t){return(e.hasChildren()||n.length>0)&&t.pathMatch==="full"?!1:t.path===""}function cs(e,n,t){return n.length===0&&!e.children[t]}var an=class{};async function ls(e,n,t,i,r,o,a="emptyOnly",s){return new sn(e,n,t,i,r,a,o,s).recognize()}var ds=31,sn=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(n,t,i,r,o,a,s,c){this.injector=n,this.configLoader=t,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=c,this.applyRedirects=new rn(this.urlSerializer,this.urlTree)}noMatchError(n){return new S(4002,`'${n.segmentGroup}'`)}async recognize(){let n=Wr(this.urlTree.root,[],[],this.config).segmentGroup,{children:t,rootSnapshot:i}=await this.match(n),r=new q(i,t),o=new Ie("",r),a=co(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(n){let t=new Xt([],Object.freeze({}),Object.freeze(h({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),u,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,u,t),rootSnapshot:t}}catch(i){if(i instanceof Ee)return this.urlTree=i.urlTree,this.match(i.urlTree.root);throw i instanceof bt?this.noMatchError(i):i}}async processSegmentGroup(n,t,i,r,o){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,t,i,o);let a=await this.processSegment(n,t,i,i.segments,r,!0,o);return a instanceof q?[a]:[]}async processChildren(n,t,i,r){let o=[];for(let c of Object.keys(i.children))c==="primary"?o.unshift(c):o.push(c);let a=[];for(let c of o){let d=i.children[c],m=is(t,c),p=await this.processSegmentGroup(n,m,d,c,r);a.push(...p)}let s=Io(a);return ms(s),s}async processSegment(n,t,i,r,o,a,s){for(let c of t)try{return await this.processSegmentAgainstRoute(c._injector??n,t,c,i,r,o,a,s)}catch(d){if(d instanceof bt||xo(d))continue;throw d}if(cs(i,r,o))return new an;throw new bt(i)}async processSegmentAgainstRoute(n,t,i,r,o,a,s,c){if(at(i)!==a&&(a===u||!yi(r,o,i)))throw new bt(r);if(i.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,r,i,o,a,c);if(this.allowRedirects&&s)return this.expandSegmentAgainstRouteUsingRedirect(n,r,t,i,o,a,c);throw new bt(r)}async expandSegmentAgainstRouteUsingRedirect(n,t,i,r,o,a,s){let{matched:c,parameters:d,consumedSegments:m,positionalParamSegments:p,remainingSegments:k}=Mo(t,r,o);if(!c)throw new bt(t);typeof r.redirectTo=="string"&&r.redirectTo[0]==="/"&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>ds&&(this.allowRedirects=!1));let Lt=this.createSnapshot(n,r,o,d,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let ut=await this.applyRedirects.applyRedirectCommands(m,r.redirectTo,p,Ro(Lt),n),Nt=await this.applyRedirects.lineralizeSegments(r,ut);return this.processSegment(n,i,t,Nt.concat(k),a,!1,s)}createSnapshot(n,t,i,r,o){let a=new Xt(i,r,Object.freeze(h({},this.urlTree.queryParams)),this.urlTree.fragment,us(t),at(t),t.component??t._loadedComponent??null,t,ps(t),n),s=cn(a,o,this.paramsInheritanceStrategy);return a.params=Object.freeze(s.params),a.data=Object.freeze(s.data),a}async matchSegmentAgainstRoute(n,t,i,r,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=Ne=>this.createSnapshot(n,i,Ne.consumedSegments,Ne.parameters,a),c=await ei(ns(t,i,r,n,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(t.children={}),!c?.matched)throw new bt(t);n=i._injector??n;let{routes:d}=await this.getChildConfig(n,i,r),m=i._loadedInjector??n,{parameters:p,consumedSegments:k,remainingSegments:Lt}=c,ut=this.createSnapshot(n,i,k,p,a),{segmentGroup:Nt,slicedSegments:ae}=Wr(t,k,Lt,d,o);if(ae.length===0&&Nt.hasChildren()){let Ne=await this.processChildren(m,d,Nt,ut);return new q(ut,Ne)}if(d.length===0&&ae.length===0)return new q(ut,[]);let Di=at(i)===o,se=await this.processSegment(m,d,Nt,ae,Di?u:o,!0,ut);return new q(ut,se instanceof q?[se]:[])}async getChildConfig(n,t,i){if(t.children)return{routes:t.children,injector:n};if(t.loadChildren){if(t._loadedRoutes!==void 0){let o=t._loadedNgModuleFactory;return o&&!t._loadedInjector&&(t._loadedInjector=o.create(n).injector),{routes:t._loadedRoutes,injector:t._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await ei(Ka(n,t,i,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,t);return t._loadedRoutes=o.routes,t._loadedInjector=o.injector,t._loadedNgModuleFactory=o.factory,o}throw Ja(t)}return{routes:[],injector:n}}};function ms(e){e.sort((n,t)=>n.value.outlet===u?-1:t.value.outlet===u?1:n.value.outlet.localeCompare(t.value.outlet))}function hs(e){let n=e.value.routeConfig;return n&&n.path===""}function Io(e){let n=[],t=new Set;for(let i of e){if(!hs(i)){n.push(i);continue}let r=n.find(o=>i.value.routeConfig===o.value.routeConfig);r!==void 0?(r.children.push(...i.children),t.add(r)):n.push(i)}for(let i of t){let r=Io(i.children);n.push(new q(i.value,r))}return n.filter(i=>!t.has(i))}function us(e){return e.data||{}}function ps(e){return e.resolve||{}}function gs(e,n,t,i,r,o,a){return kt(async s=>{let{state:c,tree:d}=await ls(e,n,t,i,s.extractedUrl,r,o,a);return F(h({},s),{targetSnapshot:c,urlAfterRedirects:d})})}function fs(e){return kt(n=>{let{targetSnapshot:t,guards:{canActivateChecks:i}}=n;if(!i.length)return v(n);let r=new Set(i.map(s=>s.route)),o=new Set;for(let s of r)if(!o.has(s))for(let c of Do(s))o.add(c);let a=0;return K(o).pipe(Ti(s=>r.has(s)?vs(s,t,e):(s.data=cn(s,s.parent,e).resolve,v(void 0))),B(()=>a++),Li(1),kt(s=>a===o.size?v(n):Z))})}function Do(e){let n=e.children.map(t=>Do(t)).flat();return[e,...n]}function vs(e,n,t){let i=e.routeConfig,r=e._resolve;return i?.title!==void 0&&!vo(i)&&(r[Ae]=i.title),Ue(()=>(e.data=cn(e,e.parent,t).resolve,_s(r,e,n).pipe(I(o=>(e._resolvedData=o,e.data=h(h({},e.data),o),null)))))}function _s(e,n,t){let i=Qi(e);if(i.length===0)return v({});let r={};return K(i).pipe(kt(o=>bs(e[o],n,t).pipe(St(),B(a=>{if(a instanceof Jt)throw fi(new Tt,a);r[o]=a}))),Li(1),I(()=>r),Ai(o=>xo(o)?Z:Sn(o)))}function bs(e,n,t){let i=n._environmentInjector,r=ne(e,i),o=r.resolve?r.resolve(n,t):Y(i,()=>r(n,t));return Ht(o)}function Zr(e){return st(n=>{let t=e(n);return t?K(t).pipe(I(()=>n)):v(n)})}var hn=(()=>{class e{buildTitle(t){let i,r=t.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===u);return i}getResolvedTitleForRoute(t){return t.data[Ae]}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:()=>l(Eo),providedIn:"root"})}return e})(),Eo=(()=>{class e extends hn{title;constructor(t){super(),this.title=t}updateTitle(t){let i=this.buildTitle(t);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||e)(Pt(or))};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),re=new x("",{factory:()=>({})}),Le=new x(""),Ao=(()=>{class e{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=l(Wn);async loadComponent(t,i){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await Xr(Y(t,()=>i.loadComponent())),a=await Lo(Oo(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}})();return this.componentLoaders.set(i,r),r}loadChildren(t,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await To(i,this.compiler,t,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}})();return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();async function To(e,n,t,i){let r=await Xr(Y(t,()=>e.loadChildren())),o=await Lo(Oo(r)),a;o instanceof Bn||Array.isArray(o)?a=o:a=await n.compileModuleAsync(o),i&&i(e);let s,c,d=!1,m;return Array.isArray(a)?(c=a,d=!0):(s=a.create(t).injector,m=a,c=s.get(Le,[],{optional:!0,self:!0}).flat()),{routes:c.map(mn),injector:s,factory:m}}function ys(e){return e&&typeof e=="object"&&"default"in e}function Oo(e){return ys(e)?e.default:e}async function Lo(e){return e}var wi=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:()=>l(ws),providedIn:"root"})}return e})(),ws=(()=>{class e{shouldProcessUrl(t){return!0}extract(t){return t}merge(t,i){return t}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),No=new x("");var xs=()=>{},Po=new x(""),Uo=(()=>{class e{currentNavigation=y(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=y(null);events=new O;transitionAbortWithErrorSubject=new O;configLoader=l(Ao);environmentInjector=l(Rt);destroyRef=l(Ni);urlSerializer=l(ee);rootContexts=l(ie);location=l(He);inputBindingEnabled=l(bi,{optional:!0})!==null;titleStrategy=l(hn);options=l(re,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||"emptyOnly";urlHandlingStrategy=l(wi);createViewTransition=l(No,{optional:!0});navigationErrorHandler=l(Po,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>v(void 0);rootComponentType=null;destroyed=!1;constructor(){let t=r=>this.events.next(new ci(r)),i=r=>this.events.next(new li(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=t,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(t){let i=++this.navigationId;M(()=>{this.transitions?.next(F(h({},t),{extractedUrl:this.urlHandlingStrategy.extract(t.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(t){return this.transitions=new W(null),this.transitions.pipe(z(i=>i!==null),st(i=>{let r=!1,o=new AbortController,a=()=>!r&&this.currentTransition?.id===i.id;return v(i).pipe(st(s=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",L.SupersededByNewNavigation),Z;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl=="string"?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:c?F(h({},c),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let d=!t.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=s.extras.onSameUrlNavigation??t.onSameUrlNavigation;if(!d&&m!=="reload")return this.events.next(new yt(s.id,this.urlSerializer.serialize(s.rawUrl),"",Ce.IgnoredSameUrlNavigation)),s.resolve(!1),Z;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return v(s).pipe(st(p=>(this.events.next(new Bt(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?Z:Promise.resolve(p))),gs(this.environmentInjector,this.configLoader,this.rootComponentType,t.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),B(p=>{i.targetSnapshot=p.targetSnapshot,i.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(k=>(k.finalUrl=p.urlAfterRedirects,k)),this.events.next(new Re)}),st(p=>K(i.routesRecognizeHandler.deferredHandle??v(void 0)).pipe(I(()=>p))),B(()=>{let p=new Se(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:p,extractedUrl:k,source:Lt,restoredState:ut,extras:Nt}=s,ae=new Bt(p,this.urlSerializer.serialize(k),Lt,ut);this.events.next(ae);let Di=go(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=F(h({},s),{targetSnapshot:Di,urlAfterRedirects:k,extras:F(h({},Nt),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(se=>(se.finalUrl=k,se)),v(i)}else return this.events.next(new yt(s.id,this.urlSerializer.serialize(s.extractedUrl),"",Ce.IgnoredByUrlHandlingStrategy)),s.resolve(!1),Z}),I(s=>{let c=new ri(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(c),this.currentTransition=i=F(h({},s),{guards:Aa(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),i}),$a(s=>this.events.next(s)),st(s=>{if(i.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!="boolean")throw fi(this.urlSerializer,s.guardsResult);let c=new oi(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(c),!a())return Z;if(!s.guardsResult)return this.cancelNavigationTransition(s,"",L.GuardRejected),Z;if(s.guards.canActivateChecks.length===0)return v(s);let d=new ai(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(d),!a())return Z;let m=!1;return v(s).pipe(fs(this.paramsInheritanceStrategy),B({next:()=>{m=!0;let p=new si(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(p)},complete:()=>{m||this.cancelNavigationTransition(s,"",L.NoDataFromResolver)}}))}),Zr(s=>{let c=m=>{let p=[];if(m.routeConfig?._loadedComponent)m.component=m.routeConfig?._loadedComponent;else if(m.routeConfig?.loadComponent){let k=m._environmentInjector;p.push(this.configLoader.loadComponent(k,m.routeConfig).then(Lt=>{m.component=Lt}))}for(let k of m.children)p.push(...c(k));return p},d=c(s.targetSnapshot.root);return d.length===0?v(s):K(Promise.all(d).then(()=>s))}),Zr(()=>this.afterPreactivation()),st(()=>{let{currentSnapshot:s,targetSnapshot:c}=i,d=this.createViewTransition?.(this.environmentInjector,s.root,c.root);return d?K(d).pipe(I(()=>i)):v(i)}),Ct(1),st(s=>{let c=Ma(t.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);this.currentTransition=i=s=F(h({},s),{targetRouterState:c}),this.currentNavigation.update(m=>(m.targetRouterState=c,m)),this.events.next(new Kt);let d=i.beforeActivateHandler.deferredHandle;return d?K(d.then(()=>s)):v(s)}),B(s=>{new nn(t.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),a()&&(r=!0,this.currentNavigation.update(c=>(c.abort=xs,c)),this.lastSuccessfulNavigation.set(M(this.currentNavigation)),this.events.next(new nt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),U(ko(o.signal).pipe(z(()=>!r&&!i.targetRouterState),B(()=>{this.cancelNavigationTransition(i,o.signal.reason+"",L.Aborted)}))),B({complete:()=>{r=!0}}),U(this.transitionAbortWithErrorSubject.pipe(B(s=>{throw s}))),En(()=>{o.abort(),r||this.cancelNavigationTransition(i,"",L.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Ai(s=>{if(r=!0,this.destroyed)return i.resolve(!1),Z;if(wo(s))this.events.next(new it(i.id,this.urlSerializer.serialize(i.extractedUrl),s.message,s.cancellationCode)),Ea(s)?this.events.next(new Yt(s.url,s.navigationBehaviorOptions)):i.resolve(!1);else{let c=new $t(i.id,this.urlSerializer.serialize(i.extractedUrl),s,i.targetSnapshot??void 0);try{let d=Y(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(d instanceof Jt){let{message:m,cancellationCode:p}=fi(this.urlSerializer,d);this.events.next(new it(i.id,this.urlSerializer.serialize(i.extractedUrl),m,p)),this.events.next(new Yt(d.redirectTo,d.navigationBehaviorOptions))}else throw this.events.next(c),s}catch(d){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(d)}}return Z}))}))}cancelNavigationTransition(t,i,r){let o=new it(t.id,this.urlSerializer.serialize(t.extractedUrl),i,r);this.events.next(o),t.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let t=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=M(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return t.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function ks(e){return e!==we}var jo=new x("");var Fo=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:()=>l(Cs),providedIn:"root"})}return e})(),_i=class{shouldDetach(n){return!1}store(n,t){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,t){return n.routeConfig===t.routeConfig}shouldDestroyInjector(n){return!0}},Cs=(()=>{class e extends _i{static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),xi=(()=>{class e{urlSerializer=l(ee);options=l(re,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=l(He);urlHandlingStrategy=l(wi);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new G;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:t,initialUrl:i,targetBrowserUrl:r}){let o=t!==void 0?this.urlHandlingStrategy.merge(t,i):i,a=r??o;return a instanceof G?this.urlSerializer.serialize(a):a}routerUrlState(t){return t?.targetBrowserUrl===void 0||t?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(t.finalUrl)}}commitTransition({targetRouterState:t,finalUrl:i,initialUrl:r}){i&&t?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=t):this.rawUrlTree=r}routerState=go(null,l(Rt));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:()=>l(Ss),providedIn:"root"})}return e})(),Ss=(()=>{class e extends xi{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(t){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{t(i.url,i.state,"popstate",{replaceUrl:!0})})})}handleRouterEvent(t,i){t instanceof Bt?this.updateStateMemento():t instanceof yt?this.commitTransition(i):t instanceof Se?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):t instanceof Kt?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):t instanceof it&&!po(t)?this.restoreHistory(i):t instanceof $t?this.restoreHistory(i,!0):t instanceof nt&&(this.lastSuccessfulId=t.id,this.currentPageId=this.browserPageId)}setBrowserUrl(t,i){let{extras:r,id:o}=i,{replaceUrl:a,state:s}=r;if(this.location.isCurrentPathEqualTo(t)||a){let c=this.browserPageId,d=h(h({},s),this.generateNgRouterState(o,c,i));this.location.replaceState(t,"",d)}else{let c=h(h({},s),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(t,"",c)}}restoreHistory(t,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===t.finalUrl&&o===0&&(this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(t),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:t}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,t??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(t,i,r){return this.canceledNavigationResolution==="computed"?h({navigationId:t,\u0275routerPageId:i},this.routerUrlState(r)):h({navigationId:t},this.routerUrlState(r))}static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function un(e,n){e.events.pipe(z(t=>t instanceof nt||t instanceof it||t instanceof $t||t instanceof yt),I(t=>t instanceof nt||t instanceof yt?0:(t instanceof it?t.code===L.Redirect||t.code===L.SupersededByNewNavigation:!1)?2:1),z(t=>t!==2),Ct(1)).subscribe(()=>{n()})}var j=(()=>{class e{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=l($n);stateManager=l(xi);options=l(re,{optional:!0})||{};pendingTasks=l(On);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=l(Uo);urlSerializer=l(ee);location=l(He);urlHandlingStrategy=l(wi);injector=l(Rt);_events=new O;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=l(Fo);injectorCleanup=l(jo,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=l(Le,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!l(bi,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:t=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new Pe;subscribeToNavigationEvents(){let t=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=M(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof it&&i.code!==L.Redirect&&i.code!==L.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof nt)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof Yt){let a=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),c=h({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||ks(r.source)},a);this.scheduleNavigation(s,we,null,c,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}Sa(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(t)}resetRootComponentType(t){this.routerState.root.component=t,this.navigationTransitions.rootComponentType=t}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),we,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((t,i,r,o)=>{this.navigateToSyncWithBrowser(t,r,i,o)})}navigateToSyncWithBrowser(t,i,r,o){let a=r?.navigationId?r:null,s=r?.\u0275routerUrl??t;if(r?.\u0275routerUrl&&(o=F(h({},o),{browserUrl:t})),r){let d=h({},r);delete d.navigationId,delete d.\u0275routerPageId,delete d.\u0275routerUrl,Object.keys(d).length!==0&&(o.state=d)}let c=this.parseUrl(s);this.scheduleNavigation(c,i,a,o).catch(d=>{this.disposed||this.injector.get(ze)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return M(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(t){this.config=t.map(mn),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(t,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:c}=i,d=c?this.currentUrlTree.fragment:a,m=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":m=h(h({},this.currentUrlTree.queryParams),o);break;case"preserve":m=this.currentUrlTree.queryParams;break;default:m=o||null}m!==null&&(m=this.removeEmptyProps(m));let p;try{let k=r?r.snapshot:this.routerState.snapshot.root;p=lo(k)}catch{(typeof t[0]!="string"||t[0][0]!=="/")&&(t=[]),p=this.currentUrlTree.root}return mo(p,t,m,d??null,this.urlSerializer)}navigateByUrl(t,i={skipLocationChange:!1}){let r=Ot(t)?t:this.parseUrl(t),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,we,null,i)}navigate(t,i={skipLocationChange:!1}){return Rs(t),this.navigateByUrl(this.createUrlTree(t,i),i)}serializeUrl(t){return this.urlSerializer.serialize(t)}parseUrl(t){try{return this.urlSerializer.parse(t)}catch{return this.console.warn(An(4018,!1)),this.urlSerializer.parse("/")}}isActive(t,i){let r;if(i===!0?r=h({},to):i===!1?r=h({},Wi):r=h(h({},Wi),i),Ot(t))return Hr(this.currentUrlTree,t,r);let o=this.parseUrl(t);return Hr(this.currentUrlTree,o,r)}removeEmptyProps(t){return Object.entries(t).reduce((i,[r,o])=>(o!=null&&(i[r]=o),i),{})}scheduleNavigation(t,i,r,o,a){if(this.disposed)return Promise.resolve(!1);let s,c,d;a?(s=a.resolve,c=a.reject,d=a.promise):d=new Promise((p,k)=>{s=p,c=k});let m=this.pendingTasks.add();return un(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:t,extras:o,resolve:s,reject:c,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();function Rs(e){for(let n=0;n<e.length;n++)if(e[n]==null)throw new S(4008,!1)}var Es=(()=>{class e{router=l(j);stateManager=l(xi);fragment=y("");queryParams=y({});path=y("");serializer=l(ee);constructor(){this.updateState(),this.router.events?.subscribe(t=>{t instanceof nt&&this.updateState()})}updateState(){let{fragment:t,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(t),this.queryParams.set(r),this.path.set(this.serializer.serialize(new G(i)))}static \u0275fac=function(i){return new(i||e)};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),ki=(()=>{class e{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=l(new Kn("href"),{optional:!0});reactiveHref=Zn(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return M(this.reactiveHref)}set href(t){this.reactiveHref.set(t)}set target(t){this._target.set(t)}get target(){return M(this._target)}_target=y(void 0);set queryParams(t){this._queryParams.set(t)}get queryParams(){return M(this._queryParams)}_queryParams=y(void 0,{equal:()=>!1});set fragment(t){this._fragment.set(t)}get fragment(){return M(this._fragment)}_fragment=y(void 0);set queryParamsHandling(t){this._queryParamsHandling.set(t)}get queryParamsHandling(){return M(this._queryParamsHandling)}_queryParamsHandling=y(void 0);set state(t){this._state.set(t)}get state(){return M(this._state)}_state=y(void 0,{equal:()=>!1});set info(t){this._info.set(t)}get info(){return M(this._info)}_info=y(void 0,{equal:()=>!1});set relativeTo(t){this._relativeTo.set(t)}get relativeTo(){return M(this._relativeTo)}_relativeTo=y(void 0);set preserveFragment(t){this._preserveFragment.set(t)}get preserveFragment(){return M(this._preserveFragment)}_preserveFragment=y(!1);set skipLocationChange(t){this._skipLocationChange.set(t)}get skipLocationChange(){return M(this._skipLocationChange)}_skipLocationChange=y(!1);set replaceUrl(t){this._replaceUrl.set(t)}get replaceUrl(){return M(this._replaceUrl)}_replaceUrl=y(!1);isAnchorElement;onChanges=new O;applicationErrorHandler=l(ze);options=l(re,{optional:!0});reactiveRouterState=l(Es);constructor(t,i,r,o,a,s){this.router=t,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=s;let c=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=c==="a"||c==="area"||!!(typeof customElements=="object"&&customElements.get(c)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(t){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",t)}ngOnChanges(t){this.onChanges.next(this)}routerLinkInput=y(null);set routerLink(t){t==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Ot(t)?this.routerLinkInput.set(t):this.routerLinkInput.set(Array.isArray(t)?t:[t]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(t,i,r,o,a){let s=this._urlTree();if(s===null||this.isAnchorElement&&(t!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let c={skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info};return this.router.navigateByUrl(s,c)?.catch(d=>{this.applicationErrorHandler(d)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(t,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,t,i):r.removeAttribute(o,t)}_urlTree=zi(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let t=r=>r==="preserve"||r==="merge";(t(this._queryParamsHandling())||t(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let i=this.routerLinkInput();return i===null||!this.router.createUrlTree?null:Ot(i)?i:this.router.createUrlTree(i,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(t,i)=>this.computeHref(t)===this.computeHref(i)});get urlTree(){return M(this._urlTree)}computeHref(t){return t!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(t))??"":null}static \u0275fac=function(i){return new(i||e)($(j),$(wt),Nn("tabindex"),$(ue),$(J),$(Xn))};static \u0275dir=N({type:e,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&tt("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&lt("href",r.reactiveHref(),jn)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",$e],skipLocationChange:[2,"skipLocationChange","skipLocationChange",$e],replaceUrl:[2,"replaceUrl","replaceUrl",$e],routerLink:"routerLink"},features:[me]})}return e})();var As=new x("");function pn(e,...n){return Fe([{provide:Le,multi:!0,useValue:e},[],{provide:wt,useFactory:Ts},{provide:Vn,multi:!0,useFactory:Os},n.map(t=>t.\u0275providers)])}function Ts(){return l(j).routerState.root}function Os(){let e=l(gt);return n=>{let t=e.get(qn);if(n!==t.components[0])return;let i=e.get(j),r=e.get(Ls);e.get(Ns)===1&&i.initialNavigation(),e.get(Ps,null,{optional:!0})?.setUpPreloading(),e.get(As,null,{optional:!0})?.init(),i.resetRootComponentType(t.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var Ls=new x("",{factory:()=>new O}),Ns=new x("",{factory:()=>1});var Ps=new x("");var Us="@",js=(()=>{class e{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=l(gt);loadingSchedulerFn=l(Fs,{optional:!0});_engine;constructor(t,i,r,o,a){this.doc=t,this.delegate=i,this.zone=r,this.animationType=o,this.moduleImpl=a}ngOnDestroy(){this._engine?.flush()}loadImpl(){let t=()=>this.moduleImpl??import("./chunk-CQBM23RR.js").then(r=>r),i;return this.loadingSchedulerFn?i=this.loadingSchedulerFn(t):i=t(),i.catch(r=>{throw new S(5300,!1)}).then(({\u0275createEngine:r,\u0275AnimationRendererFactory:o})=>{this._engine=r(this.animationType,this.doc);let a=new o(this.delegate,this._engine,this.zone);return this.delegate=a,a})}createRenderer(t,i){let r=this.delegate.createRenderer(t,i);if(r.\u0275type===0)return r;typeof r.throwOnSyntheticProps=="boolean"&&(r.throwOnSyntheticProps=!1);let o=new fn(r);return i?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(a=>{let s=a.createRenderer(t,i);o.use(s),this.scheduler??=this.injector.get(Ln,null,{optional:!0}),this.scheduler?.notify(10)}).catch(a=>{o.use(r)}),o}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(t){this._engine?.flush(),this.delegate.componentReplaced?.(t)}static \u0275fac=function(i){Ui()};static \u0275prov=C({token:e,factory:e.\u0275fac})}return e})(),fn=class{delegate;replay=[];\u0275type=1;constructor(n){this.delegate=n}use(n){if(this.delegate=n,this.replay!==null){for(let t of this.replay)t(n);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(n,t){return this.delegate.createElement(n,t)}createComment(n){return this.delegate.createComment(n)}createText(n){return this.delegate.createText(n)}get destroyNode(){return this.delegate.destroyNode}appendChild(n,t){this.delegate.appendChild(n,t)}insertBefore(n,t,i,r){this.delegate.insertBefore(n,t,i,r)}removeChild(n,t,i,r){this.delegate.removeChild(n,t,i,r)}selectRootElement(n,t){return this.delegate.selectRootElement(n,t)}parentNode(n){return this.delegate.parentNode(n)}nextSibling(n){return this.delegate.nextSibling(n)}setAttribute(n,t,i,r){this.delegate.setAttribute(n,t,i,r)}removeAttribute(n,t,i){this.delegate.removeAttribute(n,t,i)}addClass(n,t){this.delegate.addClass(n,t)}removeClass(n,t){this.delegate.removeClass(n,t)}setStyle(n,t,i,r){this.delegate.setStyle(n,t,i,r)}removeStyle(n,t,i){this.delegate.removeStyle(n,t,i)}setProperty(n,t,i){this.shouldReplay(t)&&this.replay.push(r=>r.setProperty(n,t,i)),this.delegate.setProperty(n,t,i)}setValue(n,t){this.delegate.setValue(n,t)}listen(n,t,i,r){return this.shouldReplay(t)&&this.replay.push(o=>o.listen(n,t,i,r)),this.delegate.listen(n,t,i,r)}shouldReplay(n){return this.replay!==null&&n.startsWith(Us)}},Fs=new x("");function zo(e="animations"){return Pi("NgAsyncAnimations"),Fe([{provide:Fn,useFactory:()=>new js(l(Ut),l(tr),l(ft),e)},{provide:Un,useValue:e==="noop"?"NoopAnimations":"BrowserAnimations"}])}var ht=class e{constructor(n,t){this.http=n;this.router=t}tokenKey="ess_token";login(n,t){return this.http.post("https://jsonplaceholder.typicode.com/posts",{email:n,password:t}).pipe(B(i=>{let r="mock-jwt-token-"+n;localStorage.setItem(this.tokenKey,r)}))}logout(){localStorage.removeItem(this.tokenKey),this.router.navigate(["/login"])}getToken(){return localStorage.getItem(this.tokenKey)}isLoggedIn(){return!!this.getToken()}static \u0275fac=function(t){return new(t||e)(Pt(ir),Pt(j))};static \u0275prov=C({token:e,factory:e.\u0275fac,providedIn:"root"})};function Hs(e,n){e&1&&(f(0,"mat-error"),b(1," Email is required "),g())}function Vs(e,n){e&1&&(f(0,"mat-error"),b(1," Enter a valid email address "),g())}function qs(e,n){e&1&&(f(0,"mat-error"),b(1," Password is required "),g())}function Gs(e,n){e&1&&(f(0,"mat-error"),b(1," Password must be at least 6 characters "),g())}function Qs(e,n){if(e&1&&(f(0,"div",11),b(1),g()),e&2){let t=dt();D(),Fi(" ",t.errorMessage," ")}}var Ci=class e{constructor(n,t,i){this.fb=n;this.router=t;this.authService=i;this.loginForm=this.fb.group({email:["",[fe.required,fe.email]],password:["",[fe.required,fe.minLength(6)]]})}loginForm;hidePassword=!0;isLoading=!1;errorMessage="";onSubmit(){if(this.loginForm.valid){this.isLoading=!0,this.errorMessage="";let{email:n,password:t}=this.loginForm.value;this.authService.login(n,t).subscribe({next:i=>{this.isLoading=!1,this.router.navigate(["/dashboard"])},error:i=>{this.isLoading=!1,this.errorMessage="Login failed. Please try again."}})}}static \u0275fac=function(t){return new(t||e)($(hr),$(j),$(ht))};static \u0275cmp=R({type:e,selectors:[["app-login"]],decls:29,vars:10,consts:[[1,"login-container"],[1,"login-card"],[3,"ngSubmit","formGroup"],["appearance","outline",1,"full-width"],["matInput","","formControlName","email","type","email","placeholder","you@company.com"],["matSuffix",""],[4,"ngIf"],["matInput","","formControlName","password",3,"type"],["mat-icon-button","","matSuffix","","type","button",3,"click"],["class","error-msg",4,"ngIf"],["mat-raised-button","","color","primary","type","submit",1,"full-width",3,"disabled"],[1,"error-msg"]],template:function(t,i){if(t&1&&(f(0,"div",0)(1,"mat-card",1)(2,"mat-card-header")(3,"mat-card-title"),b(4,"Employee Self Service"),g(),f(5,"mat-card-subtitle"),b(6,"Sign in to your account"),g()(),f(7,"mat-card-content")(8,"form",2),tt("ngSubmit",function(){return i.onSubmit()}),f(9,"mat-form-field",3)(10,"mat-label"),b(11,"Email"),g(),ot(12,"input",4),f(13,"mat-icon",5),b(14,"email"),g(),jt(15,Hs,2,0,"mat-error",6)(16,Vs,2,0,"mat-error",6),g(),f(17,"mat-form-field",3)(18,"mat-label"),b(19,"Password"),g(),ot(20,"input",7),f(21,"button",8),tt("click",function(){return i.hidePassword=!i.hidePassword}),f(22,"mat-icon"),b(23),g()(),jt(24,qs,2,0,"mat-error",6)(25,Gs,2,0,"mat-error",6),g(),jt(26,Qs,2,1,"div",9),f(27,"button",10),b(28),g()()()()()),t&2){let r,o,a,s;D(8),H("formGroup",i.loginForm),D(7),H("ngIf",(r=i.loginForm.get("email"))==null?null:r.hasError("required")),D(),H("ngIf",(o=i.loginForm.get("email"))==null?null:o.hasError("email")),D(4),H("type",i.hidePassword?"password":"text"),D(3),Qn(i.hidePassword?"visibility_off":"visibility"),D(),H("ngIf",(a=i.loginForm.get("password"))==null?null:a.hasError("required")),D(),H("ngIf",(s=i.loginForm.get("password"))==null?null:s.hasError("minlength")),D(),H("ngIf",i.errorMessage),D(),H("disabled",i.loginForm.invalid||i.isLoading),D(),Fi(" ",i.isLoading?"Signing in...":"Login"," ")}},dependencies:[ur,lr,ar,sr,cr,mr,dr,Rr,Sr,xr,kr,Cr,Ir,Mr,Qe,Or,Ge,Fr,Lr,Pr,jr,Ur,Nr,Ze,We,Ve],styles:[".login-container[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;height:80vh}.login-card[_ngcontent-%COMP%]{width:100%;max-width:420px;padding:1rem}.login-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]{margin-bottom:1.5rem}.full-width[_ngcontent-%COMP%]{width:100%;margin-bottom:1rem}.error-msg[_ngcontent-%COMP%]{color:#f44336;font-size:13px;margin-bottom:1rem;padding:8px 12px;background:#fdecea;border-radius:4px}"]})};var oe=(e,n)=>{let t=l(ht),i=l(j);return t.isLoggedIn()?!0:(i.navigate(["/login"]),!1)};var $o=[{path:"",redirectTo:"login",pathMatch:"full"},{path:"login",component:Ci},{path:"dashboard",loadComponent:()=>import("./chunk-XFTU5CK3.js").then(e=>e.Dashboard),canActivate:[oe]},{path:"leave",loadComponent:()=>import("./chunk-COTD3CUU.js").then(e=>e.Leave),canActivate:[oe]},{path:"payslip",loadComponent:()=>import("./chunk-WWUQR5EF.js").then(e=>e.Payslip),canActivate:[oe]},{path:"attendance",loadComponent:()=>import("./chunk-VQJD6HQL.js").then(e=>e.Attendance),canActivate:[oe]},{path:"chatbot",loadComponent:()=>import("./chunk-ZYJOVY5Z.js").then(e=>e.Chatbot),canActivate:[oe]}];var Ho=(e,n)=>{let i=l(ht).getToken();if(i){let r=e.clone({setHeaders:{Authorization:`Bearer ${i}`}});return n(r)}return n(e)};var Vo={providers:[pn($o),nr(rr([Ho])),zo()]};var Mi=["*"],Zs=["content"],Ks=[[["mat-drawer"]],[["mat-drawer-content"]],"*"],Ys=["mat-drawer","mat-drawer-content","*"];function Xs(e,n){if(e&1){let t=pe();f(0,"div",1),tt("click",function(){le(t);let r=dt();return de(r._onBackdropClicked())}),g()}if(e&2){let t=dt();P("mat-drawer-shown",t._isShowingBackdrop())}}function Js(e,n){e&1&&(f(0,"mat-drawer-content"),w(1,2),g())}var tc=[[["mat-sidenav"]],[["mat-sidenav-content"]],"*"],ec=["mat-sidenav","mat-sidenav-content","*"];function ic(e,n){if(e&1){let t=pe();f(0,"div",1),tt("click",function(){le(t);let r=dt();return de(r._onBackdropClicked())}),g()}if(e&2){let t=dt();P("mat-drawer-shown",t._isShowingBackdrop())}}function nc(e,n){e&1&&(f(0,"mat-sidenav-content"),w(1,2),g())}var rc=`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--mat-sidenav-content-text-color, var(--mat-sys-on-background));
  background-color: var(--mat-sidenav-content-background-color, var(--mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--mat-sidenav-scrim-color, color-mix(in srgb, var(--mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--mat-sidenav-container-text-color, var(--mat-sys-on-surface-variant));
  box-shadow: var(--mat-sidenav-container-elevation-shadow, none);
  background-color: var(--mat-sidenav-container-background-color, var(--mat-sys-surface));
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  width: var(--mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`;var oc=new x("MAT_DRAWER_DEFAULT_AUTOSIZE",{providedIn:"root",factory:()=>!1}),bn=new x("MAT_DRAWER_CONTAINER"),Si=(()=>{class e extends Gt{_platform=l(Dt);_changeDetectorRef=l(It);_container=l(_n);constructor(){let t=l(J),i=l(zr),r=l(ft);super(t,i,r)}ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()})}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:i}=this._container;return t!=null&&t.mode!=="over"&&t.opened||i!=null&&i.mode!=="over"&&i.opened}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=R({type:e,selectors:[["mat-drawer-content"]],hostAttrs:[1,"mat-drawer-content"],hostVars:6,hostBindings:function(i,r){i&2&&(Be("margin-left",r._container._contentMargins.left,"px")("margin-right",r._container._contentMargins.right,"px"),P("mat-drawer-content-hidden",r._shouldBeHidden()))},features:[Mt([{provide:Gt,useExisting:e}]),ct],ngContentSelectors:Mi,decls:1,vars:0,template:function(i,r){i&1&&(et(),w(0))},encapsulation:2,changeDetection:0})}return e})(),vn=(()=>{class e{_elementRef=l(J);_focusTrapFactory=l(br);_focusMonitor=l(pr);_platform=l(Dt);_ngZone=l(ft);_renderer=l(ue);_interactivityChecker=l(_r);_doc=l(Ut);_container=l(bn,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t==="end"?"end":"start",t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position="start";get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next()}_mode="over";get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=V(t)}_disableClose=!1;get autoFocus(){let t=this._autoFocus;return t??(this.mode==="side"?"dialog":"first-tabbable")}set autoFocus(t){(t==="true"||t==="false"||t==null)&&(t=V(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(V(t))}_opened=y(!1);_openedVia=null;_animationStarted=new O;_animationEnd=new O;openedChange=new rt(!0);_openedStream=this.openedChange.pipe(z(t=>t),I(()=>{}));openedStart=this._animationStarted.pipe(z(()=>this.opened),Oi(void 0));_closedStream=this.openedChange.pipe(z(t=>!t),I(()=>{}));closedStart=this._animationStarted.pipe(z(()=>!this.opened),Oi(void 0));_destroyed=new O;onPositionChanged=new rt;_content;_modeChanged=new O;_injector=l(gt);_changeDetectorRef=l(It);constructor(){this.openedChange.pipe(U(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||"program")}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,i=this._elementRef.nativeElement;return[t.listen(i,"keydown",r=>{r.keyCode===27&&!this.disableClose&&!yr(r)&&this._ngZone.run(()=>{this.close(),r.stopPropagation(),r.preventDefault()})}),t.listen(i,"transitionend",this._handleTransitionEvent),t.listen(i,"transitioncancel",this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_forceFocus(t,i){this._interactivityChecker.isFocusable(t)||(t.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{o(),a(),t.removeAttribute("tabindex")},o=this._renderer.listen(t,"blur",r),a=this._renderer.listen(t,"mousedown",r)})),t.focus(i)}_focusByCssSelector(t,i){let r=this._elementRef.nativeElement.querySelector(t);r&&this._forceFocus(r,i)}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case"dialog":return;case!0:case"first-tabbable":he(()=>{!this._focusTrap.focusInitialElement()&&typeof t.focus=="function"&&t.focus()},{injector:this._injector});break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]');break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(t){this.autoFocus!=="dialog"&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position==="end"&&this._updatePositionInParent("end"),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,"mouse")}toggle(t=!this.opened,i){t&&i&&(this._openedVia=i);let r=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||"program");return t||(this._openedVia=null),r}_setOpen(t,i,r){return t===this.opened?Promise.resolve(t?"open":"close"):(this._opened.set(t),this._container?._transitionsEnabled?(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()}),this._elementRef.nativeElement.classList.toggle("mat-drawer-opened",t),!t&&i&&this._restoreFocus(r),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(o=>{this.openedChange.pipe(Ct(1)).subscribe(a=>o(a?"open":"close"))}))}_setIsAnimating(t){this._elementRef.nativeElement.classList.toggle("mat-drawer-animating",t)}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let i=this._elementRef.nativeElement,r=i.parentNode;t==="end"?(this._anchor||(this._anchor=this._doc.createComment("mat-drawer-anchor"),r.insertBefore(this._anchor,i)),r.appendChild(i)):this._anchor&&this._anchor.parentNode.insertBefore(i,this._anchor)}_handleTransitionEvent=t=>{let i=this._elementRef.nativeElement;t.target===i&&this._ngZone.run(()=>{t.type==="transitionend"&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static \u0275fac=function(i){return new(i||e)};static \u0275cmp=R({type:e,selectors:[["mat-drawer"]],viewQuery:function(i,r){if(i&1&&ge(Zs,5),i&2){let o;E(o=A())&&(r._content=o.first)}},hostAttrs:[1,"mat-drawer"],hostVars:12,hostBindings:function(i,r){i&2&&(lt("align",null)("tabIndex",r.mode!=="side"?"-1":null),Be("visibility",!r._container&&!r.opened?"hidden":null),P("mat-drawer-end",r.position==="end")("mat-drawer-over",r.mode==="over")("mat-drawer-push",r.mode==="push")("mat-drawer-side",r.mode==="side"))},inputs:{position:"position",mode:"mode",disableClose:"disableClose",autoFocus:"autoFocus",opened:"opened"},outputs:{openedChange:"openedChange",_openedStream:"opened",openedStart:"openedStart",_closedStream:"closed",closedStart:"closedStart",onPositionChanged:"positionChanged"},exportAs:["matDrawer"],ngContentSelectors:Mi,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(i,r){i&1&&(et(),f(0,"div",1,0),w(2),g())},dependencies:[Gt],encapsulation:2,changeDetection:0})}return e})(),_n=(()=>{class e{_dir=l(wr,{optional:!0});_element=l(J);_ngZone=l(ft);_changeDetectorRef=l(It);_animationDisabled=qe();_transitionsEnabled=!1;_allDrawers;_drawers=new Pn;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=V(t)}_autosize=l(oc);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:V(t)}_backdropOverride=null;backdropClick=new rt;_start=null;_end=null;_left=null;_right=null;_destroyed=new O;_doCheckSubject=new O;_contentMargins={left:null,right:null};_contentMarginChanges=new O;get scrollable(){return this._userContent||this._content}_injector=l(gt);constructor(){let t=l(Dt),i=l(Br);this._dir?.change.pipe(U(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),i.change().pipe(U(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add("mat-drawer-transition"),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(ce(this._allDrawers),U(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(i=>!i._container||i._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(ce(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Dn(10),U(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,i=0;if(this._left&&this._left.opened){if(this._left.mode=="side")t+=this._left._getWidth();else if(this._left.mode=="push"){let r=this._left._getWidth();t+=r,i-=r}}if(this._right&&this._right.opened){if(this._right.mode=="side")i+=this._right._getWidth();else if(this._right.mode=="push"){let r=this._right._getWidth();i+=r,t-=r}}t=t||null,i=i||null,(t!==this._contentMargins.left||i!==this._contentMargins.right)&&(this._contentMargins={left:t,right:i},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(U(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!=="side"&&t.openedChange.pipe(U(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(U(this._drawers.changes)).subscribe(()=>{he({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(U(je(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let i=this._element.nativeElement.classList,r="mat-drawer-container-has-open";t?i.add(r):i.remove(r)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position=="end"?(this._end!=null,this._end=t):(this._start!=null,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value==="rtl"?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!="over"||this._isDrawerOpen(this._end)&&this._end.mode!="over"}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!=="side":this._backdropOverride}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=R({type:e,selectors:[["mat-drawer-container"]],contentQueries:function(i,r,o){if(i&1&&_t(o,Si,5)(o,vn,5),i&2){let a;E(a=A())&&(r._content=a.first),E(a=A())&&(r._allDrawers=a)}},viewQuery:function(i,r){if(i&1&&ge(Si,5),i&2){let o;E(o=A())&&(r._userContent=o.first)}},hostAttrs:[1,"mat-drawer-container"],hostVars:2,hostBindings:function(i,r){i&2&&P("mat-drawer-container-explicit-backdrop",r._backdropOverride)},inputs:{autosize:"autosize",hasBackdrop:"hasBackdrop"},outputs:{backdropClick:"backdropClick"},exportAs:["matDrawerContainer"],features:[Mt([{provide:bn,useExisting:e}])],ngContentSelectors:Ys,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(i,r){i&1&&(et(Ks),Vt(0,Xs,1,2,"div",0),w(1),w(2,1),Vt(3,Js,2,0,"mat-drawer-content")),i&2&&(qt(r.hasBackdrop?0:-1),D(3),qt(r._content?-1:3))},dependencies:[Si],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--mat-sidenav-content-text-color, var(--mat-sys-on-background));
  background-color: var(--mat-sidenav-content-background-color, var(--mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--mat-sidenav-scrim-color, color-mix(in srgb, var(--mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--mat-sidenav-container-text-color, var(--mat-sys-on-surface-variant));
  box-shadow: var(--mat-sidenav-container-elevation-shadow, none);
  background-color: var(--mat-sidenav-container-background-color, var(--mat-sys-surface));
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  width: var(--mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2,changeDetection:0})}return e})(),Ri=(()=>{class e extends Si{static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275cmp=R({type:e,selectors:[["mat-sidenav-content"]],hostAttrs:[1,"mat-drawer-content","mat-sidenav-content"],features:[Mt([{provide:Gt,useExisting:e}]),ct],ngContentSelectors:Mi,decls:1,vars:0,template:function(i,r){i&1&&(et(),w(0))},encapsulation:2,changeDetection:0})}return e})(),yn=(()=>{class e extends vn{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(t){this._fixedInViewport=V(t)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(t){this._fixedTopGap=ve(t)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(t){this._fixedBottomGap=ve(t)}_fixedBottomGap=0;static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275cmp=R({type:e,selectors:[["mat-sidenav"]],hostAttrs:[1,"mat-drawer","mat-sidenav"],hostVars:16,hostBindings:function(i,r){i&2&&(lt("tabIndex",r.mode!=="side"?"-1":null)("align",null),Be("top",r.fixedInViewport?r.fixedTopGap:null,"px")("bottom",r.fixedInViewport?r.fixedBottomGap:null,"px"),P("mat-drawer-end",r.position==="end")("mat-drawer-over",r.mode==="over")("mat-drawer-push",r.mode==="push")("mat-drawer-side",r.mode==="side")("mat-sidenav-fixed",r.fixedInViewport))},inputs:{fixedInViewport:"fixedInViewport",fixedTopGap:"fixedTopGap",fixedBottomGap:"fixedBottomGap"},exportAs:["matSidenav"],features:[Mt([{provide:vn,useExisting:e}]),ct],ngContentSelectors:Mi,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(i,r){i&1&&(et(),f(0,"div",1,0),w(2),g())},dependencies:[Gt],encapsulation:2,changeDetection:0})}return e})(),qo=(()=>{class e extends _n{_allDrawers=void 0;_content=void 0;static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275cmp=R({type:e,selectors:[["mat-sidenav-container"]],contentQueries:function(i,r,o){if(i&1&&_t(o,Ri,5)(o,yn,5),i&2){let a;E(a=A())&&(r._content=a.first),E(a=A())&&(r._allDrawers=a)}},hostAttrs:[1,"mat-drawer-container","mat-sidenav-container"],hostVars:2,hostBindings:function(i,r){i&2&&P("mat-drawer-container-explicit-backdrop",r._backdropOverride)},exportAs:["matSidenavContainer"],features:[Mt([{provide:bn,useExisting:e},{provide:_n,useExisting:e}]),ct],ngContentSelectors:ec,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(i,r){i&1&&(et(tc),Vt(0,ic,1,2,"div",0),w(1),w(2,1),Vt(3,nc,2,0,"mat-sidenav-content")),i&2&&(qt(r.hasBackdrop?0:-1),D(3),qt(r._content?-1:3))},dependencies:[Ri],styles:[rc],encapsulation:2,changeDetection:0})}return e})(),Go=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=vt({type:e});static \u0275inj=pt({imports:[Bi,Et,Bi]})}return e})();var sc=["*",[["mat-toolbar-row"]]],cc=["*","mat-toolbar-row"],lc=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return e})(),Qo=(()=>{class e{_elementRef=l(J);_platform=l(Dt);_document=l(Ut);color;_toolbarRows;constructor(){}ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=R({type:e,selectors:[["mat-toolbar"]],contentQueries:function(i,r,o){if(i&1&&_t(o,lc,5),i&2){let a;E(a=A())&&(r._toolbarRows=a)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(i,r){i&2&&(Gn(r.color?"mat-"+r.color:""),P("mat-toolbar-multiple-rows",r._toolbarRows.length>0)("mat-toolbar-single-row",r._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:cc,decls:2,vars:0,template:function(i,r){i&1&&(et(sc),w(0),w(1,1))},styles:[`.mat-toolbar {
  background: var(--mat-toolbar-container-background-color, var(--mat-sys-surface));
  color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--mat-toolbar-title-text-font, var(--mat-sys-title-large-font));
  font-size: var(--mat-toolbar-title-text-size, var(--mat-sys-title-large-size));
  line-height: var(--mat-toolbar-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-weight: var(--mat-toolbar-title-text-weight, var(--mat-sys-title-large-weight));
  letter-spacing: var(--mat-toolbar-title-text-tracking, var(--mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --mat-button-text-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
  --mat-button-outlined-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var Wo=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=vt({type:e});static \u0275inj=pt({imports:[Et]})}return e})();var Zo=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=vt({type:e});static \u0275inj=pt({imports:[Et]})}return e})();var mc=["*"],hc=`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--mat-list-list-item-container-color, transparent);
  border-radius: var(--mat-list-list-item-container-shape, var(--mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--selected::before, .mdc-list-item.mdc-list-item--selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-leading-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-leading-icon-size, 24px);
  height: var(--mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--with-leading-icon:hover .mdc-list-item__start {
  color: var(--mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--mat-list-list-item-leading-avatar-size, 40px);
  height: var(--mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--mat-list-list-item-trailing-supporting-text-font, var(--mat-sys-label-small-font));
  line-height: var(--mat-list-list-item-trailing-supporting-text-line-height, var(--mat-sys-label-small-line-height));
  font-size: var(--mat-list-list-item-trailing-supporting-text-size, var(--mat-sys-label-small-size));
  font-weight: var(--mat-list-list-item-trailing-supporting-text-weight, var(--mat-sys-label-small-weight));
  letter-spacing: var(--mat-list-list-item-trailing-supporting-text-tracking, var(--mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-trailing-icon-size, 24px);
  height: var(--mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--with-trailing-icon:hover .mdc-list-item__end {
  color: var(--mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-supporting-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-selected-trailing-icon-color, var(--mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--mat-list-list-item-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-list-list-item-label-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-list-list-item-label-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-list-list-item-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-list-list-item-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-list-list-item-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-focus-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--mat-list-list-item-supporting-text-color, var(--mat-sys-on-surface-variant));
  font-family: var(--mat-list-list-item-supporting-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-list-list-item-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-list-list-item-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-list-list-item-supporting-text-weight, var(--mat-sys-body-medium-weight));
  letter-spacing: var(--mat-list-list-item-supporting-text-tracking, var(--mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-disabled-leading-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-disabled-trailing-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-disabled-label-text-color, var(--mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--mat-list-list-item-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--disabled::before {
  background-color: var(--mat-list-list-item-disabled-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--mat-list-list-item-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--mat-list-list-item-leading-avatar-shape, var(--mat-sys-corner-full));
  background-color: var(--mat-list-list-item-leading-avatar-color, var(--mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
  --mat-focus-indicator-border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--mat-list-active-indicator-color, var(--mat-sys-secondary-container));
}
`,uc=["unscopedContent"],pc=["text"],gc=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]],fc=["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"];var vc=new x("ListOption"),_c=(()=>{class e{_elementRef=l(J);constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return e})(),bc=(()=>{class e{_elementRef=l(J);constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return e})(),yc=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return e})(),Ko=(()=>{class e{_listOption=l(vc,{optional:!0});constructor(){}_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,hostVars:4,hostBindings:function(i,r){i&2&&P("mdc-list-item__start",r._isAlignedAtStart())("mdc-list-item__end",!r._isAlignedAtStart())}})}return e})(),wc=(()=>{class e extends Ko{static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275dir=N({type:e,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[ct]})}return e})(),xn=(()=>{class e extends Ko{static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275dir=N({type:e,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[ct]})}return e})(),xc=new x("MAT_LIST_CONFIG"),wn=(()=>{class e{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=V(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(V(t))}_disabled=y(!1);_defaultOptions=l(xc,{optional:!0});static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,hostVars:1,hostBindings:function(i,r){i&2&&lt("aria-disabled",r.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return e})(),kc=(()=>{class e{_elementRef=l(J);_ngZone=l(ft);_listBase=l(wn,{optional:!0});_platform=l(Dt);_hostElement;_isButtonElement;_noopAnimations=qe();_avatars;_icons;set lines(t){this._explicitLines=ve(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=V(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(V(t))}_disabled=y(!1);_subscriptions=new Pe;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){l(gr).load(Ar);let t=l(Er,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new Dr(this,this._ngZone,this._hostElement,this._platform,l(gt)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(je(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),r=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let o=this._titles.length===0&&i===1;r.classList.toggle("mdc-list-item__primary-text",o),r.classList.toggle("mdc-list-item__secondary-text",!o)}else r.classList.remove("mdc-list-item__primary-text"),r.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=N({type:e,contentQueries:function(i,r,o){if(i&1&&_t(o,wc,4)(o,xn,4),i&2){let a;E(a=A())&&(r._avatars=a),E(a=A())&&(r._icons=a)}},hostVars:4,hostBindings:function(i,r){i&2&&(lt("aria-disabled",r.disabled)("disabled",r._isButtonElement&&r.disabled||null),P("mdc-list-item--disabled",r.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return e})();var Yo=(()=>{class e extends kc{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=V(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275cmp=R({type:e,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(i,r,o){if(i&1&&_t(o,bc,5)(o,_c,5)(o,yc,5),i&2){let a;E(a=A())&&(r._lines=a),E(a=A())&&(r._titles=a),E(a=A())&&(r._meta=a)}},viewQuery:function(i,r){if(i&1&&ge(uc,5)(pc,5),i&2){let o;E(o=A())&&(r._unscopedContent=o.first),E(o=A())&&(r._itemText=o.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(i,r){i&2&&(lt("aria-current",r._getAriaCurrent()),P("mdc-list-item--activated",r.activated)("mdc-list-item--with-leading-avatar",r._avatars.length!==0)("mdc-list-item--with-leading-icon",r._icons.length!==0)("mdc-list-item--with-trailing-meta",r._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",r._hasBothLeadingAndTrailing())("_mat-animation-noopable",r._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[ct],ngContentSelectors:fc,decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(i,r){i&1&&(et(gc),w(0),f(1,"span",1),w(2,1),w(3,2),f(4,"span",2,0),tt("cdkObserveContent",function(){return r._updateItemLines(!0)}),w(6,3),g()(),w(7,4),w(8,5),ot(9,"div",3))},dependencies:[fr],encapsulation:2,changeDetection:0})}return e})();var Xo=(()=>{class e extends wn{_isNonInteractive=!1;static \u0275fac=(()=>{let t;return function(r){return(t||(t=X(e)))(r||e)}})();static \u0275cmp=R({type:e,selectors:[["mat-nav-list"]],hostAttrs:["role","navigation",1,"mat-mdc-nav-list","mat-mdc-list-base","mdc-list"],exportAs:["matNavList"],features:[Mt([{provide:wn,useExisting:e}]),ct],ngContentSelectors:mc,decls:1,vars:0,template:function(i,r){i&1&&(et(),w(0))},styles:[hc],encapsulation:2,changeDetection:0})}return e})();var Jo=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=vt({type:e});static \u0275inj=pt({imports:[vr,Tr,$r,Et,Zo]})}return e})();function Sc(e,n){e&1&&(f(0,"div"),ot(1,"router-outlet"),g())}function Rc(e,n){if(e&1){let t=pe();f(0,"mat-sidenav-container",2)(1,"mat-sidenav",3)(2,"h3",4),b(3,"ESS Portal"),g(),f(4,"mat-nav-list")(5,"a",5)(6,"mat-icon",6),b(7,"dashboard"),g(),b(8," Dashboard "),g(),f(9,"a",7)(10,"mat-icon",6),b(11,"event_note"),g(),b(12," Leave "),g(),f(13,"a",8)(14,"mat-icon",6),b(15,"receipt"),g(),b(16," Payslip "),g(),f(17,"a",9)(18,"mat-icon",6),b(19,"checklist"),g(),b(20," Attendance "),g(),f(21,"a",10)(22,"mat-icon",6),b(23,"smart_toy"),g(),b(24," HR Assistant "),g()()(),f(25,"mat-sidenav-content")(26,"mat-toolbar",11)(27,"span"),b(28,"Employee Self Service"),g(),ot(29,"span",12),f(30,"button",13),tt("click",function(){le(t);let r=dt();return de(r.logout())}),f(31,"mat-icon"),b(32,"logout"),g()()(),f(33,"div",14),ot(34,"router-outlet"),g()()()}}var Ii=class e{constructor(n,t){this.authService=n;this.router=t;this.router.events.pipe(z(i=>i instanceof nt)).subscribe(i=>{this.showSidebar=!i.url.includes("/login")})}title="ESS Portal";showSidebar=!1;logout(){this.authService.logout()}static \u0275fac=function(t){return new(t||e)($(ht),$(j))};static \u0275cmp=R({type:e,selectors:[["app-root"]],decls:2,vars:2,consts:[[4,"ngIf"],["style","height: 100vh;",4,"ngIf"],[2,"height","100vh"],["mode","side","opened","",2,"width","220px","padding","1rem"],[2,"padding","1rem 0.5rem","font-weight","500"],["mat-list-item","","routerLink","/dashboard"],["matListItemIcon",""],["mat-list-item","","routerLink","/leave"],["mat-list-item","","routerLink","/payslip"],["mat-list-item","","routerLink","/attendance"],["mat-list-item","","routerLink","/chatbot"],["color","primary"],[2,"flex","1"],["mat-icon-button","","title","Logout",3,"click"],[2,"padding","1.5rem"]],template:function(t,i){t&1&&jt(0,Sc,2,0,"div",0)(1,Rc,35,0,"mat-sidenav-container",1),t&2&&(H("ngIf",!i.showSidebar),D(),H("ngIf",i.showSidebar))},dependencies:[Te,ki,Go,yn,qo,Ri,Wo,Qo,Jo,Xo,Yo,xn,Ze,We,Qe,Ge,Jn,Ve],encapsulation:2})};er(Ii,Vo).catch(e=>console.error(e));
