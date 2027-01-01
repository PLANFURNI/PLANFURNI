(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,27941,8676,16025,40022,11227,99434,33912,e=>{"use strict";var t=e.i(6399),n=e.i(39926),i=e.i(92454),r=e.i(97587),a=e.i(16240);let o={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},s={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},l=n.forwardRef(({scale:e=10,frames:l=1/0,opacity:c=1,width:u=1,height:d=1,blur:f=1,near:h=0,far:p=10,resolution:m=512,smooth:v=!0,color:g="#000000",depthWrite:y=!1,renderOrder:b,...x},E)=>{let S,w,A=n.useRef(null),M=(0,r.useThree)(e=>e.scene),L=(0,r.useThree)(e=>e.gl),O=n.useRef(null);u*=Array.isArray(e)?e[0]:e||1,d*=Array.isArray(e)?e[1]:e||1;let[P,T,_,D,C,U,R]=n.useMemo(()=>{let e=new i.WebGLRenderTarget(m,m),t=new i.WebGLRenderTarget(m,m);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let n=new i.PlaneGeometry(u,d).rotateX(Math.PI/2),r=new i.Mesh(n),a=new i.MeshDepthMaterial;a.depthTest=a.depthWrite=!1,a.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new i.Color(g)}},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let l=new i.ShaderMaterial(o),c=new i.ShaderMaterial(s);return c.depthTest=l.depthTest=!1,[e,n,a,r,l,c,t]},[m,u,d,e,g]),j=e=>{D.visible=!0,D.material=C,C.uniforms.tDiffuse.value=P.texture,C.uniforms.h.value=e/256,L.setRenderTarget(R),L.render(D,O.current),D.material=U,U.uniforms.tDiffuse.value=R.texture,U.uniforms.v.value=e/256,L.setRenderTarget(P),L.render(D,O.current),D.visible=!1},I=0;return(0,a.useFrame)(()=>{O.current&&(l===1/0||I<l)&&(I++,S=M.background,w=M.overrideMaterial,A.current.visible=!1,M.background=null,M.overrideMaterial=_,L.setRenderTarget(P),L.render(M,O.current),j(f),v&&j(.4*f),L.setRenderTarget(null),A.current.visible=!0,M.overrideMaterial=w,M.background=S)}),n.useImperativeHandle(E,()=>A.current,[]),n.createElement("group",(0,t.default)({"rotation-x":Math.PI/2},x,{ref:A}),n.createElement("mesh",{renderOrder:b,geometry:T,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},n.createElement("meshBasicMaterial",{transparent:!0,map:P.texture,opacity:c,depthWrite:y})),n.createElement("orthographicCamera",{ref:O,args:[-u/2,u/2,d/2,-d/2,h,p]}))});e.s(["ContactShadows",0,l],27941);var c=Object.defineProperty;class u{constructor(){((e,t)=>{let n,i;i=void 0,(n="symbol"!=typeof t?t+"":t)in e?c(e,n,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[n]=i})(this,"_listeners")}addEventListener(e,t){void 0===this._listeners&&(this._listeners={});let n=this._listeners;void 0===n[e]&&(n[e]=[]),-1===n[e].indexOf(t)&&n[e].push(t)}hasEventListener(e,t){if(void 0===this._listeners)return!1;let n=this._listeners;return void 0!==n[e]&&-1!==n[e].indexOf(t)}removeEventListener(e,t){if(void 0===this._listeners)return;let n=this._listeners[e];if(void 0!==n){let e=n.indexOf(t);-1!==e&&n.splice(e,1)}}dispatchEvent(e){if(void 0===this._listeners)return;let t=this._listeners[e.type];if(void 0!==t){e.target=this;let n=t.slice(0);for(let t=0,i=n.length;t<i;t++)n[t].call(this,e);e.target=null}}}var d=Object.defineProperty,f=(e,t,n)=>{let i;return(i="symbol"!=typeof t?t+"":t)in e?d(e,i,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[i]=n,n};let h=new i.Ray,p=new i.Plane,m=Math.cos(Math.PI/180*70),v=(e,t)=>(e%t+t)%t;class g extends u{constructor(e,t){super(),f(this,"object"),f(this,"domElement"),f(this,"enabled",!0),f(this,"target",new i.Vector3),f(this,"minDistance",0),f(this,"maxDistance",1/0),f(this,"minZoom",0),f(this,"maxZoom",1/0),f(this,"minPolarAngle",0),f(this,"maxPolarAngle",Math.PI),f(this,"minAzimuthAngle",-1/0),f(this,"maxAzimuthAngle",1/0),f(this,"enableDamping",!1),f(this,"dampingFactor",.05),f(this,"enableZoom",!0),f(this,"zoomSpeed",1),f(this,"enableRotate",!0),f(this,"rotateSpeed",1),f(this,"enablePan",!0),f(this,"panSpeed",1),f(this,"screenSpacePanning",!0),f(this,"keyPanSpeed",7),f(this,"zoomToCursor",!1),f(this,"autoRotate",!1),f(this,"autoRotateSpeed",2),f(this,"reverseOrbit",!1),f(this,"reverseHorizontalOrbit",!1),f(this,"reverseVerticalOrbit",!1),f(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),f(this,"mouseButtons",{LEFT:i.MOUSE.ROTATE,MIDDLE:i.MOUSE.DOLLY,RIGHT:i.MOUSE.PAN}),f(this,"touches",{ONE:i.TOUCH.ROTATE,TWO:i.TOUCH.DOLLY_PAN}),f(this,"target0"),f(this,"position0"),f(this,"zoom0"),f(this,"_domElementKeyEvents",null),f(this,"getPolarAngle"),f(this,"getAzimuthalAngle"),f(this,"setPolarAngle"),f(this,"setAzimuthalAngle"),f(this,"getDistance"),f(this,"getZoomScale"),f(this,"listenToKeyEvents"),f(this,"stopListenToKeyEvents"),f(this,"saveState"),f(this,"reset"),f(this,"update"),f(this,"connect"),f(this,"dispose"),f(this,"dollyIn"),f(this,"dollyOut"),f(this,"getScale"),f(this,"setScale"),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>u.phi,this.getAzimuthalAngle=()=>u.theta,this.setPolarAngle=e=>{let t=v(e,2*Math.PI),i=u.phi;i<0&&(i+=2*Math.PI),t<0&&(t+=2*Math.PI);let r=Math.abs(t-i);2*Math.PI-r<r&&(t<i?t+=2*Math.PI:i+=2*Math.PI),d.phi=t-i,n.update()},this.setAzimuthalAngle=e=>{let t=v(e,2*Math.PI),i=u.theta;i<0&&(i+=2*Math.PI),t<0&&(t+=2*Math.PI);let r=Math.abs(t-i);2*Math.PI-r<r&&(t<i?t+=2*Math.PI:i+=2*Math.PI),d.theta=t-i,n.update()},this.getDistance=()=>n.object.position.distanceTo(n.target),this.listenToKeyEvents=e=>{e.addEventListener("keydown",ee),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",ee),this._domElementKeyEvents=null},this.saveState=()=>{n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=()=>{n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(r),n.update(),l=s.NONE},this.update=(()=>{let t=new i.Vector3,a=new i.Vector3(0,1,0),o=new i.Quaternion().setFromUnitVectors(e.up,a),f=o.clone().invert(),v=new i.Vector3,b=new i.Quaternion,x=2*Math.PI;return function(){let E=n.object.position;o.setFromUnitVectors(e.up,a),f.copy(o).invert(),t.copy(E).sub(n.target),t.applyQuaternion(o),u.setFromVector3(t),n.autoRotate&&l===s.NONE&&R(2*Math.PI/60/60*n.autoRotateSpeed),n.enableDamping?(u.theta+=d.theta*n.dampingFactor,u.phi+=d.phi*n.dampingFactor):(u.theta+=d.theta,u.phi+=d.phi);let S=n.minAzimuthAngle,w=n.maxAzimuthAngle;isFinite(S)&&isFinite(w)&&(S<-Math.PI?S+=x:S>Math.PI&&(S-=x),w<-Math.PI?w+=x:w>Math.PI&&(w-=x),S<=w?u.theta=Math.max(S,Math.min(w,u.theta)):u.theta=u.theta>(S+w)/2?Math.max(S,u.theta):Math.min(w,u.theta)),u.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,u.phi)),u.makeSafe(),!0===n.enableDamping?n.target.addScaledVector(y,n.dampingFactor):n.target.add(y),n.zoomToCursor&&_||n.object.isOrthographicCamera?u.radius=V(u.radius):u.radius=V(u.radius*g),t.setFromSpherical(u),t.applyQuaternion(f),E.copy(n.target).add(t),n.object.matrixAutoUpdate||n.object.updateMatrix(),n.object.lookAt(n.target),!0===n.enableDamping?(d.theta*=1-n.dampingFactor,d.phi*=1-n.dampingFactor,y.multiplyScalar(1-n.dampingFactor)):(d.set(0,0,0),y.set(0,0,0));let A=!1;if(n.zoomToCursor&&_){let r=null;if(n.object instanceof i.PerspectiveCamera&&n.object.isPerspectiveCamera){let e=t.length();r=V(e*g);let i=e-r;n.object.position.addScaledVector(P,i),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let e=new i.Vector3(T.x,T.y,0);e.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/g)),n.object.updateProjectionMatrix(),A=!0;let a=new i.Vector3(T.x,T.y,0);a.unproject(n.object),n.object.position.sub(a).add(e),n.object.updateMatrixWorld(),r=t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;null!==r&&(n.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(r).add(n.object.position):(h.origin.copy(n.object.position),h.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(h.direction))<m?e.lookAt(n.target):(p.setFromNormalAndCoplanarPoint(n.object.up,n.target),h.intersectPlane(p,n.target))))}else n.object instanceof i.OrthographicCamera&&n.object.isOrthographicCamera&&(A=1!==g)&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/g)),n.object.updateProjectionMatrix());return g=1,_=!1,!!(A||v.distanceToSquared(n.object.position)>c||8*(1-b.dot(n.object.quaternion))>c)&&(n.dispatchEvent(r),v.copy(n.object.position),b.copy(n.object.quaternion),A=!1,!0)}})(),this.connect=e=>{n.domElement=e,n.domElement.style.touchAction="none",n.domElement.addEventListener("contextmenu",et),n.domElement.addEventListener("pointerdown",X),n.domElement.addEventListener("pointercancel",Q),n.domElement.addEventListener("wheel",J)},this.dispose=()=>{var e,t,i,r,a,o;n.domElement&&(n.domElement.style.touchAction="auto"),null==(e=n.domElement)||e.removeEventListener("contextmenu",et),null==(t=n.domElement)||t.removeEventListener("pointerdown",X),null==(i=n.domElement)||i.removeEventListener("pointercancel",Q),null==(r=n.domElement)||r.removeEventListener("wheel",J),null==(a=n.domElement)||a.ownerDocument.removeEventListener("pointermove",q),null==(o=n.domElement)||o.ownerDocument.removeEventListener("pointerup",Q),null!==n._domElementKeyEvents&&n._domElementKeyEvents.removeEventListener("keydown",ee)};const n=this,r={type:"change"},a={type:"start"},o={type:"end"},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let l=s.NONE;const c=1e-6,u=new i.Spherical,d=new i.Spherical;let g=1;const y=new i.Vector3,b=new i.Vector2,x=new i.Vector2,E=new i.Vector2,S=new i.Vector2,w=new i.Vector2,A=new i.Vector2,M=new i.Vector2,L=new i.Vector2,O=new i.Vector2,P=new i.Vector3,T=new i.Vector2;let _=!1;const D=[],C={};function U(){return Math.pow(.95,n.zoomSpeed)}function R(e){n.reverseOrbit||n.reverseHorizontalOrbit?d.theta+=e:d.theta-=e}function j(e){n.reverseOrbit||n.reverseVerticalOrbit?d.phi+=e:d.phi-=e}const I=(()=>{let e=new i.Vector3;return function(t,n){e.setFromMatrixColumn(n,0),e.multiplyScalar(-t),y.add(e)}})(),N=(()=>{let e=new i.Vector3;return function(t,i){!0===n.screenSpacePanning?e.setFromMatrixColumn(i,1):(e.setFromMatrixColumn(i,0),e.crossVectors(n.object.up,e)),e.multiplyScalar(t),y.add(e)}})(),z=(()=>{let e=new i.Vector3;return function(t,r){let a=n.domElement;if(a&&n.object instanceof i.PerspectiveCamera&&n.object.isPerspectiveCamera){let i=n.object.position;e.copy(i).sub(n.target);let o=e.length();I(2*t*(o*=Math.tan(n.object.fov/2*Math.PI/180))/a.clientHeight,n.object.matrix),N(2*r*o/a.clientHeight,n.object.matrix)}else a&&n.object instanceof i.OrthographicCamera&&n.object.isOrthographicCamera?(I(t*(n.object.right-n.object.left)/n.object.zoom/a.clientWidth,n.object.matrix),N(r*(n.object.top-n.object.bottom)/n.object.zoom/a.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function B(e){n.object instanceof i.PerspectiveCamera&&n.object.isPerspectiveCamera||n.object instanceof i.OrthographicCamera&&n.object.isOrthographicCamera?g=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(e){if(!n.zoomToCursor||!n.domElement)return;_=!0;let t=n.domElement.getBoundingClientRect(),i=e.clientX-t.left,r=e.clientY-t.top,a=t.width,o=t.height;T.x=i/a*2-1,T.y=-(r/o*2)+1,P.set(T.x,T.y,1).unproject(n.object).sub(n.object.position).normalize()}function V(e){return Math.max(n.minDistance,Math.min(n.maxDistance,e))}function H(e){b.set(e.clientX,e.clientY)}function F(e){S.set(e.clientX,e.clientY)}function G(){if(1==D.length)b.set(D[0].pageX,D[0].pageY);else{let e=.5*(D[0].pageX+D[1].pageX),t=.5*(D[0].pageY+D[1].pageY);b.set(e,t)}}function W(){if(1==D.length)S.set(D[0].pageX,D[0].pageY);else{let e=.5*(D[0].pageX+D[1].pageX),t=.5*(D[0].pageY+D[1].pageY);S.set(e,t)}}function Y(){let e=D[0].pageX-D[1].pageX,t=D[0].pageY-D[1].pageY,n=Math.sqrt(e*e+t*t);M.set(0,n)}function K(e){if(1==D.length)x.set(e.pageX,e.pageY);else{let t=ei(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);x.set(n,i)}E.subVectors(x,b).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(R(2*Math.PI*E.x/t.clientHeight),j(2*Math.PI*E.y/t.clientHeight)),b.copy(x)}function $(e){if(1==D.length)w.set(e.pageX,e.pageY);else{let t=ei(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);w.set(n,i)}A.subVectors(w,S).multiplyScalar(n.panSpeed),z(A.x,A.y),S.copy(w)}function Z(e){var t;let i=ei(e),r=e.pageX-i.x,a=e.pageY-i.y,o=Math.sqrt(r*r+a*a);L.set(0,o),O.set(0,Math.pow(L.y/M.y,n.zoomSpeed)),t=O.y,B(g/t),M.copy(L)}function X(e){var t,r,o;!1!==n.enabled&&(0===D.length&&(null==(t=n.domElement)||t.ownerDocument.addEventListener("pointermove",q),null==(r=n.domElement)||r.ownerDocument.addEventListener("pointerup",Q)),o=e,D.push(o),"touch"===e.pointerType?function(e){switch(en(e),D.length){case 1:switch(n.touches.ONE){case i.TOUCH.ROTATE:if(!1===n.enableRotate)return;G(),l=s.TOUCH_ROTATE;break;case i.TOUCH.PAN:if(!1===n.enablePan)return;W(),l=s.TOUCH_PAN;break;default:l=s.NONE}break;case 2:switch(n.touches.TWO){case i.TOUCH.DOLLY_PAN:if(!1===n.enableZoom&&!1===n.enablePan)return;n.enableZoom&&Y(),n.enablePan&&W(),l=s.TOUCH_DOLLY_PAN;break;case i.TOUCH.DOLLY_ROTATE:if(!1===n.enableZoom&&!1===n.enableRotate)return;n.enableZoom&&Y(),n.enableRotate&&G(),l=s.TOUCH_DOLLY_ROTATE;break;default:l=s.NONE}break;default:l=s.NONE}l!==s.NONE&&n.dispatchEvent(a)}(e):function(e){let t;switch(e.button){case 0:t=n.mouseButtons.LEFT;break;case 1:t=n.mouseButtons.MIDDLE;break;case 2:t=n.mouseButtons.RIGHT;break;default:t=-1}switch(t){case i.MOUSE.DOLLY:if(!1===n.enableZoom)return;k(e),M.set(e.clientX,e.clientY),l=s.DOLLY;break;case i.MOUSE.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===n.enablePan)return;F(e),l=s.PAN}else{if(!1===n.enableRotate)return;H(e),l=s.ROTATE}break;case i.MOUSE.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===n.enableRotate)return;H(e),l=s.ROTATE}else{if(!1===n.enablePan)return;F(e),l=s.PAN}break;default:l=s.NONE}l!==s.NONE&&n.dispatchEvent(a)}(e))}function q(e){!1!==n.enabled&&("touch"===e.pointerType?function(e){switch(en(e),l){case s.TOUCH_ROTATE:if(!1===n.enableRotate)return;K(e),n.update();break;case s.TOUCH_PAN:if(!1===n.enablePan)return;$(e),n.update();break;case s.TOUCH_DOLLY_PAN:if(!1===n.enableZoom&&!1===n.enablePan)return;n.enableZoom&&Z(e),n.enablePan&&$(e),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(!1===n.enableZoom&&!1===n.enableRotate)return;n.enableZoom&&Z(e),n.enableRotate&&K(e),n.update();break;default:l=s.NONE}}(e):function(e){if(!1!==n.enabled)switch(l){case s.ROTATE:let t;if(!1===n.enableRotate)return;x.set(e.clientX,e.clientY),E.subVectors(x,b).multiplyScalar(n.rotateSpeed),(t=n.domElement)&&(R(2*Math.PI*E.x/t.clientHeight),j(2*Math.PI*E.y/t.clientHeight)),b.copy(x),n.update();break;case s.DOLLY:var i,r;if(!1===n.enableZoom)return;(L.set(e.clientX,e.clientY),O.subVectors(L,M),O.y>0)?(i=U(),B(g/i)):O.y<0&&(r=U(),B(g*r)),M.copy(L),n.update();break;case s.PAN:if(!1===n.enablePan)return;w.set(e.clientX,e.clientY),A.subVectors(w,S).multiplyScalar(n.panSpeed),z(A.x,A.y),S.copy(w),n.update()}}(e))}function Q(e){var t,i,r;(function(e){delete C[e.pointerId];for(let t=0;t<D.length;t++)if(D[t].pointerId==e.pointerId)return void D.splice(t,1)})(e),0===D.length&&(null==(t=n.domElement)||t.releasePointerCapture(e.pointerId),null==(i=n.domElement)||i.ownerDocument.removeEventListener("pointermove",q),null==(r=n.domElement)||r.ownerDocument.removeEventListener("pointerup",Q)),n.dispatchEvent(o),l=s.NONE}function J(e){if(!1!==n.enabled&&!1!==n.enableZoom&&(l===s.NONE||l===s.ROTATE)){var t,i;e.preventDefault(),n.dispatchEvent(a),(k(e),e.deltaY<0)?(t=U(),B(g*t)):e.deltaY>0&&(i=U(),B(g/i)),n.update(),n.dispatchEvent(o)}}function ee(e){if(!1!==n.enabled&&!1!==n.enablePan){let t=!1;switch(e.code){case n.keys.UP:z(0,n.keyPanSpeed),t=!0;break;case n.keys.BOTTOM:z(0,-n.keyPanSpeed),t=!0;break;case n.keys.LEFT:z(n.keyPanSpeed,0),t=!0;break;case n.keys.RIGHT:z(-n.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),n.update())}}function et(e){!1!==n.enabled&&e.preventDefault()}function en(e){let t=C[e.pointerId];void 0===t&&(t=new i.Vector2,C[e.pointerId]=t),t.set(e.pageX,e.pageY)}function ei(e){return C[(e.pointerId===D[0].pointerId?D[1]:D[0]).pointerId]}this.dollyIn=(e=U())=>{B(g*e),n.update()},this.dollyOut=(e=U())=>{B(g/e),n.update()},this.getScale=()=>g,this.setScale=e=>{B(e),n.update()},this.getZoomScale=()=>U(),void 0!==t&&this.connect(t),this.update()}}let y=n.forwardRef(({makeDefault:e,camera:i,regress:o,domElement:s,enableDamping:l=!0,keyEvents:c=!1,onChange:u,onStart:d,onEnd:f,...h},p)=>{let m=(0,r.useThree)(e=>e.invalidate),v=(0,r.useThree)(e=>e.camera),y=(0,r.useThree)(e=>e.gl),b=(0,r.useThree)(e=>e.events),x=(0,r.useThree)(e=>e.setEvents),E=(0,r.useThree)(e=>e.set),S=(0,r.useThree)(e=>e.get),w=(0,r.useThree)(e=>e.performance),A=i||v,M=s||b.connected||y.domElement,L=n.useMemo(()=>new g(A),[A]);return(0,a.useFrame)(()=>{L.enabled&&L.update()},-1),n.useEffect(()=>(c&&L.connect(!0===c?M:c),L.connect(M),()=>void L.dispose()),[c,M,o,L,m]),n.useEffect(()=>{let e=e=>{m(),o&&w.regress(),u&&u(e)},t=e=>{d&&d(e)},n=e=>{f&&f(e)};return L.addEventListener("change",e),L.addEventListener("start",t),L.addEventListener("end",n),()=>{L.removeEventListener("start",t),L.removeEventListener("end",n),L.removeEventListener("change",e)}},[u,d,f,L,m,x]),n.useEffect(()=>{if(e){let e=S().controls;return E({controls:L}),()=>E({controls:e})}},[e,L]),n.createElement("primitive",(0,t.default)({ref:p,object:L,enableDamping:l},h))});e.s(["OrbitControls",0,y],8676);var b=e.i(94e3),x=e.i(66665),E=e.i(32387);let S=new i.Vector3(.55,.32,1).normalize();e.s(["CameraRig",0,function({direction:e,padding:t=1.18}){let o=(0,x.useConfiguratorStore)(x.selectConfig),s=(0,n.useMemo)(()=>e?new i.Vector3(...e).normalize():S,[e]),l=(0,r.useThree)(e=>e.camera),c=(0,r.useThree)(e=>e.controls),u=(0,r.useThree)(e=>e.size),d=(0,n.useRef)({target:new i.Vector3,distance:3,animating:!0,initialised:!1}),f=(0,n.useRef)({dir:new i.Vector3,pos:new i.Vector3,min:new i.Vector3,max:new i.Vector3}),h=(0,b.getDimensions)(o);return(0,n.useEffect)(()=>{let e=h.width*E.MM,n=h.height*E.MM,r=h.depth*E.MM,a=i.MathUtils.degToRad(l.fov),o=(e+.6*r)/2/Math.tan(2*Math.atan(Math.tan(a/2)*(u.width/Math.max(u.height,1)))/2),s=(n+.25*r)/2/Math.tan(a/2);d.current.target.set(0,n/2,0),d.current.distance=(Math.max(o,s)+r/2)*t,d.current.animating=!0},[h.width,h.height,h.depth,l,u.width,u.height,t]),(0,a.useFrame)((e,t)=>{if(!c)return;let n=d.current,r=f.current;if(!n.initialised){n.initialised=!0,c.target.copy(n.target),l.position.copy(n.target).addScaledVector(s,n.distance),c.update(),n.animating=!1;return}if(n.animating){let e=1-Math.exp(-6*t);r.dir.copy(l.position).sub(c.target);let a=r.dir.length();r.dir.normalize();let o=i.MathUtils.lerp(a,n.distance,e);c.target.lerp(n.target,e),r.pos.copy(c.target).addScaledVector(r.dir,o),l.position.copy(r.pos),c.update(),.002>Math.abs(o-n.distance)&&.002>c.target.distanceTo(n.target)&&(n.animating=!1);return}let a=h.width*E.MM,o=h.height*E.MM;r.min.set(-a/2-.6,-.1,-.6),r.max.set(a/2+.6,o+.6,.6);let u=c.target,p=i.MathUtils.clamp(u.x,r.min.x,r.max.x),m=i.MathUtils.clamp(u.y,r.min.y,r.max.y),v=i.MathUtils.clamp(u.z,r.min.z,r.max.z);(p!==u.x||m!==u.y||v!==u.z)&&(r.pos.copy(l.position).sub(u),u.set(p,m,v),l.position.copy(u).add(r.pos),c.update())}),null}],16025);var w=e.i(88502),A=e.i(30016);let M={wordmark:"PLANFURNI",korean:"플랜퍼니",company:"PLAN FURNI",tagline:"플랜퍼니 · 디지털 쇼룸 · 동탄",site:"planfurni.github.io/PLANFURNI"};(A.default.env.NEXT_PUBLIC_SITE_URL??"https://planfurni.github.io/PLANFURNI/configurator/").replace(/\/?$/,"/");let L=A.default.env.NEXT_PUBLIC_PRODUCT_URL??"https://smartstore.naver.com/planfunny/category/09f7387447b841858357dcff7fe51a0f";e.s(["BRAND",0,M,"PRODUCT_LINK_LABEL",0,"네이버 스마트스토어 바로가기","PRODUCT_LINK_LABEL_SHORT",0,"스마트스토어","PRODUCT_URL",0,L,"QUOTE_LINK_LABEL",0,"견적 요청하기","QUOTE_URL",0,"http://pf.kakao.com/_nxlPZn/chat"],40022),e.s(["FloorMark",0,function(){let e=(0,x.useConfiguratorStore)(x.selectConfig),t=(0,b.getDimensions)(e),r=(0,n.useMemo)(()=>{let e=document.createElement("canvas");e.width=1024,e.height=256;let t=e.getContext("2d");t&&(t.clearRect(0,0,e.width,e.height),t.fillStyle="#2b2823",t.font="600 118px Inter, Helvetica, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.letterSpacing="26px",t.fillText(M.wordmark,e.width/2+13,e.height/2));let n=new i.CanvasTexture(e);return n.colorSpace=i.SRGBColorSpace,n.anisotropy=8,n},[]),a=.9*Math.max(t.width,1400)*E.MM,o=a/4,s=(t.depth/2+260)*E.MM+o/2;return(0,w.jsxs)("mesh",{position:[0,.0015,s],rotation:[-Math.PI/2,0,0],renderOrder:1,raycast:()=>null,children:[(0,w.jsx)("planeGeometry",{args:[a,o]}),(0,w.jsx)("meshBasicMaterial",{map:r,transparent:!0,opacity:.13,depthWrite:!1})]})}],11227);let O=null;function P(e){O=e}async function T(e){var t,n,i,r,a,o;let s=O?.();if(!s)return"failed";let l=s.width,c=s.height,u=document.createElement("canvas");u.width=l,u.height=c;let d=u.getContext("2d");if(!d)return"failed";let f=d.createRadialGradient(.5*l,.38*c,0,.5*l,.38*c,.75*Math.max(l,c));f.addColorStop(0,"#f7f4ee"),f.addColorStop(.55,"#ebe6de"),f.addColorStop(1,"#ddd6cb"),d.fillStyle=f,d.fillRect(0,0,l,c);let h=Math.max(1,l/1400);d.save(),d.globalAlpha=.07,d.fillStyle="#3a352e",d.font=`600 ${22*h}px Inter, Helvetica, Arial, sans-serif`,d.translate(l/2,c/2),d.rotate(-18*Math.PI/180);for(let e=-c;e<c;e+=200*h)for(let t=-l;t<l;t+=300*h)d.fillText(M.wordmark,t,e);d.restore(),d.drawImage(s,0,0,l,c);let p=16*h;d.font=`600 ${13*h}px Inter, Helvetica, Arial, sans-serif`;let m=`${M.wordmark}   ${M.tagline}`,v=d.measureText(m).width+1.5*p;d.fillStyle="rgba(244,242,238,0.8)",t=d,n=p,i=p,r=v,a=30*h,o=6*h,t.beginPath(),t.moveTo(n+o,i),t.arcTo(n+r,i,n+r,i+a,o),t.arcTo(n+r,i+a,n,i+a,o),t.arcTo(n,i+a,n,i,o),t.arcTo(n,i,n+r,i,o),t.closePath(),d.fill(),d.fillStyle="rgba(27,26,24,0.75)",d.fillText(m,p+.75*p,p+20*h),d.textAlign="left",d.font=`500 ${Math.max(14,16*h)}px "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", Inter, Helvetica, Arial, sans-serif`,d.fillStyle="rgba(27,26,24,0.85)",d.fillText(`${e.sizeLabel} mm  \xb7  예상가 ${e.priceLabel}  \xb7  무게 ${e.weightLabel}`,p,c-p),d.font=`400 ${11*h}px Inter, Helvetica, Arial, sans-serif`,d.textAlign="right",d.fillStyle="rgba(27,26,24,0.5)",d.fillText(`\xa9 ${M.company} \xb7 ${M.site}`,l-p,c-p);let g=await new Promise(e=>u.toBlob(e,"image/png"));if(!g)return"failed";let y=`planfurni-${e.sizeLabel.replace(/\s/g,"")}.png`,b=new File([g],y,{type:"image/png"}),x=navigator;if(window.matchMedia?.("(pointer: coarse)").matches&&x.share&&x.canShare?.({files:[b]}))try{return await x.share({files:[b],title:"플랜퍼니 모듈가구 디자인"}),"shared"}catch{}let E=URL.createObjectURL(g),S=document.createElement("a");return S.href=E,S.download=y,document.body.appendChild(S),S.click(),S.remove(),setTimeout(()=>URL.revokeObjectURL(E),2e3),"downloaded"}e.s(["registerSnapshot",0,P,"saveDesignImage",0,T],99434),e.s(["SnapshotBridge",0,function(){let{gl:e,scene:t,camera:i}=(0,r.useThree)();return(0,n.useEffect)(()=>(P(()=>(e.render(t,i),e.domElement)),()=>P(null)),[e,t,i]),null}],33912)},97034,e=>{"use strict";var t=e.i(21666);let n=["NODE","HORIZONTAL_ROD","VERTICAL_ROD","PANEL","SIDE_PANEL","FRONT_PANEL","SHELF","DOOR","DRAWER","GLASS_FRONT","GLASS_SIDE","GLASS_BACK","GLASS_TOP","BRACKET","LIGHT"],i={PANEL:"패널 (상·하·후면·바깥 측면)",SIDE_PANEL:"사이드패널 (도어 사이 · 타공)"};e.s(["generateBOMFromParts",0,function(e){let r=new Map,a=new Set;for(let t of e)("DOOR"===t.kind||"DRAWER"===t.kind)&&t.cell&&a.add(`${t.cell.column}:${t.cell.row}`);let o=0,s=0,l=0;for(let t of e){let e=function(e,t){switch(e.kind){case"TOP_PANEL":case"BOTTOM_PANEL":case"BACK_PANEL":return"PANEL";case"SIDE_PANEL":{let n=/^vpanel:(\d+):(\d+)$/.exec(e.id);if(!n)return"PANEL";let i=Number(n[1]),r=Number(n[2]);return t.has(`${i-1}:${r}`)&&t.has(`${i}:${r}`)?"SIDE_PANEL":"PANEL"}default:return e.kind}}(t,a),n=r.get(e)??new Map,i=function(e){let[t,n,i]=e.size;switch(e.kind){case"NODE":case"BRACKET":return null;case"GLASS_TOP":return`${Math.round(t)}\xd7${Math.round(i)}`;case"HORIZONTAL_ROD":case"VERTICAL_ROD":case"LIGHT":{let r="y"===e.axis?n:"z"===e.axis?i:t;return`L${Math.round(r)}`}case"TOP_PANEL":case"BOTTOM_PANEL":case"BACK_PANEL":case"SIDE_PANEL":case"SHELF":return function(e){let[t,n]=[...e.size].sort((e,t)=>e-t).slice(1).map(Math.round);return`${Math.max(t,n)}\xd7${Math.min(t,n)}`}(e);case"GLASS_SIDE":return`${Math.round(i)}\xd7${Math.round(n)}`;default:return`${Math.round(t)}\xd7${Math.round(n)}`}}(t)??"";n.set(i,(n.get(i)??0)+1),r.set(e,n),"NODE"===t.kind&&0===t.position[1]&&o++,"DOOR"===t.kind&&s++,("DOOR"===t.kind||"DRAWER"===t.kind)&&l++}let c=n.filter(e=>r.has(e)).map(e=>{let n=r.get(e),a=[...n.values()].reduce((e,t)=>e+t,0),o=[...n.entries()].filter(([e])=>""!==e).sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0])).map(([e,t])=>({label:e,quantity:t}));return{kind:e,label:e in i?i[e]:t.PART_KIND_LABELS[e],quantity:a,variants:o.length>1||1===o.length&&"NODE"!==e?o:void 0}});return o>0&&c.push({kind:"FOOT",label:"높이조절 다릿발",quantity:o}),s>0&&c.push({kind:"HINGE",label:"도어 힌지 (도어당 2)",quantity:2*s}),l>0&&c.push({kind:"KNOB",label:"핸들 (도어당 1)",quantity:l}),c}])},68542,e=>{"use strict";var t=e.i(76671);let n=(750-2*t.FRAME_SPEC.panelInset)/1e3*((350-2*t.FRAME_SPEC.panelInset)/1e3),i=2.2/n,r=3.9/n;function a(e){let[t,n]=[...e.size].sort((e,t)=>t-e);return t/1e3*(n/1e3)}e.s(["estimateWeight",0,function(e){return e.reduce((e,n)=>e+function(e){switch(e.kind){case"TOP_PANEL":case"BOTTOM_PANEL":case"BACK_PANEL":case"SIDE_PANEL":case"SHELF":case"FRONT_PANEL":return a(e)*i;case"DOOR":return a(e)*r;case"DRAWER":return a(e)*r+2;case"GLASS_FRONT":case"GLASS_SIDE":case"GLASS_BACK":return 2.5*a(e)*6;case"GLASS_TOP":return 2.5*a(e)*t.FRAME_SPEC.glassTop.thickness;case"HORIZONTAL_ROD":case"VERTICAL_ROD":return .52*function(e){let[t,n,i]=e.size;return("y"===e.axis?n:"z"===e.axis?i:t)/1e3}(e);case"NODE":return .11+.06*(0===e.position[1]);case"LIGHT":return .15;case"BRACKET":return .05;default:return 0}}(n),0)},"formatWeight",0,function(e){let t=Math.round(2*e)/2;return`약 ${Number.isInteger(t)?t:t.toFixed(1)} kg`}])},35231,e=>{"use strict";var t=e.i(39926),n=e.i(97034),i=e.i(88311),r=e.i(94e3),a=e.i(25599),o=e.i(68542),s=e.i(66665);let l=new WeakMap;function c(e){let t=l.get(e);return t||(t=(0,r.buildPartList)(e),l.set(e,t)),t}e.s(["useConfigSummary",0,function(){let e=(0,s.useConfiguratorStore)(s.selectConfig),l=(0,s.useConfiguratorStore)(s.selectPresetId);return(0,t.useMemo)(()=>{let t=c(e),s=new Map;for(let t of e.modules)"EMPTY"!==t.type&&s.set(t.type,(s.get(t.type)??0)+1);return{config:e,dimensions:(0,r.getDimensions)(e),overall:(0,r.getOverallDimensions)(e),preset:l?(0,i.findPreset)(l)??null:null,bom:(0,n.generateBOMFromParts)(t),price:(0,a.calculatePrice)(e),weightKg:(0,o.estimateWeight)(t),moduleCounts:s}},[e,l])},"useParts",0,function(){let e=(0,s.useConfiguratorStore)(s.selectConfig);return(0,t.useMemo)(()=>c(e),[e])}])},35783,e=>{"use strict";let t,n;var i=e.i(88502),r=e.i(39926),a=e.i(64180),o=e.i(92454),s=e.i(36258),l=e.i(27941),c=e.i(87734),u=e.i(62062),d=e.i(8676),f=e.i(75679),h=e.i(66665),p=e.i(16025),m=e.i(11227),v=e.i(33912),g=e.i(94e3),y=e.i(35231),b=e.i(24054),x=e.i(63948),E=e.i(78056),S=e.i(16240),w=e.i(6399),A=e.i(97587),M=o,L=o;let O=new L.Box3,P=new L.Vector3;class T extends L.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new L.Float32BufferAttribute([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new L.Float32BufferAttribute([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new L.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceStart",new L.InterleavedBufferAttribute(n,3,0)),this.setAttribute("instanceEnd",new L.InterleavedBufferAttribute(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let i=new L.InstancedInterleavedBuffer(n,2*t,1);return this.setAttribute("instanceColorStart",new L.InterleavedBufferAttribute(i,t,0)),this.setAttribute("instanceColorEnd",new L.InterleavedBufferAttribute(i,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new L.WireframeGeometry(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new L.Box3);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),O.setFromBufferAttribute(t),this.boundingBox.union(O))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new L.Sphere),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)P.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(P)),P.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(P));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var _=o,D=e.i(34034),C=e.i(92044);class U extends _.ShaderMaterial{constructor(e){super({type:"LineMaterial",uniforms:_.UniformsUtils.clone(_.UniformsUtils.merge([D.UniformsLib.common,D.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _.Vector2(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${C.version>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let R=C.version>=125?"uv1":"uv2",j=new M.Vector4,I=new M.Vector3,N=new M.Vector3,z=new M.Vector4,B=new M.Vector4,k=new M.Vector4,V=new M.Vector3,H=new M.Matrix4,F=new M.Line3,G=new M.Vector3,W=new M.Box3,Y=new M.Sphere,K=new M.Vector4;function $(e,t,i){return K.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),K.multiplyScalar(1/K.w),K.x=n/i.width,K.y=n/i.height,K.applyMatrix4(e.projectionMatrixInverse),K.multiplyScalar(1/K.w),Math.abs(Math.max(K.x,K.y))}class Z extends M.Mesh{constructor(e=new T,t=new U({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,r=0,a=t.count;e<a;e++,r+=2)I.fromBufferAttribute(t,e),N.fromBufferAttribute(n,e),i[r]=0===r?0:i[r-1],i[r+1]=i[r]+I.distanceTo(N);let r=new M.InstancedInterleavedBuffer(i,2,1);return e.setAttribute("instanceDistanceStart",new M.InterleavedBufferAttribute(r,1,0)),e.setAttribute("instanceDistanceEnd",new M.InterleavedBufferAttribute(r,1,1)),this}raycast(e,i){let r,a,o=this.material.worldUnits,s=e.camera;null!==s||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let c=this.matrixWorld,u=this.geometry,d=this.material;if(n=d.linewidth+l,null===u.boundingSphere&&u.computeBoundingSphere(),Y.copy(u.boundingSphere).applyMatrix4(c),o)r=.5*n;else{let e=Math.max(s.near,Y.distanceToPoint(t.origin));r=$(s,e,d.resolution)}if(Y.radius+=r,!1!==t.intersectsSphere(Y)){if(null===u.boundingBox&&u.computeBoundingBox(),W.copy(u.boundingBox).applyMatrix4(c),o)a=.5*n;else{let e=Math.max(s.near,W.distanceToPoint(t.origin));a=$(s,e,d.resolution)}W.expandByScalar(a),!1!==t.intersectsBox(W)&&(o?function(e,i){let r=e.matrixWorld,a=e.geometry,o=a.attributes.instanceStart,s=a.attributes.instanceEnd,l=Math.min(a.instanceCount,o.count);for(let a=0;a<l;a++){F.start.fromBufferAttribute(o,a),F.end.fromBufferAttribute(s,a),F.applyMatrix4(r);let l=new M.Vector3,c=new M.Vector3;t.distanceSqToSegment(F.start,F.end,c,l),c.distanceTo(l)<.5*n&&i.push({point:c,pointOnLine:l,distance:t.origin.distanceTo(c),object:e,face:null,faceIndex:a,uv:null,[R]:null})}}(this,i):function(e,i,r){let a=i.projectionMatrix,o=e.material.resolution,s=e.matrixWorld,l=e.geometry,c=l.attributes.instanceStart,u=l.attributes.instanceEnd,d=Math.min(l.instanceCount,c.count),f=-i.near;t.at(1,k),k.w=1,k.applyMatrix4(i.matrixWorldInverse),k.applyMatrix4(a),k.multiplyScalar(1/k.w),k.x*=o.x/2,k.y*=o.y/2,k.z=0,V.copy(k),H.multiplyMatrices(i.matrixWorldInverse,s);for(let i=0;i<d;i++){if(z.fromBufferAttribute(c,i),B.fromBufferAttribute(u,i),z.w=1,B.w=1,z.applyMatrix4(H),B.applyMatrix4(H),z.z>f&&B.z>f)continue;if(z.z>f){let e=z.z-B.z,t=(z.z-f)/e;z.lerp(B,t)}else if(B.z>f){let e=B.z-z.z,t=(B.z-f)/e;B.lerp(z,t)}z.applyMatrix4(a),B.applyMatrix4(a),z.multiplyScalar(1/z.w),B.multiplyScalar(1/B.w),z.x*=o.x/2,z.y*=o.y/2,B.x*=o.x/2,B.y*=o.y/2,F.start.copy(z),F.start.z=0,F.end.copy(B),F.end.z=0;let l=F.closestPointToPointParameter(V,!0);F.at(l,G);let d=M.MathUtils.lerp(z.z,B.z,l),h=d>=-1&&d<=1,p=V.distanceTo(G)<.5*n;if(h&&p){F.start.fromBufferAttribute(c,i),F.end.fromBufferAttribute(u,i),F.start.applyMatrix4(s),F.end.applyMatrix4(s);let n=new M.Vector3,a=new M.Vector3;t.distanceSqToSegment(F.start,F.end,a,n),r.push({point:a,pointOnLine:n,distance:t.origin.distanceTo(a),object:e,face:null,faceIndex:i,uv:null,[R]:null})}}}(this,s,i))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(j),this.material.uniforms.resolution.value.set(j.z,j.w))}}class X extends T{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,i=new Float32Array(2*n);if(3===t)for(let r=0;r<n;r+=t)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5];else for(let r=0;r<n;r+=t)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5],i[2*r+6]=e[r+6],i[2*r+7]=e[r+7];return super.setColors(i,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class q extends Z{constructor(e=new X,t=new U({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let Q=r.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:i,lineWidth:a,segments:s,dashed:l,...c},u){var d,f;let h=(0,A.useThree)(e=>e.size),p=r.useMemo(()=>s?new Z:new q,[s]),[m]=r.useState(()=>new U),v=(null==n||null==(d=n[0])?void 0:d.length)===4?4:3,g=r.useMemo(()=>{let i=s?new T:new X,r=e.map(e=>{let t=Array.isArray(e);return e instanceof o.Vector3||e instanceof o.Vector4?[e.x,e.y,e.z]:e instanceof o.Vector2?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(i.setPositions(r.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof o.Color?e.toArray():e);i.setColors(e.flat(),v)}return i},[e,s,n,v]);return r.useLayoutEffect(()=>{p.computeLineDistances()},[e,p]),r.useLayoutEffect(()=>{l?m.defines.USE_DASH="":delete m.defines.USE_DASH,m.needsUpdate=!0},[l,m]),r.useEffect(()=>()=>{g.dispose(),m.dispose()},[g]),r.createElement("primitive",(0,w.default)({object:p,ref:u},c),r.createElement("primitive",{object:g,attach:"geometry"}),r.createElement("primitive",(0,w.default)({object:m,attach:"material",color:t,vertexColors:!!n,resolution:[h.width,h.height],linewidth:null!=(f=null!=i?i:a)?f:1,dashed:l,transparent:4===v},c)))}),J=r.forwardRef(({threshold:e=15,geometry:t,...n},i)=>{let a=r.useRef(null);r.useImperativeHandle(i,()=>a.current,[]);let s=r.useMemo(()=>[0,0,0,1,0,0],[]),l=r.useRef(null),c=r.useRef(null);return r.useLayoutEffect(()=>{let n=a.current.parent,i=null!=t?t:null==n?void 0:n.geometry;if(!i||l.current===i&&c.current===e)return;l.current=i,c.current=e;let r=new o.EdgesGeometry(i,e).attributes.position.array;a.current.geometry.setPositions(r),a.current.geometry.attributes.instanceStart.needsUpdate=!0,a.current.geometry.attributes.instanceEnd.needsUpdate=!0,a.current.computeLineDistances()}),r.createElement(Q,(0,w.default)({segments:!0,points:s,ref:a,raycast:()=>null},n))});var ee=e.i(78102),et=e.i(32387);let en="#B9683F";function ei({cell:e,config:t,selected:n,ghost:a=!1}){let s=(0,h.useConfiguratorStore)(e=>e.selectCell),l=(0,h.useConfiguratorStore)(e=>e.toggleCell),c=(0,h.useConfiguratorStore)(e=>e.multiSelect),[u,d]=(0,r.useState)(!1),f=(0,r.useRef)(null),{center:p,size:m}=(0,g.getCellBounds)(e,t),v=(0,ee.getBoxGeometry)(m[0]-30,m[1]-30,m[2]-30),y=(0,r.useCallback)(t=>{t.stopPropagation(),t.nativeEvent.ctrlKey||t.nativeEvent.metaKey||c?l(e):s(n?null:e)},[e,s,l,n,c]),b=(0,r.useCallback)(e=>{e.stopPropagation(),d(!0)},[]),x=(0,r.useCallback)(()=>d(!1),[]);return(0,r.useEffect)(()=>{if(u)return document.body.style.cursor="pointer",()=>{document.body.style.cursor=""}},[u]),(0,S.useFrame)((e,t)=>{let i=f.current;if(!i)return;let r=n?.16:.06*!!u;i.opacity=o.MathUtils.damp(i.opacity,r,12,t),i.visible=i.opacity>.002}),(0,i.jsxs)("group",{position:(0,et.toScene)(p),children:[(0,i.jsx)("mesh",{geometry:v,onClick:a?void 0:y,onPointerOver:a?void 0:b,onPointerOut:a?void 0:x,raycast:a?()=>null:void 0,children:(0,i.jsx)("meshBasicMaterial",{ref:f,color:en,transparent:!0,opacity:0,depthWrite:!1,side:o.DoubleSide})}),(n||u)&&(0,i.jsxs)("mesh",{geometry:v,raycast:()=>null,children:[(0,i.jsx)("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1}),(0,i.jsx)(J,{color:en,lineWidth:n?1.5:1,threshold:15,transparent:!0,opacity:n?1:.35})]}),n&&(0,i.jsxs)("mesh",{position:[(-m[0]/2+40)*.001,(m[1]/2-40)*.001,(m[2]/2+10)*.001],raycast:()=>null,children:[(0,i.jsx)("sphereGeometry",{args:[.014,16,12]}),(0,i.jsx)("meshBasicMaterial",{color:en})]})]})}var er=e.i(88104),ea=e.i(76671);function eo(){let e=(0,h.useConfiguratorStore)(h.selectConfig),t=(0,h.useConfiguratorStore)(h.selectFrameColor),n=(0,h.useConfiguratorStore)(h.selectSelectedCells),a=(0,y.useParts)(),o=(0,E.useFrameMaterial)(t),{frameParts:s,otherParts:l}=(0,r.useMemo)(()=>{let e=[],t=[];for(let n of a)(er.FRAME_KINDS.has(n.kind)?e:t).push(n);return{frameParts:e,otherParts:t}},[a]),c=(0,r.useMemo)(()=>(0,g.enumerateCells)(e),[e]),u=(0,g.getDimensions)(e);return(0,i.jsx)(x.FrameMaterialContext.Provider,{value:o,children:(0,i.jsxs)("group",{name:"furniture",position:[-u.width/2*et.MM,ea.FLOOR_LIFT*et.MM,-u.depth/2*et.MM],children:[(0,i.jsx)(b.Frame,{parts:s}),(0,i.jsx)("group",{name:"modules",children:l.map(e=>{let t=er.PART_COMPONENTS[e.kind];return t?(0,i.jsx)(t,{part:e},e.id):null})}),(0,i.jsx)("group",{name:"cells",children:c.map(t=>{let r=n.some(e=>(0,g.isSameCell)(e,t)),a=(0,g.hasCell)(e,t.column,t.row);return a||r?(0,i.jsx)(ei,{cell:t,config:e,selected:r,ghost:!a},`${t.column}-${t.row}`):null})})]})})}let es=[.14,.2,1];function el(){let e="u">typeof location&&location.search.includes("fx=1");return"u">typeof navigator&&((navigator.hardwareConcurrency??8)<=4||/Android|iPhone/i.test(navigator.userAgent))&&!e}function ec(){return el()?null:(0,i.jsxs)(s.EffectComposer,{multisampling:0,enableNormalPass:!1,children:[(0,i.jsx)(s.N8AO,{aoRadius:.35,intensity:2.2,distanceFalloff:.6,quality:"medium",halfRes:!0}),(0,i.jsx)(s.SMAA,{})]})}function eu({shadows:e=!0,environment:t=!0}={}){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("ambientLight",{intensity:.15}),(0,i.jsx)("hemisphereLight",{args:["#fbf7f0","#a89f93",.35]}),(0,i.jsx)("directionalLight",{position:[-4,2,-3],intensity:.5,color:"#e8ecf2"}),(0,i.jsx)("directionalLight",{position:[3.5,6,2.5],intensity:2.4,castShadow:e,"shadow-mapSize":[2048,2048],"shadow-bias":-2e-4,"shadow-normalBias":.02,"shadow-radius":4,"shadow-camera-near":.5,"shadow-camera-far":20,"shadow-camera-left":-4,"shadow-camera-right":4,"shadow-camera-top":4,"shadow-camera-bottom":-4}),t&&(0,i.jsxs)(c.Environment,{files:"./hdr/studio.hdr",resolution:512,frames:1,environmentIntensity:.7,children:[(0,i.jsx)(u.Lightformer,{form:"rect",intensity:2.2,color:"#ffffff",position:[0,5,0],"rotation-x":Math.PI/2,scale:[9,4,1]}),(0,i.jsx)(u.Lightformer,{form:"rect",intensity:1.6,color:"#ffffff",position:[0,2.4,7],scale:[9,1.2,1]})]})]})}function ed({contactFar:e=2}={}){return(0,i.jsxs)("group",{children:[(0,i.jsxs)("mesh",{"rotation-x":-Math.PI/2,position:[0,-.001,0],receiveShadow:!0,raycast:()=>null,children:[(0,i.jsx)("planeGeometry",{args:[40,40]}),(0,i.jsx)("shadowMaterial",{transparent:!0,opacity:.14,color:"#3a2f24"})]}),(0,i.jsx)(l.ContactShadows,{position:[0,0,0],opacity:.45,scale:10,blur:2.4,far:e,resolution:512,color:"#2b241c",frames:1/0})]})}e.s(["ConfiguratorScene",0,function({still:e=!1,stillDirection:t,stillPadding:n}){let s=(0,h.useConfiguratorStore)(e=>e.selectCell);return(0,i.jsx)(a.Canvas,{shadows:{type:o.PCFShadowMap},dpr:e?2:[1,1.75],camera:{fov:32,near:.05,far:60,position:[2.2,1.3,4]},gl:{antialias:!0,preserveDrawingBuffer:!1,toneMapping:o.NoToneMapping},onPointerMissed:()=>s(null),style:{touchAction:"none"},"aria-label":"3D 가구 미리보기",role:"img",children:(0,i.jsxs)(r.Suspense,{fallback:null,children:[(0,i.jsx)(eu,{}),(0,i.jsx)(eo,{}),(0,i.jsx)(ed,{}),(0,i.jsx)(ec,{}),!e&&(0,i.jsx)(m.FloorMark,{}),!e&&(0,i.jsx)(v.SnapshotBridge,{}),(0,i.jsx)(p.CameraRig,{direction:e?t??es:void 0,padding:e?n??1.06:void 0}),(0,i.jsx)(d.OrbitControls,{makeDefault:!0,enabled:!e,onStart:()=>(0,f.trackOnce)("viewer_interact",{kind:"orbit"}),enableDamping:!0,dampingFactor:.08,enablePan:!0,screenSpacePanning:!0,panSpeed:.6,rotateSpeed:.7,zoomSpeed:.8,minDistance:.8,maxDistance:14,minPolarAngle:.15,maxPolarAngle:Math.PI/2-.03})]})})},"Ground",0,ed,"Lighting",0,eu,"isLiteDevice",0,el],35783)}]);