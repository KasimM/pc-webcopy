import{r as Be}from"./lazy-esm-2-CmUhiRZx.js";var q,m,Se,S,ue,ge,ve,z,Y,H,we,se,ne,te,Le,V={},$=[],xe=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,P=Array.isArray;function A(n,e){for(var t in e)n[t]=e[t];return n}function ae(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function Ve(n,e,t){var o,s,i,a={};for(i in e)i=="key"?o=e[i]:i=="ref"?s=e[i]:a[i]=e[i];if(arguments.length>2&&(a.children=arguments.length>3?q.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(i in n.defaultProps)a[i]===void 0&&(a[i]=n.defaultProps[i]);return G(n,a,o,s,null)}function G(n,e,t,o,s){var i={type:n,props:e,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++Se,__i:-1,__u:0};return s==null&&m.vnode!=null&&m.vnode(i),i}function X(n){return n.children}function B(n,e){this.props=n,this.context=e}function v(n,e){if(e==null)return n.__?v(n.__,n.__i+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?v(n):null}function $e(n){if(n.__P&&n.__d){var e=n.__v,t=e.__e,o=[],s=[],i=A({},e);i.__v=e.__v+1,m.vnode&&m.vnode(i),de(n.__P,i,e,n.__n,n.__P.namespaceURI,32&e.__u?[t]:null,o,t??v(e),!!(32&e.__u),s),i.__v=e.__v,i.__.__k[i.__i]=i,Pe(o,i,s),e.__e=e.__=null,i.__e!=t&&Fe(i)}}function Fe(n){if((n=n.__)!=null&&n.__c!=null)return n.__e=n.__c.base=null,n.__k.some(function(e){if(e!=null&&e.__e!=null)return n.__e=n.__c.base=e.__e}),Fe(n)}function oe(n){(!n.__d&&(n.__d=!0)&&S.push(n)&&!j.__r++||ue!=m.debounceRendering)&&((ue=m.debounceRendering)||ge)(j)}function j(){try{for(var n,e=1;S.length;)S.length>e&&S.sort(ve),n=S.shift(),e=S.length,$e(n)}finally{S.length=j.__r=0}}function Ce(n,e,t,o,s,i,a,d,f,c,h){var p,r,l,T,y,N,E=o&&o.__k||$,_=e.length;for(f=je(t,e,E,f,_),p=0;p<_;p++)(l=t.__k[p])!=null&&(r=l.__i!=-1&&E[l.__i]||V,l.__i=p,N=de(n,l,r,s,i,a,d,f,c,h),T=l.__e,l.ref&&r.ref!=l.ref&&(r.ref&&ce(r.ref,null,l),h.push(l.ref,l.__c||T,l)),y==null&&T!=null&&(y=T),4&l.__u?(f=He(l,f,n),r.__e&&(r.__e=null)):typeof l.type=="function"&&N!==void 0?f=N:T&&(f=T.nextSibling),l.__u&=-7);return t.__e=y,f}function je(n,e,t,o,s){var i,a,d,f,c,h=t.length,p=h,r=0;for(n.__k=new Array(s),i=0;i<s;i++)(a=e[i])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=n.__k[i]=G(null,a,null,null,null):P(a)?a=n.__k[i]=G(X,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=n.__k[i]=G(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):n.__k[i]=a,f=i+r,a.__=n,a.__b=n.__b+1,d=null,(c=a.__i=qe(a,t,f,p))!=-1&&(p--,(d=t[c])&&(d.__u|=2)),d==null||d.__v==null?(c==-1&&(s>h?r--:s<h&&r++),typeof a.type!="function"&&(a.__u|=4)):c!=f&&(c==f-1?r--:c==f+1?r++:(c>f?r--:r++,a.__u|=4))):n.__k[i]=null;if(p)for(i=0;i<h;i++)(d=t[i])!=null&&(2&d.__u)==0&&(d.__e==o&&(o=v(d)),We(d,d));return o}function He(n,e,t){var o,s;if(typeof n.type=="function"){for(o=n.__k,s=0;o&&s<o.length;s++)o[s]&&(o[s].__=n,e=He(o[s],e,t));return e}n.__e!=e&&(e&&n.type&&!e.parentNode&&(e=v(n)),e=t.insertBefore(n.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Ke(n,e){return e=e||[],n==null||typeof n=="boolean"||(P(n)?n.some(function(t){Ke(t,e)}):e.push(n)),e}function qe(n,e,t,o){var s,i,a,d=n.key,f=n.type,c=e[t],h=c!=null&&(2&c.__u)==0;if(c===null&&d==null||h&&d==c.key&&f==c.type)return t;if(o>(h?1:0)){for(s=t-1,i=t+1;s>=0||i<e.length;)if((c=e[a=s>=0?s--:i++])!=null&&(2&c.__u)==0&&d==c.key&&f==c.type)return a}return-1}function fe(n,e,t){e[0]=="-"?n.setProperty(e,t??""):n[e]=t==null?"":typeof t!="number"||xe.test(e)?t:t+"px"}function k(n,e,t,o,s){var i,a;e:if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof o=="string"&&(n.style.cssText=o=""),o)for(e in o)t&&e in t||fe(n.style,e,"");if(t)for(e in t)o&&t[e]==o[e]||fe(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")i=e!=(e=e.replace(we,"$1")),a=e.toLowerCase(),e=a in n||e=="onFocusOut"||e=="onFocusIn"?a.slice(2):e.slice(2),n.l||(n.l={}),n.l[e+i]=t,t?o?t[H]=o[H]:(t[H]=se,n.addEventListener(e,i?te:ne,i)):n.removeEventListener(e,i?te:ne,i);else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t))}}function pe(n){return function(e){if(this.l){var t=this.l[e.type+n];if(e[Y]==null)e[Y]=se++;else if(e[Y]<t[H])return;return t(m.event?m.event(e):e)}}}function de(n,e,t,o,s,i,a,d,f,c){var h,p,r,l,T,y,N,E,_,R,F,g,C,he,W,Q,b=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(f=!!(32&t.__u),i=[d=e.__e=t.__e]),(h=m.__b)&&h(e);e:if(typeof b=="function"){p=a.length;try{if(_=e.props,R=b.prototype&&b.prototype.render,F=(h=b.contextType)&&o[h.__c],g=h?F?F.props.value:h.__:o,t.__c?E=(r=e.__c=t.__c).__=r.__E:(R?e.__c=r=new b(_,g):(e.__c=r=new B(_,g),r.constructor=b,r.render=Qe),F&&F.sub(r),r.state||(r.state={}),r.__n=o,l=r.__d=!0,r.__h=[],r._sb=[]),R&&r.__s==null&&(r.__s=r.state),R&&b.getDerivedStateFromProps!=null&&(r.__s==r.state&&(r.__s=A({},r.__s)),A(r.__s,b.getDerivedStateFromProps(_,r.__s))),T=r.props,y=r.state,r.__v=e,l)R&&b.getDerivedStateFromProps==null&&r.componentWillMount!=null&&r.componentWillMount(),R&&r.componentDidMount!=null&&r.__h.push(r.componentDidMount);else{if(R&&b.getDerivedStateFromProps==null&&_!==T&&r.componentWillReceiveProps!=null&&r.componentWillReceiveProps(_,g),e.__v==t.__v||!r.__e&&r.shouldComponentUpdate!=null&&r.shouldComponentUpdate(_,r.__s,g)===!1){e.__v!=t.__v&&(r.props=_,r.state=r.__s,r.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(L){L&&(L.__=e)}),$.push.apply(r.__h,r._sb),r._sb=[],r.__h.length&&a.push(r),d=v(t);break e}r.componentWillUpdate!=null&&r.componentWillUpdate(_,r.__s,g),R&&r.componentDidUpdate!=null&&r.__h.push(function(){r.componentDidUpdate(T,y,N)})}if(r.context=g,r.props=_,r.__P=n,r.__e=!1,C=m.__r,he=0,R)r.state=r.__s,r.__d=!1,C&&C(e),h=r.render(r.props,r.state,r.context),$.push.apply(r.__h,r._sb),r._sb=[];else do r.__d=!1,C&&C(e),h=r.render(r.props,r.state,r.context),r.state=r.__s;while(r.__d&&++he<25);r.state=r.__s,r.getChildContext!=null&&(o=A(A({},o),r.getChildContext())),R&&!l&&r.getSnapshotBeforeUpdate!=null&&(N=r.getSnapshotBeforeUpdate(T,y)),W=h!=null&&h.type===X&&h.key==null?Me(h.props.children):h,d=Ce(n,P(W)?W:[W],e,t,o,s,i,a,d,f,c),r.base=e.__e,e.__u&=-161,r.__h.length&&a.push(r),E&&(r.__E=r.__=null)}catch(L){if(a.length=p,e.__v=null,f||i!=null){if(L.then){for(e.__u|=f?160:128;d&&d.nodeType==8&&d.nextSibling;)d=d.nextSibling;i!=null&&(i[i.indexOf(d)]=null),e.__e=d}else if(i!=null)for(Q=i.length;Q--;)ae(i[Q])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),L.then||De(e),m.__e(L,e,t)}}else i==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):d=e.__e=Xe(t.__e,e,t,o,s,i,a,f,c);return(h=m.diffed)&&h(e),128&e.__u?void 0:d}function De(n){n&&(n.__c&&(n.__c.__e=!0),n.__k&&n.__k.some(De))}function Pe(n,e,t){for(var o=0;o<t.length;o++)ce(t[o],t[++o],t[++o]);m.__c&&m.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(i){i.call(s)})}catch(i){m.__e(i,s.__v)}})}function Me(n){return typeof n!="object"||n==null||n.__b>0?n:P(n)?n.map(Me):n.constructor!==void 0?null:A({},n)}function Xe(n,e,t,o,s,i,a,d,f){var c,h,p,r,l,T,y,N=t.props||V,E=e.props,_=e.type;if(_=="svg"?s="http://www.w3.org/2000/svg":_=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),i!=null){for(c=0;c<i.length;c++)if((l=i[c])&&"setAttribute"in l==!!_&&(_?l.localName==_:l.nodeType==3)){n=l,i[c]=null;break}}if(n==null){if(_==null)return document.createTextNode(E);n=document.createElementNS(s,_,E.is&&E),d&&(m.__m&&m.__m(e,i),d=!1),i=null}if(_==null)N===E||d&&n.data==E||(n.data=E);else{if(i=_=="textarea"&&E.defaultValue!=null?null:i&&q.call(n.childNodes),!d&&i!=null)for(N={},c=0;c<n.attributes.length;c++)N[(l=n.attributes[c]).name]=l.value;for(c in N)l=N[c],c=="dangerouslySetInnerHTML"?p=l:c=="children"||c in E||c=="value"&&"defaultValue"in E||c=="checked"&&"defaultChecked"in E||k(n,c,null,l,s);for(c in E)l=E[c],c=="children"?r=l:c=="dangerouslySetInnerHTML"?h=l:c=="value"?T=l:c=="checked"?y=l:d&&typeof l!="function"||N[c]===l||k(n,c,l,N[c],s);if(h)d||p&&(h.__html==p.__html||h.__html==n.innerHTML)||(n.innerHTML=h.__html),e.__k=[];else if(p&&(n.innerHTML=""),Ce(e.type=="template"?n.content:n,P(r)?r:[r],e,t,o,_=="foreignObject"?"http://www.w3.org/1999/xhtml":s,i,a,i?i[0]:t.__k&&v(t,0),d,f),i!=null)for(c=i.length;c--;)ae(i[c]);d&&_!="textarea"||(c="value",_=="progress"&&T==null?n.removeAttribute("value"):T!=null&&(T!==n[c]||_=="progress"&&!T||_=="option"&&T!=N[c])&&k(n,c,T,N[c],s),c="checked",y!=null&&y!=n[c]&&k(n,c,y,N[c],s))}return n}function ce(n,e,t){try{if(typeof n=="function"){var o=typeof n.__u=="function";o&&n.__u(),o&&e==null||(n.__u=n(e))}else n.current=e}catch(s){m.__e(s,t)}}function We(n,e,t){var o,s;if(m.unmount&&m.unmount(n),(o=n.ref)&&(o.current&&o.current!=n.__e||ce(o,null,e)),(o=n.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){m.__e(i,e)}o.base=o.__P=o.__n=null}if(o=n.__k)for(s=0;s<o.length;s++)o[s]&&We(o[s],e,t||typeof n.type!="function");t||ae(n.__e),n.__c=n.__=n.__e=void 0}function Qe(n,e,t){return this.constructor(n,t)}function jn(n,e,t){var o,s,i,a;e==document&&(e=document.documentElement),m.__&&m.__(n,e),s=(o=!1)?null:e.__k,i=[],a=[],de(e,n=e.__k=Ve(X,null,[n]),s||V,V,e.namespaceURI,s?null:e.firstChild?q.call(e.childNodes):null,i,s?s.__e:e.firstChild,o,a),Pe(i,n,a),n.props.children=null}function Kn(n){function e(t){var o,s;return this.getChildContext||(o=new Set,(s={})[e.__c]=this,this.getChildContext=function(){return s},this.componentWillUnmount=function(){o=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&o.forEach(function(a){a.__e=!0,oe(a)})},this.sub=function(i){o.add(i);var a=i.componentWillUnmount;i.componentWillUnmount=function(){o&&o.delete(i),a&&a.call(i)}}),t.children}return e.__c="__cC"+Le++,e.__=n,e.Provider=e.__l=(e.Consumer=function(t,o){return t.children(o)}).contextType=e,e}q=$.slice,m={__e:function(n,e,t,o){for(var s,i,a;e=e.__;)if((s=e.__c)&&!s.__)try{if((i=s.constructor)&&i.getDerivedStateFromError!=null&&(s.setState(i.getDerivedStateFromError(n)),a=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(n,o||{}),a=s.__d),a)return s.__E=s}catch(d){n=d}throw n}},Se=0,B.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=A({},this.state),typeof n=="function"&&(n=n(A({},t),this.props)),n&&A(t,n),n!=null&&this.__v&&(e&&this._sb.push(e),oe(this))},B.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),oe(this))},B.prototype.render=X,S=[],ge=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ve=function(n,e){return n.__v.__b-e.__v.__b},j.__r=0,z=Math.random().toString(8),Y="__d"+z,H="__a"+z,we=/(PointerCapture)$|Capture$/i,se=0,ne=pe(!1),te=pe(!0),Le=0;var ze=0;function u(n,e,t,o,s,i){e||(e={});var a,d,f=e;if("ref"in f)for(d in f={},e)d=="ref"?a=e[d]:f[d]=e[d];var c={type:n,props:f,key:t,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ze,__i:-1,__u:0,__source:s,__self:i};if(typeof n=="function"&&(a=n.defaultProps))for(d in a)f[d]===void 0&&(f[d]=a[d]);return m.vnode&&m.vnode(c),c}const Je="modulepreload",Ze=function(n,e){return new URL(n,e).href},_e={},en=function(e,t,o){let s=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(r=>({status:"fulfilled",value:r}),r=>({status:"rejected",reason:r}))))};const a=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),f=d?.nonce||d?.getAttribute("nonce");s=c(t.map(h=>{if(h=Ze(h,o),h in _e)return;_e[h]=!0;const p=h.endsWith(".css"),r=p?'[rel="stylesheet"]':"";if(o)for(let T=a.length-1;T>=0;T--){const y=a[T];if(y.href===h&&(!p||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${r}`))return;const l=document.createElement("link");if(l.rel=p?"stylesheet":Je,p||(l.as="script"),l.crossOrigin="",l.href=h,f&&l.setAttribute("nonce",f),document.head.appendChild(l),p)return new Promise((T,y)=>{l.addEventListener("load",T),l.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${h}`)))})}))}function i(a){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=a,window.dispatchEvent(d),!d.defaultPrevented)throw a}return s.then(a=>{for(const d of a||[])d.status==="rejected"&&i(d.reason);return e().catch(i)})};var w,I,J,Te,K=0,ke=[],O=m,me=O.__b,Ie=O.__r,Oe=O.diffed,Ee=O.__c,ye=O.unmount,Ne=O.__;function M(n,e){O.__h&&O.__h(I,n,K||e),K=0;var t=I.__H||(I.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function nn(n){return K=1,tn(Ue,n)}function tn(n,e,t){var o=M(w++,2);if(o.t=n,!o.__c&&(o.__=[t?t(e):Ue(void 0,e),function(d){var f=o.__N?o.__N[0]:o.__[0],c=o.t(f,d);f!==c&&(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=I,!I.__f)){var s=function(d,f,c){if(!o.__c.__H)return!0;var h=!1,p=o.__c.props!==d;if(o.__c.__H.__.some(function(l){if(l.__N){h=!0;var T=l.__[0];l.__=l.__N,l.__N=void 0,T!==l.__[0]&&(p=!0)}}),i){var r=i.call(this,d,f,c);return h?r||p:r}return!h||p};I.__f=!0;var i=I.shouldComponentUpdate,a=I.componentWillUpdate;I.componentWillUpdate=function(d,f,c){if(this.__e){var h=i;i=void 0,s(d,f,c),i=h}a&&a.call(this,d,f,c)},I.shouldComponentUpdate=s}return o.__N||o.__}function qn(n,e){var t=M(w++,3);!O.__s&&le(t.__H,e)&&(t.__=n,t.u=e,I.__H.__h.push(t))}function on(n,e){var t=M(w++,4);!O.__s&&le(t.__H,e)&&(t.__=n,t.u=e,I.__h.push(t))}function ie(n){return K=5,rn(function(){return{current:n}},[])}function rn(n,e){var t=M(w++,7);return le(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function Xn(n){var e=I.context[n.__c],t=M(w++,9);return t.c=n,e?(t.__==null&&(t.__=!0,e.sub(I)),e.props.value):n.__}function sn(){for(var n;n=ke.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(x),e.__h.some(re),e.__h=[]}catch(t){e.__h=[],O.__e(t,n.__v)}}}O.__b=function(n){I=null,me&&me(n)},O.__=function(n,e){n&&e.__k&&e.__k.__m&&(n.__m=e.__k.__m),Ne&&Ne(n,e)},O.__r=function(n){Ie&&Ie(n),w=0;var e=(I=n.__c).__H;e&&(J===I?(e.__h=[],I.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(x),e.__h.some(re),e.__h=[],w=0)),J=I},O.diffed=function(n){Oe&&Oe(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&(ke.push(e)!==1&&Te===O.requestAnimationFrame||((Te=O.requestAnimationFrame)||an)(sn)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),J=I=null},O.__c=function(n,e){e.some(function(t){try{t.__h.some(x),t.__h=t.__h.filter(function(o){return!o.__||re(o)})}catch(o){e.some(function(s){s.__h&&(s.__h=[])}),e=[],O.__e(o,t.__v)}}),Ee&&Ee(n,e)},O.unmount=function(n){ye&&ye(n);var e,t=n.__c;t&&t.__H&&(t.__H.__.some(function(o){try{x(o)}catch(s){e=s}}),t.__H=void 0,e&&O.__e(e,t.__v))};var Re=typeof requestAnimationFrame=="function";function an(n){var e,t=function(){clearTimeout(o),Re&&cancelAnimationFrame(e),setTimeout(n)},o=setTimeout(t,35);Re&&(e=requestAnimationFrame(t))}function x(n){var e=I,t=n.__c;typeof t=="function"&&(n.__c=void 0,t()),I=e}function re(n){var e=I;n.__c=n.__(),I=e}function le(n,e){return!n||n.length!==e.length||e.some(function(t,o){return t!==n[o]})}function Ue(n,e){return typeof e=="function"?e(n):e}const Ye=Be("App",{web:()=>en(()=>import("./lazy-esm-2-CmUhiRZx.js").then(n=>n.w),[],import.meta.url).then(n=>new n.AppWeb)}),D=[];let Ge=()=>{};function dn(n,e){const t=ie(e);t.current=e,on(()=>{if(!n)return;const o=()=>t.current();return D.push(o),()=>{const s=D.indexOf(o);s>=0&&D.splice(s,1)}},[n])}function Qn(){return document.querySelector('[role="dialog"]')?!1:!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest("main.map")}function Z(){const n=D[D.length-1];n?n():Ge()}let be=!1;function zn(n){Ge=n,!be&&(be=!0,Ye.addListener("backButton",Z).catch(()=>{}),window.__ppBack=Z,history.pushState({pp:1},""),window.addEventListener("popstate",()=>{history.pushState({pp:1},""),Z()}))}function Jn(){Ye.exitApp().catch(()=>{})}const cn=`The MIT License (MIT)

Copyright (c) 2015-present Jason Miller

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,ln=`MIT License

Copyright (c) 2017-present Drifty Co.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,hn=`MIT License

Copyright (c) 2017-present Drifty Co.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,un=`Copyright 2020-present Ionic
https://ionic.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
`,fn=`MIT License

Copyright (c) 2025 Ionic

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,pn=`Copyright 2020-present Ionic
https://ionic.io

MIT License

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
`,_n=`MIT License

Copyright (c) 2025 Ionic

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,Tn=`Copyright (c) Microsoft Corporation.\r
\r
Permission to use, copy, modify, and/or distribute this software for any\r
purpose with or without fee is hereby granted.\r
\r
THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH\r
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY\r
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,\r
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM\r
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR\r
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR\r
PERFORMANCE OF THIS SOFTWARE.`,mn=`Google Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,In=`Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito) Nunito-Italic[wght].ttf: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,On=`Copyright (c) 2014 Indian Type Foundry (info@indiantypefoundry.com) Kalam-Regular.ttf: Copyright (c) 2014 Indian Type Foundry (info@indiantypefoundry.com) Kalam-Bold.ttf: Copyright (c) 2014 Indian Type Foundry (info@indiantypefoundry.com)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,En=`Copyright 2014 The Caveat Project Authors (https://github.com/googlefonts/caveat)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,yn=`The MIT License (MIT)

Copyright (c) 2013 Panayiotis Lipiridis

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,Nn=`Apache License\r
\r
Version 2.0, January 2004\r
\r
http://www.apache.org/licenses/ \r
\r
TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\r
\r
1. Definitions.\r
\r
"License" shall mean the terms and conditions for use, reproduction, and distribution as defined by Sections 1 through 9 of this document.\r
\r
"Licensor" shall mean the copyright owner or entity authorized by the copyright owner that is granting the License.\r
\r
"Legal Entity" shall mean the union of the acting entity and all other entities that control, are controlled by, or are under common control with that entity. For the purposes of this definition, "control" means (i) the power, direct or indirect, to cause the direction or management of such entity, whether by contract or otherwise, or (ii) ownership of fifty percent (50%) or more of the outstanding shares, or (iii) beneficial ownership of such entity.\r
\r
"You" (or "Your") shall mean an individual or Legal Entity exercising permissions granted by this License.\r
\r
"Source" form shall mean the preferred form for making modifications, including but not limited to software source code, documentation source, and configuration files.\r
\r
"Object" form shall mean any form resulting from mechanical transformation or translation of a Source form, including but not limited to compiled object code, generated documentation, and conversions to other media types.\r
\r
"Work" shall mean the work of authorship, whether in Source or Object form, made available under the License, as indicated by a copyright notice that is included in or attached to the work (an example is provided in the Appendix below).\r
\r
"Derivative Works" shall mean any work, whether in Source or Object form, that is based on (or derived from) the Work and for which the editorial revisions, annotations, elaborations, or other modifications represent, as a whole, an original work of authorship. For the purposes of this License, Derivative Works shall not include works that remain separable from, or merely link (or bind by name) to the interfaces of, the Work and Derivative Works thereof.\r
\r
"Contribution" shall mean any work of authorship, including the original version of the Work and any modifications or additions to that Work or Derivative Works thereof, that is intentionally submitted to Licensor for inclusion in the Work by the copyright owner or by an individual or Legal Entity authorized to submit on behalf of the copyright owner. For the purposes of this definition, "submitted" means any form of electronic, verbal, or written communication sent to the Licensor or its representatives, including but not limited to communication on electronic mailing lists, source code control systems, and issue tracking systems that are managed by, or on behalf of, the Licensor for the purpose of discussing and improving the Work, but excluding communication that is conspicuously marked or otherwise designated in writing by the copyright owner as "Not a Contribution."\r
\r
"Contributor" shall mean Licensor and any individual or Legal Entity on behalf of whom a Contribution has been received by Licensor and subsequently incorporated within the Work.\r
\r
2. Grant of Copyright License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to reproduce, prepare Derivative Works of, publicly display, publicly perform, sublicense, and distribute the Work and such Derivative Works in Source or Object form.\r
\r
3. Grant of Patent License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable (except as stated in this section) patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Work, where such license applies only to those patent claims licensable by such Contributor that are necessarily infringed by their Contribution(s) alone or by combination of their Contribution(s) with the Work to which such Contribution(s) was submitted. If You institute patent litigation against any entity (including a cross-claim or counterclaim in a lawsuit) alleging that the Work or a Contribution incorporated within the Work constitutes direct or contributory patent infringement, then any patent licenses granted to You under this License for that Work shall terminate as of the date such litigation is filed.\r
\r
4. Redistribution. You may reproduce and distribute copies of the Work or Derivative Works thereof in any medium, with or without modifications, and in Source or Object form, provided that You meet the following conditions:\r
\r
You must give any other recipients of the Work or Derivative Works a copy of this License; and\r
\r
You must cause any modified files to carry prominent notices stating that You changed the files; and\r
\r
You must retain, in the Source form of any Derivative Works that You distribute, all copyright, patent, trademark, and attribution notices from the Source form of the Work, excluding those notices that do not pertain to any part of the Derivative Works; and\r
\r
If the Work includes a "NOTICE" text file as part of its distribution, then any Derivative Works that You distribute must include a readable copy of the attribution notices contained within such NOTICE file, excluding those notices that do not pertain to any part of the Derivative Works, in at least one of the following places: within a NOTICE text file distributed as part of the Derivative Works; within the Source form or documentation, if provided along with the Derivative Works; or, within a display generated by the Derivative Works, if and wherever such third-party notices normally appear. The contents of the NOTICE file are for informational purposes only and do not modify the License. You may add Your own attribution notices within Derivative Works that You distribute, alongside or as an addendum to the NOTICE text from the Work, provided that such additional attribution notices cannot be construed as modifying the License. You may add Your own copyright statement to Your modifications and may provide additional or different license terms and conditions for use, reproduction, or distribution of Your modifications, or for any such Derivative Works as a whole, provided Your use, reproduction, and distribution of the Work otherwise complies with the conditions stated in this License.\r
\r
5. Submission of Contributions. Unless You explicitly state otherwise, any Contribution intentionally submitted for inclusion in the Work by You to the Licensor shall be under the terms and conditions of this License, without any additional terms or conditions. Notwithstanding the above, nothing herein shall supersede or modify the terms of any separate license agreement you may have executed with Licensor regarding such Contributions.\r
\r
6. Trademarks. This License does not grant permission to use the trade names, trademarks, service marks, or product names of the Licensor, except as required for reasonable and customary use in describing the origin of the Work and reproducing the content of the NOTICE file.\r
\r
7. Disclaimer of Warranty. Unless required by applicable law or agreed to in writing, Licensor provides the Work (and each Contributor provides its Contributions) on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied, including, without limitation, any warranties or conditions of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A PARTICULAR PURPOSE. You are solely responsible for determining the appropriateness of using or redistributing the Work and assume any risks associated with Your exercise of permissions under this License.\r
\r
8. Limitation of Liability. In no event and under no legal theory, whether in tort (including negligence), contract, or otherwise, unless required by applicable law (such as deliberate and grossly negligent acts) or agreed to in writing, shall any Contributor be liable to You for damages, including any direct, indirect, special, incidental, or consequential damages of any character arising as a result of this License or out of the use or inability to use the Work (including but not limited to damages for loss of goodwill, work stoppage, computer failure or malfunction, or any and all other commercial damages or losses), even if such Contributor has been advised of the possibility of such damages.\r
\r
9. Accepting Warranty or Additional Liability. While redistributing the Work or Derivative Works thereof, You may choose to offer, and charge a fee for, acceptance of support, warranty, indemnity, or other liability obligations and/or rights consistent with this License. However, in accepting such obligations, You may act only on Your own behalf and on Your sole responsibility, not on behalf of any other Contributor, and only if You agree to indemnify, defend, and hold each Contributor harmless for any liability incurred by, or claims asserted against, such Contributor by reason of your accepting any such warranty or additional liability.\r
\r
END OF TERMS AND CONDITIONS\r
`,Rn="10.29.8",bn={version:Rn},An="8.5.3",Sn={version:An},gn="8.5.3",vn={version:gn},wn="8.1.2",Ln={version:wn},Fn="8.1.5",Cn={version:Fn},Hn="8.0.2",Dn={version:Hn},Pn="1.0.4",Mn={version:Pn},Wn="2.9.1",kn={version:Wn},U="SIL Open Font License 1.1",Un=[{name:"Fredoka",sub:U,text:mn},{name:"Nunito",sub:U,text:In},{name:"Kalam",sub:U,text:On},{name:"Caveat",sub:U,text:En}],Yn=[{name:"flag-icons",sub:"MIT License · 7.9.0",text:yn}],Gn="AndroidX AppCompat, Core, Activity, Fragment, CoordinatorLayout and WebKit, and Apache Cordova, used by the Android build.",Bn=[{name:"Preact",sub:`MIT License · ${bn.version}`,text:cn},{name:"Capacitor Core",sub:`MIT License · ${Sn.version}`,text:ln},{name:"Capacitor Android",sub:`MIT License · ${vn.version}`,text:hn},{name:"Capacitor App",sub:`MIT License · ${Ln.version}`,text:un},{name:"Capacitor Filesystem",sub:`MIT License · ${Cn.version}`,text:fn},{name:"Capacitor Haptics",sub:`MIT License · ${Dn.version}`,text:pn},{name:"Capacitor Synapse",sub:`ISC License · ${Mn.version}`,text:_n},{name:"tslib",sub:`Zero-Clause BSD · ${kn.version}`,text:Tn},{name:"AndroidX and Google libraries",sub:"Apache License 2.0",text:`${Gn}

${Nn}`}],xn=n=>n.trim().replace(/\r/g,"").replace(/([^\n])\n(?!\s*\n|\s*[-(*\d•])[ \t]*/g,"$1 "),Ae=({to:n,label:e})=>u("button",{class:"crd-back","data-credits-back":!0,"aria-label":e,onClick:n,children:u("svg",{width:"22",height:"22",viewBox:"0 0 24 24","aria-hidden":"true",children:u("path",{d:"M15 5l-7 7 7 7",fill:"none",stroke:"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round"})})}),ee=({items:n,open:e})=>u("div",{class:"crd-rows",children:n.map(t=>u("button",{class:"crd-row","data-lic":t.name,onClick:()=>e(t),children:[u("span",{children:[u("b",{children:t.name}),u("small",{children:t.sub})]}),u("em",{"aria-hidden":"true",children:"›"})]},t.name))});function Vn({close:n}){const[e,t]=nn(null),o=ie(null),s=ie(0),i=d=>{s.current=o.current?.scrollTop??0,t(d)},a=()=>t(null);return dn(!0,()=>e?a():n()),u("div",{class:"crd","data-credits":!0,role:"dialog","aria-label":"Credits",children:[u("div",{class:"crd-top",children:[e?u(Ae,{to:a,label:"Back to Credits"}):u(Ae,{to:n,label:"Back to Settings"}),u("h2",{children:[e?e.name:"Credits",e&&u("small",{children:e.sub})]})]}),e?u("div",{class:"crd-body",children:u("div",{class:"crd-card",children:u("p",{class:"crd-txt",children:xn(e.text)})})},"lic"):u("div",{class:"crd-body",ref:d=>{o.current=d,d&&s.current&&(d.scrollTop=s.current,s.current=0)},children:[u("div",{class:"crd-mark",children:[u("b",{children:"Pocket Pitch: Player Career"}),u("span",{children:"Made by"}),u("strong",{children:"Kasim Lubbad"})]}),u("div",{class:"crd-card",children:[u("h3",{children:"Voices"}),u("p",{children:[u("b",{children:"Character voices:"})," ElevenLabs (Voice Design and Text to Speech)"]}),u("p",{children:[u("b",{children:"Pat’s sniff:"})," Kasim Lubbad"]})]}),u("div",{class:"crd-card",children:[u("h3",{children:"Sounds"}),u("p",{children:[u("b",{children:"Match and interface sounds:"})," original, made for the game"]}),u("p",{children:[u("b",{children:"Crowd:"})," ElevenLabs (Sound Effects), with original crowd sounds made for the game"]})]}),u("div",{class:"crd-card",children:[u("h3",{children:"Music"}),u("p",{children:"Original music made for the game"})]}),u("div",{class:"crd-card",children:[u("h3",{children:"Fonts"}),u(ee,{items:Un,open:i})]}),u("div",{class:"crd-card",children:[u("h3",{children:"Flags"}),u(ee,{items:Yn,open:i}),u("p",{children:"Saudi Arabia, Iraq, Iran, Tajikistan and Brazil: Wikimedia Commons"})]}),u("div",{class:"crd-card",children:[u("h3",{children:"Open-source software"}),u(ee,{items:Bn,open:i})]}),u("p",{class:"crd-foot",children:"Thank you for playing."})]},"list")]})}const Zn=Object.freeze(Object.defineProperty({__proto__:null,default:Vn},Symbol.toStringTag,{value:"Module"}));export{Ye as A,B as C,Ke as F,jn as R,X as S,rn as T,Kn as X,en as _,ie as a,on as b,dn as c,nn as d,Jn as e,Zn as f,qn as h,zn as i,Ve as k,m as l,Qn as m,u,Xn as x};
