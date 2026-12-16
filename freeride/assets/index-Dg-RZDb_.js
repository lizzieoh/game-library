const __vite__mapDeps=(i2,m2=__vite__mapDeps,d2=m2.f||(m2.f=["assets/GLTFLoader-Ljqv40U_.js","assets/GLTFLoader-CiUPHI9C.js"]))=>i2.map(i3=>d2[i3]);import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,D as s,Dn as c,E as l,En as u,F as d,Fn as f,G as p,Gn as m,H as h,Hn as g,I as _,In as v,J as y,Jt as b,K as x,L as S,Ln as C,M as w,Mn as T,N as E,Nn as D,O,On as ee,Pn as te,Q as k,Qt as ne,R as A,Rn as j,S as re,Sn as ie,T as ae,Tn as oe,U as M,Un as N,V as P,Vn as F,W as I,Wn as L,X as se,Xt as ce,Y as R,Yt as le,Z as ue,_ as de,_n as z,_t as fe,a as pe,an as me,at as he,b as ge,bn as _e,c as ve,cn as ye,ct as be,d as xe,dn as Se,dt as Ce,en as we,et as Te,f as Ee,fn as De,g as Oe,gn as ke,h as Ae,hn as je,i as Me,it as Ne,j as Pe,jn as Fe,k as Ie,kn as B,lt as Le,m as Re,mn as ze,n as Be,nt as V,o as Ve,on as He,ot as Ue,p as H,pn as U,pt as We,q as W,rt as G,s as Ge,sn as Ke,st as qe,t as Je,tt as Ye,u as Xe,un as Ze,ut as Qe,v as $e,vn as et,vt as tt,w as nt,wn as rt,x as it,y as at,yn as ot,zn as st}from"./GLTFLoader-CiUPHI9C.js";(function(){let e3=document.createElement(`link`).relList;if(e3&&e3.supports&&e3.supports(`modulepreload`))return;for(let e4 of document.querySelectorAll(`link[rel="modulepreload"]`))n2(e4);new MutationObserver(e4=>{for(let t3 of e4)if(t3.type===`childList`)for(let e5 of t3.addedNodes)e5.tagName===`LINK`&&e5.rel===`modulepreload`&&n2(e5)}).observe(document,{childList:true,subtree:true});function t2(e4){let t3={};return e4.integrity&&(t3.integrity=e4.integrity),e4.referrerPolicy&&(t3.referrerPolicy=e4.referrerPolicy),t3.credentials=e4.crossOrigin===`use-credentials`?`include`:e4.crossOrigin===`anonymous`?`omit`:`same-origin`,t3}function n2(e4){if(e4.ep)return;e4.ep=true;let n3=t2(e4);fetch(e4.href,n3)}})();function ct(){let e3=null,t2=false,n2=null,r2=null;function i2(t3,a2){r2=e3.requestAnimationFrame(i2),n2(t3,a2)}return{start:function(){t2!==true&&n2!==null&&e3!==null&&(r2=e3.requestAnimationFrame(i2),t2=true)},stop:function(){e3!==null&&e3.cancelAnimationFrame(r2),t2=false},setAnimationLoop:function(e4){n2=e4},setContext:function(t3){e3=t3}}}function lt(e3){let t2=new WeakMap;function n2(t3,n3){let r3=t3.array,i3=t3.usage,a3=r3.byteLength,o3=e3.createBuffer();e3.bindBuffer(n3,o3),e3.bufferData(n3,r3,i3),t3.onUploadCallback();let s2;if(r3 instanceof Float32Array)s2=e3.FLOAT;else if(typeof Float16Array<`u`&&r3 instanceof Float16Array)s2=e3.HALF_FLOAT;else if(r3 instanceof Uint16Array)s2=t3.isFloat16BufferAttribute?e3.HALF_FLOAT:e3.UNSIGNED_SHORT;else if(r3 instanceof Int16Array)s2=e3.SHORT;else if(r3 instanceof Uint32Array)s2=e3.UNSIGNED_INT;else if(r3 instanceof Int32Array)s2=e3.INT;else if(r3 instanceof Int8Array)s2=e3.BYTE;else if(r3 instanceof Uint8Array)s2=e3.UNSIGNED_BYTE;else if(r3 instanceof Uint8ClampedArray)s2=e3.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r3);return{buffer:o3,type:s2,bytesPerElement:r3.BYTES_PER_ELEMENT,version:t3.version,size:a3}}function r2(t3,n3,r3){let i3=n3.array,a3=n3.updateRanges;if(e3.bindBuffer(r3,t3),a3.length===0)e3.bufferSubData(r3,0,i3);else{a3.sort((e4,t5)=>e4.start-t5.start);let t4=0;for(let e4=1;e4<a3.length;e4++){let n4=a3[t4],r4=a3[e4];r4.start<=n4.start+n4.count+1?n4.count=Math.max(n4.count,r4.start+r4.count-n4.start):(++t4,a3[t4]=r4)}a3.length=t4+1;for(let t5=0,n4=a3.length;t5<n4;t5++){let n5=a3[t5];e3.bufferSubData(r3,n5.start*i3.BYTES_PER_ELEMENT,i3,n5.start,n5.count)}n3.clearUpdateRanges()}n3.onUploadCallback()}function i2(e4){return e4.isInterleavedBufferAttribute&&(e4=e4.data),t2.get(e4)}function a2(n3){n3.isInterleavedBufferAttribute&&(n3=n3.data);let r3=t2.get(n3);r3&&(e3.deleteBuffer(r3.buffer),t2.delete(n3))}function o2(e4,i3){if(e4.isInterleavedBufferAttribute&&(e4=e4.data),e4.isGLBufferAttribute){let n3=t2.get(e4);(!n3||n3.version<e4.version)&&t2.set(e4,{buffer:e4.buffer,type:e4.type,bytesPerElement:e4.elementSize,version:e4.version});return}let a3=t2.get(e4);if(a3===void 0)t2.set(e4,n2(e4,i3));else if(a3.version<e4.version){if(a3.size!==e4.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r2(a3.buffer,e4,i3),a3.version=e4.version}}return{get:i2,remove:a2,update:o2}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},ut={basic:{uniforms:g([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:g([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:g([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:g([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:g([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new H(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:g([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:g([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:g([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:g([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:g([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:g([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:g([q.common,q.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:g([q.lights,q.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};ut.physical={uniforms:g([ut.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var dt={r:0,b:0,g:0},ft=new y,pt=new W;pt.set(-1,0,0,0,1,0,0,0,1);function mt(e3,t2,n2,r2,i2,o2){let s2=new H(0),c2=i2===true?0:1,l2,u2,d2=null,f2=0,p2=null;function m2(e4){let n3=e4.isScene===true?e4.background:null;if(n3&&n3.isTexture){let r3=e4.backgroundBlurriness>0;n3=t2.get(n3,r3)}return n3}function h2(t3){let r3=false,i3=m2(t3);i3===null?_2(s2,c2):i3&&i3.isColor&&(_2(i3,1),r3=true);let a2=e3.xr.getEnvironmentBlendMode();a2===`additive`?n2.buffers.color.setClear(0,0,0,1,o2):a2===`alpha-blend`&&n2.buffers.color.setClear(0,0,0,0,o2),(e3.autoClear||r3)&&(n2.buffers.depth.setTest(true),n2.buffers.depth.setMask(true),n2.buffers.color.setMask(true),e3.clear(e3.autoClearColor,e3.autoClearDepth,e3.autoClearStencil))}function g2(t3,n3){let i3=m2(n3);i3&&i3.isCubeTexture?(u2===void 0&&(u2=new R(new Ve(1,1,1),new ye({name:`BackgroundCubeMaterial`,uniforms:te(ut.backgroundCube.uniforms),vertexShader:ut.backgroundCube.vertexShader,fragmentShader:ut.backgroundCube.fragmentShader,side:1,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),u2.geometry.deleteAttribute(`normal`),u2.geometry.deleteAttribute(`uv`),u2.onBeforeRender=function(e4,t4,n4){this.matrixWorld.copyPosition(n4.matrixWorld)},Object.defineProperty(u2.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r2.update(u2)),u2.material.uniforms.envMap.value=i3,u2.material.uniforms.backgroundBlurriness.value=n3.backgroundBlurriness,u2.material.uniforms.backgroundIntensity.value=n3.backgroundIntensity,u2.material.uniforms.backgroundRotation.value.setFromMatrix4(ft.makeRotationFromEuler(n3.backgroundRotation)).transpose(),i3.isRenderTargetTexture===false&&u2.material.uniforms.backgroundRotation.value.premultiply(pt),u2.material.toneMapped=Re.getTransfer(i3.colorSpace)!==He,(d2!==i3||f2!==i3.version||p2!==e3.toneMapping)&&(u2.material.needsUpdate=true,d2=i3,f2=i3.version,p2=e3.toneMapping),u2.layers.enableAll(),t3.unshift(u2,u2.geometry,u2.material,0,0,null)):i3&&i3.isTexture&&(l2===void 0&&(l2=new R(new Le(2,2),new ye({name:`BackgroundMaterial`,uniforms:te(ut.background.uniforms),vertexShader:ut.background.vertexShader,fragmentShader:ut.background.fragmentShader,side:0,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),l2.geometry.deleteAttribute(`normal`),Object.defineProperty(l2.material,"map",{get:function(){return this.uniforms.t2D.value}}),r2.update(l2)),l2.material.uniforms.t2D.value=i3,l2.material.uniforms.backgroundIntensity.value=n3.backgroundIntensity,l2.material.toneMapped=Re.getTransfer(i3.colorSpace)!==He,i3.matrixAutoUpdate===true&&i3.updateMatrix(),l2.material.uniforms.uvTransform.value.copy(i3.matrix),(d2!==i3||f2!==i3.version||p2!==e3.toneMapping)&&(l2.material.needsUpdate=true,d2=i3,f2=i3.version,p2=e3.toneMapping),l2.layers.enableAll(),t3.unshift(l2,l2.geometry,l2.material,0,0,null))}function _2(t3,r3){t3.getRGB(dt,a(e3)),n2.buffers.color.setClear(dt.r,dt.g,dt.b,r3,o2)}function v2(){u2!==void 0&&(u2.geometry.dispose(),u2.material.dispose(),u2=void 0),l2!==void 0&&(l2.geometry.dispose(),l2.material.dispose(),l2=void 0)}return{getClearColor:function(){return s2},setClearColor:function(e4,t3=1){s2.set(e4),c2=t3,_2(s2,c2)},getClearAlpha:function(){return c2},setClearAlpha:function(e4){c2=e4,_2(s2,c2)},render:h2,addToRenderList:g2,dispose:v2}}function ht(e3,t2){let n2=e3.getParameter(e3.MAX_VERTEX_ATTRIBS),r2={},i2=f2(null),a2=i2,o2=false;function s2(n3,r3,i3,s3,c3){let u3=false,f3=d2(n3,s3,i3,r3);a2!==f3&&(a2=f3,l2(a2.object)),u3=p2(n3,s3,i3,c3),u3&&m2(n3,s3,i3,c3),c3!==null&&t2.update(c3,e3.ELEMENT_ARRAY_BUFFER),(u3||o2)&&(o2=false,b2(n3,r3,i3,s3),c3!==null&&e3.bindBuffer(e3.ELEMENT_ARRAY_BUFFER,t2.get(c3).buffer))}function c2(){return e3.createVertexArray()}function l2(t3){return e3.bindVertexArray(t3)}function u2(t3){return e3.deleteVertexArray(t3)}function d2(e4,t3,n3,i3){let a3=i3.wireframe===true,o3=r2[t3.id];o3===void 0&&(o3={},r2[t3.id]=o3);let s3=e4.isInstancedMesh===true?e4.id:0,l3=o3[s3];l3===void 0&&(l3={},o3[s3]=l3);let u3=l3[n3.id];u3===void 0&&(u3={},l3[n3.id]=u3);let d3=u3[a3];return d3===void 0&&(d3=f2(c2()),u3[a3]=d3),d3}function f2(e4){let t3=[],r3=[],i3=[];for(let e5=0;e5<n2;e5++)t3[e5]=0,r3[e5]=0,i3[e5]=0;return{geometry:null,program:null,wireframe:false,newAttributes:t3,enabledAttributes:r3,attributeDivisors:i3,object:e4,attributes:{},index:null}}function p2(e4,t3,n3,r3){let i3=a2.attributes,o3=t3.attributes,s3=0,c3=n3.getAttributes();for(let t4 in c3)if(c3[t4].location>=0){let n4=i3[t4],r4=o3[t4];if(r4===void 0&&(t4===`instanceMatrix`&&e4.instanceMatrix&&(r4=e4.instanceMatrix),t4===`instanceColor`&&e4.instanceColor&&(r4=e4.instanceColor)),n4===void 0||n4.attribute!==r4||r4&&n4.data!==r4.data)return true;s3++}return a2.attributesNum!==s3||a2.index!==r3}function m2(e4,t3,n3,r3){let i3={},o3=t3.attributes,s3=0,c3=n3.getAttributes();for(let t4 in c3)if(c3[t4].location>=0){let n4=o3[t4];n4===void 0&&(t4===`instanceMatrix`&&e4.instanceMatrix&&(n4=e4.instanceMatrix),t4===`instanceColor`&&e4.instanceColor&&(n4=e4.instanceColor));let r4={};r4.attribute=n4,n4&&n4.data&&(r4.data=n4.data),i3[t4]=r4,s3++}a2.attributes=i3,a2.attributesNum=s3,a2.index=r3}function h2(){let e4=a2.newAttributes;for(let t3=0,n3=e4.length;t3<n3;t3++)e4[t3]=0}function g2(e4){_2(e4,0)}function _2(t3,n3){let r3=a2.newAttributes,i3=a2.enabledAttributes,o3=a2.attributeDivisors;r3[t3]=1,i3[t3]===0&&(e3.enableVertexAttribArray(t3),i3[t3]=1),o3[t3]!==n3&&(e3.vertexAttribDivisor(t3,n3),o3[t3]=n3)}function v2(){let t3=a2.newAttributes,n3=a2.enabledAttributes;for(let r3=0,i3=n3.length;r3<i3;r3++)n3[r3]!==t3[r3]&&(e3.disableVertexAttribArray(r3),n3[r3]=0)}function y2(t3,n3,r3,i3,a3,o3,s3){s3===true?e3.vertexAttribIPointer(t3,n3,r3,a3,o3):e3.vertexAttribPointer(t3,n3,r3,i3,a3,o3)}function b2(n3,r3,i3,a3){h2();let o3=a3.attributes,s3=i3.getAttributes(),c3=r3.defaultAttributeValues;for(let r4 in s3){let i4=s3[r4];if(i4.location>=0){let s4=o3[r4];if(s4===void 0&&(r4===`instanceMatrix`&&n3.instanceMatrix&&(s4=n3.instanceMatrix),r4===`instanceColor`&&n3.instanceColor&&(s4=n3.instanceColor)),s4!==void 0){let r5=s4.normalized,o4=s4.itemSize,c4=t2.get(s4);if(c4===void 0)continue;let l3=c4.buffer,u3=c4.type,d3=c4.bytesPerElement,f3=u3===e3.INT||u3===e3.UNSIGNED_INT||s4.gpuType===1013;if(s4.isInterleavedBufferAttribute){let t3=s4.data,c5=t3.isInterleavedBuffer===true?t3.stride:t3.itemSize,p3=s4.offset;if(t3.isInstancedInterleavedBuffer||t3.isInstancedBufferAttribute){for(let e4=0;e4<i4.locationSize;e4++)_2(i4.location+e4,t3.meshPerAttribute);n3.isInstancedMesh!==true&&a3._maxInstanceCount===void 0&&(a3._maxInstanceCount=t3.meshPerAttribute*t3.count)}else for(let e4=0;e4<i4.locationSize;e4++)g2(i4.location+e4);e3.bindBuffer(e3.ARRAY_BUFFER,l3);for(let e4=0;e4<i4.locationSize;e4++)y2(i4.location+e4,o4/i4.locationSize,u3,r5,c5*d3,(p3+o4/i4.locationSize*e4)*d3,f3)}else{if(s4.isInstancedBufferAttribute){for(let e4=0;e4<i4.locationSize;e4++)_2(i4.location+e4,s4.meshPerAttribute);n3.isInstancedMesh!==true&&a3._maxInstanceCount===void 0&&(a3._maxInstanceCount=s4.meshPerAttribute*s4.count)}else for(let e4=0;e4<i4.locationSize;e4++)g2(i4.location+e4);e3.bindBuffer(e3.ARRAY_BUFFER,l3);for(let e4=0;e4<i4.locationSize;e4++)y2(i4.location+e4,o4/i4.locationSize,u3,r5,o4*d3,o4/i4.locationSize*e4*d3,f3)}}else if(c3!==void 0){let t3=c3[r4];if(t3!==void 0)switch(t3.length){case 2:e3.vertexAttrib2fv(i4.location,t3);break;case 3:e3.vertexAttrib3fv(i4.location,t3);break;case 4:e3.vertexAttrib4fv(i4.location,t3);break;default:e3.vertexAttrib1fv(i4.location,t3)}}}}v2()}function x2(){T2();for(let e4 in r2){let t3=r2[e4];for(let e5 in t3){let n3=t3[e5];for(let e6 in n3){let t4=n3[e6];for(let e7 in t4)u2(t4[e7].object),delete t4[e7];delete n3[e6]}}delete r2[e4]}}function S2(e4){if(r2[e4.id]===void 0)return;let t3=r2[e4.id];for(let e5 in t3){let n3=t3[e5];for(let e6 in n3){let t4=n3[e6];for(let e7 in t4)u2(t4[e7].object),delete t4[e7];delete n3[e6]}}delete r2[e4.id]}function C2(e4){for(let t3 in r2){let n3=r2[t3];for(let t4 in n3){let r3=n3[t4];if(r3[e4.id]===void 0)continue;let i3=r3[e4.id];for(let e5 in i3)u2(i3[e5].object),delete i3[e5];delete r3[e4.id]}}}function w2(e4){for(let t3 in r2){let n3=r2[t3],i3=e4.isInstancedMesh===true?e4.id:0,a3=n3[i3];if(a3!==void 0){for(let e5 in a3){let t4=a3[e5];for(let e6 in t4)u2(t4[e6].object),delete t4[e6];delete a3[e5]}delete n3[i3],Object.keys(n3).length===0&&delete r2[t3]}}}function T2(){E2(),o2=true,a2!==i2&&(a2=i2,l2(a2.object))}function E2(){i2.geometry=null,i2.program=null,i2.wireframe=false}return{setup:s2,reset:T2,resetDefaultState:E2,dispose:x2,releaseStatesOfGeometry:S2,releaseStatesOfObject:w2,releaseStatesOfProgram:C2,initAttributes:h2,enableAttribute:g2,disableUnusedAttributes:v2}}function gt(e3,t2,n2){let r2;this.setMode=function(e4){r2=e4},this.render=function(t3,i2){e3.drawArrays(r2,t3,i2),n2.update(i2,r2,1)},this.renderInstances=function(t3,i2,a2){a2!==0&&(e3.drawArraysInstanced(r2,t3,i2,a2),n2.update(i2,r2,a2))},this.renderMultiDraw=function(e4,i2,a2){if(a2===0)return;t2.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r2,e4,0,i2,0,a2);let o2=0;for(let e5=0;e5<a2;e5++)o2+=i2[e5];n2.update(o2,r2,1)}}function _t(e3,t2,n2,r2){let i2;function a2(){if(i2!==void 0)return i2;if(t2.has(`EXT_texture_filter_anisotropic`)===true){let n3=t2.get(`EXT_texture_filter_anisotropic`);i2=e3.getParameter(n3.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i2=0;return i2}function o2(t3){return t3===1023||r2.convert(t3)===e3.getParameter(e3.IMPLEMENTATION_COLOR_READ_FORMAT)}function s2(n3){let i3=n3===1016&&(t2.has(`EXT_color_buffer_half_float`)||t2.has(`EXT_color_buffer_float`));return!(n3!==1009&&n3!==1015&&!i3&&r2.convert(n3)!==e3.getParameter(e3.IMPLEMENTATION_COLOR_READ_TYPE))}function c2(t3){if(t3===`highp`){if(e3.getShaderPrecisionFormat(e3.VERTEX_SHADER,e3.HIGH_FLOAT).precision>0&&e3.getShaderPrecisionFormat(e3.FRAGMENT_SHADER,e3.HIGH_FLOAT).precision>0)return`highp`;t3=`mediump`}return t3===`mediump`&&e3.getShaderPrecisionFormat(e3.VERTEX_SHADER,e3.MEDIUM_FLOAT).precision>0&&e3.getShaderPrecisionFormat(e3.FRAGMENT_SHADER,e3.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l2=n2.precision===void 0?`highp`:n2.precision,u2=c2(l2);u2!==l2&&(L(`WebGLRenderer:`,l2,`not supported, using`,u2,`instead.`),l2=u2);let d2=n2.reversedDepthBuffer===true&&t2.has(`EXT_clip_control`),f2=n2.logarithmicDepthBuffer===true&&d2===false;n2.reversedDepthBuffer===true&&d2===false&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n2.logarithmicDepthBuffer===true&&d2===true&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p2=e3.getParameter(e3.MAX_TEXTURE_IMAGE_UNITS),m2=e3.getParameter(e3.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h2=e3.getParameter(e3.MAX_TEXTURE_SIZE),g2=e3.getParameter(e3.MAX_CUBE_MAP_TEXTURE_SIZE),_2=e3.getParameter(e3.MAX_VERTEX_ATTRIBS),v2=e3.getParameter(e3.MAX_VERTEX_UNIFORM_VECTORS),y2=e3.getParameter(e3.MAX_VARYING_VECTORS),b2=e3.getParameter(e3.MAX_FRAGMENT_UNIFORM_VECTORS),x2=e3.getParameter(e3.MAX_SAMPLES),S2=e3.getParameter(e3.SAMPLES);return{isWebGL2:true,getMaxAnisotropy:a2,getMaxPrecision:c2,textureFormatReadable:o2,textureTypeReadable:s2,precision:l2,logarithmicDepthBuffer:f2,reversedDepthBuffer:d2,maxTextures:p2,maxVertexTextures:m2,maxTextureSize:h2,maxCubemapSize:g2,maxAttributes:_2,maxVertexUniforms:v2,maxVaryings:y2,maxFragmentUniforms:b2,maxSamples:x2,samples:S2}}function vt(e3){let t2=this,n2=null,r2=0,i2=false,a2=false,o2=new be,s2=new W,c2={value:null,needsUpdate:false};this.uniform=c2,this.numPlanes=0,this.numIntersection=0,this.init=function(e4,t3){let n3=e4.length!==0||t3||r2!==0||i2;return i2=t3,r2=e4.length,n3},this.beginShadows=function(){a2=true,u2(null)},this.endShadows=function(){a2=false},this.setGlobalState=function(e4,t3){n2=u2(e4,t3,0)},this.setState=function(t3,o3,s3){let d2=t3.clippingPlanes,f2=t3.clipIntersection,p2=t3.clipShadows,m2=e3.get(t3);if(!i2||d2===null||d2.length===0||a2&&!p2)a2?u2(null):l2();else{let e4=a2?0:r2,t4=e4*4,i3=m2.clippingState||null;c2.value=i3,i3=u2(d2,o3,t4,s3);for(let e5=0;e5!==t4;++e5)i3[e5]=n2[e5];m2.clippingState=i3,this.numIntersection=f2?this.numPlanes:0,this.numPlanes+=e4}};function l2(){c2.value!==n2&&(c2.value=n2,c2.needsUpdate=r2>0),t2.numPlanes=r2,t2.numIntersection=0}function u2(e4,n3,r3,i3){let a3=e4===null?0:e4.length,l3=null;if(a3!==0){if(l3=c2.value,i3!==true||l3===null){let t3=r3+a3*4,i4=n3.matrixWorldInverse;s2.getNormalMatrix(i4),(l3===null||l3.length<t3)&&(l3=new Float32Array(t3));for(let t4=0,n4=r3;t4!==a3;++t4,n4+=4)o2.copy(e4[t4]).applyMatrix4(i4,s2),o2.normal.toArray(l3,n4),l3[n4+3]=o2.constant}c2.value=l3,c2.needsUpdate=true}return t2.numPlanes=a3,t2.numIntersection=0,l3}}var yt=class extends T{constructor(e3=1,t2={}){super(e3,e3,t2),this.isWebGLCubeRenderTarget=true;let n2={width:e3,height:e3,depth:1},r2=[n2,n2,n2,n2,n2,n2];this.texture=new de(r2),this._setTextureOptions(t2),this.texture.isRenderTargetTexture=true}fromEquirectangularTexture(e3,t2){this.texture.type=t2.type,this.texture.colorSpace=t2.colorSpace,this.texture.generateMipmaps=t2.generateMipmaps,this.texture.minFilter=t2.minFilter,this.texture.magFilter=t2.magFilter;let n2={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r2=new Ve(5,5,5),i2=new ye({name:`CubemapFromEquirect`,uniforms:te(n2.uniforms),vertexShader:n2.vertexShader,fragmentShader:n2.fragmentShader,side:1,blending:0});i2.uniforms.tEquirect.value=t2;let a2=new R(r2,i2),o2=t2.minFilter;return t2.minFilter===1008&&(t2.minFilter=P),new Ae(1,10,this).update(e3,a2),t2.minFilter=o2,a2.geometry.dispose(),a2.material.dispose(),this}clear(e3,t2=true,n2=true,r2=true){let i2=e3.getRenderTarget();for(let i3=0;i3<6;i3++)e3.setRenderTarget(this,i3),e3.clear(t2,n2,r2);e3.setRenderTarget(i2)}},bt=256,xt=3,St=20,Ct=256,wt=16,Tt=3,Et=new B,Dt=new H,Ot=class e2{constructor(e3){this._renderer=e3,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ae(1,10,null),this._boxMesh=new R(new Ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e3,t2=0,n2=.1,r2=100,i2={}){let{size:a2=256,position:o2=Et}=i2,s2=this._renderer;this._setSize(a2);let c2=this._allocateTarget(),l2=this._getSourceTarget(true);t2>0&&(l2.texture.mipmapsAutoUpdate=false);let u2=s2.autoClear,d2=s2.autoClearColor,f2=s2.autoClearDepth,p2=s2.autoClearStencil,m2=e3.background;s2.autoClear=true,s2.autoClearColor=true,s2.autoClearDepth=true,s2.autoClearStencil=true,m2===null&&(e3.background=s2.getClearColor(Dt));let h2=new Ae(n2,r2,l2);return h2.position.copy(o2),h2.update(s2,e3),s2.autoClear=u2,s2.autoClearColor=d2,s2.autoClearDepth=f2,s2.autoClearStencil=p2,e3.background=m2,t2>0&&(l2.texture.mipmapsAutoUpdate=true,this._blur(c2,t2)),this._applyPMREM(c2),c2}fromEquirectangular(e3,t2=null){return this._fromTexture(e3,t2)}fromCubemap(e3,t2=null){return this._fromTexture(e3,t2)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ft(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e3,t2){return t2>0?1-Math.sqrt(1-e3/t2):0}_setSize(e3){this._cubeSize=Math.max(bt,j(e3))}_fromTexture(e3,t2){e3.mapping===301||e3.mapping===302?this._setSize(e3.image.length===0?bt:e3.image[0].width||e3.image[0].image.width):this._setSize(e3.image.width/4);let n2=t2||this._allocateTarget();return this._textureToCubemap(e3),this._applyPMREM(n2),n2}_allocateTarget(){let e3=this._cubeSize,t2=kt(e3,false,false),n2=Math.log2(e3)-xt;for(let r2=0;r2<=n2;r2++)t2.texture.mipmaps.push({width:e3>>r2,height:e3>>r2});return t2.texture.name=`PMREM`,t2.texture.isPMREMTexture=true,t2}_getSourceTarget(e3=false){let t2=this._cubeSize,n2=this._sourceTarget;return(n2===null||n2.width!==t2||e3&&n2.depthBuffer===false)&&(n2!==null&&n2.dispose(),this._sourceTarget=kt(t2,true,e3)),this._sourceTarget}_compileMaterial(e3){this._boxMesh.material=e3,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e3,t2,n2){let r2=this._boxMesh,i2=this._cubeCamera;r2.material=n2,i2.renderTarget=e3,i2.activeMipmapLevel=t2;let a2=e3.width>>t2;e3.viewport.set(0,0,a2,a2),i2.update(this._renderer,r2),e3.viewport.set(0,0,e3.width,e3.height)}_textureToCubemap(e3){let t2;e3.mapping===301||e3.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ft()),t2=this._cubemapMaterial,t2.uniforms.flipEnvMap.value=e3.isRenderTargetTexture===false?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pt()),t2=this._equirectMaterial),t2.uniforms.envMap.value=e3,this._renderCube(this._getSourceTarget(),0,t2)}_applyPMREM(t2){this._ggxMaterial===null&&(this._ggxMaterial=jt(),this._integrationMaterial=Mt());let n2=this._cubeSize,r2=t2.texture.mipmaps.length-1,i2=this._ggxMaterial.uniforms;i2.envMap.value=this._sourceTarget.texture;let a2=this._integrationMaterial.uniforms;a2.envMap.value=this._sourceTarget.texture,a2.sourceLod.value=Math.log2(n2/wt);for(let o2=0;o2<=r2;o2++){let s2=e2.lodToRoughness(o2,r2);if(o2>r2-Tt)a2.roughness.value=s2,this._renderCube(t2,o2,this._integrationMaterial);else{let e3=s2>0?Math.log2(n2)+.5*Math.log2(6/(Ct*s2**4))+.5:0;i2.roughness.value=s2,i2.lodBias.value=e3,this._renderCube(t2,o2,this._ggxMaterial)}}}_blur(e3,t2){this._blurMaterial===null&&(this._blurMaterial=Nt());let n2=this._blurMaterial,r2=n2.uniforms,i2=this._sourceTarget;r2.sigma.value=Math.min(t2,Math.PI)/Math.SQRT2,r2.envMap.value=i2.texture,this._renderCube(e3,0,n2),r2.envMap.value=e3.texture,this._renderCube(i2,0,n2)}};function kt(e3,t2,n2){return new yt(e3,{minFilter:h,generateMipmaps:t2,type:_,colorSpace:I,depthBuffer:n2})}function At(e3,t2,n2){return new ye({name:e3,uniforms:t2,vertexShader:K.cube_vert,fragmentShader:n2,side:1,blending:0,depthTest:false,depthWrite:false})}function jt(){return At(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ct}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>


		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}


		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );


			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;


			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );


				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;



					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );


					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mt(){return At(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wt}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;


			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;



						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nt(){return At(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${St}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );


			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {


				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;


				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pt(){return At(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {


			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ft(){return At(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function It(e3){let t2=new WeakMap,n2=new WeakMap,r2=null;function i2(e4,t3=false){return e4==null?null:t3?o2(e4):a2(e4)}function a2(n3){if(n3&&n3.isTexture){let r3=n3.mapping;if(r3===303||r3===304){if(t2.has(n3))return s2(t2.get(n3).texture,n3.mapping);{let r4=n3.image;if(r4&&r4.height>0){let i3=new yt(r4.height);return i3.fromEquirectangularTexture(e3,n3),t2.set(n3,i3),n3.addEventListener(`dispose`,l2),s2(i3.texture,n3.mapping)}return null}}}return n3}function o2(t3){if(t3&&t3.isTexture&&t3.isPMREMTexture!==true){let i3=t3.mapping,a3=i3===303||i3===304,o3=i3===301||i3===302;if(a3||o3){let i4=n2.get(t3),s3=i4===void 0?0:i4.texture.pmremVersion;if(t3.isRenderTargetTexture&&t3.pmremVersion!==s3)return r2===null&&(r2=new Ot(e3)),i4=a3?r2.fromEquirectangular(t3,i4):r2.fromCubemap(t3,i4),i4.texture.pmremVersion=t3.pmremVersion,n2.set(t3,i4),i4.texture;if(i4!==void 0)return i4.texture;{let s4=t3.image;return a3&&s4&&s4.height>0||o3&&s4&&c2(s4)?(r2===null&&(r2=new Ot(e3)),i4=a3?r2.fromEquirectangular(t3):r2.fromCubemap(t3),i4.texture.pmremVersion=t3.pmremVersion,n2.set(t3,i4),t3.addEventListener(`dispose`,u2),i4.texture):null}}}return t3}function s2(e4,t3){return t3===303?e4.mapping=301:t3===304&&(e4.mapping=302),e4}function c2(e4){let t3=0;for(let n3=0;n3<6;n3++)e4[n3]!==void 0&&t3++;return t3===6}function l2(e4){let n3=e4.target;n3.removeEventListener(`dispose`,l2);let r3=t2.get(n3);r3!==void 0&&(t2.delete(n3),r3.dispose())}function u2(e4){let t3=e4.target;t3.removeEventListener(`dispose`,u2);let r3=n2.get(t3);r3!==void 0&&(n2.delete(t3),r3.dispose())}function d2(){t2=new WeakMap,n2=new WeakMap,r2!==null&&(r2.dispose(),r2=null)}return{get:i2,dispose:d2}}function Lt(e3){let t2={};function n2(n3){if(t2[n3]!==void 0)return t2[n3];let r2=e3.getExtension(n3);return t2[n3]=r2,r2}return{has:function(e4){return n2(e4)!==null},init:function(){n2(`EXT_color_buffer_float`),n2(`WEBGL_clip_cull_distance`),n2(`OES_texture_float_linear`),n2(`EXT_color_buffer_half_float`),n2(`WEBGL_multisampled_render_to_texture`),n2(`WEBGL_render_shared_exponent`)},get:function(e4){let t3=n2(e4);return t3===null&&m(`WebGLRenderer: `+e4+` extension not supported.`),t3}}}function Rt(e3,t2,n2,r2){let i2={},a2=new WeakMap,o2=new FinalizationRegistry(e4=>delete i2[e4]);function s2(e4){c2(e4.target)}function c2(e4){e4.index!==null&&t2.remove(e4.index);for(let n3 in e4.attributes)t2.remove(e4.attributes[n3]);e4.removeEventListener(`dispose`,s2),delete i2[e4.id],o2.unregister(e4);let c3=a2.get(e4);c3&&(t2.remove(c3),a2.delete(e4)),r2.releaseStatesOfGeometry(e4),e4.isInstancedBufferGeometry===true&&delete e4._maxInstanceCount,n2.memory.geometries--}function l2(e4,t3){return i2[t3.id]===void 0&&(t3.addEventListener(`dispose`,s2),i2[t3.id]=new WeakRef(t3),o2.register(t3,t3.id,t3),n2.memory.geometries++),t3}function u2(n3){let r3=n3.attributes;for(let n4 in r3)t2.update(r3[n4],e3.ARRAY_BUFFER)}function d2(e4){let n3=e4.index,r3=e4.attributes.position,i3=0;if(r3===void 0)return;let o3=n3===null?r3.array.length/3-1:n3.array.length,s3=new(r3.count>=65535?et:z)(Math.ceil(o3/3)*6,1),c3=s3.array;if(n3!==null){let e5=n3.array;i3=n3.version;for(let t3=0,n4=0;t3<o3;t3+=3){let r4=e5[t3+0],i4=e5[t3+1],a3=e5[t3+2];c3[n4++]=r4,c3[n4++]=i4,c3[n4++]=i4,c3[n4++]=a3,c3[n4++]=a3,c3[n4++]=r4}}else{i3=r3.version;for(let e5=0,t3=0;e5<o3;e5+=3){let n4=e5+0,r4=e5+1,i4=e5+2;c3[t3++]=n4,c3[t3++]=r4,c3[t3++]=r4,c3[t3++]=i4,c3[t3++]=i4,c3[t3++]=n4}}s3.version=i3;let l3=a2.get(e4);l3&&t2.remove(l3),a2.set(e4,s3)}function f2(e4){let t3=a2.get(e4);if(t3){let n3=e4.index;n3!==null&&t3.version<n3.version&&d2(e4)}else d2(e4);return a2.get(e4)}function p2(){for(let e4 in i2){let t3=i2[e4].deref();t3!==void 0&&c2(t3)}}return{get:l2,update:u2,getWireframeAttribute:f2,dispose:p2}}function zt(e3,t2,n2){let r2,i2,a2;this.setMode=function(e4){r2=e4},this.setIndex=function(e4){i2=e4.type,a2=e4.bytesPerElement},this.render=function(t3,o2){e3.drawElements(r2,o2,i2,t3*a2),n2.update(o2,r2,1)},this.renderInstances=function(t3,o2,s2){s2!==0&&(e3.drawElementsInstanced(r2,o2,i2,t3*a2,s2),n2.update(o2,r2,s2))},this.renderMultiDraw=function(e4,a3,o2){if(o2===0)return;t2.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r2,a3,0,i2,e4,0,o2);let s2=0;for(let e5=0;e5<o2;e5++)s2+=a3[e5];n2.update(s2,r2,1)}}function Bt(e3){let t2={geometries:0,textures:0},n2={frame:0,calls:0,triangles:0,points:0,lines:0};function r2(t3,r3,i3){switch(n2.calls++,r3){case e3.TRIANGLES:n2.triangles+=t3/3*i3;break;case e3.LINES:n2.lines+=t3/2*i3;break;case e3.LINE_STRIP:n2.lines+=i3*(t3-1);break;case e3.LINE_LOOP:n2.lines+=i3*t3;break;case e3.POINTS:n2.points+=i3*t3;break;default:C(`WebGLInfo: Unknown draw mode:`,r3)}}function i2(){n2.calls=0,n2.triangles=0,n2.points=0,n2.lines=0}return{memory:t2,render:n2,programs:null,autoReset:true,reset:i2,update:r2}}function Vt(e3,t2,i2){let a2=new WeakMap,o2=new r;function s2(r2,s3,c2){let l2=r2.morphTargetInfluences,u2=s3.morphAttributes.position||s3.morphAttributes.normal||s3.morphAttributes.color,d2=u2===void 0?0:u2.length,f2=a2.get(s3);if(f2===void 0||f2.count!==d2){let y2=function(){_2.dispose(),a2.delete(s3),s3.removeEventListener(`dispose`,y2)};f2!==void 0&&f2.texture.dispose();let e4=s3.morphAttributes.position!==void 0,r3=s3.morphAttributes.normal!==void 0,i3=s3.morphAttributes.color!==void 0,c3=s3.morphAttributes.position||[],l3=s3.morphAttributes.normal||[],u3=s3.morphAttributes.color||[],p2=0;e4===true&&(p2=1),r3===true&&(p2=2),i3===true&&(p2=3);let m2=s3.attributes.position.count*p2,h2=1;m2>t2.maxTextureSize&&(h2=Math.ceil(m2/t2.maxTextureSize),m2=t2.maxTextureSize);let g2=new Float32Array(m2*h2*4*d2),_2=new ge(g2,m2,h2,d2);_2.type=n,_2.needsUpdate=true;let v2=p2*4;for(let t3=0;t3<d2;t3++){let n2=c3[t3],a3=l3[t3],s4=u3[t3],d3=m2*h2*4*t3;for(let t4=0;t4<n2.count;t4++){let c4=t4*v2;e4===true&&(o2.fromBufferAttribute(n2,t4),g2[d3+c4+0]=o2.x,g2[d3+c4+1]=o2.y,g2[d3+c4+2]=o2.z,g2[d3+c4+3]=0),r3===true&&(o2.fromBufferAttribute(a3,t4),g2[d3+c4+4]=o2.x,g2[d3+c4+5]=o2.y,g2[d3+c4+6]=o2.z,g2[d3+c4+7]=0),i3===true&&(o2.fromBufferAttribute(s4,t4),g2[d3+c4+8]=o2.x,g2[d3+c4+9]=o2.y,g2[d3+c4+10]=o2.z,g2[d3+c4+11]=s4.itemSize===4?o2.w:1)}}f2={count:d2,texture:_2,size:new ee(m2,h2)},a2.set(s3,f2);s3.addEventListener(`dispose`,y2)}if(r2.isInstancedMesh===true&&r2.morphTexture!==null)c2.getUniforms().setValue(e3,`morphTexture`,r2.morphTexture,i2);else{let t3=0;for(let e4=0;e4<l2.length;e4++)t3+=l2[e4];let n2=s3.morphTargetsRelative?1:1-t3;c2.getUniforms().setValue(e3,`morphTargetBaseInfluence`,n2),c2.getUniforms().setValue(e3,`morphTargetInfluences`,l2)}c2.getUniforms().setValue(e3,`morphTargetsTexture`,f2.texture,i2),c2.getUniforms().setValue(e3,`morphTargetsTextureSize`,f2.size)}return{update:s2}}function Ht(e3,t2,n2,r2,i2){let a2=new WeakMap;function o2(r3){let o3=i2.render.frame,s3=r3.geometry,l2=t2.get(r3,s3);if(a2.get(l2)!==o3&&(t2.update(l2),a2.set(l2,o3)),r3.isInstancedMesh&&(r3.hasEventListener(`dispose`,c2)===false&&r3.addEventListener(`dispose`,c2),a2.get(r3)!==o3&&(n2.update(r3.instanceMatrix,e3.ARRAY_BUFFER),r3.instanceColor!==null&&n2.update(r3.instanceColor,e3.ARRAY_BUFFER),a2.set(r3,o3))),r3.isSkinnedMesh){let e4=r3.skeleton;a2.get(e4)!==o3&&(e4.update(),a2.set(e4,o3))}return l2}function s2(){a2=new WeakMap}function c2(e4){let t3=e4.target;t3.removeEventListener(`dispose`,c2),r2.releaseStatesOfObject(t3),n2.remove(t3.instanceMatrix),t3.instanceColor!==null&&n2.remove(t3.instanceColor)}return{update:o2,dispose:s2}}var Ut={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Wt(e3,t2,n2,r2,i2,a2){let s2=new T(t2,n2,{type:e3,depthBuffer:i2,stencilBuffer:a2,samples:r2?4:0,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,resolveDepthBuffer:false,resolveStencilBuffer:false}),c2=null,l2=null,u2=null,d2=new ve;d2.setAttribute(`position`,new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),d2.setAttribute(`uv`,new Ie([0,2,0,0,2,0],2));let f2=new ce({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:false,depthWrite:false}),p2=new R(d2,f2),m2=new Ue(-1,1,1,-1,0,1),h2=null,g2=null,v2=false,y2,b2=null,x2=[],S2=false;this.setSize=function(e4,t3){s2.setSize(e4,t3),c2!==null&&c2.setSize(e4,t3),l2!==null&&l2.setSize(e4,t3);for(let n3=0;n3<x2.length;n3++){let r3=x2[n3];r3.setSize&&r3.setSize(e4,t3)}},this.setEffects=function(e4){x2=e4,S2=x2.length>0&&x2[0].isRenderPass===true;let t3=s2.width,n3=s2.height;x2.length>0&&c2===null&&(c2=new T(t3,n3,{type:_,depthBuffer:false,stencilBuffer:false}),l2=new T(t3,n3,{type:_,depthBuffer:false,stencilBuffer:false}));let r3=i2===true&&x2.some(e5=>e5.needsDepthTexture===true);r3!==(s2.depthTexture!==null)&&(r3===true&&u2===null&&(u2=new nt(t3,n3),a2===true&&(u2.format=o,u2.type=ie)),s2.dispose(),s2.depthTexture=r3?u2:null,s2.resolveDepthBuffer=r3,s2.storeMultisampledDepthBuffer=r3);for(let e5=0;e5<x2.length;e5++){let i3=x2[e5];i3.setSize&&i3.setSize(t3,n3),r3&&i3.needsDepthTexture===true&&i3.setDepthTexture&&i3.setDepthTexture(u2)}},this.begin=function(e4,t3){if(v2||e4.toneMapping===0&&x2.length===0)return false;if(b2=t3,t3!==null){let e5=t3.width,n3=t3.height;(s2.width!==e5||s2.height!==n3)&&this.setSize(e5,n3)}return S2===false&&e4.setRenderTarget(s2),y2=e4.toneMapping,e4.toneMapping=0,true},this.hasRenderPass=function(){return S2},this.end=function(e4,t3){e4.toneMapping=y2,v2=true;let n3=s2,r3=c2;for(let i3=0;i3<x2.length;i3++){let a3=x2[i3];a3.enabled!==false&&(a3.render(e4,r3,n3,t3),a3.needsSwap!==false&&(n3=r3,r3=r3===c2?l2:c2))}if(h2!==e4.outputColorSpace||g2!==e4.toneMapping){h2=e4.outputColorSpace,g2=e4.toneMapping,f2.defines={},Re.getTransfer(h2)===`srgb`&&(f2.defines.SRGB_TRANSFER=``);let t4=Ut[g2];t4&&(f2.defines[t4]=``),f2.needsUpdate=true}f2.uniforms.tDiffuse.value=n3.texture,e4.setRenderTarget(b2),e4.render(p2,m2),b2=null,v2=false},this.isCompositing=function(){return v2},this.dispose=function(){s2.dispose(),c2!==null&&c2.dispose(),l2!==null&&l2.dispose(),d2.dispose(),f2.dispose()}}var Gt=new U,Kt=new nt(1,1),qt=new Oe(1),Jt=new ge,Yt=new at,Xt=new de,Zt=[],Qt=[],$t=new Float32Array(16),en=new Float32Array(9),tn=new Float32Array(4);function nn(e3,t2,n2){let r2=e3[0];if(r2<=0||r2>0)return e3;let i2=t2*n2,a2=Zt[i2];if(a2===void 0&&(a2=new Float32Array(i2),Zt[i2]=a2),t2!==0){r2.toArray(a2,0);for(let r3=1,i3=0;r3!==t2;++r3)i3+=n2,e3[r3].toArray(a2,i3)}return a2}function rn(e3,t2){if(e3.length!==t2.length)return false;for(let n2=0,r2=e3.length;n2<r2;n2++)if(e3[n2]!==t2[n2])return false;return true}function an(e3,t2){for(let n2=0,r2=t2.length;n2<r2;n2++)e3[n2]=t2[n2]}function on(e3,t2){let n2=Qt[t2];n2===void 0&&(n2=new Int32Array(t2),Qt[t2]=n2);for(let r2=0;r2!==t2;++r2)n2[r2]=e3.allocateTextureUnit();return n2}function sn(e3,t2){let n2=this.cache;n2[0]!==t2&&(e3.uniform1f(this.addr,t2),n2[0]=t2)}function cn(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y)&&(e3.uniform2f(this.addr,t2.x,t2.y),n2[0]=t2.x,n2[1]=t2.y);else{if(rn(n2,t2))return;e3.uniform2fv(this.addr,t2),an(n2,t2)}}function ln(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y||n2[2]!==t2.z)&&(e3.uniform3f(this.addr,t2.x,t2.y,t2.z),n2[0]=t2.x,n2[1]=t2.y,n2[2]=t2.z);else if(t2.r!==void 0)(n2[0]!==t2.r||n2[1]!==t2.g||n2[2]!==t2.b)&&(e3.uniform3f(this.addr,t2.r,t2.g,t2.b),n2[0]=t2.r,n2[1]=t2.g,n2[2]=t2.b);else{if(rn(n2,t2))return;e3.uniform3fv(this.addr,t2),an(n2,t2)}}function un(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y||n2[2]!==t2.z||n2[3]!==t2.w)&&(e3.uniform4f(this.addr,t2.x,t2.y,t2.z,t2.w),n2[0]=t2.x,n2[1]=t2.y,n2[2]=t2.z,n2[3]=t2.w);else{if(rn(n2,t2))return;e3.uniform4fv(this.addr,t2),an(n2,t2)}}function dn(e3,t2){let n2=this.cache,r2=t2.elements;if(r2===void 0){if(rn(n2,t2))return;e3.uniformMatrix2fv(this.addr,false,t2),an(n2,t2)}else{if(rn(n2,r2))return;tn.set(r2),e3.uniformMatrix2fv(this.addr,false,tn),an(n2,r2)}}function fn(e3,t2){let n2=this.cache,r2=t2.elements;if(r2===void 0){if(rn(n2,t2))return;e3.uniformMatrix3fv(this.addr,false,t2),an(n2,t2)}else{if(rn(n2,r2))return;en.set(r2),e3.uniformMatrix3fv(this.addr,false,en),an(n2,r2)}}function pn(e3,t2){let n2=this.cache,r2=t2.elements;if(r2===void 0){if(rn(n2,t2))return;e3.uniformMatrix4fv(this.addr,false,t2),an(n2,t2)}else{if(rn(n2,r2))return;$t.set(r2),e3.uniformMatrix4fv(this.addr,false,$t),an(n2,r2)}}function mn(e3,t2){let n2=this.cache;n2[0]!==t2&&(e3.uniform1i(this.addr,t2),n2[0]=t2)}function hn(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y)&&(e3.uniform2i(this.addr,t2.x,t2.y),n2[0]=t2.x,n2[1]=t2.y);else{if(rn(n2,t2))return;e3.uniform2iv(this.addr,t2),an(n2,t2)}}function gn(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y||n2[2]!==t2.z)&&(e3.uniform3i(this.addr,t2.x,t2.y,t2.z),n2[0]=t2.x,n2[1]=t2.y,n2[2]=t2.z);else{if(rn(n2,t2))return;e3.uniform3iv(this.addr,t2),an(n2,t2)}}function _n(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y||n2[2]!==t2.z||n2[3]!==t2.w)&&(e3.uniform4i(this.addr,t2.x,t2.y,t2.z,t2.w),n2[0]=t2.x,n2[1]=t2.y,n2[2]=t2.z,n2[3]=t2.w);else{if(rn(n2,t2))return;e3.uniform4iv(this.addr,t2),an(n2,t2)}}function vn(e3,t2){let n2=this.cache;n2[0]!==t2&&(e3.uniform1ui(this.addr,t2),n2[0]=t2)}function yn(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y)&&(e3.uniform2ui(this.addr,t2.x,t2.y),n2[0]=t2.x,n2[1]=t2.y);else{if(rn(n2,t2))return;e3.uniform2uiv(this.addr,t2),an(n2,t2)}}function bn(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y||n2[2]!==t2.z)&&(e3.uniform3ui(this.addr,t2.x,t2.y,t2.z),n2[0]=t2.x,n2[1]=t2.y,n2[2]=t2.z);else{if(rn(n2,t2))return;e3.uniform3uiv(this.addr,t2),an(n2,t2)}}function xn(e3,t2){let n2=this.cache;if(t2.x!==void 0)(n2[0]!==t2.x||n2[1]!==t2.y||n2[2]!==t2.z||n2[3]!==t2.w)&&(e3.uniform4ui(this.addr,t2.x,t2.y,t2.z,t2.w),n2[0]=t2.x,n2[1]=t2.y,n2[2]=t2.z,n2[3]=t2.w);else{if(rn(n2,t2))return;e3.uniform4uiv(this.addr,t2),an(n2,t2)}}function Sn(e3){return e3.version===0&&(e3.compareFunction=519,e3.needsUpdate=true),e3}function Cn(e3,t2,n2){let r2=this.cache,i2=n2.allocateTextureUnit();r2[0]!==i2&&(e3.uniform1i(this.addr,i2),r2[0]=i2);let a2;a2=this.type===e3.SAMPLER_2D_SHADOW?Sn(Kt):Gt,n2.setTexture2D(t2||a2,i2)}function wn(e3,t2,n2){let r2=this.cache,i2=n2.allocateTextureUnit();r2[0]!==i2&&(e3.uniform1i(this.addr,i2),r2[0]=i2),n2.setTexture3D(t2||Yt,i2)}function Tn(e3,t2,n2){let r2=this.cache,i2=n2.allocateTextureUnit();r2[0]!==i2&&(e3.uniform1i(this.addr,i2),r2[0]=i2);let a2;a2=this.type===e3.SAMPLER_CUBE_SHADOW?Sn(qt):Xt,n2.setTextureCube(t2||a2,i2)}function En(e3,t2,n2){let r2=this.cache,i2=n2.allocateTextureUnit();r2[0]!==i2&&(e3.uniform1i(this.addr,i2),r2[0]=i2),n2.setTexture2DArray(t2||Jt,i2)}function Dn(e3){switch(e3){case 5126:return sn;case 35664:return cn;case 35665:return ln;case 35666:return un;case 35674:return dn;case 35675:return fn;case 35676:return pn;case 5124:case 35670:return mn;case 35667:case 35671:return hn;case 35668:case 35672:return gn;case 35669:case 35673:return _n;case 5125:return vn;case 36294:return yn;case 36295:return bn;case 36296:return xn;case 35678:case 36198:case 36298:case 36306:case 35682:return Cn;case 35679:case 36299:case 36307:return wn;case 35680:case 36300:case 36308:case 36293:return Tn;case 36289:case 36303:case 36311:case 36292:return En}}function On(e3,t2){e3.uniform1fv(this.addr,t2)}function kn(e3,t2){let n2=nn(t2,this.size,2);e3.uniform2fv(this.addr,n2)}function An(e3,t2){let n2=nn(t2,this.size,3);e3.uniform3fv(this.addr,n2)}function jn(e3,t2){let n2=nn(t2,this.size,4);e3.uniform4fv(this.addr,n2)}function Mn(e3,t2){let n2=nn(t2,this.size,4);e3.uniformMatrix2fv(this.addr,false,n2)}function Nn(e3,t2){let n2=nn(t2,this.size,9);e3.uniformMatrix3fv(this.addr,false,n2)}function Pn(e3,t2){let n2=nn(t2,this.size,16);e3.uniformMatrix4fv(this.addr,false,n2)}function Fn(e3,t2){e3.uniform1iv(this.addr,t2)}function In(e3,t2){e3.uniform2iv(this.addr,t2)}function Ln(e3,t2){e3.uniform3iv(this.addr,t2)}function Rn(e3,t2){e3.uniform4iv(this.addr,t2)}function zn(e3,t2){e3.uniform1uiv(this.addr,t2)}function Bn(e3,t2){e3.uniform2uiv(this.addr,t2)}function Vn(e3,t2){e3.uniform3uiv(this.addr,t2)}function Hn(e3,t2){e3.uniform4uiv(this.addr,t2)}function Un(e3,t2,n2){let r2=this.cache,i2=t2.length,a2=on(n2,i2);rn(r2,a2)||(e3.uniform1iv(this.addr,a2),an(r2,a2));let o2;o2=this.type===e3.SAMPLER_2D_SHADOW?Sn(Kt):Gt;for(let e4=0;e4!==i2;++e4)n2.setTexture2D(t2[e4]||o2,a2[e4])}function Wn(e3,t2,n2){let r2=this.cache,i2=t2.length,a2=on(n2,i2);rn(r2,a2)||(e3.uniform1iv(this.addr,a2),an(r2,a2));for(let e4=0;e4!==i2;++e4)n2.setTexture3D(t2[e4]||Yt,a2[e4])}function Gn(e3,t2,n2){let r2=this.cache,i2=t2.length,a2=on(n2,i2);rn(r2,a2)||(e3.uniform1iv(this.addr,a2),an(r2,a2));let o2;o2=this.type===e3.SAMPLER_CUBE_SHADOW?Sn(qt):Xt;for(let e4=0;e4!==i2;++e4)n2.setTextureCube(t2[e4]||o2,a2[e4])}function Kn(e3,t2,n2){let r2=this.cache,i2=t2.length,a2=on(n2,i2);rn(r2,a2)||(e3.uniform1iv(this.addr,a2),an(r2,a2));for(let e4=0;e4!==i2;++e4)n2.setTexture2DArray(t2[e4]||Jt,a2[e4])}function qn(e3){switch(e3){case 5126:return On;case 35664:return kn;case 35665:return An;case 35666:return jn;case 35674:return Mn;case 35675:return Nn;case 35676:return Pn;case 5124:case 35670:return Fn;case 35667:case 35671:return In;case 35668:case 35672:return Ln;case 35669:case 35673:return Rn;case 5125:return zn;case 36294:return Bn;case 36295:return Vn;case 36296:return Hn;case 35678:case 36198:case 36298:case 36306:case 35682:return Un;case 35679:case 36299:case 36307:return Wn;case 35680:case 36300:case 36308:case 36293:return Gn;case 36289:case 36303:case 36311:case 36292:return Kn}}var Jn=class{constructor(e3,t2,n2){this.id=e3,this.addr=n2,this.cache=[],this.type=t2.type,this.setValue=Dn(t2.type)}},Yn=class{constructor(e3,t2,n2){this.id=e3,this.addr=n2,this.cache=[],this.type=t2.type,this.size=t2.size,this.setValue=qn(t2.type)}},Xn=class{constructor(e3){this.id=e3,this.seq=[],this.map={}}setValue(e3,t2,n2){let r2=this.seq;for(let i2=0,a2=r2.length;i2!==a2;++i2){let a3=r2[i2];a3.setValue(e3,t2[a3.id],n2)}}},Zn=/(\w+)(\])?(\[|\.)?/g;function Qn(e3,t2){e3.seq.push(t2),e3.map[t2.id]=t2}function $n(e3,t2,n2){let r2=e3.name,i2=r2.length;for(Zn.lastIndex=0;;){let a2=Zn.exec(r2),o2=Zn.lastIndex,s2=a2[1],c2=a2[2]===`]`,l2=a2[3];if(c2&&(s2|=0),l2===void 0||l2===`[`&&o2+2===i2){Qn(n2,l2===void 0?new Jn(s2,e3,t2):new Yn(s2,e3,t2));break}{let e4=n2.map[s2];e4===void 0&&(e4=new Xn(s2),Qn(n2,e4)),n2=e4}}}var er=class{constructor(e3,t2){this.seq=[],this.map={};let n2=e3.getProgramParameter(t2,e3.ACTIVE_UNIFORMS);for(let r3=0;r3<n2;++r3){let n3=e3.getActiveUniform(t2,r3);$n(n3,e3.getUniformLocation(t2,n3.name),this)}let r2=[],i2=[];for(let t3 of this.seq)t3.type===e3.SAMPLER_2D_SHADOW||t3.type===e3.SAMPLER_CUBE_SHADOW||t3.type===e3.SAMPLER_2D_ARRAY_SHADOW?r2.push(t3):i2.push(t3);r2.length>0&&(this.seq=r2.concat(i2))}setValue(e3,t2,n2,r2){let i2=this.map[t2];i2!==void 0&&i2.setValue(e3,n2,r2)}setOptional(e3,t2,n2){let r2=t2[n2];r2!==void 0&&this.setValue(e3,n2,r2)}static upload(e3,t2,n2,r2){for(let i2=0,a2=t2.length;i2!==a2;++i2){let a3=t2[i2],o2=n2[a3.id];o2.needsUpdate!==false&&a3.setValue(e3,o2.value,r2)}}static seqWithValue(e3,t2){let n2=[];for(let r2=0,i2=e3.length;r2!==i2;++r2){let i3=e3[r2];i3.id in t2&&n2.push(i3)}return n2}};function tr(e3,t2,n2){let r2=e3.createShader(t2);return e3.shaderSource(r2,n2),e3.compileShader(r2),r2}var nr=37297,rr=0;function ir(e3,t2){let n2=e3.split(`
`),r2=[],i2=Math.max(t2-6,0),a2=Math.min(t2+6,n2.length);for(let e4=i2;e4<a2;e4++){let i3=e4+1;r2.push(`${i3===t2?`>`:` `} ${i3}: ${n2[e4]}`)}return r2.join(`
`)}var ar=new W;function or(e3){Re._getMatrix(ar,Re.workingColorSpace,e3);let t2=`mat3( ${ar.elements.map(e4=>e4.toFixed(4))} )`;switch(Re.getTransfer(e3)){case p:return[t2,`LinearTransferOETF`];case He:return[t2,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e3),[t2,`LinearTransferOETF`]}}function sr(e3,t2,n2){let r2=e3.getShaderParameter(t2,e3.COMPILE_STATUS),i2=(e3.getShaderInfoLog(t2)||``).trim();if(r2&&i2===``)return``;let a2=/ERROR: 0:(\d+)/.exec(i2);if(a2){let r3=parseInt(a2[1]);return n2.toUpperCase()+`

`+i2+`

`+ir(e3.getShaderSource(t2),r3)}return i2}function cr(e3,t2){let n2=or(t2);return[`vec4 ${e3}( vec4 value ) {`,`	return ${n2[1]}( vec4( ${n2[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var lr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ur(e3,t2){let n2=lr[t2];return n2===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t2),`vec3 `+e3+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e3+`( vec3 color ) { return `+n2+`ToneMapping( color ); }`}var dr=new B;function fr(){return Re.getLuminanceCoefficients(dr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dr.x.toFixed(4)}, ${dr.y.toFixed(4)}, ${dr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pr(e3){return[e3.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e3.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gr).join(`
`)}function mr(e3){let t2=[];for(let n2 in e3){let r2=e3[n2];r2!==false&&t2.push(`#define `+n2+` `+r2)}return t2.join(`
`)}function hr(e3,t2){let n2={},r2=e3.getProgramParameter(t2,e3.ACTIVE_ATTRIBUTES);for(let i2=0;i2<r2;i2++){let r3=e3.getActiveAttrib(t2,i2),a2=r3.name,o2=1;r3.type===e3.FLOAT_MAT2&&(o2=2),r3.type===e3.FLOAT_MAT3&&(o2=3),r3.type===e3.FLOAT_MAT4&&(o2=4),n2[a2]={type:r3.type,location:e3.getAttribLocation(t2,a2),locationSize:o2}}return n2}function gr(e3){return e3!==``}function _r(e3,t2){let n2=t2.numSpotLightShadows+t2.numSpotLightMaps-t2.numSpotLightShadowsWithMaps;return e3.replace(/NUM_SUN_LIGHTS/g,t2.numSunLights).replace(/NUM_DIR_LIGHTS/g,t2.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t2.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t2.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n2).replace(/NUM_RECT_AREA_LIGHTS/g,t2.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t2.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t2.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t2.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t2.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t2.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t2.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t2.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t2.numLightProbeGrids)}function vr(e3,t2){return e3.replace(/NUM_CLIPPING_PLANES/g,t2.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t2.numClippingPlanes-t2.numClipIntersection)}var yr=/^[ \t]*#include +<([\w\d./]+)>/gm;function br(e3){return e3.replace(yr,xr)}function xr(e3,t2){let n2=K[t2];if(n2===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t2+`>`);return br(n2)}var Sr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cr(e3){return e3.replace(Sr,wr)}function wr(e3,t2,n2,r2){let i2=``;for(let e4=parseInt(t2);e4<parseInt(n2);e4++)i2+=r2.replace(/\[\s*i\s*\]/g,`[ `+e4+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e4);return i2}function Tr(e3){let t2=`precision ${e3.precision} float;
	precision ${e3.precision} int;
	precision ${e3.precision} sampler2D;
	precision ${e3.precision} samplerCube;
	precision ${e3.precision} sampler3D;
	precision ${e3.precision} sampler2DArray;
	precision ${e3.precision} sampler2DShadow;
	precision ${e3.precision} samplerCubeShadow;
	precision ${e3.precision} sampler2DArrayShadow;
	precision ${e3.precision} isampler2D;
	precision ${e3.precision} isampler3D;
	precision ${e3.precision} isamplerCube;
	precision ${e3.precision} isampler2DArray;
	precision ${e3.precision} usampler2D;
	precision ${e3.precision} usampler3D;
	precision ${e3.precision} usamplerCube;
	precision ${e3.precision} usampler2DArray;
	`;return e3.precision===`highp`?t2+=`
#define HIGH_PRECISION`:e3.precision===`mediump`?t2+=`
#define MEDIUM_PRECISION`:e3.precision===`lowp`&&(t2+=`
#define LOW_PRECISION`),t2}var Er={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Dr(e3){return Er[e3.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Or={302:`ENVMAP_MODE_REFRACTION`};function kr(e3){return e3.envMap===false?`ENVMAP_MODE_REFLECTION`:Or[e3.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ar={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function jr(e3){return e3.envMap===false?`ENVMAP_BLENDING_NONE`:Ar[e3.combine]||`ENVMAP_BLENDING_NONE`}function Mr(e3,t2,n2,r2){let i2=e3.getContext(),a2=n2.defines,o2=n2.vertexShader,s2=n2.fragmentShader,c2=Dr(n2),l2=n2.envMapPMREM===true?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u2=kr(n2),d2=jr(n2),f2=pr(n2),p2=mr(a2),m2=i2.createProgram(),h2,g2,_2=n2.glslVersion?`#version `+n2.glslVersion+`
`:``;n2.isRawShaderMaterial?(h2=[`#define SHADER_TYPE `+n2.shaderType,`#define SHADER_NAME `+n2.shaderName,p2].filter(gr).join(`
`),h2.length>0&&(h2+=`
`),g2=[`#define SHADER_TYPE `+n2.shaderType,`#define SHADER_NAME `+n2.shaderName,p2].filter(gr).join(`
`),g2.length>0&&(g2+=`
`)):(h2=[Tr(n2),`#define SHADER_TYPE `+n2.shaderType,`#define SHADER_NAME `+n2.shaderName,p2,n2.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n2.batching?`#define USE_BATCHING`:``,n2.batchingColor?`#define USE_BATCHING_COLOR`:``,n2.instancing?`#define USE_INSTANCING`:``,n2.instancingColor?`#define USE_INSTANCING_COLOR`:``,n2.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n2.useFog&&n2.fog?`#define USE_FOG`:``,n2.useFog&&n2.fogExp2?`#define FOG_EXP2`:``,n2.map?`#define USE_MAP`:``,n2.envMap?`#define USE_ENVMAP`:``,n2.envMap?`#define `+u2:``,n2.lightMap?`#define USE_LIGHTMAP`:``,n2.aoMap?`#define USE_AOMAP`:``,n2.bumpMap?`#define USE_BUMPMAP`:``,n2.normalMap?`#define USE_NORMALMAP`:``,n2.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n2.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n2.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n2.emissiveMap?`#define USE_EMISSIVEMAP`:``,n2.anisotropy?`#define USE_ANISOTROPY`:``,n2.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n2.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n2.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n2.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n2.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n2.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n2.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n2.specularMap?`#define USE_SPECULARMAP`:``,n2.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n2.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n2.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n2.metalnessMap?`#define USE_METALNESSMAP`:``,n2.alphaMap?`#define USE_ALPHAMAP`:``,n2.alphaHash?`#define USE_ALPHAHASH`:``,n2.transmission?`#define USE_TRANSMISSION`:``,n2.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n2.thicknessMap?`#define USE_THICKNESSMAP`:``,n2.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n2.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n2.mapUv?`#define MAP_UV `+n2.mapUv:``,n2.alphaMapUv?`#define ALPHAMAP_UV `+n2.alphaMapUv:``,n2.lightMapUv?`#define LIGHTMAP_UV `+n2.lightMapUv:``,n2.aoMapUv?`#define AOMAP_UV `+n2.aoMapUv:``,n2.emissiveMapUv?`#define EMISSIVEMAP_UV `+n2.emissiveMapUv:``,n2.bumpMapUv?`#define BUMPMAP_UV `+n2.bumpMapUv:``,n2.normalMapUv?`#define NORMALMAP_UV `+n2.normalMapUv:``,n2.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n2.displacementMapUv:``,n2.metalnessMapUv?`#define METALNESSMAP_UV `+n2.metalnessMapUv:``,n2.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n2.roughnessMapUv:``,n2.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n2.anisotropyMapUv:``,n2.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n2.clearcoatMapUv:``,n2.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n2.clearcoatNormalMapUv:``,n2.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n2.clearcoatRoughnessMapUv:``,n2.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n2.diffuseRoughnessMapUv:``,n2.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n2.iridescenceMapUv:``,n2.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n2.iridescenceThicknessMapUv:``,n2.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n2.sheenColorMapUv:``,n2.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n2.sheenRoughnessMapUv:``,n2.specularMapUv?`#define SPECULARMAP_UV `+n2.specularMapUv:``,n2.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n2.specularColorMapUv:``,n2.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n2.specularIntensityMapUv:``,n2.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n2.transmissionMapUv:``,n2.thicknessMapUv?`#define THICKNESSMAP_UV `+n2.thicknessMapUv:``,n2.vertexTangents&&n2.flatShading===false?`#define USE_TANGENT`:``,n2.vertexNormals?`#define HAS_NORMAL`:``,n2.vertexColors?`#define USE_COLOR`:``,n2.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n2.vertexUv1s?`#define USE_UV1`:``,n2.vertexUv2s?`#define USE_UV2`:``,n2.vertexUv3s?`#define USE_UV3`:``,n2.pointsUvs?`#define USE_POINTS_UV`:``,n2.flatShading?`#define FLAT_SHADED`:``,n2.skinning?`#define USE_SKINNING`:``,n2.morphTargets?`#define USE_MORPHTARGETS`:``,n2.morphNormals&&n2.flatShading===false?`#define USE_MORPHNORMALS`:``,n2.morphColors?`#define USE_MORPHCOLORS`:``,n2.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n2.morphTextureStride:``,n2.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n2.morphTargetsCount:``,n2.doubleSided?`#define DOUBLE_SIDED`:``,n2.flipSided?`#define FLIP_SIDED`:``,n2.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n2.shadowMapEnabled?`#define `+c2:``,n2.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n2.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n2.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n2.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gr).join(`
`),g2=[Tr(n2),`#define SHADER_TYPE `+n2.shaderType,`#define SHADER_NAME `+n2.shaderName,p2,n2.useFog&&n2.fog?`#define USE_FOG`:``,n2.useFog&&n2.fogExp2?`#define FOG_EXP2`:``,n2.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n2.map?`#define USE_MAP`:``,n2.matcap?`#define USE_MATCAP`:``,n2.envMap?`#define USE_ENVMAP`:``,n2.envMap?`#define `+l2:``,n2.envMap?`#define `+u2:``,n2.envMap?`#define `+d2:``,n2.envMapPMREM?`#define ENVMAP_MAX_LOD `+n2.envMapMaxLod+`.0`:``,n2.envMapPMREM?`#define ENVMAP_SIZE `+n2.envMapSize+`.0`:``,n2.lightMap?`#define USE_LIGHTMAP`:``,n2.aoMap?`#define USE_AOMAP`:``,n2.bumpMap?`#define USE_BUMPMAP`:``,n2.normalMap?`#define USE_NORMALMAP`:``,n2.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n2.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n2.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n2.emissiveMap?`#define USE_EMISSIVEMAP`:``,n2.anisotropy?`#define USE_ANISOTROPY`:``,n2.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n2.clearcoat?`#define USE_CLEARCOAT`:``,n2.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n2.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n2.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n2.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n2.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n2.dispersion?`#define USE_DISPERSION`:``,n2.retroreflection?`#define USE_RETROREFLECTION`:``,n2.iridescence?`#define USE_IRIDESCENCE`:``,n2.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n2.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n2.specularMap?`#define USE_SPECULARMAP`:``,n2.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n2.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n2.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n2.metalnessMap?`#define USE_METALNESSMAP`:``,n2.alphaMap?`#define USE_ALPHAMAP`:``,n2.alphaTest?`#define USE_ALPHATEST`:``,n2.alphaHash?`#define USE_ALPHAHASH`:``,n2.sheen?`#define USE_SHEEN`:``,n2.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n2.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n2.transmission?`#define USE_TRANSMISSION`:``,n2.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n2.thicknessMap?`#define USE_THICKNESSMAP`:``,n2.vertexTangents&&n2.flatShading===false?`#define USE_TANGENT`:``,n2.vertexColors||n2.instancingColor?`#define USE_COLOR`:``,n2.vertexAlphas||n2.batchingColor?`#define USE_COLOR_ALPHA`:``,n2.vertexUv1s?`#define USE_UV1`:``,n2.vertexUv2s?`#define USE_UV2`:``,n2.vertexUv3s?`#define USE_UV3`:``,n2.pointsUvs?`#define USE_POINTS_UV`:``,n2.gradientMap?`#define USE_GRADIENTMAP`:``,n2.flatShading?`#define FLAT_SHADED`:``,n2.doubleSided?`#define DOUBLE_SIDED`:``,n2.flipSided?`#define FLIP_SIDED`:``,n2.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n2.shadowMapEnabled?`#define `+c2:``,n2.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n2.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n2.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n2.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n2.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n2.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n2.toneMapping===0?``:`#define TONE_MAPPING`,n2.toneMapping===0?``:K.tonemapping_pars_fragment,n2.toneMapping===0?``:ur(`toneMapping`,n2.toneMapping),n2.dithering?`#define DITHERING`:``,n2.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,cr(`linearToOutputTexel`,n2.outputColorSpace),fr(),n2.useDepthPacking?`#define DEPTH_PACKING `+n2.depthPacking:``,`
`].filter(gr).join(`
`)),o2=br(o2),o2=_r(o2,n2),o2=vr(o2,n2),s2=br(s2),s2=_r(s2,n2),s2=vr(s2,n2),o2=Cr(o2),s2=Cr(s2),n2.isRawShaderMaterial!==true&&(_2=`#version 300 es
`,h2=[f2,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h2,g2=[`#define varying in`,n2.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n2.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g2);let v2=_2+h2+o2,y2=_2+g2+s2,b2=tr(i2,i2.VERTEX_SHADER,v2),x2=tr(i2,i2.FRAGMENT_SHADER,y2);i2.attachShader(m2,b2),i2.attachShader(m2,x2),n2.index0AttributeName===void 0?n2.hasPositionAttribute===true&&i2.bindAttribLocation(m2,0,`position`):i2.bindAttribLocation(m2,0,n2.index0AttributeName),i2.linkProgram(m2);function S2(t3){if(e3.debug.checkShaderErrors){let n3=i2.getProgramInfoLog(m2)||``,r3=i2.getShaderInfoLog(b2)||``,a3=i2.getShaderInfoLog(x2)||``,o3=n3.trim(),s3=r3.trim(),c3=a3.trim(),l3=true,u3=true;if(i2.getProgramParameter(m2,i2.LINK_STATUS)===false){if(l3=false,typeof e3.debug.onShaderError==`function`)e3.debug.onShaderError(i2,m2,b2,x2);else{let e4=sr(i2,b2,`vertex`),n4=sr(i2,x2,`fragment`);C(`WebGLProgram: Shader Error `+i2.getError()+` - VALIDATE_STATUS `+i2.getProgramParameter(m2,i2.VALIDATE_STATUS)+`

Material Name: `+t3.name+`
Material Type: `+t3.type+`

Program Info Log: `+o3+`
`+e4+`
`+n4)}}else o3===``?(s3===``||c3===``)&&(u3=false):L(`WebGLProgram: Program Info Log:`,o3);u3&&(t3.diagnostics={runnable:l3,programLog:o3,vertexShader:{log:s3,prefix:h2},fragmentShader:{log:c3,prefix:g2}})}i2.deleteShader(b2),i2.deleteShader(x2),w2=new er(i2,m2),T2=hr(i2,m2)}let w2;this.getUniforms=function(){return w2===void 0&&S2(this),w2};let T2;this.getAttributes=function(){return T2===void 0&&S2(this),T2};let E2=n2.rendererExtensionParallelShaderCompile===false;return this.isReady=function(){return E2===false&&(E2=i2.getProgramParameter(m2,nr)),E2},this.destroy=function(){r2.releaseStatesOfProgram(this),i2.deleteProgram(m2),this.program=void 0},this.type=n2.shaderType,this.name=n2.shaderName,this.id=rr++,this.cacheKey=t2,this.usedTimes=1,this.program=m2,this.vertexShader=b2,this.fragmentShader=x2,this}var Nr=0,Pr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e3,t2,n2){let r2=this._getShaderCacheForMaterial(e3);return r2.has(t2)===false&&(r2.add(t2),t2.usedTimes++),r2.has(n2)===false&&(r2.add(n2),n2.usedTimes++),this}remove(e3){let t2=this.materialCache.get(e3);for(let e4 of t2)e4.usedTimes--,e4.usedTimes===0&&this.shaderCache.delete(e4.code);return this.materialCache.delete(e3),this}getVertexShaderStage(e3){return this._getShaderStage(e3.vertexShader)}getFragmentShaderStage(e3){return this._getShaderStage(e3.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e3){let t2=this.materialCache,n2=t2.get(e3);return n2===void 0&&(n2=new Set,t2.set(e3,n2)),n2}_getShaderStage(e3){let t2=this.shaderCache,n2=t2.get(e3);return n2===void 0&&(n2=new Fr(e3),t2.set(e3,n2)),n2}},Fr=class{constructor(e3){this.id=Nr++,this.code=e3,this.usedTimes=0}};function Ir(e3){return e3===1030||e3===37490||e3===36285}function Lr(e3,t2,n2,r2,a2,o2){let s2=new i,c2=new Pr,l2=new Set,u2=[],d2=new Map,f2=r2.logarithmicDepthBuffer,p2={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m2(e4){return l2.add(e4),e4===0?`uv`:`uv${e4}`}function h2(i2,a3,s3,u3,d3,h3){let g3=u3.fog,_3=d3.geometry,v3=i2.isMeshStandardMaterial||i2.isMeshLambertMaterial||i2.isMeshPhongMaterial?u3.environment:null,y3=i2.isMeshStandardMaterial||i2.isMeshLambertMaterial&&!i2.envMap||i2.isMeshPhongMaterial&&!i2.envMap,b3=t2.get(i2.envMap||v3,y3),x3=p2[i2.type],S3=r2.precision;i2.precision!==null&&(S3=r2.getMaxPrecision(i2.precision),S3!==i2.precision&&L(`WebGLProgram.getParameters:`,i2.precision,`not supported, using`,S3,`instead.`));let C3=_3.morphAttributes.position||_3.morphAttributes.normal||_3.morphAttributes.color,w2=C3===void 0?0:C3.length,T2=0;_3.morphAttributes.position!==void 0&&(T2=1),_3.morphAttributes.normal!==void 0&&(T2=2),_3.morphAttributes.color!==void 0&&(T2=3);let E2,D2,O2,ee2;if(x3){let e4=ut[x3];E2=e4.vertexShader,D2=e4.fragmentShader}else{E2=i2.vertexShader,D2=i2.fragmentShader;let e4=c2.getVertexShaderStage(i2),t3=c2.getFragmentShaderStage(i2);c2.update(i2,e4,t3),O2=e4.id,ee2=t3.id}let te2=e3.getRenderTarget(),k2=e3.state.buffers.depth.getReversed(),ne2=d3.isInstancedMesh===true,A2=d3.isBatchedMesh===true,j2=!!i2.map,re2=!!i2.matcap,ie2=!!b3,ae2=ie2&&b3.isPMREMTexture===true,oe2=!!i2.aoMap,M2=!!i2.lightMap,N2=!!i2.bumpMap&&i2.wireframe===false,P2=!!i2.normalMap,F2=!!i2.displacementMap,I2=!!i2.emissiveMap,se2=!!i2.metalnessMap,ce2=!!i2.roughnessMap,R2=i2.anisotropy>0,le2=i2.clearcoat>0,ue2=i2.diffuseRoughness>0,de2=i2.dispersion>0,z2=i2.retroreflectivity>0,fe2=i2.iridescence>0,pe2=i2.sheen>0,me2=i2.transmission>0,he2=R2&&!!i2.anisotropyMap,ge2=le2&&!!i2.clearcoatMap,_e2=le2&&!!i2.clearcoatNormalMap,ve2=le2&&!!i2.clearcoatRoughnessMap,ye2=ue2&&!!i2.diffuseRoughnessMap,be2=fe2&&!!i2.iridescenceMap,xe2=fe2&&!!i2.iridescenceThicknessMap,Se2=pe2&&!!i2.sheenColorMap,Ce2=pe2&&!!i2.sheenRoughnessMap,we2=!!i2.specularMap,Te2=!!i2.specularColorMap,Ee2=!!i2.specularIntensityMap,De2=me2&&!!i2.transmissionMap,Oe2=me2&&!!i2.thicknessMap,ke2=!!i2.gradientMap,Ae2=!!i2.alphaMap,je2=i2.alphaTest>0,Me2=!!i2.alphaHash,Ne2=!!i2.extensions,Pe2=0;i2.toneMapped&&(te2===null||te2.isXRRenderTarget===true)&&(Pe2=e3.toneMapping);let Fe2=ae2?b3.isCompressedCubeTexture?b3.image[0].mipmaps:b3.mipmaps:null,Ie2={shaderID:x3,shaderType:i2.type,shaderName:i2.name,vertexShader:E2,fragmentShader:D2,defines:i2.defines,customVertexShaderID:O2,customFragmentShaderID:ee2,isRawShaderMaterial:i2.isRawShaderMaterial===true,glslVersion:i2.glslVersion,precision:S3,batching:A2,batchingColor:A2&&d3._colorsTexture!==null,instancing:ne2,instancingColor:ne2&&d3.instanceColor!==null,instancingMorph:ne2&&d3.morphTexture!==null,outputColorSpace:te2===null?e3.outputColorSpace:te2.isXRRenderTarget===true?te2.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!i2.alphaToCoverage,map:j2,matcap:re2,envMap:ie2,envMapMode:ie2&&b3.mapping,envMapPMREM:ae2,envMapMaxLod:ae2?Fe2.length-1:null,envMapSize:ae2?Fe2[0].width:null,aoMap:oe2,lightMap:M2,bumpMap:N2,normalMap:P2,displacementMap:F2,emissiveMap:I2,normalMapObjectSpace:P2&&i2.normalMapType===1,normalMapTangentSpace:P2&&i2.normalMapType===0,packedNormalMap:P2&&i2.normalMapType===0&&Ir(i2.normalMap.format),metalnessMap:se2,roughnessMap:ce2,anisotropy:R2,anisotropyMap:he2,clearcoat:le2,clearcoatMap:ge2,clearcoatNormalMap:_e2,clearcoatRoughnessMap:ve2,diffuseRoughness:ue2,diffuseRoughnessMap:ye2,dispersion:de2,retroreflection:z2,iridescence:fe2,iridescenceMap:be2,iridescenceThicknessMap:xe2,sheen:pe2,sheenColorMap:Se2,sheenRoughnessMap:Ce2,specularMap:we2,specularColorMap:Te2,specularIntensityMap:Ee2,transmission:me2,transmissionMap:De2,thicknessMap:Oe2,gradientMap:ke2,opaque:i2.transparent===false&&i2.blending===1&&i2.alphaToCoverage===false,alphaMap:Ae2,alphaTest:je2,alphaHash:Me2,combine:i2.combine,mapUv:j2&&m2(i2.map.channel),aoMapUv:oe2&&m2(i2.aoMap.channel),lightMapUv:M2&&m2(i2.lightMap.channel),bumpMapUv:N2&&m2(i2.bumpMap.channel),normalMapUv:P2&&m2(i2.normalMap.channel),displacementMapUv:F2&&m2(i2.displacementMap.channel),emissiveMapUv:I2&&m2(i2.emissiveMap.channel),metalnessMapUv:se2&&m2(i2.metalnessMap.channel),roughnessMapUv:ce2&&m2(i2.roughnessMap.channel),anisotropyMapUv:he2&&m2(i2.anisotropyMap.channel),clearcoatMapUv:ge2&&m2(i2.clearcoatMap.channel),clearcoatNormalMapUv:_e2&&m2(i2.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve2&&m2(i2.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye2&&m2(i2.diffuseRoughnessMap.channel),iridescenceMapUv:be2&&m2(i2.iridescenceMap.channel),iridescenceThicknessMapUv:xe2&&m2(i2.iridescenceThicknessMap.channel),sheenColorMapUv:Se2&&m2(i2.sheenColorMap.channel),sheenRoughnessMapUv:Ce2&&m2(i2.sheenRoughnessMap.channel),specularMapUv:we2&&m2(i2.specularMap.channel),specularColorMapUv:Te2&&m2(i2.specularColorMap.channel),specularIntensityMapUv:Ee2&&m2(i2.specularIntensityMap.channel),transmissionMapUv:De2&&m2(i2.transmissionMap.channel),thicknessMapUv:Oe2&&m2(i2.thicknessMap.channel),alphaMapUv:Ae2&&m2(i2.alphaMap.channel),vertexTangents:!!_3.attributes.tangent&&(P2||R2),vertexNormals:!!_3.attributes.normal,vertexColors:i2.vertexColors,vertexAlphas:i2.vertexColors===true&&!!_3.attributes.color&&_3.attributes.color.itemSize===4,pointsUvs:d3.isPoints===true&&!!_3.attributes.uv&&(j2||Ae2),fog:!!g3,useFog:i2.fog===true,fogExp2:!!g3&&g3.isFogExp2,flatShading:i2.wireframe===false&&(i2.flatShading===true||_3.attributes.normal===void 0&&P2===false&&(i2.isMeshLambertMaterial||i2.isMeshPhongMaterial||i2.isMeshStandardMaterial||i2.isMeshPhysicalMaterial)),sizeAttenuation:i2.sizeAttenuation===true,logarithmicDepthBuffer:f2,reversedDepthBuffer:k2,skinning:d3.isSkinnedMesh===true,hasPositionAttribute:_3.attributes.position!==void 0,morphTargets:_3.morphAttributes.position!==void 0,morphNormals:_3.morphAttributes.normal!==void 0,morphColors:_3.morphAttributes.color!==void 0,morphTargetsCount:w2,morphTextureStride:T2,numSunLights:a3.sun.length,numDirLights:a3.directional.length,numPointLights:a3.point.length,numSpotLights:a3.spot.length,numSpotLightMaps:a3.spotLightMap.length,numRectAreaLights:a3.rectArea.length,numHemiLights:a3.hemi.length,numSunLightShadows:a3.sunShadowMap.length,numDirLightShadows:a3.directionalShadowMap.length,numPointLightShadows:a3.pointShadowMap.length,numSpotLightShadows:a3.spotShadowMap.length,numSpotLightShadowsWithMaps:a3.numSpotLightShadowsWithMaps,numLightProbes:a3.numLightProbes,numLightProbeGrids:h3.filter(e4=>e4.texture!==null).length,numClippingPlanes:o2.numPlanes,numClipIntersection:o2.numIntersection,dithering:i2.dithering,shadowMapEnabled:e3.shadowMap.enabled&&s3.length>0,shadowMapType:e3.shadowMap.type,toneMapping:Pe2,decodeVideoTexture:j2&&i2.map.isVideoTexture===true&&Re.getTransfer(i2.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I2&&i2.emissiveMap.isVideoTexture===true&&Re.getTransfer(i2.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i2.premultipliedAlpha,doubleSided:i2.side===2,flipSided:i2.side===1,useDepthPacking:i2.depthPacking>=0,depthPacking:i2.depthPacking||0,index0AttributeName:i2.index0AttributeName,extensionClipCullDistance:Ne2&&i2.extensions.clipCullDistance===true&&n2.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne2&&i2.extensions.multiDraw===true||A2)&&n2.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n2.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i2.customProgramCacheKey()};return Ie2.vertexUv1s=l2.has(1),Ie2.vertexUv2s=l2.has(2),Ie2.vertexUv3s=l2.has(3),l2.clear(),Ie2}function g2(t3){let n3=[];if(t3.shaderID?n3.push(t3.shaderID):(n3.push(t3.customVertexShaderID),n3.push(t3.customFragmentShaderID)),t3.defines!==void 0)for(let e4 in t3.defines)n3.push(e4),n3.push(t3.defines[e4]);return t3.isRawShaderMaterial===false&&(_2(n3,t3),v2(n3,t3),n3.push(e3.outputColorSpace)),n3.push(t3.customProgramCacheKey),n3.join()}function _2(e4,t3){e4.push(t3.precision),e4.push(t3.outputColorSpace),e4.push(t3.envMapMode),e4.push(t3.envMapPMREM),e4.push(t3.envMapMaxLod),e4.push(t3.envMapSize),e4.push(t3.mapUv),e4.push(t3.alphaMapUv),e4.push(t3.lightMapUv),e4.push(t3.aoMapUv),e4.push(t3.bumpMapUv),e4.push(t3.normalMapUv),e4.push(t3.displacementMapUv),e4.push(t3.emissiveMapUv),e4.push(t3.metalnessMapUv),e4.push(t3.roughnessMapUv),e4.push(t3.anisotropyMapUv),e4.push(t3.clearcoatMapUv),e4.push(t3.clearcoatNormalMapUv),e4.push(t3.clearcoatRoughnessMapUv),e4.push(t3.diffuseRoughnessMapUv),e4.push(t3.iridescenceMapUv),e4.push(t3.iridescenceThicknessMapUv),e4.push(t3.sheenColorMapUv),e4.push(t3.sheenRoughnessMapUv),e4.push(t3.specularMapUv),e4.push(t3.specularColorMapUv),e4.push(t3.specularIntensityMapUv),e4.push(t3.transmissionMapUv),e4.push(t3.thicknessMapUv),e4.push(t3.combine),e4.push(t3.fogExp2),e4.push(t3.sizeAttenuation),e4.push(t3.morphTargetsCount),e4.push(t3.numSunLights),e4.push(t3.numDirLights),e4.push(t3.numPointLights),e4.push(t3.numSpotLights),e4.push(t3.numSpotLightMaps),e4.push(t3.numHemiLights),e4.push(t3.numRectAreaLights),e4.push(t3.numSunLightShadows),e4.push(t3.numDirLightShadows),e4.push(t3.numPointLightShadows),e4.push(t3.numSpotLightShadows),e4.push(t3.numSpotLightShadowsWithMaps),e4.push(t3.numLightProbes),e4.push(t3.numLightProbeGrids),e4.push(t3.shadowMapType),e4.push(t3.toneMapping),e4.push(t3.numClippingPlanes),e4.push(t3.numClipIntersection),e4.push(t3.depthPacking)}function v2(e4,t3){s2.disableAll(),t3.instancing&&s2.enable(0),t3.instancingColor&&s2.enable(1),t3.instancingMorph&&s2.enable(2),t3.matcap&&s2.enable(3),t3.envMap&&s2.enable(4),t3.normalMapObjectSpace&&s2.enable(5),t3.normalMapTangentSpace&&s2.enable(6),t3.clearcoat&&s2.enable(7),t3.iridescence&&s2.enable(8),t3.alphaTest&&s2.enable(9),t3.vertexColors&&s2.enable(10),t3.vertexAlphas&&s2.enable(11),t3.vertexUv1s&&s2.enable(12),t3.vertexUv2s&&s2.enable(13),t3.vertexUv3s&&s2.enable(14),t3.vertexTangents&&s2.enable(15),t3.anisotropy&&s2.enable(16),t3.alphaHash&&s2.enable(17),t3.batching&&s2.enable(18),t3.dispersion&&s2.enable(19),t3.retroreflection&&s2.enable(24),t3.diffuseRoughness&&s2.enable(25),t3.batchingColor&&s2.enable(20),t3.gradientMap&&s2.enable(21),t3.packedNormalMap&&s2.enable(22),t3.vertexNormals&&s2.enable(23),e4.push(s2.mask),s2.disableAll(),t3.fog&&s2.enable(0),t3.useFog&&s2.enable(1),t3.flatShading&&s2.enable(2),t3.logarithmicDepthBuffer&&s2.enable(3),t3.reversedDepthBuffer&&s2.enable(4),t3.skinning&&s2.enable(5),t3.morphTargets&&s2.enable(6),t3.morphNormals&&s2.enable(7),t3.morphColors&&s2.enable(8),t3.premultipliedAlpha&&s2.enable(9),t3.shadowMapEnabled&&s2.enable(10),t3.doubleSided&&s2.enable(11),t3.flipSided&&s2.enable(12),t3.useDepthPacking&&s2.enable(13),t3.dithering&&s2.enable(14),t3.transmission&&s2.enable(15),t3.sheen&&s2.enable(16),t3.opaque&&s2.enable(17),t3.pointsUvs&&s2.enable(18),t3.decodeVideoTexture&&s2.enable(19),t3.decodeVideoTextureEmissive&&s2.enable(20),t3.alphaToCoverage&&s2.enable(21),t3.numLightProbeGrids>0&&s2.enable(22),t3.hasPositionAttribute&&s2.enable(23),e4.push(s2.mask)}function y2(e4){let t3=p2[e4.type],n3;if(t3){let e5=ut[t3];n3=ot.clone(e5.uniforms)}else n3=e4.uniforms;return n3}function b2(t3,n3){let r3=d2.get(n3);return r3===void 0?(r3=new Mr(e3,n3,t3,a2),u2.push(r3),d2.set(n3,r3)):++r3.usedTimes,r3}function x2(e4){if(--e4.usedTimes===0){let t3=u2.indexOf(e4);u2[t3]=u2[u2.length-1],u2.pop(),d2.delete(e4.cacheKey),e4.destroy()}}function S2(e4){c2.remove(e4)}function C2(){c2.dispose()}return{getParameters:h2,getProgramCacheKey:g2,getUniforms:y2,acquireProgram:b2,releaseProgram:x2,releaseShaderCache:S2,programs:u2,dispose:C2}}function Rr(){let e3=new WeakMap;function t2(t3){return e3.has(t3)}function n2(t3){let n3=e3.get(t3);return n3===void 0&&(n3={},e3.set(t3,n3)),n3}function r2(t3){e3.delete(t3)}function i2(t3,n3,r3){e3.get(t3)[n3]=r3}function a2(){e3=new WeakMap}return{has:t2,get:n2,remove:r2,update:i2,dispose:a2}}function zr(e3,t2){return e3.groupOrder===t2.groupOrder?e3.renderOrder===t2.renderOrder?e3.material.id===t2.material.id?e3.materialVariant===t2.materialVariant?e3.z===t2.z?e3.id-t2.id:e3.z-t2.z:e3.materialVariant-t2.materialVariant:e3.material.id-t2.material.id:e3.renderOrder-t2.renderOrder:e3.groupOrder-t2.groupOrder}function Br(e3,t2){return e3.groupOrder===t2.groupOrder?e3.renderOrder===t2.renderOrder?e3.z===t2.z?e3.id-t2.id:t2.z-e3.z:e3.renderOrder-t2.renderOrder:e3.groupOrder-t2.groupOrder}function Vr(){let e3=[],t2=0,n2=[],r2=[],i2=[];function a2(){t2=0,n2.length=0,r2.length=0,i2.length=0}function o2(e4){let t3=0;return e4.isInstancedMesh&&(t3+=2),e4.isSkinnedMesh&&(t3+=1),t3}function s2(n3,r3,i3,a3,s3,c3){let l3=e3[t2];return l3===void 0?(l3={id:n3.id,object:n3,geometry:r3,material:i3,materialVariant:o2(n3),groupOrder:a3,renderOrder:n3.renderOrder,z:s3,group:c3},e3[t2]=l3):(l3.id=n3.id,l3.object=n3,l3.geometry=r3,l3.material=i3,l3.materialVariant=o2(n3),l3.groupOrder=a3,l3.renderOrder=n3.renderOrder,l3.z=s3,l3.group=c3),t2++,l3}function c2(e4,t3,a3,o3,c3,l3,u3){u3.reversedDepth===true&&(c3=-c3);let d3=s2(e4,t3,a3,o3,c3,l3);a3.transmission>0?r2.push(d3):a3.transparent===true?i2.push(d3):n2.push(d3)}function l2(e4,t3,a3,o3,c3,l3){let u3=s2(e4,t3,a3,o3,c3,l3);a3.transmission>0?r2.unshift(u3):a3.transparent===true?i2.unshift(u3):n2.unshift(u3)}function u2(e4,t3){n2.length>1&&n2.sort(e4||zr),r2.length>1&&r2.sort(t3||Br),i2.length>1&&i2.sort(t3||Br)}function d2(){for(let n3=t2,r3=e3.length;n3<r3;n3++){let t3=e3[n3];if(t3.id===null)break;t3.id=null,t3.object=null,t3.geometry=null,t3.material=null,t3.group=null}}return{opaque:n2,transmissive:r2,transparent:i2,init:a2,push:c2,unshift:l2,finish:d2,sort:u2}}function Hr(){let e3=new WeakMap;function t2(t3,n3){let r2=e3.get(t3),i2;return r2===void 0?(i2=new Vr,e3.set(t3,[i2])):n3>=r2.length?(i2=new Vr,r2.push(i2)):i2=r2[n3],i2}function n2(){e3=new WeakMap}return{get:t2,dispose:n2}}function Ur(){let e3={};return{get:function(t2){if(e3[t2.id]!==void 0)return e3[t2.id];let n2;switch(t2.type){case`SunLight`:case`DirectionalLight`:n2={direction:new B,color:new H};break;case`SpotLight`:n2={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n2={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n2={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n2={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e3[t2.id]=n2,n2}}}function Wr(){let e3={};return{get:function(t2){if(e3[t2.id]!==void 0)return e3[t2.id];let n2;switch(t2.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n2={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case`PointLight`:n2={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return e3[t2.id]=n2,n2}}}var Gr=0;function Kr(e3,t2){return(t2.castShadow?2:0)-(e3.castShadow?2:0)+ +!!t2.map-!!e3.map}function qr(e3){let t2=new Ur,n2=Wr(),r2={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e4=0;e4<9;e4++)r2.probe.push(new B);let i2=new B,a2=new y,o2=new y;function s2(i3){let a3=0,o3=0,s3=0;for(let e4=0;e4<9;e4++)r2.probe[e4].set(0,0,0);let c3=0,l2=0,u2=0,d2=0,f2=0,p2=0,m2=0,h2=0,g2=0,_2=0,v2=0,y2=0,b2=0,x2=0;i3.sort(Kr);for(let e4=0,S3=i3.length;e4<S3;e4++){let S4=i3[e4],C2=S4.color,w2=S4.intensity,T2=S4.distance,E2=null;if(S4.shadow&&S4.shadow.map&&(E2=S4.shadow.map.texture.format===1030?S4.shadow.map.texture:S4.shadow.map.depthTexture||S4.shadow.map.texture),S4.isAmbientLight)a3+=C2.r*w2,o3+=C2.g*w2,s3+=C2.b*w2;else if(S4.isLightProbe){for(let e5=0;e5<9;e5++)r2.probe[e5].addScaledVector(S4.sh.coefficients[e5],w2);x2++}else if(S4.isSunLight){let e5=t2.get(S4);if(e5.color.copy(S4.color).multiplyScalar(S4.intensity),S4.castShadow){let e6=S4.shadow,t3=n2.get(S4);t3.shadowIntensity=e6.intensity,t3.shadowBias=e6.bias,t3.shadowNormalBias=e6.normalBias,t3.shadowRadius=e6.radius,t3.shadowMapSize.copy(e6.mapSize).multiply(e6.getFrameExtents()),r2.sunShadow[l2]=t3,r2.sunShadowMap[l2]=E2;let i4=e6.getViewportCount();for(let t4=0;t4<i4;t4++)r2.sunShadowMatrix[u2+t4]=e6.getMatrix(t4),r2.sunShadowCascade[u2+t4]=e6._cascadeData[t4];u2+=i4,l2++}r2.sun[c3]=e5,c3++}else if(S4.isDirectionalLight){let e5=t2.get(S4);if(e5.color.copy(S4.color).multiplyScalar(S4.intensity),S4.castShadow){let e6=S4.shadow,t3=n2.get(S4);t3.shadowIntensity=e6.intensity,t3.shadowBias=e6.bias,t3.shadowNormalBias=e6.normalBias,t3.shadowRadius=e6.radius,t3.shadowMapSize=e6.mapSize,r2.directionalShadow[d2]=t3,r2.directionalShadowMap[d2]=E2,r2.directionalShadowMatrix[d2]=S4.shadow.matrix,g2++}r2.directional[d2]=e5,d2++}else if(S4.isSpotLight){let e5=t2.get(S4);e5.position.setFromMatrixPosition(S4.matrixWorld),e5.color.copy(C2).multiplyScalar(w2),e5.distance=T2,e5.coneCos=Math.cos(S4.angle),e5.penumbraCos=Math.cos(S4.angle*(1-S4.penumbra)),e5.decay=S4.decay,r2.spot[p2]=e5;let i4=S4.shadow;if(S4.map&&(r2.spotLightMap[y2]=S4.map,y2++,i4.updateMatrices(S4),S4.castShadow&&b2++),r2.spotLightMatrix[p2]=i4.matrix,S4.castShadow){let e6=n2.get(S4);e6.shadowIntensity=i4.intensity,e6.shadowBias=i4.bias,e6.shadowNormalBias=i4.normalBias,e6.shadowRadius=i4.radius,e6.shadowMapSize=i4.mapSize,r2.spotShadow[p2]=e6,r2.spotShadowMap[p2]=E2,v2++}p2++}else if(S4.isRectAreaLight){let e5=t2.get(S4);e5.color.copy(C2).multiplyScalar(w2),e5.halfWidth.set(S4.width*.5,0,0),e5.halfHeight.set(0,S4.height*.5,0),r2.rectArea[m2]=e5,m2++}else if(S4.isPointLight){let e5=t2.get(S4);if(e5.color.copy(S4.color).multiplyScalar(S4.intensity),e5.distance=S4.distance,e5.decay=S4.decay,S4.castShadow){let e6=S4.shadow,t3=n2.get(S4);t3.shadowIntensity=e6.intensity,t3.shadowBias=e6.bias,t3.shadowNormalBias=e6.normalBias,t3.shadowRadius=e6.radius,t3.shadowMapSize=e6.mapSize,t3.shadowCameraNear=e6.camera.near,t3.shadowCameraFar=e6.camera.far,r2.pointShadow[f2]=t3,r2.pointShadowMap[f2]=E2,r2.pointShadowMatrix[f2]=S4.shadow.matrix,_2++}r2.point[f2]=e5,f2++}else if(S4.isHemisphereLight){let e5=t2.get(S4);e5.skyColor.copy(S4.color).multiplyScalar(w2),e5.groundColor.copy(S4.groundColor).multiplyScalar(w2),r2.hemi[h2]=e5,h2++}}m2>0&&(e3.has(`OES_texture_float_linear`)===true?(r2.rectAreaLTC1=q.LTC_FLOAT_1,r2.rectAreaLTC2=q.LTC_FLOAT_2):(r2.rectAreaLTC1=q.LTC_HALF_1,r2.rectAreaLTC2=q.LTC_HALF_2)),r2.ambient[0]=a3,r2.ambient[1]=o3,r2.ambient[2]=s3;let S2=r2.hash;(S2.sunLength!==c3||S2.directionalLength!==d2||S2.pointLength!==f2||S2.spotLength!==p2||S2.rectAreaLength!==m2||S2.hemiLength!==h2||S2.numSunShadows!==l2||S2.numDirectionalShadows!==g2||S2.numPointShadows!==_2||S2.numSpotShadows!==v2||S2.numSpotMaps!==y2||S2.numLightProbes!==x2)&&(r2.sun.length=c3,r2.directional.length=d2,r2.spot.length=p2,r2.rectArea.length=m2,r2.point.length=f2,r2.hemi.length=h2,r2.sunShadow.length=l2,r2.sunShadowMap.length=l2,r2.sunShadowMatrix.length=u2,r2.sunShadowCascade.length=u2,r2.directionalShadow.length=g2,r2.directionalShadowMap.length=g2,r2.directionalShadowMatrix.length=g2,r2.pointShadow.length=_2,r2.pointShadowMap.length=_2,r2.pointShadowMatrix.length=_2,r2.spotShadow.length=v2,r2.spotShadowMap.length=v2,r2.spotLightMatrix.length=v2+y2-b2,r2.spotLightMap.length=y2,r2.numSpotLightShadowsWithMaps=b2,r2.numLightProbes=x2,S2.sunLength=c3,S2.directionalLength=d2,S2.pointLength=f2,S2.spotLength=p2,S2.rectAreaLength=m2,S2.hemiLength=h2,S2.numSunShadows=l2,S2.numDirectionalShadows=g2,S2.numPointShadows=_2,S2.numSpotShadows=v2,S2.numSpotMaps=y2,S2.numLightProbes=x2,r2.version=Gr++)}function c2(e4,t3){let n3=0,s3=0,c3=0,l2=0,u2=0,d2=0,f2=t3.matrixWorldInverse;for(let t4=0,p2=e4.length;t4<p2;t4++){let p3=e4[t4];if(p3.isSunLight){let e5=r2.sun[n3];e5.direction.setFromMatrixPosition(p3.matrixWorld),e5.direction.transformDirection(f2),n3++}else if(p3.isDirectionalLight){let e5=r2.directional[s3];e5.direction.setFromMatrixPosition(p3.matrixWorld),i2.setFromMatrixPosition(p3.target.matrixWorld),e5.direction.sub(i2),e5.direction.transformDirection(f2),s3++}else if(p3.isSpotLight){let e5=r2.spot[l2];e5.position.setFromMatrixPosition(p3.matrixWorld),e5.position.applyMatrix4(f2),e5.direction.setFromMatrixPosition(p3.matrixWorld),i2.setFromMatrixPosition(p3.target.matrixWorld),e5.direction.sub(i2),e5.direction.transformDirection(f2),l2++}else if(p3.isRectAreaLight){let e5=r2.rectArea[u2];e5.position.setFromMatrixPosition(p3.matrixWorld),e5.position.applyMatrix4(f2),o2.identity(),a2.copy(p3.matrixWorld),a2.premultiply(f2),o2.extractRotation(a2),e5.halfWidth.set(p3.width*.5,0,0),e5.halfHeight.set(0,p3.height*.5,0),e5.halfWidth.applyMatrix4(o2),e5.halfHeight.applyMatrix4(o2),u2++}else if(p3.isPointLight){let e5=r2.point[c3];e5.position.setFromMatrixPosition(p3.matrixWorld),e5.position.applyMatrix4(f2),c3++}else if(p3.isHemisphereLight){let e5=r2.hemi[d2];e5.direction.setFromMatrixPosition(p3.matrixWorld),e5.direction.transformDirection(f2),d2++}}}return{setup:s2,setupView:c2,state:r2}}function Jr(e3){let t2=new qr(e3),n2=[],r2=[],i2=[];function a2(e4){u2.camera=e4,n2.length=0,r2.length=0,i2.length=0}function o2(e4){e4.isLightProbeGrid?i2.push(e4):n2.push(e4)}function s2(e4){r2.push(e4)}function c2(){t2.setup(n2),i2.sort((e4,t3)=>e4.priority-t3.priority||e4.id-t3.id)}function l2(e4){t2.setupView(n2,e4)}let u2={lightsArray:n2,shadowsArray:r2,lightProbeGridArray:i2,camera:null,lights:t2,transmissionRenderTarget:{},textureUnits:0};return{init:a2,state:u2,setupLights:c2,setupLightsView:l2,pushLight:o2,pushShadow:s2}}function Yr(e3){let t2=new WeakMap;function n2(n3,r3=0){let i2=t2.get(n3),a2;return i2===void 0?(a2=new Jr(e3),t2.set(n3,[a2])):r3>=i2.length?(a2=new Jr(e3),i2.push(a2)):a2=i2[r3],a2}function r2(){t2=new WeakMap}return{get:n2,dispose:r2}}var Xr=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zr=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qr=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$r=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ei=new y,ti=new B,ni=new B;function ri(e3,t2,i2){let a2=new w,o2=new ee,s2=new ee,c2=new r,l2=new ue,u2=new k,d2={},f2=i2.maxTextureSize,p2={0:1,1:0,2:2},m2=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Xr,fragmentShader:Zr}),h2=m2.clone();h2.defines.HORIZONTAL_PASS=1;let g2=new ve;g2.setAttribute(`position`,new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v2=new R(g2,m2),y2=this;this.enabled=false,this.autoUpdate=true,this.needsUpdate=false,this.type=1;let x2=this.type;this.render=function(t3,r2,i3){if(y2.enabled===false||y2.autoUpdate===false&&y2.needsUpdate===false||t3.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l3=e3.getRenderTarget(),u3=e3.getActiveCubeFace(),d3=e3.getActiveMipmapLevel(),p3=e3.state;p3.setBlending(0),p3.buffers.depth.getReversed()===true?p3.buffers.color.setClear(0,0,0,0):p3.buffers.color.setClear(1,1,1,1),p3.buffers.depth.setTest(true),p3.setScissorTest(false);let m3=x2!==this.type;m3&&r2.traverse(function(e4){e4.material&&(Array.isArray(e4.material)?e4.material.forEach(e5=>e5.needsUpdate=true):e4.material.needsUpdate=true)});for(let l4=0,u4=t3.length;l4<u4;l4++){let u5=t3[l4],d4=u5.shadow;if(d4===void 0){L(`WebGLShadowMap:`,u5,`has no shadow.`);continue}if(d4.autoUpdate===false&&d4.needsUpdate===false)continue;o2.copy(d4.mapSize);let h3=d4.getFrameExtents();o2.multiply(h3),s2.copy(d4.mapSize),(o2.x>f2||o2.y>f2)&&(o2.x>f2&&(s2.x=Math.floor(f2/h3.x),o2.x=s2.x*h3.x,d4.mapSize.x=s2.x),o2.y>f2&&(s2.y=Math.floor(f2/h3.y),o2.y=s2.y*h3.y,d4.mapSize.y=s2.y));let g3=e3.state.buffers.depth.getReversed();if(d4.camera._reversedDepth=g3,d4.map===null||m3===true){if(d4.map!==null&&(d4.map.depthTexture!==null&&(d4.map.depthTexture.dispose(),d4.map.depthTexture=null),d4.map.dispose()),this.type===3){if(u5.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d4.map=new T(o2.x,o2.y,{format:b,type:_,minFilter:P,magFilter:P,generateMipmaps:false}),d4.map.texture.name=u5.name+`.shadowMap`,d4.map.depthTexture=new nt(o2.x,o2.y,n),d4.map.depthTexture.name=u5.name+`.shadowMapDepth`,d4.map.depthTexture.format=re,d4.map.depthTexture.compareFunction=null,d4.map.depthTexture.minFilter=V,d4.map.depthTexture.magFilter=V}else u5.isPointLight?(d4.map=new yt(o2.x),d4.map.depthTexture=new Oe(o2.x,rt)):(d4.map=new T(o2.x,o2.y),d4.map.depthTexture=new nt(o2.x,o2.y,rt)),d4.map.depthTexture.name=u5.name+`.shadowMap`,d4.map.depthTexture.format=re,this.type===1?(d4.map.depthTexture.compareFunction=g3?518:515,d4.map.depthTexture.minFilter=P,d4.map.depthTexture.magFilter=P):(d4.map.depthTexture.compareFunction=null,d4.map.depthTexture.minFilter=V,d4.map.depthTexture.magFilter=V);d4.camera.updateProjectionMatrix()}d4.map.isWebGLCubeRenderTarget!==true&&(d4.map.width!==o2.x||d4.map.height!==o2.y)&&d4.map.setSize(o2.x,o2.y);let v3=d4.map.isWebGLCubeRenderTarget?6:d4.getViewportCount();u5.isPointLight!==true&&d4.updateMatrices(u5,i3);let y3=d4.camera.layers.mask&4294967294?d4.camera.layers:i3.layers;for(let t4=0;t4<v3;t4++){let n2=d4.getCamera(t4);if(u5.isPointLight){let e4=d4.camera,n3=d4.matrix,r3=u5.distance||e4.far;r3!==e4.far&&(e4.far=r3,e4.updateProjectionMatrix()),ti.setFromMatrixPosition(u5.matrixWorld),e4.position.copy(ti),ni.copy(e4.position),ni.add(Qr[t4]),e4.up.copy($r[t4]),e4.lookAt(ni),e4.updateMatrixWorld(),n3.makeTranslation(-ti.x,-ti.y,-ti.z),ei.multiplyMatrices(e4.projectionMatrix,e4.matrixWorldInverse),d4._frustum.setFromProjectionMatrix(ei,e4.coordinateSystem,e4.reversedDepth)}if(d4.map.isWebGLCubeRenderTarget)e3.setRenderTarget(d4.map,t4),e3.clear();else{t4===0&&(e3.setRenderTarget(d4.map),e3.clear());let n3=d4.getViewport(t4);c2.set(s2.x*n3.x,s2.y*n3.y,s2.x*n3.z,s2.y*n3.w),p3.viewport(c2)}a2=d4.getFrustum(t4),E2(r2,i3,n2,u5,y3,this.type)}d4.isPointLightShadow!==true&&this.type===3&&S2(d4,i3),d4.needsUpdate=false}x2=this.type,y2.needsUpdate=false,e3.setRenderTarget(l3,u3,d3)};function S2(n2,r2){let i3=t2.update(v2);m2.defines.VSM_SAMPLES!==n2.blurSamples&&(m2.defines.VSM_SAMPLES=n2.blurSamples,h2.defines.VSM_SAMPLES=n2.blurSamples,m2.needsUpdate=true,h2.needsUpdate=true),n2.mapPass===null?n2.mapPass=new T(o2.x,o2.y,{format:b,type:_}):(n2.mapPass.width!==n2.map.width||n2.mapPass.height!==n2.map.height)&&n2.mapPass.setSize(n2.map.width,n2.map.height),m2.uniforms.shadow_pass.value=n2.map.depthTexture,m2.uniforms.resolution.value.set(n2.map.width,n2.map.height),m2.uniforms.radius.value=n2.radius,e3.setRenderTarget(n2.mapPass),e3.clear(),e3.renderBufferDirect(r2,null,i3,m2,v2,null),h2.uniforms.shadow_pass.value=n2.mapPass.texture,h2.uniforms.resolution.value.set(n2.map.width,n2.map.height),h2.uniforms.radius.value=n2.radius,e3.setRenderTarget(n2.map),e3.clear(),e3.renderBufferDirect(r2,null,i3,h2,v2,null)}function C2(t3,n2,r2,i3){let a3=null,o3=r2.isPointLight===true?t3.customDistanceMaterial:t3.customDepthMaterial;if(o3!==void 0)a3=o3;else if(a3=r2.isPointLight===true?u2:l2,e3.localClippingEnabled&&n2.clipShadows===true&&Array.isArray(n2.clippingPlanes)&&n2.clippingPlanes.length!==0||n2.displacementMap&&n2.displacementScale!==0||n2.alphaMap&&n2.alphaTest>0||n2.map&&n2.alphaTest>0||n2.alphaToCoverage===true){let e4=a3.uuid,t4=n2.uuid,r3=d2[e4];r3===void 0&&(r3={},d2[e4]=r3);let i4=r3[t4];i4===void 0&&(i4=a3.clone(),r3[t4]=i4,n2.addEventListener(`dispose`,D2)),a3=i4}if(a3.visible=n2.visible,a3.wireframe=n2.wireframe,i3===3?a3.side=n2.shadowSide===null?n2.side:n2.shadowSide:a3.side=n2.shadowSide===null?p2[n2.side]:n2.shadowSide,a3.alphaMap=n2.alphaMap,a3.alphaTest=n2.alphaToCoverage===true?.5:n2.alphaTest,a3.map=n2.map,a3.clipShadows=n2.clipShadows,a3.clippingPlanes=n2.clippingPlanes,a3.clipIntersection=n2.clipIntersection,a3.displacementMap=n2.displacementMap,a3.displacementScale=n2.displacementScale,a3.displacementBias=n2.displacementBias,a3.wireframeLinewidth=n2.wireframeLinewidth,a3.linewidth=n2.linewidth,r2.isPointLight===true&&a3.isMeshDistanceMaterial===true){let t4=e3.properties.get(a3);t4.light=r2}return a3}function E2(n2,r2,i3,o3,s3,c3){if(n2.visible===false)return;if(n2.layers.test(s3)&&(n2.isMesh||n2.isLine||n2.isPoints)&&(n2.castShadow||n2.receiveShadow&&c3===3)&&(!n2.frustumCulled||n2.intersectsFrustum(a2))){n2.modelViewMatrix.multiplyMatrices(i3.matrixWorldInverse,n2.matrixWorld);let a3=t2.update(n2),s4=n2.material;if(Array.isArray(s4)){let t3=a3.groups;for(let l4=0,u3=t3.length;l4<u3;l4++){let u4=t3[l4],d3=s4[u4.materialIndex];if(d3&&d3.visible){let t4=C2(n2,d3,o3,c3);n2.onBeforeShadow(e3,n2,r2,i3,a3,t4,u4),e3.renderBufferDirect(i3,null,a3,t4,n2,u4),n2.onAfterShadow(e3,n2,r2,i3,a3,t4,u4)}}}else if(s4.visible){let t3=C2(n2,s4,o3,c3);n2.onBeforeShadow(e3,n2,r2,i3,a3,t3,null),e3.renderBufferDirect(i3,null,a3,t3,n2,null),n2.onAfterShadow(e3,n2,r2,i3,a3,t3,null)}}let l3=n2.children;for(let e4=0,t3=l3.length;e4<t3;e4++)E2(l3[e4],r2,i3,o3,s3,c3)}function D2(e4){e4.target.removeEventListener(`dispose`,D2);for(let t3 in d2){let n2=d2[t3],r2=e4.target.uuid;r2 in n2&&(n2[r2].dispose(),delete n2[r2])}}}function ii(e3,t2){function n2(){let t3=false,n3=new r,i3=null,a3=new r(0,0,0,0);return{setMask:function(n4){i3!==n4&&!t3&&(e3.colorMask(n4,n4,n4,n4),i3=n4)},setLocked:function(e4){t3=e4},setClear:function(t4,r2,i4,o3,s3){s3===true&&(t4*=o3,r2*=o3,i4*=o3),n3.set(t4,r2,i4,o3),a3.equals(n3)===false&&(e3.clearColor(t4,r2,i4,o3),a3.copy(n3))},reset:function(){t3=false,i3=null,a3.set(-1,0,0,0)}}}function i2(){let n3=false,r2=false,i3=null,a3=null,o3=null;return{setReversed:function(e4){if(r2!==e4){let n4=t2.get(`EXT_clip_control`);e4?n4.clipControlEXT(n4.LOWER_LEFT_EXT,n4.ZERO_TO_ONE_EXT):n4.clipControlEXT(n4.LOWER_LEFT_EXT,n4.NEGATIVE_ONE_TO_ONE_EXT),r2=e4;let i4=o3;o3=null,this.setClear(i4)}},getReversed:function(){return r2},setTest:function(t3){t3?ce2(e3.DEPTH_TEST):R2(e3.DEPTH_TEST)},setMask:function(t3){i3!==t3&&!n3&&(e3.depthMask(t3),i3=t3)},setFunc:function(t3){if(r2&&(t3=we[t3]),a3!==t3){switch(t3){case 0:e3.depthFunc(e3.NEVER);break;case 1:e3.depthFunc(e3.ALWAYS);break;case 2:e3.depthFunc(e3.LESS);break;case 3:e3.depthFunc(e3.LEQUAL);break;case 4:e3.depthFunc(e3.EQUAL);break;case 5:e3.depthFunc(e3.GEQUAL);break;case 6:e3.depthFunc(e3.GREATER);break;case 7:e3.depthFunc(e3.NOTEQUAL);break;default:e3.depthFunc(e3.LEQUAL)}a3=t3}},setLocked:function(e4){n3=e4},setClear:function(t3){o3!==t3&&(o3=t3,r2&&(t3=1-t3),e3.clearDepth(t3))},reset:function(){n3=false,i3=null,a3=null,o3=null,r2=false}}}function a2(){let t3=false,n3=null,r2=null,i3=null,a3=null,o3=null,s3=null,c3=null,l3=null;return{setTest:function(n4){t3||(n4?ce2(e3.STENCIL_TEST):R2(e3.STENCIL_TEST))},setMask:function(r3){n3!==r3&&!t3&&(e3.stencilMask(r3),n3=r3)},setFunc:function(t4,n4,o4){(r2!==t4||i3!==n4||a3!==o4)&&(e3.stencilFunc(t4,n4,o4),r2=t4,i3=n4,a3=o4)},setOp:function(t4,n4,r3){(o3!==t4||s3!==n4||c3!==r3)&&(e3.stencilOp(t4,n4,r3),o3=t4,s3=n4,c3=r3)},setLocked:function(e4){t3=e4},setClear:function(t4){l3!==t4&&(e3.clearStencil(t4),l3=t4)},reset:function(){t3=false,n3=null,r2=null,i3=null,a3=null,o3=null,s3=null,c3=null,l3=null}}}let o2=new n2,s2=new i2,c2=new a2,l2={},u2=new WeakMap,d2={},f2={},p2={},m2=new WeakMap,h2=[],g2=null,_2=false,v2=null,y2=null,b2=null,x2=null,S2=null,w2=null,T2=null,E2=new H(0,0,0),D2=0,O2=false,ee2=null,te2=null,k2=null,ne2=null,A2=null,j2=e3.getParameter(e3.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re2=false,ie2=0,ae2=e3.getParameter(e3.VERSION);ae2.indexOf(`WebGL`)===-1?ae2.indexOf(`OpenGL ES`)!==-1&&(ie2=parseFloat(/^OpenGL ES (\d)/.exec(ae2)[1]),re2=ie2>=2):(ie2=parseFloat(/^WebGL (\d)/.exec(ae2)[1]),re2=ie2>=1);let oe2=null,M2={},N2=e3.getParameter(e3.SCISSOR_BOX),P2=e3.getParameter(e3.VIEWPORT),F2=new r().fromArray(N2),I2=new r().fromArray(P2);function L2(t3,n3,r2,i3){let a3=new Uint8Array(4),o3=e3.createTexture();e3.bindTexture(t3,o3),e3.texParameteri(t3,e3.TEXTURE_MIN_FILTER,e3.NEAREST),e3.texParameteri(t3,e3.TEXTURE_MAG_FILTER,e3.NEAREST);for(let o4=0;o4<r2;o4++)t3===e3.TEXTURE_3D||t3===e3.TEXTURE_2D_ARRAY?e3.texImage3D(n3,0,e3.RGBA,1,1,i3,0,e3.RGBA,e3.UNSIGNED_BYTE,a3):e3.texImage2D(n3+o4,0,e3.RGBA,1,1,0,e3.RGBA,e3.UNSIGNED_BYTE,a3);return o3}let se2={};se2[e3.TEXTURE_2D]=L2(e3.TEXTURE_2D,e3.TEXTURE_2D,1),se2[e3.TEXTURE_CUBE_MAP]=L2(e3.TEXTURE_CUBE_MAP,e3.TEXTURE_CUBE_MAP_POSITIVE_X,6),se2[e3.TEXTURE_2D_ARRAY]=L2(e3.TEXTURE_2D_ARRAY,e3.TEXTURE_2D_ARRAY,1,1),se2[e3.TEXTURE_3D]=L2(e3.TEXTURE_3D,e3.TEXTURE_3D,1,1),o2.setClear(0,0,0,1),s2.setClear(1),c2.setClear(0),ce2(e3.DEPTH_TEST),s2.setFunc(3),he2(false),ge2(1),ce2(e3.CULL_FACE),pe2(0);function ce2(t3){d2[t3]!==true&&(e3.enable(t3),d2[t3]=true)}function R2(t3){d2[t3]!==false&&(e3.disable(t3),d2[t3]=false)}function le2(t3,n3){return p2[t3]!==n3&&(e3.bindFramebuffer(t3,n3),p2[t3]=n3,t3===e3.DRAW_FRAMEBUFFER&&(p2[e3.FRAMEBUFFER]=n3),t3===e3.FRAMEBUFFER&&(p2[e3.DRAW_FRAMEBUFFER]=n3),true)}function ue2(t3,n3){let r2=h2,i3=false;if(t3){r2=m2.get(n3),r2===void 0&&(r2=[],m2.set(n3,r2));let a3=t3.textures;if(r2.length!==a3.length||r2[0]!==e3.COLOR_ATTACHMENT0){for(let t4=0,n4=a3.length;t4<n4;t4++)r2[t4]=e3.COLOR_ATTACHMENT0+t4;r2.length=a3.length,i3=true}}else r2[0]!==e3.BACK&&(r2[0]=e3.BACK,i3=true);i3&&e3.drawBuffers(r2)}function de2(t3){return g2!==t3&&(e3.useProgram(t3),g2=t3,true)}let z2={100:e3.FUNC_ADD,101:e3.FUNC_SUBTRACT,102:e3.FUNC_REVERSE_SUBTRACT};z2[103]=e3.MIN,z2[104]=e3.MAX;let fe2={200:e3.ZERO,201:e3.ONE,202:e3.SRC_COLOR,204:e3.SRC_ALPHA,210:e3.SRC_ALPHA_SATURATE,208:e3.DST_COLOR,206:e3.DST_ALPHA,203:e3.ONE_MINUS_SRC_COLOR,205:e3.ONE_MINUS_SRC_ALPHA,209:e3.ONE_MINUS_DST_COLOR,207:e3.ONE_MINUS_DST_ALPHA,211:e3.CONSTANT_COLOR,212:e3.ONE_MINUS_CONSTANT_COLOR,213:e3.CONSTANT_ALPHA,214:e3.ONE_MINUS_CONSTANT_ALPHA};function pe2(t3,n3,r2,i3,a3,o3,s3,c3,l3,u3){if(t3===0)_2===true&&(R2(e3.BLEND),_2=false);else if(_2===false&&(ce2(e3.BLEND),_2=true),t3!==5){if(t3!==v2||u3!==O2){if((y2!==100||S2!==100)&&(e3.blendEquation(e3.FUNC_ADD),y2=100,S2=100),u3)switch(t3){case 1:e3.blendFuncSeparate(e3.ONE,e3.ONE_MINUS_SRC_ALPHA,e3.ONE,e3.ONE_MINUS_SRC_ALPHA);break;case 2:e3.blendFunc(e3.ONE,e3.ONE);break;case 3:e3.blendFuncSeparate(e3.ZERO,e3.ONE_MINUS_SRC_COLOR,e3.ZERO,e3.ONE);break;case 4:e3.blendFuncSeparate(e3.DST_COLOR,e3.ONE_MINUS_SRC_ALPHA,e3.ZERO,e3.ONE);break;default:C(`WebGLState: Invalid blending: `,t3)}else switch(t3){case 1:e3.blendFuncSeparate(e3.SRC_ALPHA,e3.ONE_MINUS_SRC_ALPHA,e3.ONE,e3.ONE_MINUS_SRC_ALPHA);break;case 2:e3.blendFuncSeparate(e3.SRC_ALPHA,e3.ONE,e3.ONE,e3.ONE);break;case 3:C(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:C(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:C(`WebGLState: Invalid blending: `,t3)}b2=null,x2=null,w2=null,T2=null,E2.set(0,0,0),D2=0,v2=t3,O2=u3}}else a3||=n3,o3||=r2,s3||=i3,(n3!==y2||a3!==S2)&&(e3.blendEquationSeparate(z2[n3],z2[a3]),y2=n3,S2=a3),(r2!==b2||i3!==x2||o3!==w2||s3!==T2)&&(e3.blendFuncSeparate(fe2[r2],fe2[i3],fe2[o3],fe2[s3]),b2=r2,x2=i3,w2=o3,T2=s3),(c3.equals(E2)===false||l3!==D2)&&(e3.blendColor(c3.r,c3.g,c3.b,l3),E2.copy(c3),D2=l3),v2=t3,O2=false}function me2(t3,n3){t3.side===2?R2(e3.CULL_FACE):ce2(e3.CULL_FACE);let r2=t3.side===1;n3&&(r2=!r2),he2(r2),t3.blending===1&&t3.transparent===false?pe2(0):pe2(t3.blending,t3.blendEquation,t3.blendSrc,t3.blendDst,t3.blendEquationAlpha,t3.blendSrcAlpha,t3.blendDstAlpha,t3.blendColor,t3.blendAlpha,t3.premultipliedAlpha),s2.setFunc(t3.depthFunc),s2.setTest(t3.depthTest),s2.setMask(t3.depthWrite),o2.setMask(t3.colorWrite);let i3=t3.stencilWrite;c2.setTest(i3),i3&&(c2.setMask(t3.stencilWriteMask),c2.setFunc(t3.stencilFunc,t3.stencilRef,t3.stencilFuncMask),c2.setOp(t3.stencilFail,t3.stencilZFail,t3.stencilZPass)),ve2(t3.polygonOffset,t3.polygonOffsetFactor,t3.polygonOffsetUnits),t3.alphaToCoverage===true?ce2(e3.SAMPLE_ALPHA_TO_COVERAGE):R2(e3.SAMPLE_ALPHA_TO_COVERAGE)}function he2(t3){ee2!==t3&&(t3?e3.frontFace(e3.CW):e3.frontFace(e3.CCW),ee2=t3)}function ge2(t3){t3===0?R2(e3.CULL_FACE):(ce2(e3.CULL_FACE),t3!==te2&&(t3===1?e3.cullFace(e3.BACK):t3===2?e3.cullFace(e3.FRONT):e3.cullFace(e3.FRONT_AND_BACK))),te2=t3}function _e2(t3){t3!==k2&&(re2&&e3.lineWidth(t3),k2=t3)}function ve2(t3,n3,r2){t3?(ce2(e3.POLYGON_OFFSET_FILL),(ne2!==n3||A2!==r2)&&(ne2=n3,A2=r2,s2.getReversed()&&(n3=-n3,r2=-r2),e3.polygonOffset(n3,r2))):R2(e3.POLYGON_OFFSET_FILL)}function ye2(t3){t3?ce2(e3.SCISSOR_TEST):R2(e3.SCISSOR_TEST)}function be2(t3){t3===void 0&&(t3=e3.TEXTURE0+j2-1),oe2!==t3&&(e3.activeTexture(t3),oe2=t3)}function xe2(t3,n3,r2){r2===void 0&&(r2=oe2===null?e3.TEXTURE0+j2-1:oe2);let i3=M2[r2];i3===void 0&&(i3={type:void 0,texture:void 0},M2[r2]=i3),(i3.type!==t3||i3.texture!==n3)&&(oe2!==r2&&(e3.activeTexture(r2),oe2=r2),e3.bindTexture(t3,n3||se2[t3]),i3.type=t3,i3.texture=n3)}function Se2(){let t3=M2[oe2];t3!==void 0&&t3.type!==void 0&&(e3.bindTexture(t3.type,null),t3.type=void 0,t3.texture=void 0)}function Ce2(){try{e3.compressedTexImage2D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Te2(){try{e3.compressedTexImage3D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Ee2(){try{e3.texSubImage2D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function De2(){try{e3.texSubImage3D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Oe2(){try{e3.compressedTexSubImage2D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function ke2(){try{e3.compressedTexSubImage3D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Ae2(){try{e3.texStorage2D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function je2(){try{e3.texStorage3D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Me2(){try{e3.texImage2D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Ne2(){try{e3.texImage3D(...arguments)}catch(e4){C(`WebGLState:`,e4)}}function Pe2(t3){return f2[t3]===void 0?e3.getParameter(t3):f2[t3]}function Fe2(t3,n3){f2[t3]!==n3&&(e3.pixelStorei(t3,n3),f2[t3]=n3)}function Ie2(t3){F2.equals(t3)===false&&(e3.scissor(t3.x,t3.y,t3.z,t3.w),F2.copy(t3))}function B2(t3){I2.equals(t3)===false&&(e3.viewport(t3.x,t3.y,t3.z,t3.w),I2.copy(t3))}function Le2(t3,n3){let r2=u2.get(n3);r2===void 0&&(r2=new WeakMap,u2.set(n3,r2));let i3=r2.get(t3);i3===void 0&&(i3=e3.getUniformBlockIndex(n3,t3.name),e3.uniformBlockBinding(n3,i3,i3),r2.set(t3,i3))}function Re2(t3,n3,r2){let i3=u2.get(n3).get(t3);l2[i3]!==r2&&(e3.bindBufferBase(e3.UNIFORM_BUFFER,i3,r2),l2[i3]=r2)}function ze2(){e3.disable(e3.BLEND),e3.disable(e3.CULL_FACE),e3.disable(e3.DEPTH_TEST),e3.disable(e3.POLYGON_OFFSET_FILL),e3.disable(e3.SCISSOR_TEST),e3.disable(e3.STENCIL_TEST),e3.disable(e3.SAMPLE_ALPHA_TO_COVERAGE),e3.blendEquation(e3.FUNC_ADD),e3.blendFunc(e3.ONE,e3.ZERO),e3.blendFuncSeparate(e3.ONE,e3.ZERO,e3.ONE,e3.ZERO),e3.blendColor(0,0,0,0),e3.colorMask(true,true,true,true),e3.clearColor(0,0,0,0),e3.depthMask(true),e3.depthFunc(e3.LESS),s2.setReversed(false),e3.clearDepth(1),e3.stencilMask(4294967295),e3.stencilFunc(e3.ALWAYS,0,4294967295),e3.stencilOp(e3.KEEP,e3.KEEP,e3.KEEP),e3.clearStencil(0),e3.cullFace(e3.BACK),e3.frontFace(e3.CCW),e3.polygonOffset(0,0),e3.activeTexture(e3.TEXTURE0),e3.bindFramebuffer(e3.FRAMEBUFFER,null),e3.bindFramebuffer(e3.DRAW_FRAMEBUFFER,null),e3.bindFramebuffer(e3.READ_FRAMEBUFFER,null),e3.useProgram(null),e3.lineWidth(1),e3.scissor(0,0,e3.canvas.width,e3.canvas.height),e3.viewport(0,0,e3.canvas.width,e3.canvas.height),e3.pixelStorei(e3.PACK_ALIGNMENT,4),e3.pixelStorei(e3.UNPACK_ALIGNMENT,4),e3.pixelStorei(e3.UNPACK_FLIP_Y_WEBGL,false),e3.pixelStorei(e3.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false),e3.pixelStorei(e3.UNPACK_COLORSPACE_CONVERSION_WEBGL,e3.BROWSER_DEFAULT_WEBGL),e3.pixelStorei(e3.PACK_ROW_LENGTH,0),e3.pixelStorei(e3.PACK_SKIP_PIXELS,0),e3.pixelStorei(e3.PACK_SKIP_ROWS,0),e3.pixelStorei(e3.UNPACK_ROW_LENGTH,0),e3.pixelStorei(e3.UNPACK_IMAGE_HEIGHT,0),e3.pixelStorei(e3.UNPACK_SKIP_PIXELS,0),e3.pixelStorei(e3.UNPACK_SKIP_ROWS,0),e3.pixelStorei(e3.UNPACK_SKIP_IMAGES,0),d2={},f2={},oe2=null,M2={},p2={},l2={},m2=new WeakMap,h2=[],g2=null,_2=false,v2=null,y2=null,b2=null,x2=null,S2=null,w2=null,T2=null,E2=new H(0,0,0),D2=0,O2=false,ee2=null,te2=null,k2=null,ne2=null,A2=null,F2.set(0,0,e3.canvas.width,e3.canvas.height),I2.set(0,0,e3.canvas.width,e3.canvas.height),o2.reset(),s2.reset(),c2.reset()}return{buffers:{color:o2,depth:s2,stencil:c2},enable:ce2,disable:R2,bindFramebuffer:le2,drawBuffers:ue2,useProgram:de2,setBlending:pe2,setMaterial:me2,setFlipSided:he2,setCullFace:ge2,setLineWidth:_e2,setPolygonOffset:ve2,setScissorTest:ye2,activeTexture:be2,bindTexture:xe2,unbindTexture:Se2,compressedTexImage2D:Ce2,compressedTexImage3D:Te2,texImage2D:Me2,texImage3D:Ne2,pixelStorei:Fe2,getParameter:Pe2,updateUBOMapping:Le2,uniformBlockBinding:Re2,texStorage2D:Ae2,texStorage3D:je2,texSubImage2D:Ee2,texSubImage3D:De2,compressedTexSubImage2D:Oe2,compressedTexSubImage3D:ke2,scissor:Ie2,viewport:B2,reset:ze2}}function ai(e3,n2,r2,i2,a2,s2,c2){let l2=n2.has(`WEBGL_multisampled_render_to_texture`)?n2.get(`WEBGL_multisampled_render_to_texture`):null,u2=typeof navigator>`u`?false:/OculusBrowser/g.test(navigator.userAgent),d2=new ee,f2=new WeakMap,m2=new Set,g2,_2=new WeakMap,y2=new Set,b2=new FinalizationRegistry(e4=>y2.delete(e4)),x2=false;try{x2=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S2(e4,t2){return x2?new OffscreenCanvas(e4,t2):v(`canvas`)}function w2(e4,t2,n3){let r3=1,i3=De2(e4);if((i3.width>n3||i3.height>n3)&&(r3=n3/Math.max(i3.width,i3.height)),r3<1){if(typeof HTMLImageElement<`u`&&e4 instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e4 instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e4 instanceof ImageBitmap||typeof VideoFrame<`u`&&e4 instanceof VideoFrame){let n4=Math.floor(r3*i3.width),a3=Math.floor(r3*i3.height);g2===void 0&&(g2=S2(n4,a3));let o2=t2?S2(n4,a3):g2;return o2.width=n4,o2.height=a3,o2.getContext(`2d`).drawImage(e4,0,0,n4,a3),L(`WebGLRenderer: Texture has been resized from (`+i3.width+`x`+i3.height+`) to (`+n4+`x`+a3+`).`),o2}return`data`in e4&&L(`WebGLRenderer: Image in DataTexture is too big (`+i3.width+`x`+i3.height+`).`),e4}return e4}function T2(e4){return e4.generateMipmaps}function E2(t2){e3.generateMipmap(t2)}function D2(t2){return t2.isWebGLCubeRenderTarget?e3.TEXTURE_CUBE_MAP:t2.isWebGL3DRenderTarget?e3.TEXTURE_3D:t2.isWebGLArrayRenderTarget||t2.isCompressedArrayTexture?e3.TEXTURE_2D_ARRAY:e3.TEXTURE_2D}function O2(t2,r3,i3,a3,o2,s3=false){if(t2!==null){if(e3[t2]!==void 0)return e3[t2];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t2+`'`)}let c3;a3&&(c3=n2.get(`EXT_texture_norm16`),c3||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l3=r3;if(r3===e3.RED&&(i3===e3.FLOAT&&(l3=e3.R32F),i3===e3.HALF_FLOAT&&(l3=e3.R16F),i3===e3.UNSIGNED_BYTE&&(l3=e3.R8),i3===e3.UNSIGNED_SHORT&&c3&&(l3=c3.R16_EXT),i3===e3.SHORT&&c3&&(l3=c3.R16_SNORM_EXT)),r3===e3.RED_INTEGER&&(i3===e3.UNSIGNED_BYTE&&(l3=e3.R8UI),i3===e3.UNSIGNED_SHORT&&(l3=e3.R16UI),i3===e3.UNSIGNED_INT&&(l3=e3.R32UI),i3===e3.BYTE&&(l3=e3.R8I),i3===e3.SHORT&&(l3=e3.R16I),i3===e3.INT&&(l3=e3.R32I)),r3===e3.RG&&(i3===e3.FLOAT&&(l3=e3.RG32F),i3===e3.HALF_FLOAT&&(l3=e3.RG16F),i3===e3.UNSIGNED_BYTE&&(l3=e3.RG8),i3===e3.UNSIGNED_SHORT&&c3&&(l3=c3.RG16_EXT),i3===e3.SHORT&&c3&&(l3=c3.RG16_SNORM_EXT)),r3===e3.RG_INTEGER&&(i3===e3.UNSIGNED_BYTE&&(l3=e3.RG8UI),i3===e3.UNSIGNED_SHORT&&(l3=e3.RG16UI),i3===e3.UNSIGNED_INT&&(l3=e3.RG32UI),i3===e3.BYTE&&(l3=e3.RG8I),i3===e3.SHORT&&(l3=e3.RG16I),i3===e3.INT&&(l3=e3.RG32I)),r3===e3.RGB_INTEGER&&(i3===e3.UNSIGNED_BYTE&&(l3=e3.RGB8UI),i3===e3.UNSIGNED_SHORT&&(l3=e3.RGB16UI),i3===e3.UNSIGNED_INT&&(l3=e3.RGB32UI),i3===e3.BYTE&&(l3=e3.RGB8I),i3===e3.SHORT&&(l3=e3.RGB16I),i3===e3.INT&&(l3=e3.RGB32I)),r3===e3.RGBA_INTEGER&&(i3===e3.UNSIGNED_BYTE&&(l3=e3.RGBA8UI),i3===e3.UNSIGNED_SHORT&&(l3=e3.RGBA16UI),i3===e3.UNSIGNED_INT&&(l3=e3.RGBA32UI),i3===e3.BYTE&&(l3=e3.RGBA8I),i3===e3.SHORT&&(l3=e3.RGBA16I),i3===e3.INT&&(l3=e3.RGBA32I)),r3===e3.RGB&&(i3===e3.UNSIGNED_SHORT&&c3&&(l3=c3.RGB16_EXT),i3===e3.SHORT&&c3&&(l3=c3.RGB16_SNORM_EXT),i3===e3.UNSIGNED_INT_5_9_9_9_REV&&(l3=e3.RGB9_E5),i3===e3.UNSIGNED_INT_10F_11F_11F_REV&&(l3=e3.R11F_G11F_B10F)),r3===e3.RGBA){let t3=s3?p:Re.getTransfer(o2);i3===e3.FLOAT&&(l3=e3.RGBA32F),i3===e3.HALF_FLOAT&&(l3=e3.RGBA16F),i3===e3.UNSIGNED_BYTE&&(l3=t3===`srgb`?e3.SRGB8_ALPHA8:e3.RGBA8),i3===e3.UNSIGNED_SHORT&&c3&&(l3=c3.RGBA16_EXT),i3===e3.SHORT&&c3&&(l3=c3.RGBA16_SNORM_EXT),i3===e3.UNSIGNED_SHORT_4_4_4_4&&(l3=e3.RGBA4),i3===e3.UNSIGNED_SHORT_5_5_5_1&&(l3=e3.RGB5_A1)}return(l3===e3.R16F||l3===e3.R32F||l3===e3.RG16F||l3===e3.RG32F||l3===e3.RGBA16F||l3===e3.RGBA32F)&&n2.get(`EXT_color_buffer_float`),l3}function te2(t2,n3){let r3;return t2?n3===null||n3===1014||n3===1020?r3=e3.DEPTH24_STENCIL8:n3===1015?r3=e3.DEPTH32F_STENCIL8:n3===1012&&(r3=e3.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n3===null||n3===1014||n3===1020?r3=e3.DEPTH_COMPONENT24:n3===1015?r3=e3.DEPTH_COMPONENT32F:n3===1012&&(r3=e3.DEPTH_COMPONENT16),r3}function k2(e4,t2){return T2(e4)===true||e4.isFramebufferTexture&&e4.minFilter!==1003&&e4.minFilter!==1006?Math.log2(Math.max(t2.width,t2.height))+1:e4.mipmaps.length>0?e4.mipmaps.length:e4.isCompressedTexture&&Array.isArray(e4.image)?t2.mipmaps.length:1}function ne2(e4){let t2=new WeakRef(e4);i2.get(e4).__ref=t2,y2.add(t2),b2.register(e4,t2,t2)}function A2(e4){let t2=i2.get(e4).__ref;t2!==void 0&&(y2.delete(t2),b2.unregister(t2))}function j2(e4){ie2(e4.target)}function re2(e4){ae2(e4.target)}function ie2(e4){e4.removeEventListener(`dispose`,j2),A2(e4),oe2(e4),e4.isVideoTexture&&f2.delete(e4),e4.isHTMLTexture&&m2.delete(e4)}function ae2(e4){e4.removeEventListener(`dispose`,re2),A2(e4),F2(e4)}function oe2(e4){let t2=i2.get(e4);if(t2.__webglInit===void 0)return;let n3=e4.source,r3=_2.get(n3);if(r3){let i3=r3[t2.__cacheKey];i3.usedTimes--,i3.usedTimes===0&&N2(e4),Object.keys(r3).length===0&&_2.delete(n3)}i2.remove(e4)}function N2(t2){let n3=i2.get(t2);e3.deleteTexture(n3.__webglTexture);let r3=t2.source,a3=_2.get(r3);delete a3[n3.__cacheKey],c2.memory.textures--}function F2(t2){let n3=i2.get(t2);n3.__depthDisposeCallback&&n3.__depthDisposeCallback();let r3=t2.depthTexture;if(r3&&r3.renderTarget===t2&&ie2(r3),t2.isWebGLCubeRenderTarget)for(let t3=0;t3<6;t3++){if(Array.isArray(n3.__webglFramebuffer[t3]))for(let r4=0;r4<n3.__webglFramebuffer[t3].length;r4++)e3.deleteFramebuffer(n3.__webglFramebuffer[t3][r4]);else e3.deleteFramebuffer(n3.__webglFramebuffer[t3]);n3.__webglDepthbuffer&&e3.deleteRenderbuffer(n3.__webglDepthbuffer[t3])}else{if(Array.isArray(n3.__webglFramebuffer))for(let t3=0;t3<n3.__webglFramebuffer.length;t3++)e3.deleteFramebuffer(n3.__webglFramebuffer[t3]);else e3.deleteFramebuffer(n3.__webglFramebuffer);if(n3.__webglDepthbuffer&&e3.deleteRenderbuffer(n3.__webglDepthbuffer),n3.__webglMultisampledFramebuffer&&e3.deleteFramebuffer(n3.__webglMultisampledFramebuffer),n3.__webglColorRenderbuffer)for(let t3=0;t3<n3.__webglColorRenderbuffer.length;t3++)n3.__webglColorRenderbuffer[t3]&&e3.deleteRenderbuffer(n3.__webglColorRenderbuffer[t3]);n3.__webglDepthRenderbuffer&&e3.deleteRenderbuffer(n3.__webglDepthRenderbuffer)}let a3=t2.textures;for(let t3=0,n4=a3.length;t3<n4;t3++){let n5=i2.get(a3[t3]);n5.__webglTexture&&(e3.deleteTexture(n5.__webglTexture),c2.memory.textures--),i2.remove(a3[t3])}i2.remove(t2)}let I2=0;function se2(e4){let t2=[];return t2.push(e4.wrapS),t2.push(e4.wrapT),t2.push(e4.wrapR||0),t2.push(e4.magFilter),t2.push(e4.minFilter),t2.push(e4.anisotropy),t2.push(e4.internalFormat),t2.push(e4.format),t2.push(e4.type),t2.push(e4.generateMipmaps),t2.push(e4.mipmapsAutoUpdate),t2.push(e4.premultiplyAlpha),t2.push(e4.flipY),t2.push(e4.unpackAlignment),t2.push(e4.colorSpace),t2.join()}function ce2(t2,n3){let a3=i2.get(t2);if(t2.isVideoTexture&&we2(t2),t2.isRenderTargetTexture===false&&t2.isExternalTexture!==true&&t2.version>0&&a3.__version!==t2.version){let e4=t2.image;if(e4===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e4.complete===false)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he2(a3,t2,n3);return}}else t2.isExternalTexture&&(a3.__webglTexture=t2.sourceTexture?t2.sourceTexture:null);r2.bindTexture(e3.TEXTURE_2D,a3.__webglTexture,e3.TEXTURE0+n3)}function R2(t2,n3){let a3=i2.get(t2);t2.version>0&&a3.__version!==t2.version?ge2(a3,t2,n3):r2.bindTexture(e3.TEXTURE_CUBE_MAP,a3.__webglTexture,e3.TEXTURE0+n3)}let le2={[t]:e3.REPEAT,[Ee]:e3.CLAMP_TO_EDGE,[Ye]:e3.MIRRORED_REPEAT},ue2={[V]:e3.NEAREST,[Ne]:e3.NEAREST_MIPMAP_NEAREST,[G]:e3.NEAREST_MIPMAP_LINEAR,[P]:e3.LINEAR,[M]:e3.LINEAR_MIPMAP_NEAREST,[h]:e3.LINEAR_MIPMAP_LINEAR},de2={512:e3.NEVER,519:e3.ALWAYS,513:e3.LESS,515:e3.LEQUAL,514:e3.EQUAL,518:e3.GEQUAL,516:e3.GREATER,517:e3.NOTEQUAL};function z2(t2,r3){if(r3.type===1015&&n2.has(`OES_texture_float_linear`)===false&&(r3.magFilter===1006||r3.magFilter===1007||r3.magFilter===1005||r3.magFilter===1008||r3.minFilter===1006||r3.minFilter===1007||r3.minFilter===1005||r3.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e3.texParameteri(t2,e3.TEXTURE_WRAP_S,le2[r3.wrapS]),e3.texParameteri(t2,e3.TEXTURE_WRAP_T,le2[r3.wrapT]),(t2===e3.TEXTURE_3D||t2===e3.TEXTURE_2D_ARRAY)&&e3.texParameteri(t2,e3.TEXTURE_WRAP_R,le2[r3.wrapR]),e3.texParameteri(t2,e3.TEXTURE_MAG_FILTER,ue2[r3.magFilter]),e3.texParameteri(t2,e3.TEXTURE_MIN_FILTER,ue2[r3.minFilter]),r3.compareFunction&&(e3.texParameteri(t2,e3.TEXTURE_COMPARE_MODE,e3.COMPARE_REF_TO_TEXTURE),e3.texParameteri(t2,e3.TEXTURE_COMPARE_FUNC,de2[r3.compareFunction])),n2.has(`EXT_texture_filter_anisotropic`)===true){if(r3.magFilter===1003||r3.minFilter!==1005&&r3.minFilter!==1008||r3.type===1015&&n2.has(`OES_texture_float_linear`)===false)return;if(r3.anisotropy>1||i2.get(r3).__currentAnisotropy){let o2=n2.get(`EXT_texture_filter_anisotropic`);e3.texParameterf(t2,o2.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r3.anisotropy,a2.getMaxAnisotropy())),i2.get(r3).__currentAnisotropy=r3.anisotropy}}}function fe2(t2,n3){let r3=false;t2.__webglInit===void 0&&(t2.__webglInit=true,n3.addEventListener(`dispose`,j2),ne2(n3));let i3=n3.source,a3=_2.get(i3);a3===void 0&&(a3={},_2.set(i3,a3));let o2=se2(n3);if(o2!==t2.__cacheKey){a3[o2]===void 0&&(a3[o2]={texture:e3.createTexture(),usedTimes:0},c2.memory.textures++,r3=true),a3[o2].usedTimes++;let i4=a3[t2.__cacheKey];i4!==void 0&&(a3[t2.__cacheKey].usedTimes--,i4.usedTimes===0&&N2(n3)),t2.__cacheKey=o2,t2.__webglTexture=a3[o2].texture}return r3}function pe2(e4,t2,n3){return Math.floor(Math.floor(e4/n3)/t2)}function me2(t2,n3,i3,a3){let o2=t2.updateRanges;if(o2.length===0)r2.texSubImage2D(e3.TEXTURE_2D,0,0,0,n3.width,n3.height,i3,a3,n3.data);else{o2.sort((e4,t3)=>e4.start-t3.start);let s3=0;for(let e4=1;e4<o2.length;e4++){let t3=o2[s3],r3=o2[e4],i4=t3.start+t3.count,a4=pe2(r3.start,n3.width,4),c4=pe2(t3.start,n3.width,4);r3.start<=i4+1&&a4===c4&&pe2(r3.start+r3.count-1,n3.width,4)===a4?t3.count=Math.max(t3.count,r3.start+r3.count-t3.start):(++s3,o2[s3]=r3)}o2.length=s3+1;let c3=r2.getParameter(e3.UNPACK_ROW_LENGTH),l3=r2.getParameter(e3.UNPACK_SKIP_PIXELS),u3=r2.getParameter(e3.UNPACK_SKIP_ROWS);r2.pixelStorei(e3.UNPACK_ROW_LENGTH,n3.width);for(let t3=0,s4=o2.length;t3<s4;t3++){let s5=o2[t3],c4=Math.floor(s5.start/4),l4=Math.ceil(s5.count/4),u4=c4%n3.width,d3=Math.floor(c4/n3.width),f3=l4;r2.pixelStorei(e3.UNPACK_SKIP_PIXELS,u4),r2.pixelStorei(e3.UNPACK_SKIP_ROWS,d3),r2.texSubImage2D(e3.TEXTURE_2D,0,u4,d3,f3,1,i3,a3,n3.data)}t2.clearUpdateRanges(),r2.pixelStorei(e3.UNPACK_ROW_LENGTH,c3),r2.pixelStorei(e3.UNPACK_SKIP_PIXELS,l3),r2.pixelStorei(e3.UNPACK_SKIP_ROWS,u3)}}function he2(t2,n3,c3){let l3=e3.TEXTURE_2D;(n3.isDataArrayTexture||n3.isCompressedArrayTexture)&&(l3=e3.TEXTURE_2D_ARRAY),n3.isData3DTexture&&(l3=e3.TEXTURE_3D);let u3=fe2(t2,n3),d3=n3.source;r2.bindTexture(l3,t2.__webglTexture,e3.TEXTURE0+c3);let f3=i2.get(d3);if(d3.version!==f3.__version||u3===true){if(r2.activeTexture(e3.TEXTURE0+c3),!(typeof ImageBitmap<`u`&&n3.image instanceof ImageBitmap)){let t4=Re.getPrimaries(Re.workingColorSpace),i4=n3.colorSpace===``?null:Re.getPrimaries(n3.colorSpace),a3=n3.colorSpace===``||t4===i4?e3.NONE:e3.BROWSER_DEFAULT_WEBGL;r2.pixelStorei(e3.UNPACK_FLIP_Y_WEBGL,n3.flipY),r2.pixelStorei(e3.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n3.premultiplyAlpha),r2.pixelStorei(e3.UNPACK_COLORSPACE_CONVERSION_WEBGL,a3)}r2.pixelStorei(e3.UNPACK_ALIGNMENT,n3.unpackAlignment);let t3=w2(n3.image,false,a2.maxTextureSize);t3=Te2(n3,t3);let i3=s2.convert(n3.format,n3.colorSpace),p2=s2.convert(n3.type),h2=O2(n3.internalFormat,i3,p2,n3.normalized,n3.colorSpace,n3.isVideoTexture);z2(l3,n3);let g3,_3=n3.mipmaps,v2=n3.isVideoTexture!==true,y3=f3.__version===void 0||u3===true,b3=d3.dataReady,x3=k2(n3,t3);if(n3.isDepthTexture)h2=te2(n3.format===o,n3.type),y3&&(v2?r2.texStorage2D(e3.TEXTURE_2D,1,h2,t3.width,t3.height):r2.texImage2D(e3.TEXTURE_2D,0,h2,t3.width,t3.height,0,i3,p2,null));else if(n3.isDataTexture){if(_3.length>0){v2&&y3&&r2.texStorage2D(e3.TEXTURE_2D,x3,h2,_3[0].width,_3[0].height);for(let t4=0,n4=_3.length;t4<n4;t4++)g3=_3[t4],v2?b3&&r2.texSubImage2D(e3.TEXTURE_2D,t4,0,0,g3.width,g3.height,i3,p2,g3.data):r2.texImage2D(e3.TEXTURE_2D,t4,h2,g3.width,g3.height,0,i3,p2,g3.data);n3.generateMipmaps=false}else v2?(y3&&r2.texStorage2D(e3.TEXTURE_2D,x3,h2,t3.width,t3.height),b3&&me2(n3,t3,i3,p2)):r2.texImage2D(e3.TEXTURE_2D,0,h2,t3.width,t3.height,0,i3,p2,t3.data)}else if(n3.isCompressedTexture){if(n3.isCompressedArrayTexture){v2&&y3&&r2.texStorage3D(e3.TEXTURE_2D_ARRAY,x3,h2,_3[0].width,_3[0].height,t3.depth);for(let a3=0,o2=_3.length;a3<o2;a3++)if(g3=_3[a3],n3.format!==1023){if(i3!==null){if(v2){if(b3){if(n3.layerUpdates.size>0){let t4=st(g3.width,g3.height,n3.format,n3.type);for(let o3 of n3.layerUpdates){let n4=g3.data.subarray(o3*t4/g3.data.BYTES_PER_ELEMENT,(o3+1)*t4/g3.data.BYTES_PER_ELEMENT);r2.compressedTexSubImage3D(e3.TEXTURE_2D_ARRAY,a3,0,0,o3,g3.width,g3.height,1,i3,n4)}}else r2.compressedTexSubImage3D(e3.TEXTURE_2D_ARRAY,a3,0,0,0,g3.width,g3.height,t3.depth,i3,g3.data)}}else r2.compressedTexImage3D(e3.TEXTURE_2D_ARRAY,a3,h2,g3.width,g3.height,t3.depth,0,g3.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v2?b3&&r2.texSubImage3D(e3.TEXTURE_2D_ARRAY,a3,0,0,0,g3.width,g3.height,t3.depth,i3,p2,g3.data):r2.texImage3D(e3.TEXTURE_2D_ARRAY,a3,h2,g3.width,g3.height,t3.depth,0,i3,p2,g3.data);n3.layerUpdates.size>0&&n3.clearLayerUpdates()}else{v2&&y3&&r2.texStorage2D(e3.TEXTURE_2D,x3,h2,_3[0].width,_3[0].height);for(let t4=0,a3=_3.length;t4<a3;t4++)g3=_3[t4],n3.format===1023?v2?b3&&r2.texSubImage2D(e3.TEXTURE_2D,t4,0,0,g3.width,g3.height,i3,p2,g3.data):r2.texImage2D(e3.TEXTURE_2D,t4,h2,g3.width,g3.height,0,i3,p2,g3.data):i3===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v2?b3&&r2.compressedTexSubImage2D(e3.TEXTURE_2D,t4,0,0,g3.width,g3.height,i3,g3.data):r2.compressedTexImage2D(e3.TEXTURE_2D,t4,h2,g3.width,g3.height,0,g3.data)}}else if(n3.isDataArrayTexture){if(v2){if(y3&&r2.texStorage3D(e3.TEXTURE_2D_ARRAY,x3,h2,t3.width,t3.height,t3.depth),b3){if(n3.layerUpdates.size>0){let a3=st(t3.width,t3.height,n3.format,n3.type);for(let o2 of n3.layerUpdates){let n4=t3.data.subarray(o2*a3/t3.data.BYTES_PER_ELEMENT,(o2+1)*a3/t3.data.BYTES_PER_ELEMENT);r2.texSubImage3D(e3.TEXTURE_2D_ARRAY,0,0,0,o2,t3.width,t3.height,1,i3,p2,n4)}n3.clearLayerUpdates()}else r2.texSubImage3D(e3.TEXTURE_2D_ARRAY,0,0,0,0,t3.width,t3.height,t3.depth,i3,p2,t3.data)}}else r2.texImage3D(e3.TEXTURE_2D_ARRAY,0,h2,t3.width,t3.height,t3.depth,0,i3,p2,t3.data)}else if(n3.isData3DTexture)v2?(y3&&r2.texStorage3D(e3.TEXTURE_3D,x3,h2,t3.width,t3.height,t3.depth),b3&&r2.texSubImage3D(e3.TEXTURE_3D,0,0,0,0,t3.width,t3.height,t3.depth,i3,p2,t3.data)):r2.texImage3D(e3.TEXTURE_3D,0,h2,t3.width,t3.height,t3.depth,0,i3,p2,t3.data);else if(n3.isFramebufferTexture){if(y3){if(v2)r2.texStorage2D(e3.TEXTURE_2D,x3,h2,t3.width,t3.height);else{let n4=t3.width,a3=t3.height;for(let t4=0;t4<x3;t4++)r2.texImage2D(e3.TEXTURE_2D,t4,h2,n4,a3,0,i3,p2,null),n4>>=1,a3>>=1}}}else if(n3.isHTMLTexture){if(`texElementImage2D`in e3){let r3=e3.canvas;if(r3.hasAttribute(`layoutsubtree`)||r3.setAttribute(`layoutsubtree`,`true`),t3.parentNode!==r3){r3.appendChild(t3),m2.add(n3),r3.onpaint=e4=>{let t4=e4.changedElements;for(let e5 of m2)t4.includes(e5.image)&&(e5.needsUpdate=true)},r3.requestPaint();return}if(e3.texElementImage2D.length===3)e3.texElementImage2D(e3.TEXTURE_2D,e3.RGBA8,t3);else{let n4=e3.RGBA,r4=e3.RGBA,i4=e3.UNSIGNED_BYTE;e3.texElementImage2D(e3.TEXTURE_2D,0,n4,r4,i4,t3)}e3.texParameteri(e3.TEXTURE_2D,e3.TEXTURE_MIN_FILTER,e3.LINEAR),e3.texParameteri(e3.TEXTURE_2D,e3.TEXTURE_WRAP_S,e3.CLAMP_TO_EDGE),e3.texParameteri(e3.TEXTURE_2D,e3.TEXTURE_WRAP_T,e3.CLAMP_TO_EDGE)}}else if(_3.length>0){if(v2&&y3){let t4=De2(_3[0]);r2.texStorage2D(e3.TEXTURE_2D,x3,h2,t4.width,t4.height)}for(let t4=0,n4=_3.length;t4<n4;t4++)g3=_3[t4],v2?b3&&r2.texSubImage2D(e3.TEXTURE_2D,t4,0,0,i3,p2,g3):r2.texImage2D(e3.TEXTURE_2D,t4,h2,i3,p2,g3);n3.generateMipmaps=false}else if(v2){if(y3){let n4=De2(t3);r2.texStorage2D(e3.TEXTURE_2D,x3,h2,n4.width,n4.height)}b3&&r2.texSubImage2D(e3.TEXTURE_2D,0,0,0,i3,p2,t3)}else r2.texImage2D(e3.TEXTURE_2D,0,h2,i3,p2,t3);T2(n3)&&n3.mipmapsAutoUpdate===true&&E2(l3),f3.__version=d3.version,n3.onUpdate&&n3.onUpdate(n3)}t2.__version=n3.version}function ge2(t2,n3,c3){if(n3.image.length!==6)return;let l3=fe2(t2,n3),u3=n3.source;r2.bindTexture(e3.TEXTURE_CUBE_MAP,t2.__webglTexture,e3.TEXTURE0+c3);let d3=i2.get(u3);if(u3.version!==d3.__version||l3===true){r2.activeTexture(e3.TEXTURE0+c3);let t3=Re.getPrimaries(Re.workingColorSpace),i3=n3.colorSpace===``?null:Re.getPrimaries(n3.colorSpace),f3=n3.colorSpace===``||t3===i3?e3.NONE:e3.BROWSER_DEFAULT_WEBGL;r2.pixelStorei(e3.UNPACK_FLIP_Y_WEBGL,n3.flipY),r2.pixelStorei(e3.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n3.premultiplyAlpha),r2.pixelStorei(e3.UNPACK_ALIGNMENT,n3.unpackAlignment),r2.pixelStorei(e3.UNPACK_COLORSPACE_CONVERSION_WEBGL,f3);let p2=n3.isCompressedTexture||n3.image[0].isCompressedTexture,m3=n3.image[0]&&n3.image[0].isDataTexture,h2=[];for(let e4=0;e4<6;e4++)!p2&&!m3?h2[e4]=w2(n3.image[e4],true,a2.maxCubemapSize):h2[e4]=m3?n3.image[e4].image:n3.image[e4],h2[e4]=Te2(n3,h2[e4]);let g3=h2[0],_3=s2.convert(n3.format,n3.colorSpace),v2=s2.convert(n3.type),y3=O2(n3.internalFormat,_3,v2,n3.normalized,n3.colorSpace),b3=n3.isVideoTexture!==true,x3=d3.__version===void 0||l3===true,S3=u3.dataReady,C2=k2(n3,g3);z2(e3.TEXTURE_CUBE_MAP,n3);let D3;if(n3.isDepthTexture){if(y3=te2(n3.format===o,n3.type),x3){if(b3)r2.texStorage2D(e3.TEXTURE_CUBE_MAP,1,y3,g3.width,g3.height);else for(let t4=0;t4<6;t4++)r2.texImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,0,y3,g3.width,g3.height,0,_3,v2,null)}}else if(p2){b3&&x3&&r2.texStorage2D(e3.TEXTURE_CUBE_MAP,C2,y3,g3.width,g3.height);for(let t4=0;t4<6;t4++){D3=h2[t4].mipmaps;for(let i4=0;i4<D3.length;i4++){let a3=D3[i4];n3.format===1023?b3?S3&&r2.texSubImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,i4,0,0,a3.width,a3.height,_3,v2,a3.data):r2.texImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,i4,y3,a3.width,a3.height,0,_3,v2,a3.data):_3===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b3?S3&&r2.compressedTexSubImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,i4,0,0,a3.width,a3.height,_3,a3.data):r2.compressedTexImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,i4,y3,a3.width,a3.height,0,a3.data)}}}else{if(D3=n3.mipmaps,b3&&x3){D3.length>0&&C2++;let t4=De2(h2[0]);r2.texStorage2D(e3.TEXTURE_CUBE_MAP,C2,y3,t4.width,t4.height)}for(let t4=0;t4<6;t4++)if(m3){b3?S3&&r2.texSubImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,0,0,0,h2[t4].width,h2[t4].height,_3,v2,h2[t4].data):r2.texImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,0,y3,h2[t4].width,h2[t4].height,0,_3,v2,h2[t4].data);for(let n4=0;n4<D3.length;n4++){let i4=D3[n4].image[t4].image;b3?S3&&r2.texSubImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,n4+1,0,0,i4.width,i4.height,_3,v2,i4.data):r2.texImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,n4+1,y3,i4.width,i4.height,0,_3,v2,i4.data)}}else{b3?S3&&r2.texSubImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,0,0,0,_3,v2,h2[t4]):r2.texImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,0,y3,_3,v2,h2[t4]);for(let n4=0;n4<D3.length;n4++){let i4=D3[n4];b3?S3&&r2.texSubImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,n4+1,0,0,_3,v2,i4.image[t4]):r2.texImage2D(e3.TEXTURE_CUBE_MAP_POSITIVE_X+t4,n4+1,y3,_3,v2,i4.image[t4])}}}T2(n3)&&n3.mipmapsAutoUpdate===true&&E2(e3.TEXTURE_CUBE_MAP),d3.__version=u3.version,n3.onUpdate&&n3.onUpdate(n3)}t2.__version=n3.version}function _e2(t2,n3,a3,o2,c3,u3){let d3=s2.convert(a3.format,a3.colorSpace),f3=s2.convert(a3.type),p2=O2(a3.internalFormat,d3,f3,a3.normalized,a3.colorSpace),m3=i2.get(n3),h2=i2.get(a3);if(h2.__renderTarget=n3,!m3.__hasExternalTextures){let t3=Math.max(1,n3.width>>u3),i3=Math.max(1,n3.height>>u3);c3===e3.TEXTURE_3D||c3===e3.TEXTURE_2D_ARRAY?r2.texImage3D(c3,u3,p2,t3,i3,n3.depth,0,d3,f3,null):r2.texImage2D(c3,u3,p2,t3,i3,0,d3,f3,null)}r2.bindFramebuffer(e3.FRAMEBUFFER,t2),Ce2(n3)?l2.framebufferTexture2DMultisampleEXT(e3.FRAMEBUFFER,o2,c3,h2.__webglTexture,0,Se2(n3)):(c3===e3.TEXTURE_2D||c3>=e3.TEXTURE_CUBE_MAP_POSITIVE_X&&c3<=e3.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e3.framebufferTexture2D(e3.FRAMEBUFFER,o2,c3,h2.__webglTexture,u3),r2.bindFramebuffer(e3.FRAMEBUFFER,null)}function ve2(t2,n3,r3){if(e3.bindRenderbuffer(e3.RENDERBUFFER,t2),n3.depthBuffer){let i3=n3.depthTexture,a3=i3&&i3.isDepthTexture?i3.type:null,o2=te2(n3.stencilBuffer,a3),s3=n3.stencilBuffer?e3.DEPTH_STENCIL_ATTACHMENT:e3.DEPTH_ATTACHMENT;Ce2(n3)?l2.renderbufferStorageMultisampleEXT(e3.RENDERBUFFER,Se2(n3),o2,n3.width,n3.height):r3?e3.renderbufferStorageMultisample(e3.RENDERBUFFER,Se2(n3),o2,n3.width,n3.height):e3.renderbufferStorage(e3.RENDERBUFFER,o2,n3.width,n3.height),e3.framebufferRenderbuffer(e3.FRAMEBUFFER,s3,e3.RENDERBUFFER,t2)}else{let t3=n3.textures;for(let i3=0;i3<t3.length;i3++){let a3=t3[i3],o2=s2.convert(a3.format,a3.colorSpace),c3=s2.convert(a3.type),u3=O2(a3.internalFormat,o2,c3,a3.normalized,a3.colorSpace);Ce2(n3)?l2.renderbufferStorageMultisampleEXT(e3.RENDERBUFFER,Se2(n3),u3,n3.width,n3.height):r3?e3.renderbufferStorageMultisample(e3.RENDERBUFFER,Se2(n3),u3,n3.width,n3.height):e3.renderbufferStorage(e3.RENDERBUFFER,u3,n3.width,n3.height)}}e3.bindRenderbuffer(e3.RENDERBUFFER,null)}function ye2(t2,n3,a3){let o2=n3.isWebGLCubeRenderTarget===true;if(r2.bindFramebuffer(e3.FRAMEBUFFER,t2),!(n3.depthTexture&&n3.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s3=i2.get(n3.depthTexture);s3.__renderTarget=n3;let c3=o2?n3.depthTexture.image[0]:n3.depthTexture.image;s3.__webglTexture&&c3.width===n3.width&&c3.height===n3.height||(c3.width=n3.width,c3.height=n3.height,n3.depthTexture.needsUpdate=true),o2?R2(n3.depthTexture,0):ce2(n3.depthTexture,0);let u3=s3.__webglTexture,d3=Se2(n3),f3=o2?e3.TEXTURE_CUBE_MAP_POSITIVE_X+a3:e3.TEXTURE_2D,p2=n3.depthTexture.format===1027?e3.DEPTH_STENCIL_ATTACHMENT:e3.DEPTH_ATTACHMENT;if(n3.depthTexture.format===1026)Ce2(n3)?l2.framebufferTexture2DMultisampleEXT(e3.FRAMEBUFFER,p2,f3,u3,0,d3):e3.framebufferTexture2D(e3.FRAMEBUFFER,p2,f3,u3,0);else if(n3.depthTexture.format===1027)Ce2(n3)?l2.framebufferTexture2DMultisampleEXT(e3.FRAMEBUFFER,p2,f3,u3,0,d3):e3.framebufferTexture2D(e3.FRAMEBUFFER,p2,f3,u3,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be2(t2){let n3=i2.get(t2),a3=t2.isWebGLCubeRenderTarget===true;if(n3.__boundDepthTexture!==t2.depthTexture){let e4=t2.depthTexture;if(n3.__depthDisposeCallback&&n3.__depthDisposeCallback(),e4){let t3=()=>{delete n3.__boundDepthTexture,delete n3.__depthDisposeCallback,e4.removeEventListener(`dispose`,t3)};e4.addEventListener(`dispose`,t3),n3.__depthDisposeCallback=t3}n3.__boundDepthTexture=e4}if(t2.depthTexture&&!n3.__autoAllocateDepthBuffer){if(a3)for(let e4=0;e4<6;e4++)ye2(n3.__webglFramebuffer[e4],t2,e4);else t2.texture.mipmaps.length>0?ye2(n3.__webglFramebuffer[0],t2,0):ye2(n3.__webglFramebuffer,t2,0)}else if(a3){n3.__webglDepthbuffer=[];for(let i3=0;i3<6;i3++)if(r2.bindFramebuffer(e3.FRAMEBUFFER,n3.__webglFramebuffer[i3]),n3.__webglDepthbuffer[i3]===void 0)n3.__webglDepthbuffer[i3]=e3.createRenderbuffer(),ve2(n3.__webglDepthbuffer[i3],t2,false);else{let r3=t2.stencilBuffer?e3.DEPTH_STENCIL_ATTACHMENT:e3.DEPTH_ATTACHMENT,a4=n3.__webglDepthbuffer[i3];e3.bindRenderbuffer(e3.RENDERBUFFER,a4),e3.framebufferRenderbuffer(e3.FRAMEBUFFER,r3,e3.RENDERBUFFER,a4)}}else if(t2.texture.mipmaps.length>0?r2.bindFramebuffer(e3.FRAMEBUFFER,n3.__webglFramebuffer[0]):r2.bindFramebuffer(e3.FRAMEBUFFER,n3.__webglFramebuffer),n3.__webglDepthbuffer===void 0)n3.__webglDepthbuffer=e3.createRenderbuffer(),ve2(n3.__webglDepthbuffer,t2,false);else{let r3=t2.stencilBuffer?e3.DEPTH_STENCIL_ATTACHMENT:e3.DEPTH_ATTACHMENT,i3=n3.__webglDepthbuffer;e3.bindRenderbuffer(e3.RENDERBUFFER,i3),e3.framebufferRenderbuffer(e3.FRAMEBUFFER,r3,e3.RENDERBUFFER,i3)}r2.bindFramebuffer(e3.FRAMEBUFFER,null)}let xe2=[];function Se2(e4){return Math.min(a2.maxSamples,e4.samples)}function Ce2(e4){let t2=i2.get(e4);return e4.samples>0&&n2.has(`WEBGL_multisampled_render_to_texture`)===true&&t2.__useRenderToTexture!==false}function we2(e4){let t2=c2.render.frame;f2.get(e4)!==t2&&(f2.set(e4,t2),e4.update())}function Te2(e4,t2){let n3=e4.colorSpace,r3=e4.format,i3=e4.type;return e4.isCompressedTexture===true||e4.isVideoTexture===true||n3!==`srgb-linear`&&n3!==``&&(Re.getTransfer(n3)===`srgb`?(r3!==1023||i3!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):C(`WebGLTextures: Unsupported texture color space:`,n3)),t2}function De2(e4){return typeof HTMLImageElement<`u`&&e4 instanceof HTMLImageElement?(d2.width=e4.naturalWidth||e4.width,d2.height=e4.naturalHeight||e4.height):typeof VideoFrame<`u`&&e4 instanceof VideoFrame?(d2.width=e4.displayWidth,d2.height=e4.displayHeight):(d2.width=e4.width,d2.height=e4.height),d2}this.allocateTextureUnit=function(){let e4=I2;return e4>=a2.maxTextures&&L(`WebGLTextures: Trying to use `+(e4+1)+` texture units while this GPU supports only `+a2.maxTextures),I2+=1,e4},this.resetTextureUnits=function(){I2=0},this.getTextureUnits=function(){return I2},this.setTextureUnits=function(e4){I2=e4},this.setTexture2D=ce2,this.setTexture2DArray=function(t2,n3){let a3=i2.get(t2);t2.isRenderTargetTexture===false&&t2.version>0&&a3.__version!==t2.version?he2(a3,t2,n3):(t2.isExternalTexture&&(a3.__webglTexture=t2.sourceTexture?t2.sourceTexture:null),r2.bindTexture(e3.TEXTURE_2D_ARRAY,a3.__webglTexture,e3.TEXTURE0+n3))},this.setTexture3D=function(t2,n3){let a3=i2.get(t2);t2.isRenderTargetTexture===false&&t2.version>0&&a3.__version!==t2.version?he2(a3,t2,n3):r2.bindTexture(e3.TEXTURE_3D,a3.__webglTexture,e3.TEXTURE0+n3)},this.setTextureCube=R2,this.rebindTextures=function(t2,n3,r3){let a3=i2.get(t2);n3!==void 0&&_e2(a3.__webglFramebuffer,t2,t2.texture,e3.COLOR_ATTACHMENT0,e3.TEXTURE_2D,0),r3!==void 0&&be2(t2)},this.setupRenderTarget=function(t2){let n3=t2.texture,a3=i2.get(t2),o2=i2.get(n3);t2.addEventListener(`dispose`,re2),ne2(t2);let l3=t2.textures,u3=t2.isWebGLCubeRenderTarget===true,d3=l3.length>1;if(d3||(o2.__webglTexture===void 0&&(o2.__webglTexture=e3.createTexture()),o2.__version=n3.version,c2.memory.textures++),u3){a3.__webglFramebuffer=[];for(let t3=0;t3<6;t3++)if(n3.mipmaps.length>0){a3.__webglFramebuffer[t3]=[];for(let r3=0;r3<n3.mipmaps.length;r3++)a3.__webglFramebuffer[t3][r3]=e3.createFramebuffer()}else a3.__webglFramebuffer[t3]=e3.createFramebuffer()}else{if(n3.mipmaps.length>0){a3.__webglFramebuffer=[];for(let t3=0;t3<n3.mipmaps.length;t3++)a3.__webglFramebuffer[t3]=e3.createFramebuffer()}else a3.__webglFramebuffer=e3.createFramebuffer();if(d3)for(let t3=0,n4=l3.length;t3<n4;t3++){let n5=i2.get(l3[t3]);n5.__webglTexture===void 0&&(n5.__webglTexture=e3.createTexture(),c2.memory.textures++)}if(t2.samples>0&&Ce2(t2)===false){a3.__webglMultisampledFramebuffer=e3.createFramebuffer(),a3.__webglColorRenderbuffer=[],r2.bindFramebuffer(e3.FRAMEBUFFER,a3.__webglMultisampledFramebuffer);for(let n4=0;n4<l3.length;n4++){let r3=l3[n4];a3.__webglColorRenderbuffer[n4]=e3.createRenderbuffer(),e3.bindRenderbuffer(e3.RENDERBUFFER,a3.__webglColorRenderbuffer[n4]);let i3=s2.convert(r3.format,r3.colorSpace),o3=s2.convert(r3.type),c3=O2(r3.internalFormat,i3,o3,r3.normalized,r3.colorSpace,t2.isXRRenderTarget===true),u4=Se2(t2);e3.renderbufferStorageMultisample(e3.RENDERBUFFER,u4,c3,t2.width,t2.height),e3.framebufferRenderbuffer(e3.FRAMEBUFFER,e3.COLOR_ATTACHMENT0+n4,e3.RENDERBUFFER,a3.__webglColorRenderbuffer[n4])}e3.bindRenderbuffer(e3.RENDERBUFFER,null),t2.depthBuffer&&(a3.__webglDepthRenderbuffer=e3.createRenderbuffer(),ve2(a3.__webglDepthRenderbuffer,t2,true)),r2.bindFramebuffer(e3.FRAMEBUFFER,null)}}if(u3){r2.bindTexture(e3.TEXTURE_CUBE_MAP,o2.__webglTexture),z2(e3.TEXTURE_CUBE_MAP,n3);for(let r3=0;r3<6;r3++)if(n3.mipmaps.length>0)for(let i3=0;i3<n3.mipmaps.length;i3++)_e2(a3.__webglFramebuffer[r3][i3],t2,n3,e3.COLOR_ATTACHMENT0,e3.TEXTURE_CUBE_MAP_POSITIVE_X+r3,i3);else _e2(a3.__webglFramebuffer[r3],t2,n3,e3.COLOR_ATTACHMENT0,e3.TEXTURE_CUBE_MAP_POSITIVE_X+r3,0);T2(n3)?E2(e3.TEXTURE_CUBE_MAP):n3.mipmaps.length>0&&e3.texParameteri(e3.TEXTURE_CUBE_MAP,e3.TEXTURE_MAX_LEVEL,n3.mipmaps.length-1),r2.unbindTexture()}else if(d3){for(let n4=0,o3=l3.length;n4<o3;n4++){let o4=l3[n4],s3=i2.get(o4),c3=e3.TEXTURE_2D;(t2.isWebGL3DRenderTarget||t2.isWebGLArrayRenderTarget)&&(c3=t2.isWebGL3DRenderTarget?e3.TEXTURE_3D:e3.TEXTURE_2D_ARRAY),r2.bindTexture(c3,s3.__webglTexture),z2(c3,o4),_e2(a3.__webglFramebuffer,t2,o4,e3.COLOR_ATTACHMENT0+n4,c3,0),T2(o4)&&E2(c3)}r2.unbindTexture()}else{let i3=e3.TEXTURE_2D;if((t2.isWebGL3DRenderTarget||t2.isWebGLArrayRenderTarget)&&(i3=t2.isWebGL3DRenderTarget?e3.TEXTURE_3D:e3.TEXTURE_2D_ARRAY),r2.bindTexture(i3,o2.__webglTexture),z2(i3,n3),n3.mipmaps.length>0)for(let r3=0;r3<n3.mipmaps.length;r3++)_e2(a3.__webglFramebuffer[r3],t2,n3,e3.COLOR_ATTACHMENT0,i3,r3);else _e2(a3.__webglFramebuffer,t2,n3,e3.COLOR_ATTACHMENT0,i3,0);T2(n3)?E2(i3):n3.mipmaps.length>0&&e3.texParameteri(i3,e3.TEXTURE_MAX_LEVEL,n3.mipmaps.length-1),r2.unbindTexture()}t2.depthBuffer&&be2(t2)},this.updateRenderTargetMipmap=function(e4){let t2=e4.textures;for(let n3=0,a3=t2.length;n3<a3;n3++){let a4=t2[n3];if(T2(a4)&&a4.mipmapsAutoUpdate===true){let t3=D2(e4),n4=i2.get(a4).__webglTexture;r2.bindTexture(t3,n4),E2(t3),r2.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t2){if(t2.samples>0){if(Ce2(t2)===false){let n3=t2.textures,a3=t2.width,o2=t2.height,s3=e3.COLOR_BUFFER_BIT,c3=t2.stencilBuffer?e3.DEPTH_STENCIL_ATTACHMENT:e3.DEPTH_ATTACHMENT,l3=i2.get(t2),d3=n3.length>1;if(d3)for(let t3=0;t3<n3.length;t3++)r2.bindFramebuffer(e3.FRAMEBUFFER,l3.__webglMultisampledFramebuffer),e3.framebufferRenderbuffer(e3.FRAMEBUFFER,e3.COLOR_ATTACHMENT0+t3,e3.RENDERBUFFER,null),r2.bindFramebuffer(e3.FRAMEBUFFER,l3.__webglFramebuffer),e3.framebufferTexture2D(e3.DRAW_FRAMEBUFFER,e3.COLOR_ATTACHMENT0+t3,e3.TEXTURE_2D,null,0);r2.bindFramebuffer(e3.READ_FRAMEBUFFER,l3.__webglMultisampledFramebuffer),t2.texture.mipmaps.length>0?r2.bindFramebuffer(e3.DRAW_FRAMEBUFFER,l3.__webglFramebuffer[0]):r2.bindFramebuffer(e3.DRAW_FRAMEBUFFER,l3.__webglFramebuffer);for(let r3=0;r3<n3.length;r3++){if(t2.resolveDepthBuffer&&(t2.depthBuffer&&(s3|=e3.DEPTH_BUFFER_BIT),t2.stencilBuffer&&t2.resolveStencilBuffer&&(s3|=e3.STENCIL_BUFFER_BIT)),d3){e3.framebufferRenderbuffer(e3.READ_FRAMEBUFFER,e3.COLOR_ATTACHMENT0,e3.RENDERBUFFER,l3.__webglColorRenderbuffer[r3]);let t3=i2.get(n3[r3]).__webglTexture;e3.framebufferTexture2D(e3.DRAW_FRAMEBUFFER,e3.COLOR_ATTACHMENT0,e3.TEXTURE_2D,t3,0)}e3.blitFramebuffer(0,0,a3,o2,0,0,a3,o2,s3,e3.NEAREST),u2===true&&(xe2.length=0,xe2.push(e3.COLOR_ATTACHMENT0+r3),t2.depthBuffer&&t2.storeMultisampledDepthBuffer===false&&xe2.push(c3),e3.invalidateFramebuffer(e3.READ_FRAMEBUFFER,xe2))}if(r2.bindFramebuffer(e3.READ_FRAMEBUFFER,null),r2.bindFramebuffer(e3.DRAW_FRAMEBUFFER,null),d3)for(let t3=0;t3<n3.length;t3++){r2.bindFramebuffer(e3.FRAMEBUFFER,l3.__webglMultisampledFramebuffer),e3.framebufferRenderbuffer(e3.FRAMEBUFFER,e3.COLOR_ATTACHMENT0+t3,e3.RENDERBUFFER,l3.__webglColorRenderbuffer[t3]);let a4=i2.get(n3[t3]).__webglTexture;r2.bindFramebuffer(e3.FRAMEBUFFER,l3.__webglFramebuffer),e3.framebufferTexture2D(e3.DRAW_FRAMEBUFFER,e3.COLOR_ATTACHMENT0+t3,e3.TEXTURE_2D,a4,0)}r2.bindFramebuffer(e3.DRAW_FRAMEBUFFER,l3.__webglMultisampledFramebuffer)}else if(t2.depthBuffer&&t2.storeMultisampledDepthBuffer===false&&u2){let n3=t2.stencilBuffer?e3.DEPTH_STENCIL_ATTACHMENT:e3.DEPTH_ATTACHMENT;e3.invalidateFramebuffer(e3.DRAW_FRAMEBUFFER,[n3])}}},this.setupDepthRenderbuffer=be2,this.setupFrameBufferTexture=_e2,this.useMultisampledRTT=Ce2,this.dispose=function(){for(let e4 of y2){let t2=e4.deref();t2!==void 0&&(t2.isRenderTarget===true?ae2(t2):ie2(t2))}y2.clear(),m2.clear()}}function oi(e3,t2){function n2(n3,r2=``){let i2,a2=Re.getTransfer(r2);if(n3===1009)return e3.UNSIGNED_BYTE;if(n3===1017)return e3.UNSIGNED_SHORT_4_4_4_4;if(n3===1018)return e3.UNSIGNED_SHORT_5_5_5_1;if(n3===35902)return e3.UNSIGNED_INT_5_9_9_9_REV;if(n3===35899)return e3.UNSIGNED_INT_10F_11F_11F_REV;if(n3===1010)return e3.BYTE;if(n3===1011)return e3.SHORT;if(n3===1012)return e3.UNSIGNED_SHORT;if(n3===1013)return e3.INT;if(n3===1014)return e3.UNSIGNED_INT;if(n3===1015)return e3.FLOAT;if(n3===1016)return e3.HALF_FLOAT;if(n3===1021)return e3.ALPHA;if(n3===1022)return e3.RGB;if(n3===1023)return e3.RGBA;if(n3===1026)return e3.DEPTH_COMPONENT;if(n3===1027)return e3.DEPTH_STENCIL;if(n3===1028)return e3.RED;if(n3===1029)return e3.RED_INTEGER;if(n3===1030)return e3.RG;if(n3===1031)return e3.RG_INTEGER;if(n3===1033)return e3.RGBA_INTEGER;if(n3===33776||n3===33777||n3===33778||n3===33779){if(a2===`srgb`){if(i2=t2.get(`WEBGL_compressed_texture_s3tc_srgb`),i2!==null){if(n3===33776)return i2.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n3===33777)return i2.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n3===33778)return i2.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n3===33779)return i2.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i2=t2.get(`WEBGL_compressed_texture_s3tc`),i2!==null){if(n3===33776)return i2.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n3===33777)return i2.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n3===33778)return i2.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n3===33779)return i2.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n3===35840||n3===35841||n3===35842||n3===35843){if(i2=t2.get(`WEBGL_compressed_texture_pvrtc`),i2!==null){if(n3===35840)return i2.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n3===35841)return i2.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n3===35842)return i2.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n3===35843)return i2.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n3===36196||n3===37492||n3===37496||n3===37488||n3===37489||n3===37490||n3===37491){if(i2=t2.get(`WEBGL_compressed_texture_etc`),i2!==null){if(n3===36196||n3===37492)return a2===`srgb`?i2.COMPRESSED_SRGB8_ETC2:i2.COMPRESSED_RGB8_ETC2;if(n3===37496)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i2.COMPRESSED_RGBA8_ETC2_EAC;if(n3===37488)return i2.COMPRESSED_R11_EAC;if(n3===37489)return i2.COMPRESSED_SIGNED_R11_EAC;if(n3===37490)return i2.COMPRESSED_RG11_EAC;if(n3===37491)return i2.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n3===37808||n3===37809||n3===37810||n3===37811||n3===37812||n3===37813||n3===37814||n3===37815||n3===37816||n3===37817||n3===37818||n3===37819||n3===37820||n3===37821){if(i2=t2.get(`WEBGL_compressed_texture_astc`),i2!==null){if(n3===37808)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i2.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n3===37809)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i2.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n3===37810)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i2.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n3===37811)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i2.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n3===37812)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i2.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n3===37813)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i2.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n3===37814)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i2.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n3===37815)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i2.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n3===37816)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i2.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n3===37817)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i2.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n3===37818)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i2.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n3===37819)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i2.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n3===37820)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i2.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n3===37821)return a2===`srgb`?i2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i2.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n3===36492||n3===36494||n3===36495){if(i2=t2.get(`EXT_texture_compression_bptc`),i2!==null){if(n3===36492)return a2===`srgb`?i2.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i2.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n3===36494)return i2.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n3===36495)return i2.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n3===36283||n3===36284||n3===36285||n3===36286){if(i2=t2.get(`EXT_texture_compression_rgtc`),i2!==null){if(n3===36283)return i2.COMPRESSED_RED_RGTC1_EXT;if(n3===36284)return i2.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n3===36285)return i2.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n3===36286)return i2.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n3===1020?e3.UNSIGNED_INT_24_8:e3[n3]===void 0?null:e3[n3]}return{convert:n2}}var si=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ci=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,li=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e3,t2){if(this.texture===null){let n2=new O(e3.texture);(e3.depthNear!==t2.depthNear||e3.depthFar!==t2.depthFar)&&(this.depthNear=e3.depthNear,this.depthFar=e3.depthFar),this.texture=n2}}getMesh(e3){if(this.texture!==null&&this.mesh===null){let t2=e3.cameras[0].viewport,n2=new ye({vertexShader:si,fragmentShader:ci,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t2.z},depthHeight:{value:t2.w}}});this.mesh=new R(new Le(20,20),n2)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ui=class extends s{constructor(e3,t2){super();let n2=this,i2=null,a2=1,s2=null,c2=`local-floor`,l2=1,u2=null,d2=null,f2=null,p2=null,m2=null,h2=null,g2=typeof XRWebGLBinding<`u`,_2=new li,v2={},y2=t2.getContextAttributes(),b2=null,x2=null,S2=[],C2=[],w2=new ee,E2=null,te2=null,k2=new qe;k2.viewport=new r;let ne2=new qe;ne2.viewport=new r;let A2=[k2,ne2],j2=new Me,ae2=null,oe2=null;this.cameraAutoUpdate=true,this.enabled=false,this.isPresenting=false,this.getController=function(e4){let t3=S2[e4];return t3===void 0&&(t3=new D,S2[e4]=t3),t3.getTargetRaySpace()},this.getControllerGrip=function(e4){let t3=S2[e4];return t3===void 0&&(t3=new D,S2[e4]=t3),t3.getGripSpace()},this.getHand=function(e4){let t3=S2[e4];return t3===void 0&&(t3=new D,S2[e4]=t3),t3.getHandSpace()};function M2(e4){let t3=C2.indexOf(e4.inputSource);if(t3===-1)return;let n3=S2[t3];n3!==void 0&&(n3.update(e4.inputSource,e4.frame,u2||s2),n3.dispatchEvent({type:e4.type,data:e4.inputSource}))}function N2(){i2.removeEventListener(`select`,M2),i2.removeEventListener(`selectstart`,M2),i2.removeEventListener(`selectend`,M2),i2.removeEventListener(`squeeze`,M2),i2.removeEventListener(`squeezestart`,M2),i2.removeEventListener(`squeezeend`,M2),i2.removeEventListener(`end`,N2),i2.removeEventListener(`inputsourceschange`,P2);for(let e4=0;e4<S2.length;e4++){let t3=C2[e4];t3!==null&&(C2[e4]=null,S2[e4].disconnect(t3))}ae2=null,oe2=null,_2.reset();for(let e4 in v2)delete v2[e4];if(e3.setRenderTarget(b2),m2=null,p2=null,f2=null,i2=null,x2=null,R2.stop(),n2.isPresenting=false,e3.setPixelRatio(E2),e3.setSize(w2.width,w2.height,false),te2!==null){let e4=te2.camera;e4.fov=te2.fov,e4.zoom=te2.zoom,e4.updateProjectionMatrix(),te2=null}n2.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e4){a2=e4,n2.isPresenting===true&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e4){c2=e4,n2.isPresenting===true&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u2||s2},this.setReferenceSpace=function(e4){u2=e4},this.getBaseLayer=function(){return p2===null?m2:p2},this.getBinding=function(){return f2===null&&g2&&(f2=new XRWebGLBinding(i2,t2)),f2},this.getFrame=function(){return h2},this.getSession=function(){return i2},this.setSession=async function(r2){if(i2=r2,i2!==null){if(b2=e3.getRenderTarget(),i2.addEventListener(`select`,M2),i2.addEventListener(`selectstart`,M2),i2.addEventListener(`selectend`,M2),i2.addEventListener(`squeeze`,M2),i2.addEventListener(`squeezestart`,M2),i2.addEventListener(`squeezeend`,M2),i2.addEventListener(`end`,N2),i2.addEventListener(`inputsourceschange`,P2),y2.xrCompatible!==true&&await t2.makeXRCompatible(),E2=e3.getPixelRatio(),e3.getSize(w2),g2&&`createProjectionLayer`in XRWebGLBinding.prototype){let n3=null,r3=null,s3=null;y2.depth&&(s3=y2.stencil?t2.DEPTH24_STENCIL8:t2.DEPTH_COMPONENT24,n3=y2.stencil?o:re,r3=y2.stencil?ie:rt);let c3={colorFormat:t2.RGBA8,depthFormat:s3,scaleFactor:a2};f2=this.getBinding(),p2=f2.createProjectionLayer(c3),i2.updateRenderState({layers:[p2]}),e3.setPixelRatio(1),e3.setSize(p2.textureWidth,p2.textureHeight,false),x2=new T(p2.textureWidth,p2.textureHeight,{format:fe,type:_e,depthTexture:new nt(p2.textureWidth,p2.textureHeight,r3,void 0,void 0,void 0,void 0,void 0,void 0,n3),stencilBuffer:y2.stencil,colorSpace:e3.outputColorSpace,samples:y2.antialias?4:0,resolveDepthBuffer:p2.ignoreDepthValues===false,resolveStencilBuffer:p2.ignoreDepthValues===false,storeMultisampledDepthBuffer:p2.ignoreDepthValues===false,storeMultisampledStencilBuffer:p2.ignoreDepthValues===false})}else{let n3={antialias:y2.antialias,alpha:true,depth:y2.depth,stencil:y2.stencil,framebufferScaleFactor:a2};m2=new XRWebGLLayer(i2,t2,n3),i2.updateRenderState({baseLayer:m2}),e3.setPixelRatio(1),e3.setSize(m2.framebufferWidth,m2.framebufferHeight,false),x2=new T(m2.framebufferWidth,m2.framebufferHeight,{format:fe,type:_e,colorSpace:e3.outputColorSpace,stencilBuffer:y2.stencil,resolveDepthBuffer:m2.ignoreDepthValues===false,resolveStencilBuffer:m2.ignoreDepthValues===false,storeMultisampledDepthBuffer:m2.ignoreDepthValues===false,storeMultisampledStencilBuffer:m2.ignoreDepthValues===false})}x2.isXRRenderTarget=true,this.setFoveation(l2),u2=null,s2=await i2.requestReferenceSpace(c2),R2.setContext(i2),R2.start(),n2.isPresenting=true,n2.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i2!==null)return i2.environmentBlendMode},this.getDepthTexture=function(){return _2.getDepthTexture()};function P2(e4){for(let t3=0;t3<e4.removed.length;t3++){let n3=e4.removed[t3],r2=C2.indexOf(n3);r2>=0&&(C2[r2]=null,S2[r2].disconnect(n3))}for(let t3=0;t3<e4.added.length;t3++){let n3=e4.added[t3],r2=C2.indexOf(n3);if(r2===-1){for(let e5=0;e5<S2.length;e5++)if(e5>=C2.length){C2.push(n3),r2=e5;break}else if(C2[e5]===null){C2[e5]=n3,r2=e5;break}if(r2===-1)break}let i3=S2[r2];i3&&i3.connect(n3)}}function F2(e4,t3){t3===null?e4.matrixWorld.copy(e4.matrix):e4.matrixWorld.multiplyMatrices(t3.matrixWorld,e4.matrix),e4.matrixWorldInverse.copy(e4.matrixWorld).invert()}this.updateCamera=function(e4){if(i2===null)return;let t3=e4.near,n3=e4.far;_2.texture!==null&&(_2.depthNear>0&&(t3=_2.depthNear),_2.depthFar>0&&(n3=_2.depthFar)),j2.near=ne2.near=k2.near=t3,j2.far=ne2.far=k2.far=n3,(ae2!==j2.near||oe2!==j2.far)&&(i2.updateRenderState({depthNear:j2.near,depthFar:j2.far}),ae2=j2.near,oe2=j2.far),j2.layers.mask=e4.layers.mask|6,k2.layers.mask=j2.layers.mask&-5,ne2.layers.mask=j2.layers.mask&-3;let r2=e4.parent,a3=j2.cameras;F2(j2,r2);for(let e5=0;e5<a3.length;e5++)F2(a3[e5],r2);j2.projectionMatrix.copy(k2.projectionMatrix),j2.projectionMatrixInverse.copy(k2.projectionMatrixInverse),te2===null&&e4.isPerspectiveCamera&&(te2={camera:e4,fov:e4.fov,zoom:e4.zoom}),I2(e4,j2,r2)};function I2(e4,t3,n3){n3===null?e4.matrix.copy(t3.matrixWorld):(e4.matrix.copy(n3.matrixWorld),e4.matrix.invert(),e4.matrix.multiply(t3.matrixWorld)),e4.matrix.decompose(e4.position,e4.quaternion,e4.scale),e4.updateMatrixWorld(true),e4.projectionMatrix.copy(t3.projectionMatrix),e4.projectionMatrixInverse.copy(t3.projectionMatrixInverse),e4.isPerspectiveCamera&&(e4.fov=We*2*Math.atan(1/e4.projectionMatrix.elements[5]),e4.zoom=1)}this.getCamera=function(){return j2},this.getFoveation=function(){if(p2!==null||m2!==null)return l2},this.setFoveation=function(e4){l2=e4,p2!==null&&(p2.fixedFoveation=e4),m2!==null&&m2.fixedFoveation!==void 0&&(m2.fixedFoveation=e4)},this.hasDepthSensing=function(){return _2.texture!==null},this.getDepthSensingMesh=function(){return _2.getMesh(j2)},this.getCameraTexture=function(e4){return v2[e4]};let se2=null;function ce2(t3,a3){if(d2=a3.getViewerPose(u2||s2),h2=a3,d2!==null){let t4=d2.views;m2!==null&&(e3.setRenderTargetFramebuffer(x2,m2.framebuffer),e3.setRenderTarget(x2));let a4=false;t4.length!==j2.cameras.length&&(j2.cameras.length=0,a4=true);for(let n3=0;n3<t4.length;n3++){let i3=t4[n3],o3=null;if(m2!==null)o3=m2.getViewport(i3);else{let t5=f2.getViewSubImage(p2,i3);o3=t5.viewport,n3===0&&(e3.setRenderTargetTextures(x2,t5.colorTexture,t5.depthStencilTexture),e3.setRenderTarget(x2))}let s3=A2[n3];s3===void 0&&(s3=new qe,s3.layers.enable(n3),s3.viewport=new r,A2[n3]=s3),s3.matrix.fromArray(i3.transform.matrix),s3.matrix.decompose(s3.position,s3.quaternion,s3.scale),s3.projectionMatrix.fromArray(i3.projectionMatrix),s3.projectionMatrixInverse.copy(s3.projectionMatrix).invert(),s3.viewport.set(o3.x,o3.y,o3.width,o3.height),n3===0&&(j2.matrix.copy(s3.matrix),j2.matrix.decompose(j2.position,j2.quaternion,j2.scale)),a4===true&&j2.cameras.push(s3)}let o2=i2.enabledFeatures;if(o2&&o2.includes(`depth-sensing`)&&i2.depthUsage==`gpu-optimized`&&g2){f2=n2.getBinding();let e4=f2.getDepthInformation(t4[0]);e4&&e4.isValid&&e4.texture&&_2.init(e4,i2.renderState)}if(o2&&o2.includes(`camera-access`)&&g2){e3.state.unbindTexture(),f2=n2.getBinding();for(let e4=0;e4<t4.length;e4++){let n3=t4[e4].camera;if(n3){let e5=v2[n3];e5||(e5=new O,v2[n3]=e5);let t5=f2.getCameraImage(n3);e5.sourceTexture=t5}}}}for(let e4=0;e4<S2.length;e4++){let t4=C2[e4],n3=S2[e4];t4!==null&&n3!==void 0&&n3.update(t4,a3,u2||s2)}se2&&se2(t3,a3),a3.detectedPlanes&&n2.dispatchEvent({type:`planesdetected`,data:a3}),h2=null}let R2=new ct;R2.setAnimationLoop(ce2),this.setAnimationLoop=function(e4){se2=e4},this.dispose=function(){}}},di=new y,fi=new W;fi.set(-1,0,0,0,1,0,0,0,1);function pi(e3,t2){function n2(e4,t3){e4.matrixAutoUpdate===true&&e4.updateMatrix(),t3.value.copy(e4.matrix)}function r2(t3,n3){n3.color.getRGB(t3.fogColor.value,a(e3)),n3.isFog?(t3.fogNear.value=n3.near,t3.fogFar.value=n3.far):n3.isFogExp2&&(t3.fogDensity.value=n3.density)}function i2(e4,t3,n3,r3,i3){t3.isNodeMaterial?t3.uniformsNeedUpdate=false:t3.isMeshBasicMaterial?o2(e4,t3):t3.isMeshLambertMaterial?(o2(e4,t3),t3.envMap&&(e4.envMapIntensity.value=t3.envMapIntensity)):t3.isMeshToonMaterial?(o2(e4,t3),f2(e4,t3)):t3.isMeshPhongMaterial?(o2(e4,t3),d2(e4,t3),t3.envMap&&(e4.envMapIntensity.value=t3.envMapIntensity)):t3.isMeshStandardMaterial?(o2(e4,t3),p2(e4,t3),t3.isMeshPhysicalMaterial&&m2(e4,t3,i3)):t3.isMeshMatcapMaterial?(o2(e4,t3),h2(e4,t3)):t3.isMeshDepthMaterial?o2(e4,t3):t3.isMeshDistanceMaterial?(o2(e4,t3),g2(e4,t3)):t3.isMeshNormalMaterial?o2(e4,t3):t3.isLineBasicMaterial?(s2(e4,t3),t3.isLineDashedMaterial&&c2(e4,t3)):t3.isPointsMaterial?l2(e4,t3,n3,r3):t3.isSpriteMaterial?u2(e4,t3):t3.isShadowMaterial?(e4.color.value.copy(t3.color),e4.opacity.value=t3.opacity):t3.isShaderMaterial&&(t3.uniformsNeedUpdate=false)}function o2(e4,r3){e4.opacity.value=r3.opacity,r3.color&&e4.diffuse.value.copy(r3.color),r3.emissive&&e4.emissive.value.copy(r3.emissive).multiplyScalar(r3.emissiveIntensity),r3.map&&(e4.map.value=r3.map,n2(r3.map,e4.mapTransform)),r3.alphaMap&&(e4.alphaMap.value=r3.alphaMap,n2(r3.alphaMap,e4.alphaMapTransform)),r3.bumpMap&&(e4.bumpMap.value=r3.bumpMap,n2(r3.bumpMap,e4.bumpMapTransform),e4.bumpScale.value=r3.bumpScale,r3.side===1&&(e4.bumpScale.value*=-1)),r3.normalMap&&(e4.normalMap.value=r3.normalMap,n2(r3.normalMap,e4.normalMapTransform),e4.normalScale.value.copy(r3.normalScale),r3.side===1&&e4.normalScale.value.negate()),r3.displacementMap&&(e4.displacementMap.value=r3.displacementMap,n2(r3.displacementMap,e4.displacementMapTransform),e4.displacementScale.value=r3.displacementScale,e4.displacementBias.value=r3.displacementBias),r3.emissiveMap&&(e4.emissiveMap.value=r3.emissiveMap,n2(r3.emissiveMap,e4.emissiveMapTransform)),r3.specularMap&&(e4.specularMap.value=r3.specularMap,n2(r3.specularMap,e4.specularMapTransform)),r3.alphaTest>0&&(e4.alphaTest.value=r3.alphaTest);let i3=t2.get(r3),a2=i3.envMap,o3=i3.envMapRotation;a2&&(e4.envMap.value=a2,e4.envMapRotation.value.setFromMatrix4(di.makeRotationFromEuler(o3)).transpose(),a2.isCubeTexture&&a2.isRenderTargetTexture===false&&e4.envMapRotation.value.premultiply(fi),e4.reflectivity.value=r3.reflectivity,e4.ior.value=r3.ior,e4.refractionRatio.value=r3.refractionRatio),r3.lightMap&&(e4.lightMap.value=r3.lightMap,e4.lightMapIntensity.value=r3.lightMapIntensity,n2(r3.lightMap,e4.lightMapTransform)),r3.aoMap&&(e4.aoMap.value=r3.aoMap,e4.aoMapIntensity.value=r3.aoMapIntensity,n2(r3.aoMap,e4.aoMapTransform))}function s2(e4,t3){e4.diffuse.value.copy(t3.color),e4.opacity.value=t3.opacity,t3.map&&(e4.map.value=t3.map,n2(t3.map,e4.mapTransform))}function c2(e4,t3){e4.dashSize.value=t3.dashSize,e4.totalSize.value=t3.dashSize+t3.gapSize,e4.scale.value=t3.scale}function l2(e4,t3,r3,i3){e4.diffuse.value.copy(t3.color),e4.opacity.value=t3.opacity,e4.size.value=t3.size*r3,e4.scale.value=i3*.5,t3.map&&(e4.map.value=t3.map,n2(t3.map,e4.uvTransform)),t3.alphaMap&&(e4.alphaMap.value=t3.alphaMap,n2(t3.alphaMap,e4.alphaMapTransform)),t3.alphaTest>0&&(e4.alphaTest.value=t3.alphaTest)}function u2(e4,t3){e4.diffuse.value.copy(t3.color),e4.opacity.value=t3.opacity,e4.rotation.value=t3.rotation,t3.map&&(e4.map.value=t3.map,n2(t3.map,e4.mapTransform)),t3.alphaMap&&(e4.alphaMap.value=t3.alphaMap,n2(t3.alphaMap,e4.alphaMapTransform)),t3.alphaTest>0&&(e4.alphaTest.value=t3.alphaTest)}function d2(e4,t3){e4.specular.value.copy(t3.specular),e4.shininess.value=Math.max(t3.shininess,1e-4)}function f2(e4,t3){t3.gradientMap&&(e4.gradientMap.value=t3.gradientMap)}function p2(e4,t3){e4.metalness.value=t3.metalness,t3.metalnessMap&&(e4.metalnessMap.value=t3.metalnessMap,n2(t3.metalnessMap,e4.metalnessMapTransform)),e4.roughness.value=t3.roughness,t3.roughnessMap&&(e4.roughnessMap.value=t3.roughnessMap,n2(t3.roughnessMap,e4.roughnessMapTransform)),t3.envMap&&(e4.envMapIntensity.value=t3.envMapIntensity)}function m2(e4,t3,r3){e4.ior.value=t3.ior,t3.diffuseRoughness>0&&(e4.diffuseRoughness.value=t3.diffuseRoughness,t3.diffuseRoughnessMap&&(e4.diffuseRoughnessMap.value=t3.diffuseRoughnessMap,n2(t3.diffuseRoughnessMap,e4.diffuseRoughnessMapTransform))),t3.sheen>0&&(e4.sheenColor.value.copy(t3.sheenColor).multiplyScalar(t3.sheen),e4.sheenRoughness.value=t3.sheenRoughness,t3.sheenColorMap&&(e4.sheenColorMap.value=t3.sheenColorMap,n2(t3.sheenColorMap,e4.sheenColorMapTransform)),t3.sheenRoughnessMap&&(e4.sheenRoughnessMap.value=t3.sheenRoughnessMap,n2(t3.sheenRoughnessMap,e4.sheenRoughnessMapTransform))),t3.clearcoat>0&&(e4.clearcoat.value=t3.clearcoat,e4.clearcoatRoughness.value=t3.clearcoatRoughness,t3.clearcoatMap&&(e4.clearcoatMap.value=t3.clearcoatMap,n2(t3.clearcoatMap,e4.clearcoatMapTransform)),t3.clearcoatRoughnessMap&&(e4.clearcoatRoughnessMap.value=t3.clearcoatRoughnessMap,n2(t3.clearcoatRoughnessMap,e4.clearcoatRoughnessMapTransform)),t3.clearcoatNormalMap&&(e4.clearcoatNormalMap.value=t3.clearcoatNormalMap,n2(t3.clearcoatNormalMap,e4.clearcoatNormalMapTransform),e4.clearcoatNormalScale.value.copy(t3.clearcoatNormalScale),t3.side===1&&e4.clearcoatNormalScale.value.negate())),t3.dispersion>0&&(e4.dispersion.value=t3.dispersion),t3.retroreflectivity>0&&(e4.retroreflectivity.value=t3.retroreflectivity),t3.iridescence>0&&(e4.iridescence.value=t3.iridescence,e4.iridescenceIOR.value=t3.iridescenceIOR,e4.iridescenceThicknessMinimum.value=t3.iridescenceThicknessMinimum,e4.iridescenceThicknessMaximum.value=t3.iridescenceThicknessMaximum,t3.iridescenceMap&&(e4.iridescenceMap.value=t3.iridescenceMap,n2(t3.iridescenceMap,e4.iridescenceMapTransform)),t3.iridescenceThicknessMap&&(e4.iridescenceThicknessMap.value=t3.iridescenceThicknessMap,n2(t3.iridescenceThicknessMap,e4.iridescenceThicknessMapTransform))),t3.transmission>0&&(e4.transmission.value=t3.transmission,e4.transmissionSamplerMap.value=r3.texture,e4.transmissionSamplerSize.value.set(r3.width,r3.height),t3.transmissionMap&&(e4.transmissionMap.value=t3.transmissionMap,n2(t3.transmissionMap,e4.transmissionMapTransform)),e4.thickness.value=t3.thickness,t3.thicknessMap&&(e4.thicknessMap.value=t3.thicknessMap,n2(t3.thicknessMap,e4.thicknessMapTransform)),e4.attenuationDistance.value=t3.attenuationDistance,e4.attenuationColor.value.copy(t3.attenuationColor)),t3.anisotropy>0&&(e4.anisotropyVector.value.set(t3.anisotropy*Math.cos(t3.anisotropyRotation),t3.anisotropy*Math.sin(t3.anisotropyRotation)),t3.anisotropyMap&&(e4.anisotropyMap.value=t3.anisotropyMap,n2(t3.anisotropyMap,e4.anisotropyMapTransform))),e4.specularIntensity.value=t3.specularIntensity,e4.specularColor.value.copy(t3.specularColor),t3.specularColorMap&&(e4.specularColorMap.value=t3.specularColorMap,n2(t3.specularColorMap,e4.specularColorMapTransform)),t3.specularIntensityMap&&(e4.specularIntensityMap.value=t3.specularIntensityMap,n2(t3.specularIntensityMap,e4.specularIntensityMapTransform))}function h2(e4,t3){t3.matcap&&(e4.matcap.value=t3.matcap)}function g2(e4,n3){let r3=t2.get(n3).light;e4.referencePosition.value.setFromMatrixPosition(r3.matrixWorld),e4.nearDistance.value=r3.shadow.camera.near,e4.farDistance.value=r3.shadow.camera.far}return{refreshFogUniforms:r2,refreshMaterialUniforms:i2}}function mi(e3,t2,n2,r2){let i2={},a2={};function o2(e4,t3){let n3=t3.program;r2.uniformBlockBinding(e4,n3,i2[e4.id])}function s2(e4,n3){let o3=i2[e4.id];o3===void 0&&(m2(e4),o3=c2(e4),i2[e4.id]=o3,e4.addEventListener(`dispose`,g2));let s3=n3.program;r2.updateUBOMapping(e4,s3);let u3=t2.render.frame;a2[e4.id]!==u3&&(l2(e4),a2[e4.id]=u3)}function c2(t3){let n3=e3.createBuffer(),r3=t3.__size,i3=t3.usage;return e3.bindBuffer(e3.UNIFORM_BUFFER,n3),e3.bufferData(e3.UNIFORM_BUFFER,r3,i3),e3.bindBuffer(e3.UNIFORM_BUFFER,null),n3}function l2(t3){let n3=i2[t3.id],r3=t3.uniforms,a3=t3.__cache;e3.bindBuffer(e3.UNIFORM_BUFFER,n3);for(let e4=0,t4=r3.length;e4<t4;e4++){let t5=r3[e4];if(Array.isArray(t5))for(let n4=0,r4=t5.length;n4<r4;n4++)u2(t5[n4],e4,n4,a3);else u2(t5,e4,0,a3)}e3.bindBuffer(e3.UNIFORM_BUFFER,null)}function u2(t3,n3,r3,i3){if(f2(t3,n3,r3,i3)===true){let n4=t3.__offset,r4=t3.value;if(Array.isArray(r4)){let e4=0;for(let n5=0;n5<r4.length;n5++){let i4=r4[n5],a3=h2(i4,true);d2(i4,t3.__data,e4),e4+=a3.storage/Float32Array.BYTES_PER_ELEMENT}}else d2(r4,t3.__data,0);e3.bufferSubData(e3.UNIFORM_BUFFER,n4,t3.__data)}}function d2(e4,t3,n3){typeof e4==`number`||typeof e4==`boolean`?t3[n3]=e4:e4.isMatrix3?(t3[n3]=e4.elements[0],t3[n3+1]=e4.elements[1],t3[n3+2]=e4.elements[2],t3[n3+3]=0,t3[n3+4]=e4.elements[3],t3[n3+5]=e4.elements[4],t3[n3+6]=e4.elements[5],t3[n3+7]=0,t3[n3+8]=e4.elements[6],t3[n3+9]=e4.elements[7],t3[n3+10]=e4.elements[8],t3[n3+11]=0):ArrayBuffer.isView(e4)?t3.set(e4.subarray(0,t3.length-n3),n3):e4.toArray(t3,n3)}function f2(e4,t3,n3,r3){let i3=e4.value,a3=t3+`_`+n3;if(Array.isArray(i3)){r3[a3]===void 0&&(r3[a3]=[]);let e5=r3[a3],t4=false;for(let n4=0;n4<i3.length;n4++)p2(i3[n4],e5,n4)===true&&(t4=true);return t4}return p2(i3,r3,a3)}function p2(e4,t3,n3){if(t3[n3]===void 0)return t3[n3]=typeof e4==`number`||typeof e4==`boolean`?e4:ArrayBuffer.isView(e4)?e4.slice():e4.clone(),true;{let r3=t3[n3];if(typeof e4==`number`||typeof e4==`boolean`){if(r3!==e4)return t3[n3]=e4,true}else if(ArrayBuffer.isView(e4))return true;else if(r3.equals(e4)===false)return r3.copy(e4),true}return false}function m2(e4){let t3=e4.uniforms,n3=0;for(let e5=0,r4=t3.length;e5<r4;e5++){let r5=Array.isArray(t3[e5])?t3[e5]:[t3[e5]];for(let i3=0,a3=r5.length;i3<a3;i3++){let a4=r5[i3],o3=Array.isArray(a4.value)?a4.value:[a4.value],s3=Array.isArray(t3[e5])||Array.isArray(a4.value),c3=n3;for(let e6=0,t4=o3.length;e6<t4;e6++){let t5=h2(o3[e6],s3),r6=n3%16,i4=r6%t5.boundary,a5=r6+i4;n3+=i4,a5!==0&&16-a5<t5.storage&&(n3+=16-a5),e6===0&&(c3=n3),n3+=t5.storage}a4.__data=new(a4.type===`int`?Int32Array:a4.type===`uint`?Uint32Array:Float32Array)((n3-c3)/Float32Array.BYTES_PER_ELEMENT),a4.__offset=c3}}let r3=n3%16;return r3>0&&(n3+=16-r3),e4.__size=n3,e4.__cache={},this}function h2(e4,t3){let n3={boundary:0,storage:0};return typeof e4==`number`||typeof e4==`boolean`?(n3.boundary=4,n3.storage=4):e4.isVector2?(n3.boundary=8,n3.storage=8):e4.isVector3||e4.isColor?(n3.boundary=16,n3.storage=12):e4.isVector4?(n3.boundary=16,n3.storage=16):e4.isMatrix3?(n3.boundary=16,n3.storage=48):e4.isMatrix4?(n3.boundary=16,n3.storage=64):e4.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e4)?(n3.boundary=16,n3.storage=e4.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e4),t3===true&&(n3.boundary=16,n3.storage=Math.ceil(n3.storage/16)*16),n3}function g2(t3){let n3=t3.target;n3.removeEventListener(`dispose`,g2),e3.deleteBuffer(i2[n3.id]),delete i2[n3.id],delete a2[n3.id]}function _2(){for(let t3 in i2)e3.deleteBuffer(i2[t3]);i2={},a2={}}return{bind:o2,update:s2,dispose:_2}}var hi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function _i(){return gi===null&&(gi=new it(hi,16,16,b,_),gi.name=`DFG_LUT`,gi.minFilter=P,gi.magFilter=P,gi.wrapS=Ee,gi.wrapT=Ee,gi.generateMipmaps=false,gi.needsUpdate=true),gi}var vi=class{constructor(e3={}){let{canvas:t2=f(),context:n2=null,depth:i2=true,stencil:a2=false,alpha:o2=false,antialias:s2=false,premultipliedAlpha:l2=true,preserveDrawingBuffer:d2=false,powerPreference:p2=`default`,failIfMajorPerformanceCaveat:m2=false,reversedDepthBuffer:g2=false,outputBufferType:v2=_e}=e3;this.isWebGLRenderer=true;let b2;if(n2!==null){if(typeof WebGLRenderingContext<`u`&&n2 instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b2=n2.getContextAttributes().alpha}else b2=o2;let x2=v2,S2=new Set([tt,le,ne]),D2=new Set([_e,rt,c,ie,oe,u]),O2=new Uint32Array(4),ee2=new Int32Array(4),te2={textures:[],min:[],max:[],resolution:[]},k2=null,A2=null,j2=[],re2=[],ae2=null;this.domElement=t2,this.debug={checkShaderErrors:true,diagnostics:{keywords:false},onShaderError:null},this.autoClear=true,this.autoClearColor=true,this.autoClearDepth=true,this.autoClearStencil=true,this.sortObjects=true,this.clippingPlanes=[],this.localClippingEnabled=false,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M2=this,P2=false,I2=null,se2=null,ce2=null,R2=null;this._outputColorSpace=me;let ue2=0,de2=0,z2=null,fe2=-1,pe2=null,he2=new r,ge2=new r,ve2=null,ye2=new H(0),be2=0,xe2=t2.width,Se2=t2.height,Ce2=1,we2=null,Te2=null,Ee2=new r(0,0,xe2,Se2),De2=new r(0,0,xe2,Se2),Oe2=false,ke2=new w,Ae2=new E,je2=false,Me2=false,Ne2=new y,Pe2=new B,Ie2=new r,Le2={background:null,fog:null,environment:null,overrideMaterial:null,isScene:true},ze2=false;function Be2(){return z2===null?Ce2:1}let V2=n2;function Ve2(e4,n3){return t2.getContext(e4,n3)}let He2,Ue2,U2,We2,W2,G2,Ge2,Ke2,qe2,Je2,Ye2,Xe2,Ze2,Qe2,$e2,et2,nt2,it2,at2,ot2,st2,K2,q2;try{let e4={alpha:true,depth:i2,stencil:a2,antialias:s2,premultipliedAlpha:l2,preserveDrawingBuffer:d2,powerPreference:p2,failIfMajorPerformanceCaveat:m2};if(`setAttribute`in t2&&t2.setAttribute(`data-engine`,`three.js r187`),t2.addEventListener(`webglcontextlost`,ft2,false),t2.addEventListener(`webglcontextrestored`,pt2,false),t2.addEventListener(`webglcontextcreationerror`,yt2,false),V2===null){let t3=`webgl2`;if(V2=Ve2(t3,e4),V2===null)throw Ve2(t3)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut2()}catch(e4){throw t2.removeEventListener(`webglcontextlost`,ft2,false),t2.removeEventListener(`webglcontextrestored`,pt2,false),t2.removeEventListener(`webglcontextcreationerror`,yt2,false),C(`WebGLRenderer: `+e4.message),e4}function ut2(){He2=new Lt(V2),He2.init(),st2=new oi(V2,He2),Ue2=new _t(V2,He2,e3,st2),U2=new ii(V2,He2),Ue2.reversedDepthBuffer&&g2&&U2.buffers.depth.setReversed(true),se2=V2.createFramebuffer(),ce2=V2.createFramebuffer(),R2=V2.createFramebuffer(),We2=new Bt(V2),W2=new Rr,G2=new ai(V2,He2,U2,W2,Ue2,st2,We2),Ge2=new It(M2),Ke2=new lt(V2),K2=new ht(V2,Ke2),qe2=new Rt(V2,Ke2,We2,K2),Je2=new Ht(V2,qe2,Ke2,K2,We2),it2=new Vt(V2,Ue2,G2),$e2=new vt(W2),Ye2=new Lr(M2,Ge2,He2,Ue2,K2,$e2),Xe2=new pi(M2,W2),Ze2=new Hr,Qe2=new Yr(He2),nt2=new mt(M2,Ge2,U2,Je2,b2,l2),et2=new ri(M2,Je2,Ue2),q2=new mi(V2,We2,Ue2,U2),at2=new gt(V2,He2,We2),ot2=new zt(V2,He2,We2),We2.programs=Ye2.programs,M2.capabilities=Ue2,M2.extensions=He2,M2.properties=W2,M2.renderLists=Ze2,M2.shadowMap=et2,M2.state=U2,M2.info=We2}x2!==1009&&(ae2=new Wt(x2,t2.width,t2.height,s2,i2,a2));let dt2=new ui(M2,V2);this.xr=dt2,this.getContext=function(){return V2},this.getContextAttributes=function(){return V2.getContextAttributes()},this.forceContextLoss=function(){let e4=He2.get(`WEBGL_lose_context`);e4&&e4.loseContext()},this.forceContextRestore=function(){let e4=He2.get(`WEBGL_lose_context`);e4&&e4.restoreContext()},this.getPixelRatio=function(){return Ce2},this.setPixelRatio=function(e4){e4!==void 0&&(Ce2=e4,this.setSize(xe2,Se2,false))},this.getSize=function(e4){return e4.set(xe2,Se2)},this.setSize=function(e4,n3,r2=true){dt2.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe2=e4,Se2=n3,t2.width=Math.floor(e4*Ce2),t2.height=Math.floor(n3*Ce2),r2===true&&(t2.style.width=e4+`px`,t2.style.height=n3+`px`),ae2!==null&&ae2.setSize(t2.width,t2.height),this.setViewport(0,0,e4,n3))},this.getDrawingBufferSize=function(e4){return e4.set(xe2*Ce2,Se2*Ce2).floor()},this.setDrawingBufferSize=function(e4,n3,r2){xe2=e4,Se2=n3,Ce2=r2,t2.width=Math.floor(e4*r2),t2.height=Math.floor(n3*r2),this.setViewport(0,0,e4,n3)},this.setEffects=function(e4){if(x2===1009)C(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e4){for(let t3=0;t3<e4.length;t3++)if(e4[t3].isOutputPass===true){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae2.setEffects(e4||[])}},this.getCurrentViewport=function(e4){return e4.copy(he2)},this.getViewport=function(e4){return e4.copy(Ee2)},this.setViewport=function(e4,t3,n3,r2){e4.isVector4?Ee2.set(e4.x,e4.y,e4.z,e4.w):Ee2.set(e4,t3,n3,r2),U2.viewport(he2.copy(Ee2).multiplyScalar(Be2()).round())},this.getScissor=function(e4){return e4.copy(De2)},this.setScissor=function(e4,t3,n3,r2){e4.isVector4?De2.set(e4.x,e4.y,e4.z,e4.w):De2.set(e4,t3,n3,r2),U2.scissor(ge2.copy(De2).multiplyScalar(Be2()).round())},this.getScissorTest=function(){return Oe2},this.setScissorTest=function(e4){U2.setScissorTest(Oe2=e4)},this.setOpaqueSort=function(e4){we2=e4},this.setTransparentSort=function(e4){Te2=e4},this.getClearColor=function(e4){return e4.copy(nt2.getClearColor())},this.setClearColor=function(){nt2.setClearColor(...arguments)},this.getClearAlpha=function(){return nt2.getClearAlpha()},this.setClearAlpha=function(){nt2.setClearAlpha(...arguments)},this.clear=function(e4=true,t3=true,n3=true){let r2=0;if(e4){let e5=false;if(z2!==null){let t4=z2.texture.format;e5=S2.has(t4)}if(e5){let e6=z2.texture.type,t4=D2.has(e6),n4=nt2.getClearColor(),r3=nt2.getClearAlpha(),i3=n4.r,a3=n4.g,o3=n4.b;t4?(O2[0]=i3,O2[1]=a3,O2[2]=o3,O2[3]=r3,V2.clearBufferuiv(V2.COLOR,0,O2)):(ee2[0]=i3,ee2[1]=a3,ee2[2]=o3,ee2[3]=r3,V2.clearBufferiv(V2.COLOR,0,ee2))}else r2|=V2.COLOR_BUFFER_BIT}t3&&(r2|=V2.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(true)),n3&&(r2|=V2.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r2!==0&&V2.clear(r2)},this.clearColor=function(){this.clear(true,false,false)},this.clearDepth=function(){this.clear(false,true,false)},this.clearStencil=function(){this.clear(false,false,true)},this.setNodesHandler=function(e4){e4.setRenderer(this),I2=e4},this.dispose=function(){t2.removeEventListener(`webglcontextlost`,ft2,false),t2.removeEventListener(`webglcontextrestored`,pt2,false),t2.removeEventListener(`webglcontextcreationerror`,yt2,false),nt2.dispose(),Ze2.dispose(),Qe2.dispose(),G2.dispose(),W2.dispose(),Ge2.dispose(),Je2.dispose(),qe2.dispose(),K2.dispose(),q2.dispose(),Ye2.dispose(),dt2.dispose(),dt2.removeEventListener(`sessionstart`,Et2),dt2.removeEventListener(`sessionend`,Dt2),Ot2.stop()};function ft2(e4){e4.preventDefault(),F(`WebGLRenderer: Context Lost.`),P2=true}function pt2(){F(`WebGLRenderer: Context Restored.`),P2=false;let e4=We2.autoReset,t3=et2.enabled,n3=et2.autoUpdate,r2=et2.needsUpdate,i3=et2.type;ut2(),We2.autoReset=e4,et2.enabled=t3,et2.autoUpdate=n3,et2.needsUpdate=r2,et2.type=i3}function yt2(e4){C(`WebGLRenderer: A WebGL context could not be created. Reason: `,e4.statusMessage)}function bt2(e4){let t3=e4.target;t3.removeEventListener(`dispose`,bt2),xt2(t3)}function xt2(e4){St2(e4),W2.remove(e4)}function St2(e4){let t3=W2.get(e4).programs;t3!==void 0&&(t3.forEach(function(e5){Ye2.releaseProgram(e5)}),e4.isShaderMaterial&&Ye2.releaseShaderCache(e4))}this.renderBufferDirect=function(e4,t3,n3,r2,i3,a3){t3===null&&(t3=Le2);let o3=i3.isMesh&&i3.matrixWorld.determinantAffine()<0,s3=qt2(e4,t3,n3,r2,i3);U2.setMaterial(r2,o3);let c2=n3.index,l3=1;if(r2.wireframe===true){if(c2=qe2.getWireframeAttribute(n3),c2===void 0)return;l3=2}let u2=n3.drawRange,d3=n3.attributes.position,f2=u2.start*l3,p3=(u2.start+u2.count)*l3;a3!==null&&(f2=Math.max(f2,a3.start*l3),p3=Math.min(p3,(a3.start+a3.count)*l3)),c2===null?d3!=null&&(f2=Math.max(f2,0),p3=Math.min(p3,d3.count)):(f2=Math.max(f2,0),p3=Math.min(p3,c2.count));let m3=p3-f2;if(m3<0||m3===1/0)return;K2.setup(i3,r2,s3,n3,c2);let h2,g3=at2;if(c2!==null&&(h2=Ke2.get(c2),g3=ot2,g3.setIndex(h2)),i3.isMesh)r2.wireframe===true?(U2.setLineWidth(r2.wireframeLinewidth*Be2()),g3.setMode(V2.LINES)):g3.setMode(V2.TRIANGLES);else if(i3.isLine){let e5=r2.linewidth;e5===void 0&&(e5=1),U2.setLineWidth(e5*Be2()),i3.isLineSegments?g3.setMode(V2.LINES):i3.isLineLoop?g3.setMode(V2.LINE_LOOP):g3.setMode(V2.LINE_STRIP)}else i3.isPoints?g3.setMode(V2.POINTS):i3.isSprite&&g3.setMode(V2.TRIANGLES);if(i3.isBatchedMesh){if(He2.get(`WEBGL_multi_draw`))g3.renderMultiDraw(i3._multiDrawStarts,i3._multiDrawCounts,i3._multiDrawCount);else{let e5=i3._multiDrawStarts,t4=i3._multiDrawCounts,n4=i3._multiDrawCount,a4=c2?Ke2.get(c2).bytesPerElement:1,o4=W2.get(r2).currentProgram.getUniforms();for(let r3=0;r3<n4;r3++)o4.setValue(V2,`_gl_DrawID`,r3),g3.render(e5[r3]/a4,t4[r3])}}else if(i3.isInstancedMesh)g3.renderInstances(f2,m3,i3.count);else if(n3.isInstancedBufferGeometry){let e5=n3._maxInstanceCount===void 0?1/0:n3._maxInstanceCount,t4=Math.min(n3.instanceCount,e5);g3.renderInstances(f2,m3,t4)}else g3.render(f2,m3)};function Ct2(e4,t3,n3,r2){I2!==null&&e4.isNodeMaterial&&I2.setObject(r2,e4),je2===true&&$e2.setState(e4,n3,false),e4.transparent===true&&e4.side===2&&e4.forceSinglePass===false?(e4.side=1,e4.needsUpdate=true,Ft2(e4,t3,r2),e4.side=0,e4.needsUpdate=true,Ft2(e4,t3,r2),e4.side=2):Ft2(e4,t3,r2)}this.compile=function(e4,t3,n3=null){n3===null&&(n3=e4),I2!==null&&I2.renderStart(e4,t3,n3),A2=Qe2.get(n3),A2.init(t3),re2.push(A2),n3.traverseVisible(function(e5){e5.isLight&&e5.layers.test(t3.layers)&&(A2.pushLight(e5),e5.castShadow&&A2.pushShadow(e5))}),e4!==n3&&e4.traverseVisible(function(e5){e5.isLight&&e5.layers.test(t3.layers)&&(A2.pushLight(e5),e5.castShadow&&A2.pushShadow(e5))}),A2.setupLights(),I2!==null&&I2.updateLights(A2.state.lightsArray),Me2=this.localClippingEnabled,je2=$e2.init(this.clippingPlanes,Me2),je2===true&&$e2.setGlobalState(this.clippingPlanes,t3),I2!==null&&et2.render(A2.state.shadowsArray,n3,t3);let r2=new Set;return e4.traverse(function(e5){if(!(e5.isMesh||e5.isPoints||e5.isLine||e5.isSprite))return;let i3=e5.material;if(i3){if(Array.isArray(i3))for(let a3=0;a3<i3.length;a3++){let o3=i3[a3];Ct2(o3,n3,t3,e5),r2.add(o3)}else Ct2(i3,n3,t3,e5),r2.add(i3)}}),A2=re2.pop(),I2!==null&&I2.renderEnd(),r2},this.compileAsync=function(e4,t3,n3=null){let r2=this.compile(e4,t3,n3);return new Promise(t4=>{function n4(){r2.forEach(function(e5){let t5=W2.get(e5).currentProgram;(t5===void 0||t5.isReady())&&r2.delete(e5)}),r2.size===0?t4(e4):setTimeout(n4,10)}He2.get(`KHR_parallel_shader_compile`)===null?setTimeout(n4,10):n4()})};let wt2=null;function Tt2(e4){wt2&&wt2(e4)}function Et2(){Ot2.stop()}function Dt2(){Ot2.start()}let Ot2=new ct;Ot2.setAnimationLoop(Tt2),typeof self<`u`&&Ot2.setContext(self),this.setAnimationLoop=function(e4){wt2=e4,dt2.setAnimationLoop(e4),e4===null?Ot2.stop():Ot2.start()},dt2.addEventListener(`sessionstart`,Et2),dt2.addEventListener(`sessionend`,Dt2),this.render=function(e4,t3){if(t3!==void 0&&t3.isCamera!==true){C(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P2===true)return;I2!==null&&I2.renderStart(e4,t3);let n3=dt2.enabled===true&&dt2.isPresenting===true,r2=ae2!==null&&(z2===null||n3)&&ae2.begin(M2,z2);if(e4.matrixWorldAutoUpdate===true&&e4.updateMatrixWorld(),t3.parent===null&&t3.matrixWorldAutoUpdate===true&&t3.updateMatrixWorld(),dt2.enabled===true&&dt2.isPresenting===true&&(ae2===null||ae2.isCompositing()===false)&&(dt2.cameraAutoUpdate===true&&dt2.updateCamera(t3),t3=dt2.getCamera()),e4.isScene===true&&e4.onBeforeRender(M2,e4,t3,z2),A2=Qe2.get(e4,re2.length),A2.init(t3),A2.state.textureUnits=G2.getTextureUnits(),re2.push(A2),Ne2.multiplyMatrices(t3.projectionMatrix,t3.matrixWorldInverse),t3.isArrayCamera?Ae2.setFromArrayCamera(t3):ke2.setFromProjectionMatrix(Ne2,Fe,t3.reversedDepth),Me2=this.localClippingEnabled,je2=$e2.init(this.clippingPlanes,Me2),k2=Ze2.get(e4,j2.length),k2.init(),j2.push(k2),this.info.render.frame++,dt2.enabled===true&&dt2.isPresenting===true){let e5=M2.xr.getDepthSensingMesh();e5!==null&&kt2(e5,t3,-1/0,M2.sortObjects)}kt2(e4,t3,0,M2.sortObjects),k2.finish(),I2!==null&&I2.updateLights(A2.state.lightsArray),M2.sortObjects===true&&k2.sort(we2,Te2),ze2=dt2.enabled===false||dt2.isPresenting===false||dt2.hasDepthSensing()===false,ze2&&nt2.addToRenderList(k2,e4),this.info.autoReset===true&&this.info.reset(),je2===true&&$e2.beginShadows();let i3=A2.state.shadowsArray;if(et2.render(i3,e4,t3),je2===true&&$e2.endShadows(),(r2&&ae2.hasRenderPass())===false){let n4=k2.opaque,r3=k2.transmissive;if(A2.setupLights(),t3.isArrayCamera){let i4=t3.cameras;if(r3.length>0)for(let t4=0,a3=i4.length;t4<a3;t4++)jt2(n4,r3,e4,i4[t4]);ze2&&nt2.render(e4);for(let t4=0,n5=i4.length;t4<n5;t4++){let n6=i4[t4];At2(k2,e4,n6,n6.viewport)}}else r3.length>0&&jt2(n4,r3,e4,t3),ze2&&nt2.render(e4),At2(k2,e4,t3)}z2!==null&&de2===0&&(G2.updateMultisampleRenderTarget(z2),G2.updateRenderTargetMipmap(z2)),r2&&ae2.end(M2),e4.isScene===true&&e4.onAfterRender(M2,e4,t3),K2.resetDefaultState(),fe2=-1,pe2=null,re2.pop(),re2.length>0?(A2=re2[re2.length-1],G2.setTextureUnits(A2.state.textureUnits),je2===true&&$e2.setGlobalState(M2.clippingPlanes,A2.state.camera)):A2=null,j2.pop(),k2=j2.length>0?j2[j2.length-1]:null,I2!==null&&I2.renderEnd()};function kt2(e4,t3,n3,r2){if(e4.visible===false)return;if(e4.layers.test(t3.layers)){if(e4.isGroup)n3=e4.renderOrder;else if(e4.isLOD)e4.autoUpdate===true&&e4.update(t3);else if(e4.isLight)A2.pushLight(e4),e4.castShadow&&A2.pushShadow(e4);else if(e4.isSprite){let i4=t3.isArrayCamera?Ae2:ke2;if(!e4.frustumCulled||e4.intersectsFrustum(i4)){r2&&Ie2.setFromMatrixPosition(e4.matrixWorld).applyMatrix4(Ne2);let i5=Je2.update(e4),a3=e4.material;a3.visible&&k2.push(e4,i5,a3,n3,Ie2.z,null,t3)}}else if(e4.isMesh||e4.isLine||e4.isPoints){let i4=t3.isArrayCamera?Ae2:ke2;if(!e4.frustumCulled||e4.intersectsFrustum(i4)){let i5=Je2.update(e4),a3=e4.material;if(r2&&(e4.boundingSphere===void 0?(i5.boundingSphere===null&&i5.computeBoundingSphere(),Ie2.copy(i5.boundingSphere.center)):(e4.boundingSphere===null&&e4.computeBoundingSphere(),Ie2.copy(e4.boundingSphere.center)),Ie2.applyMatrix4(e4.matrixWorld).applyMatrix4(Ne2)),Array.isArray(a3)){let r3=i5.groups;for(let o3=0,s3=r3.length;o3<s3;o3++){let s4=r3[o3],c2=a3[s4.materialIndex];c2&&c2.visible&&k2.push(e4,i5,c2,n3,Ie2.z,s4,t3)}}else a3.visible&&k2.push(e4,i5,a3,n3,Ie2.z,null,t3)}}}let i3=e4.children;for(let e5=0,a3=i3.length;e5<a3;e5++)kt2(i3[e5],t3,n3,r2)}function At2(e4,t3,n3,r2){let{opaque:i3,transmissive:a3,transparent:o3}=e4;A2.setupLightsView(n3),je2===true&&$e2.setGlobalState(M2.clippingPlanes,n3),r2&&U2.viewport(he2.copy(r2)),i3.length>0&&Mt2(i3,t3,n3),a3.length>0&&Mt2(a3,t3,n3),o3.length>0&&Mt2(o3,t3,n3),U2.buffers.depth.setTest(true),U2.buffers.depth.setMask(true),U2.buffers.color.setMask(true),U2.setPolygonOffset(false)}function jt2(e4,t3,n3,r2){if((n3.isScene===true?n3.overrideMaterial:null)!==null)return;if(A2.state.transmissionRenderTarget[r2.id]===void 0){let e5=He2.has(`EXT_color_buffer_half_float`)||He2.has(`EXT_color_buffer_float`);A2.state.transmissionRenderTarget[r2.id]=new T(1,1,{generateMipmaps:true,type:e5?_:_e,minFilter:h,samples:Math.max(4,Ue2.samples),stencilBuffer:a2,resolveDepthBuffer:false,resolveStencilBuffer:false,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,colorSpace:Re.workingColorSpace})}let i3=A2.state.transmissionRenderTarget[r2.id],o3=r2.viewport||he2;i3.setSize(o3.z*M2.transmissionResolutionScale,o3.w*M2.transmissionResolutionScale);let s3=M2.getRenderTarget(),c2=M2.getActiveCubeFace(),l3=M2.getActiveMipmapLevel();M2.setRenderTarget(i3),M2.getClearColor(ye2),be2=M2.getClearAlpha(),be2<1&&M2.setClearColor(16777215,.5),M2.clear(),ze2&&nt2.render(n3);let u2=M2.toneMapping;M2.toneMapping=0;let d3=r2.viewport;if(r2.viewport!==void 0&&(r2.viewport=void 0),A2.setupLightsView(r2),je2===true&&$e2.setGlobalState(M2.clippingPlanes,r2),Mt2(e4,n3,r2),G2.updateMultisampleRenderTarget(i3),G2.updateRenderTargetMipmap(i3),He2.has(`WEBGL_multisampled_render_to_texture`)===false){let e5=false;for(let i4=0,a3=t3.length;i4<a3;i4++){let{object:a4,geometry:o4,material:s4,group:c3}=t3[i4];if(s4.side===2&&a4.layers.test(r2.layers)){let t4=s4.side;s4.side=1,s4.needsUpdate=true,Nt2(a4,n3,r2,o4,s4,c3),s4.side=t4,s4.needsUpdate=true,e5=true}}e5===true&&(G2.updateMultisampleRenderTarget(i3),G2.updateRenderTargetMipmap(i3))}M2.setRenderTarget(s3,c2,l3),M2.setClearColor(ye2,be2),d3!==void 0&&(r2.viewport=d3),M2.toneMapping=u2}function Mt2(e4,t3,n3){let r2=t3.isScene===true?t3.overrideMaterial:null;for(let i3=0,a3=e4.length;i3<a3;i3++){let a4=e4[i3],{object:o3,geometry:s3,group:c2}=a4,l3=a4.material;l3.allowOverride===true&&r2!==null&&(l3=r2),o3.layers.test(n3.layers)&&Nt2(o3,t3,n3,s3,l3,c2)}}function Nt2(e4,t3,n3,r2,i3,a3){I2!==null&&i3.isNodeMaterial&&I2.setObject(e4,i3),e4.onBeforeRender(M2,t3,n3,r2,i3,a3),e4.modelViewMatrix.multiplyMatrices(n3.matrixWorldInverse,e4.matrixWorld),e4.normalMatrix.getNormalMatrix(e4.modelViewMatrix),i3.onBeforeRender(M2,t3,n3,r2,e4,a3),i3.transparent===true&&i3.side===2&&i3.forceSinglePass===false?(i3.side=1,i3.needsUpdate=true,M2.renderBufferDirect(n3,t3,r2,i3,e4,a3),i3.side=0,i3.needsUpdate=true,M2.renderBufferDirect(n3,t3,r2,i3,e4,a3),i3.side=2):M2.renderBufferDirect(n3,t3,r2,i3,e4,a3),e4.onAfterRender(M2,t3,n3,r2,i3,a3)}function Pt2(e4){let t3=0;for(let n3 of e4)n3.texture!==null&&t3++;return t3}function Ft2(e4,t3,n3){t3.isScene!==true&&(t3=Le2);let r2=W2.get(e4),i3=A2.state.lights,a3=A2.state.shadowsArray,o3=i3.state.version,s3=Ye2.getParameters(e4,i3.state,a3,t3,n3,A2.state.lightProbeGridArray),c2=Ye2.getProgramCacheKey(s3),l3=r2.programs;r2.environment=e4.isMeshStandardMaterial||e4.isMeshLambertMaterial||e4.isMeshPhongMaterial?t3.environment:null,r2.fog=t3.fog;let u2=e4.isMeshStandardMaterial||e4.isMeshLambertMaterial&&!e4.envMap||e4.isMeshPhongMaterial&&!e4.envMap;r2.envMap=Ge2.get(e4.envMap||r2.environment,u2),r2.envMapRotation=r2.environment!==null&&e4.envMap===null?t3.environmentRotation:e4.envMapRotation,l3===void 0&&(e4.addEventListener(`dispose`,bt2),l3=new Map,r2.programs=l3,r2.programVariants=new Map);let d3=l3.get(c2);if(d3!==void 0){if(r2.currentProgram===d3&&r2.lightsStateVersion===o3)return Kt2(e4,s3),d3}else s3.uniforms=Ye2.getUniforms(e4),I2!==null&&e4.isNodeMaterial&&I2.build(e4,n3,s3),e4.onBeforeCompile(s3,M2),d3=Ye2.acquireProgram(s3,c2),l3.set(c2,d3),r2.uniforms=s3.uniforms;let f2=r2.uniforms;return(!e4.isShaderMaterial&&!e4.isRawShaderMaterial||e4.clipping===true)&&(f2.clippingPlanes=$e2.uniform),Kt2(e4,s3),r2.needsLights=Yt2(e4),r2.lightsStateVersion=o3,r2.needsLights&&(f2.ambientLightColor.value=i3.state.ambient,f2.lightProbe.value=i3.state.probe,f2.sunLights.value=i3.state.sun,f2.sunLightShadows.value=i3.state.sunShadow,f2.directionalLights.value=i3.state.directional,f2.directionalLightShadows.value=i3.state.directionalShadow,f2.spotLights.value=i3.state.spot,f2.spotLightShadows.value=i3.state.spotShadow,f2.rectAreaLights.value=i3.state.rectArea,f2.ltc_1.value=i3.state.rectAreaLTC1,f2.ltc_2.value=i3.state.rectAreaLTC2,f2.pointLights.value=i3.state.point,f2.pointLightShadows.value=i3.state.pointShadow,f2.hemisphereLights.value=i3.state.hemi,f2.sunShadowMatrix.value=i3.state.sunShadowMatrix,f2.sunShadowCascade.value=i3.state.sunShadowCascade,f2.directionalShadowMatrix.value=i3.state.directionalShadowMatrix,f2.spotLightMatrix.value=i3.state.spotLightMatrix,f2.spotLightMap.value=i3.state.spotLightMap,f2.pointShadowMatrix.value=i3.state.pointShadowMatrix),r2.numLightProbeGrids=Pt2(A2.state.lightProbeGridArray),r2.currentProgram=d3,r2.uniformsList=null,d3}function Ut2(e4,t3,n3,r2,i3){let a3=W2.get(e4),o3=a3.currentProgram.id+`,`+r2+`,`+i3,s3=a3.programVariants.get(o3);return s3===void 0?(s3=Ft2(e4,t3,n3),a3.programVariants.set(o3,s3)):(a3.currentProgram=s3,a3.uniformsList=null,a3.outputColorSpace=r2,a3.toneMapping=i3),s3}function Gt2(e4){if(e4.uniformsList===null){let t3=e4.currentProgram.getUniforms();e4.uniformsList=er.seqWithValue(t3.seq,e4.uniforms)}return e4.uniformsList}function Kt2(e4,t3){let n3=W2.get(e4);n3.outputColorSpace=t3.outputColorSpace,n3.batching=t3.batching,n3.batchingColor=t3.batchingColor,n3.instancing=t3.instancing,n3.instancingColor=t3.instancingColor,n3.instancingMorph=t3.instancingMorph,n3.skinning=t3.skinning,n3.morphTargets=t3.morphTargets,n3.morphNormals=t3.morphNormals,n3.morphColors=t3.morphColors,n3.morphTargetsCount=t3.morphTargetsCount,n3.numClippingPlanes=t3.numClippingPlanes,n3.numIntersection=t3.numClipIntersection,n3.vertexAlphas=t3.vertexAlphas,n3.vertexTangents=t3.vertexTangents,n3.toneMapping=t3.toneMapping}function qt2(e4,t3,n3,r2,i3){t3.isScene!==true&&(t3=Le2),G2.resetTextureUnits();let a3=t3.fog,o3=r2.isMeshStandardMaterial||r2.isMeshLambertMaterial||r2.isMeshPhongMaterial?t3.environment:null,s3=z2===null?M2.outputColorSpace:z2.isXRRenderTarget===true?z2.texture.colorSpace:Re.workingColorSpace,c2=r2.isMeshStandardMaterial||r2.isMeshLambertMaterial&&!r2.envMap||r2.isMeshPhongMaterial&&!r2.envMap,l3=Ge2.get(r2.envMap||o3,c2),u2=r2.vertexColors===true&&!!n3.attributes.color&&n3.attributes.color.itemSize===4,d3=!!n3.attributes.tangent&&(!!r2.normalMap||r2.anisotropy>0),f2=!!n3.morphAttributes.position,p3=!!n3.morphAttributes.normal,m3=!!n3.morphAttributes.color,h2=0;r2.toneMapped&&(z2===null||z2.isXRRenderTarget===true)&&(h2=M2.toneMapping);let g3=n3.morphAttributes.position||n3.morphAttributes.normal||n3.morphAttributes.color,_2=g3===void 0?0:g3.length,v3=W2.get(r2),y2=A2.state.lights;if(je2===true&&(Me2===true||e4!==pe2)){let t4=e4===pe2&&r2.id===fe2;$e2.setState(r2,e4,t4)}let b3=false,x3=false;r2.version===v3.__version?v3.needsLights&&v3.lightsStateVersion!==y2.state.version||i3.isBatchedMesh&&v3.batching===false||!i3.isBatchedMesh&&v3.batching===true||i3.isBatchedMesh&&v3.batchingColor===true&&i3._colorsTexture===null||i3.isBatchedMesh&&v3.batchingColor===false&&i3._colorsTexture!==null||i3.isInstancedMesh&&v3.instancing===false||!i3.isInstancedMesh&&v3.instancing===true||i3.isSkinnedMesh&&v3.skinning===false||!i3.isSkinnedMesh&&v3.skinning===true||i3.isInstancedMesh&&v3.instancingColor===true&&i3.instanceColor===null||i3.isInstancedMesh&&v3.instancingColor===false&&i3.instanceColor!==null||i3.isInstancedMesh&&v3.instancingMorph===true&&i3.morphTexture===null||i3.isInstancedMesh&&v3.instancingMorph===false&&i3.morphTexture!==null?b3=true:v3.envMap===l3?r2.fog===true&&v3.fog!==a3||v3.numClippingPlanes!==void 0&&(v3.numClippingPlanes!==$e2.numPlanes||v3.numIntersection!==$e2.numIntersection)?b3=true:v3.vertexAlphas===u2&&v3.vertexTangents===d3&&v3.morphTargets===f2&&v3.morphNormals===p3&&v3.morphColors===m3&&v3.morphTargetsCount===_2&&v3.numLightProbeGrids===Pt2(A2.state.lightProbeGridArray)?(v3.outputColorSpace!==s3||v3.toneMapping!==h2)&&(x3=true):b3=true:b3=true:(b3=true,v3.__version=r2.version);let S3=v3.currentProgram;(b3===true||x3===true)&&(S3=x3===true?Ut2(r2,t3,i3,s3,h2):Ft2(r2,t3,i3),I2&&r2.isNodeMaterial&&I2.onUpdateProgram(r2,S3,v3));let C2=false,w2=false,T2=false,E2=S3.getUniforms(),D3=v3.uniforms;if(U2.useProgram(S3.program)&&(C2=true,w2=true,T2=true),r2.id!==fe2&&(fe2=r2.id,w2=true),C2||pe2!==e4){U2.buffers.depth.getReversed()&&e4.reversedDepth!==true&&(e4._reversedDepth=true,e4.updateProjectionMatrix()),E2.setValue(V2,`projectionMatrix`,e4.projectionMatrix),E2.setValue(V2,`viewMatrix`,e4.matrixWorldInverse);let t4=E2.map.cameraPosition;t4!==void 0&&t4.setValue(V2,Pe2.setFromMatrixPosition(e4.matrixWorld)),Ue2.logarithmicDepthBuffer&&E2.setValue(V2,`logDepthBufFC`,2/(Math.log(e4.far+1)/Math.LN2)),(r2.isMeshPhongMaterial||r2.isMeshToonMaterial||r2.isMeshLambertMaterial||r2.isMeshBasicMaterial||r2.isMeshStandardMaterial||r2.isShaderMaterial)&&E2.setValue(V2,`isOrthographic`,e4.isOrthographicCamera===true),pe2!==e4&&(pe2=e4,w2=true,T2=true)}if(v3.needsLights&&(y2.state.sunShadowMap.length>0&&E2.setValue(V2,`sunShadowMap`,y2.state.sunShadowMap,G2),y2.state.directionalShadowMap.length>0&&E2.setValue(V2,`directionalShadowMap`,y2.state.directionalShadowMap,G2),y2.state.spotShadowMap.length>0&&E2.setValue(V2,`spotShadowMap`,y2.state.spotShadowMap,G2),y2.state.pointShadowMap.length>0&&E2.setValue(V2,`pointShadowMap`,y2.state.pointShadowMap,G2)),i3.isSkinnedMesh){E2.setOptional(V2,i3,`bindMatrix`),E2.setOptional(V2,i3,`bindMatrixInverse`);let e5=i3.skeleton;e5&&(e5.boneTexture===null&&e5.computeBoneTexture(),E2.setValue(V2,`boneTexture`,e5.boneTexture,G2))}i3.isBatchedMesh&&(E2.setOptional(V2,i3,`batchingTexture`),E2.setValue(V2,`batchingTexture`,i3._matricesTexture,G2),E2.setOptional(V2,i3,`batchingIdTexture`),E2.setValue(V2,`batchingIdTexture`,i3._indirectTexture,G2),E2.setOptional(V2,i3,`batchingColorTexture`),i3._colorsTexture!==null&&E2.setValue(V2,`batchingColorTexture`,i3._colorsTexture,G2));let O3=n3.morphAttributes;if((O3.position!==void 0||O3.normal!==void 0||O3.color!==void 0)&&it2.update(i3,n3,S3),(w2||v3.receiveShadow!==i3.receiveShadow)&&(v3.receiveShadow=i3.receiveShadow,E2.setValue(V2,`receiveShadow`,i3.receiveShadow)),(r2.isMeshStandardMaterial||r2.isMeshLambertMaterial||r2.isMeshPhongMaterial)&&r2.envMap===null&&t3.environment!==null&&(D3.envMapIntensity.value=t3.environmentIntensity),D3.dfgLUT!==void 0&&(D3.dfgLUT.value=_i()),w2){if(E2.setValue(V2,`toneMappingExposure`,M2.toneMappingExposure),v3.needsLights&&Jt2(D3,T2),a3&&r2.fog===true&&Xe2.refreshFogUniforms(D3,a3),Xe2.refreshMaterialUniforms(D3,r2,Ce2,Se2,A2.state.transmissionRenderTarget[e4.id]),v3.needsLights&&v3.numLightProbeGrids>0){let e5=te2,t4=0;for(let n4 of A2.state.lightProbeGridArray)n4.texture!==null&&(e5.textures[t4]=n4.texture,e5.min[t4]=n4.boundingBox.min,e5.max[t4]=n4.boundingBox.max,e5.resolution[t4]=n4.resolution,t4++);for(let n4 in e5)e5[n4].length=t4;D3.probesSH.value=e5.textures,D3.probesMin.value=e5.min,D3.probesMax.value=e5.max,D3.probesResolution.value=e5.resolution}er.upload(V2,Gt2(v3),D3,G2)}if(r2.isShaderMaterial&&r2.uniformsNeedUpdate===true&&(er.upload(V2,Gt2(v3),D3,G2),r2.uniformsNeedUpdate=false),r2.isSpriteMaterial&&E2.setValue(V2,`center`,i3.center),E2.setValue(V2,`modelViewMatrix`,i3.modelViewMatrix),E2.setValue(V2,`normalMatrix`,i3.normalMatrix),E2.setValue(V2,`modelMatrix`,i3.matrixWorld),r2.uniformsGroups!==void 0){let e5=r2.uniformsGroups;for(let t4=0,n4=e5.length;t4<n4;t4++){let n5=e5[t4];q2.update(n5,S3),q2.bind(n5,S3)}}return S3}function Jt2(e4,t3){e4.ambientLightColor.needsUpdate=t3,e4.lightProbe.needsUpdate=t3,e4.sunLights.needsUpdate=t3,e4.sunLightShadows.needsUpdate=t3,e4.directionalLights.needsUpdate=t3,e4.directionalLightShadows.needsUpdate=t3,e4.pointLights.needsUpdate=t3,e4.pointLightShadows.needsUpdate=t3,e4.spotLights.needsUpdate=t3,e4.spotLightShadows.needsUpdate=t3,e4.rectAreaLights.needsUpdate=t3,e4.hemisphereLights.needsUpdate=t3}function Yt2(e4){return e4.isMeshLambertMaterial||e4.isMeshToonMaterial||e4.isMeshPhongMaterial||e4.isMeshStandardMaterial||e4.isShadowMaterial||e4.isShaderMaterial&&e4.lights===true}this.getActiveCubeFace=function(){return ue2},this.getActiveMipmapLevel=function(){return de2},this.getRenderTarget=function(){return z2},this.setRenderTargetTextures=function(e4,t3,n3){let r2=W2.get(e4);r2.__autoAllocateDepthBuffer=e4.resolveDepthBuffer===false,r2.__autoAllocateDepthBuffer===false&&(r2.__useRenderToTexture=false),W2.get(e4.texture).__webglTexture=t3,W2.get(e4.depthTexture).__webglTexture=r2.__autoAllocateDepthBuffer?void 0:n3,r2.__hasExternalTextures=true},this.setRenderTargetFramebuffer=function(e4,t3){let n3=W2.get(e4);n3.__webglFramebuffer=t3,n3.__useDefaultFramebuffer=t3===void 0},this.setRenderTarget=function(e4,t3=0,n3=0){z2=e4,ue2=t3,de2=n3;let r2=null,i3=false,a3=false;if(e4){let o3=W2.get(e4);if(o3.__useDefaultFramebuffer!==void 0){U2.bindFramebuffer(V2.FRAMEBUFFER,o3.__webglFramebuffer),he2.copy(e4.viewport),ge2.copy(e4.scissor),ve2=e4.scissorTest,U2.viewport(he2),U2.scissor(ge2),U2.setScissorTest(ve2),fe2=-1;return}if(o3.__webglFramebuffer===void 0)G2.setupRenderTarget(e4);else if(o3.__hasExternalTextures)G2.rebindTextures(e4,W2.get(e4.texture).__webglTexture,W2.get(e4.depthTexture).__webglTexture);else if(e4.depthBuffer){let t4=e4.depthTexture;if(o3.__boundDepthTexture!==t4){if(t4!==null&&W2.has(t4)&&(e4.width!==t4.image.width||e4.height!==t4.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G2.setupDepthRenderbuffer(e4)}}let s3=e4.texture;(s3.isData3DTexture||s3.isDataArrayTexture||s3.isCompressedArrayTexture)&&(a3=true);let c2=W2.get(e4).__webglFramebuffer;e4.isWebGLCubeRenderTarget?(r2=Array.isArray(c2[t3])?c2[t3][n3]:c2[t3],i3=true):r2=e4.samples>0&&G2.useMultisampledRTT(e4)===false?W2.get(e4).__webglMultisampledFramebuffer:Array.isArray(c2)?c2[n3]:c2,he2.copy(e4.viewport),ge2.copy(e4.scissor),ve2=e4.scissorTest}else he2.copy(Ee2).multiplyScalar(Ce2).floor(),ge2.copy(De2).multiplyScalar(Ce2).floor(),ve2=Oe2;if(n3!==0&&(r2=se2),U2.bindFramebuffer(V2.FRAMEBUFFER,r2)&&U2.drawBuffers(e4,r2),U2.viewport(he2),U2.scissor(ge2),U2.setScissorTest(ve2),i3){let r3=W2.get(e4.texture);V2.framebufferTexture2D(V2.FRAMEBUFFER,V2.COLOR_ATTACHMENT0,V2.TEXTURE_CUBE_MAP_POSITIVE_X+t3,r3.__webglTexture,n3)}else if(a3){let r3=t3;for(let t4=0;t4<e4.textures.length;t4++){let i4=W2.get(e4.textures[t4]);V2.framebufferTextureLayer(V2.FRAMEBUFFER,V2.COLOR_ATTACHMENT0+t4,i4.__webglTexture,n3,r3)}}else if(e4!==null&&n3!==0){let t4=W2.get(e4.texture);V2.framebufferTexture2D(V2.FRAMEBUFFER,V2.COLOR_ATTACHMENT0,V2.TEXTURE_2D,t4.__webglTexture,n3)}fe2=-1};function Xt2(e4){let t3=W2.get(e4);return(t3.__readFormat!==e4.format||t3.__readType!==e4.type)&&(t3.__readFormat=e4.format,t3.__readType=e4.type,t3.__formatReadable=Ue2.textureFormatReadable(e4.format),t3.__typeReadable=Ue2.textureTypeReadable(e4.type)),t3}this.readRenderTargetPixels=function(e4,t3,n3,r2,i3,a3,o3,s3=0){if(!(e4&&e4.isWebGLRenderTarget)){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c2=W2.get(e4).__webglFramebuffer;if(e4.isWebGLCubeRenderTarget&&o3!==void 0&&(c2=c2[o3],Array.isArray(c2)&&(c2=c2[0])),c2){U2.bindFramebuffer(V2.FRAMEBUFFER,c2);try{let o4=e4.textures[s3],c3=o4.format,l3=o4.type;e4.textures.length>1&&V2.readBuffer(V2.COLOR_ATTACHMENT0+s3);let u2=Xt2(o4);if(u2.__formatReadable===false){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u2.__typeReadable===false){C(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t3>=0&&t3<=e4.width-r2&&n3>=0&&n3<=e4.height-i3&&V2.readPixels(t3,n3,r2,i3,st2.convert(c3),st2.convert(l3),a3)}finally{let e5=z2===null?null:W2.get(z2).__webglFramebuffer;U2.bindFramebuffer(V2.FRAMEBUFFER,e5)}}},this.readRenderTargetPixelsAsync=async function(e4,t3,n3,r2,i3,a3,o3,s3=0){if(!(e4&&e4.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c2=W2.get(e4).__webglFramebuffer;if(e4.isWebGLCubeRenderTarget&&o3!==void 0&&(c2=c2[o3],Array.isArray(c2)&&(c2=c2[0])),c2){if(t3>=0&&t3<=e4.width-r2&&n3>=0&&n3<=e4.height-i3){U2.bindFramebuffer(V2.FRAMEBUFFER,c2);let o4=e4.textures[s3],l3=o4.format,u2=o4.type;e4.textures.length>1&&V2.readBuffer(V2.COLOR_ATTACHMENT0+s3);let d3=Xt2(o4);if(d3.__formatReadable===false)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d3.__typeReadable===false)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f2=V2.createBuffer();V2.bindBuffer(V2.PIXEL_PACK_BUFFER,f2),V2.bufferData(V2.PIXEL_PACK_BUFFER,a3.byteLength,V2.STREAM_READ),V2.readPixels(t3,n3,r2,i3,st2.convert(l3),st2.convert(u2),0),V2.bindBuffer(V2.PIXEL_PACK_BUFFER,null);let p3=z2===null?null:W2.get(z2).__webglFramebuffer;U2.bindFramebuffer(V2.FRAMEBUFFER,p3);let m3=V2.fenceSync(V2.SYNC_GPU_COMMANDS_COMPLETE,0);return V2.flush(),await N(V2,m3,4),V2.bindBuffer(V2.PIXEL_PACK_BUFFER,f2),V2.getBufferSubData(V2.PIXEL_PACK_BUFFER,0,a3),V2.bindBuffer(V2.PIXEL_PACK_BUFFER,null),V2.deleteBuffer(f2),V2.deleteSync(m3),a3}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e4,t3=null,n3=0){let r2=2**-n3,i3=Math.floor(e4.image.width*r2),a3=Math.floor(e4.image.height*r2),o3=t3===null?0:t3.x,s3=t3===null?0:t3.y;G2.setTexture2D(e4,0),V2.copyTexSubImage2D(V2.TEXTURE_2D,n3,0,0,o3,s3,i3,a3),U2.unbindTexture()},this.copyTextureToTexture=function(e4,t3,n3=null,r2=null,i3=0,a3=0){let o3,s3,c2,l3,u2,d3,f2,p3,m3,h2=e4.isCompressedTexture?e4.mipmaps[a3]:e4.image;if(n3!==null)o3=n3.max.x-n3.min.x,s3=n3.max.y-n3.min.y,c2=n3.isBox3?n3.max.z-n3.min.z:1,l3=n3.min.x,u2=n3.min.y,d3=n3.isBox3?n3.min.z:0;else{let t4=2**-i3;o3=Math.floor(h2.width*t4),s3=Math.floor(h2.height*t4),c2=e4.isDataArrayTexture?h2.depth:e4.isData3DTexture?Math.floor(h2.depth*t4):1,l3=0,u2=0,d3=0}r2===null?(f2=0,p3=0,m3=0):(f2=r2.x,p3=r2.y,m3=r2.z);let g3=st2.convert(t3.format),_2=st2.convert(t3.type),v3;t3.isData3DTexture?(G2.setTexture3D(t3,0),v3=V2.TEXTURE_3D):t3.isDataArrayTexture||t3.isCompressedArrayTexture?(G2.setTexture2DArray(t3,0),v3=V2.TEXTURE_2D_ARRAY):(G2.setTexture2D(t3,0),v3=V2.TEXTURE_2D),U2.activeTexture(V2.TEXTURE0),U2.pixelStorei(V2.UNPACK_FLIP_Y_WEBGL,t3.flipY),U2.pixelStorei(V2.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t3.premultiplyAlpha),U2.pixelStorei(V2.UNPACK_ALIGNMENT,t3.unpackAlignment);let y2=U2.getParameter(V2.UNPACK_ROW_LENGTH),b3=U2.getParameter(V2.UNPACK_IMAGE_HEIGHT),x3=U2.getParameter(V2.UNPACK_SKIP_PIXELS),S3=U2.getParameter(V2.UNPACK_SKIP_ROWS),C2=U2.getParameter(V2.UNPACK_SKIP_IMAGES);U2.pixelStorei(V2.UNPACK_ROW_LENGTH,h2.width),U2.pixelStorei(V2.UNPACK_IMAGE_HEIGHT,h2.height),U2.pixelStorei(V2.UNPACK_SKIP_PIXELS,l3),U2.pixelStorei(V2.UNPACK_SKIP_ROWS,u2),U2.pixelStorei(V2.UNPACK_SKIP_IMAGES,d3);let w2=e4.isDataArrayTexture||e4.isData3DTexture,T2=t3.isDataArrayTexture||t3.isData3DTexture;if(e4.isDepthTexture){let n4=W2.get(e4),r3=W2.get(t3),h3=W2.get(n4.__renderTarget),g4=W2.get(r3.__renderTarget);U2.bindFramebuffer(V2.READ_FRAMEBUFFER,h3.__webglFramebuffer),U2.bindFramebuffer(V2.DRAW_FRAMEBUFFER,g4.__webglFramebuffer);for(let n5=0;n5<c2;n5++)w2&&(V2.framebufferTextureLayer(V2.READ_FRAMEBUFFER,V2.COLOR_ATTACHMENT0,W2.get(e4).__webglTexture,i3,d3+n5),V2.framebufferTextureLayer(V2.DRAW_FRAMEBUFFER,V2.COLOR_ATTACHMENT0,W2.get(t3).__webglTexture,a3,m3+n5)),V2.blitFramebuffer(l3,u2,l3+o3,u2+s3,f2,p3,f2+o3,p3+s3,V2.DEPTH_BUFFER_BIT,V2.NEAREST);U2.bindFramebuffer(V2.READ_FRAMEBUFFER,null),U2.bindFramebuffer(V2.DRAW_FRAMEBUFFER,null)}else if(i3!==0||e4.isRenderTargetTexture||W2.has(e4)){let n4=W2.get(e4),r3=W2.get(t3);U2.bindFramebuffer(V2.READ_FRAMEBUFFER,ce2),U2.bindFramebuffer(V2.DRAW_FRAMEBUFFER,R2);for(let e5=0;e5<c2;e5++)w2?V2.framebufferTextureLayer(V2.READ_FRAMEBUFFER,V2.COLOR_ATTACHMENT0,n4.__webglTexture,i3,d3+e5):V2.framebufferTexture2D(V2.READ_FRAMEBUFFER,V2.COLOR_ATTACHMENT0,V2.TEXTURE_2D,n4.__webglTexture,i3),T2?V2.framebufferTextureLayer(V2.DRAW_FRAMEBUFFER,V2.COLOR_ATTACHMENT0,r3.__webglTexture,a3,m3+e5):V2.framebufferTexture2D(V2.DRAW_FRAMEBUFFER,V2.COLOR_ATTACHMENT0,V2.TEXTURE_2D,r3.__webglTexture,a3),i3===0?T2?V2.copyTexSubImage3D(v3,a3,f2,p3,m3+e5,l3,u2,o3,s3):V2.copyTexSubImage2D(v3,a3,f2,p3,l3,u2,o3,s3):V2.blitFramebuffer(l3,u2,l3+o3,u2+s3,f2,p3,f2+o3,p3+s3,V2.COLOR_BUFFER_BIT,V2.NEAREST);U2.bindFramebuffer(V2.READ_FRAMEBUFFER,null),U2.bindFramebuffer(V2.DRAW_FRAMEBUFFER,null)}else T2?e4.isDataTexture||e4.isData3DTexture?V2.texSubImage3D(v3,a3,f2,p3,m3,o3,s3,c2,g3,_2,h2.data):t3.isCompressedArrayTexture?V2.compressedTexSubImage3D(v3,a3,f2,p3,m3,o3,s3,c2,g3,h2.data):V2.texSubImage3D(v3,a3,f2,p3,m3,o3,s3,c2,g3,_2,h2):e4.isDataTexture?V2.texSubImage2D(V2.TEXTURE_2D,a3,f2,p3,o3,s3,g3,_2,h2.data):e4.isCompressedTexture?V2.compressedTexSubImage2D(V2.TEXTURE_2D,a3,f2,p3,h2.width,h2.height,g3,h2.data):V2.texSubImage2D(V2.TEXTURE_2D,a3,f2,p3,o3,s3,g3,_2,h2);U2.pixelStorei(V2.UNPACK_ROW_LENGTH,y2),U2.pixelStorei(V2.UNPACK_IMAGE_HEIGHT,b3),U2.pixelStorei(V2.UNPACK_SKIP_PIXELS,x3),U2.pixelStorei(V2.UNPACK_SKIP_ROWS,S3),U2.pixelStorei(V2.UNPACK_SKIP_IMAGES,C2),a3===0&&t3.generateMipmaps===true&&t3.mipmapsAutoUpdate===true&&V2.generateMipmap(v3),U2.unbindTexture()},this.initRenderTarget=function(e4){W2.get(e4).__webglFramebuffer===void 0&&G2.setupRenderTarget(e4)},this.initTexture=function(e4){e4.isCubeTexture?G2.setTextureCube(e4,0):e4.isData3DTexture?G2.setTexture3D(e4,0):e4.isDataArrayTexture||e4.isCompressedArrayTexture?G2.setTexture2DArray(e4,0):G2.setTexture2D(e4,0),U2.unbindTexture()},this.resetState=function(){ue2=0,de2=0,z2=null,U2.reset(),K2.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Fe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e3){this._outputColorSpace=e3;let t2=this.getContext();t2.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(e3),t2.unpackColorSpace=Re._getUnpackColorSpace()}},yi=[`steep japanese powder forest at dusk`,`park city pipe in a storm`,`desert dunes but snow`,`backcountry tricks at golden hour`,`powder forest carve at golden hour`],J=(e3,t2,n2)=>Math.max(t2,Math.min(n2,e3)),bi=Math.PI/180;function xi(e3,t2=12){return e3.trim().toLowerCase().split(/\s+/).slice(0,t2).map(e4=>e4.slice(0,32)).join(` `)}function Si(e3){let t2=2166136261;for(let n2=0;n2<e3.length;n2++)t2=Math.imul(t2^e3.charCodeAt(n2),16777619);return(t2>>>0).toString(16).padStart(8,`0`)}function Ci(e3){let t2=e3>>>0;return()=>(t2=Math.imul(1664525,t2)+1013904223>>>0,t2/4294967296)}var wi=e3=>Math.round(e3*100)/100,Ti=e3=>Math.round(e3/2)*2,Ei=e3=>{let t2=J(e3,0,1);return t2*t2*(3-2*t2)};function Di(e3,t2){if(e3.prompt===yi[3]&&t2<193){let n3=9*Ei(t2/32)*(1-Ei((t2-58)/34));return t2<156?n3:n3+Ei((t2-156)/37)*Di(e3,193)}let n2=J(t2/e3.finish.s,0,1);return e3.finish.x*n2+(1-Math.abs(2*n2-1)**6)*(3.8*Math.sin(t2/48)+1.55*Math.sin(t2/28))}function Oi(e3,t2,n2,r2,i2=1){let[a2,o2,s2]={log:[.84,16,.82],tree:[1.05,1.05,8.4],rock:[3.5,3.5,2.1],cabin:[10,10,5.2],kicker:[10,10,2.25],rail:[.52,14,.78],box:[1.8,14,.72],pipe:[26,106,5.7],drop:[14,20,3.65],sign:[.32,.32,3],gate:[13,.3,6.8],flag:[22,.3,5.8]}[e3];return{id:r2,kind:e3,x:wi(t2),s:wi(n2),w:wi(a2*i2),l:wi(o2*i2),h:wi(s2*i2)}}function ki(e3,t2){let n2=xi(e3)||yi[0];t2>>>=0;let r2=Ci(parseInt(Si(n2+`|`+t2),16)),i2=/desert|dunes?|sahara|sand/.test(n2),a2=/park|pipe|parkway|freestyle|terrain park/.test(n2),o2=/forest carve|forest run|trees at golden/.test(n2),s2=/backcountry|freeride/.test(n2),c2=/forest|japan|pine|wood|glade|cedar/.test(n2),l2=/cliff|canyon|extreme|drop|jagged|crag/.test(n2),u2=/storm|blizzard|whiteout|squall/.test(n2),d2={version:1,prompt:n2,seed:t2,steepness:/gentle|easy|mellow|beginner/.test(n2)?16:/steep|extreme/.test(n2)?26:i2?19:a2?22:o2?19:s2?23:21+Math.floor(r2()*4),snow:/ice|icy|frozen/.test(n2)?`ice`:/powder|deep/.test(n2)||c2||s2?`powder`:`packed`,shape:i2?`dunes`:a2?`park`:/bowl|valley|basin/.test(n2)?`bowl`:`alpine`,treeDensity:i2||/bare|treeless/.test(n2)?0:o2?2130:s2?510:c2?1580:a2?505:915,time:/night|moon|aurora/.test(n2)?`night`:/sunset|dusk|evening|twilight|golden hour/.test(n2)?`dusk`:/sunrise|dawn|morning/.test(n2)||i2?`sunrise`:`noon`,weather:u2?`storm`:/snowfall|flurr|forest|falling snow/.test(n2)?`flurries`:`clear`,phase:wi(r2()*5.9),relief:o2?1.24:s2?1.63:l2?4.6:i2?3.15:a2?.78:1.38,finish:{x:Math.round(r2()*12)-6,s:1080,width:22},features:[],groomed:false,additions:[]},f2=d2.features;function p2(e4,t3,n3,r3=1){f2.push(Oi(e4,t3,n3,f2.length,r3))}p2(`gate`,0,-1),p2(`flag`,d2.finish.x,d2.finish.s);let m2=n2===yi[3],h2=n2===yi[4];if(m2){p2(`kicker`,0,45.6),Object.assign(f2.at(-1),{l:11,w:10,h:6.71}),p2(`log`,0,121.3),Object.assign(f2.at(-1),{w:.92,l:36.6,h:1.04,skew:0}),p2(`drop`,0,130.99),Object.assign(f2.at(-1),{l:17.8,w:13,h:2.8});for(let e4 of[-1,1])p2(`rock`,e4*7.8,139,2.1)}for(let e4 of h2?[226,352,566,781,989]:o2?[186,352,566,781,989]:m2?[242,441,666,910]:s2?[32,223,441,666,910]:[76,260,482,744,963]){let t3=e4+Ti((r2()-.5)*12);p2(`kicker`,Math.round(Di(d2,t3)),t3),!s2&&!o2&&p2(`sign`,Math.round(Di(d2,t3))+(r2()<.5?8:-8),t3-10)}if(s2||o2||/fallen log/.test(n2)){for(let e4 of m2?[333,830]:s2?[98,333,830]:[o2?258:114,418,694])p2(`log`,wi(Di(d2,e4)),e4),f2.at(-1).skew=wi((Di(d2,e4+8)-Di(d2,e4-8))/16);if(s2)for(let e4 of m2?[385,568,760,1002]:[151,385,568,760,1002]){p2(`drop`,Math.round(Di(d2,e4)),e4),f2.at(-1).h=2.72;for(let t3 of[-1,1])p2(`rock`,Math.round(Di(d2,e4))+t3*8,e4+9,1.66)}}(a2||/pipe|wall/.test(n2))&&(p2(`pipe`,24,98),p2(`pipe`,-26,420),p2(`pipe`,26,842)),i2||o2||s2||(p2(`cabin`,-19,34),p2(`cabin`,21,222),p2(`cabin`,-24,657),p2(`cabin`,22,1064));function g2(e4){if(m2&&e4.s-e4.l/2<214&&Math.abs(e4.x)<e4.w*.5+12||h2&&e4.s-e4.l/2<205&&Math.abs(e4.x)<e4.w*.5+9||o2&&e4.s-e4.l/2<170&&e4.x+e4.w/2>-4.3&&e4.x-e4.w/2<7.65)return false;for(let t3=-e4.l/2;t3<=e4.l/2+.5;t3+=2)if(Math.abs(e4.x-Di(d2,e4.s+t3))<e4.w/2+(o2?3.12:4.9))return false;for(let t3 of f2)if(Math.abs(t3.s-e4.s)<(t3.l+e4.l)/2+2.5&&Math.abs(t3.x-e4.x)<(t3.w+e4.w)/2+2.65)return false;return true}let _2=[`kicker`,`rail`,`drop`,`box`,`rock`,`kicker`,`rock`];i2||_2.push(`cabin`),(a2||/rails?|grind/.test(n2))&&_2.push(`rail`,`rail`,`box`,`kicker`),l2&&_2.push(`drop`,`drop`,`rock`),/jump|air|kicker/.test(n2)&&_2.push(`kicker`,`kicker`,`kicker`),/cabin|village|chalet|lodge/.test(n2)&&_2.push(`cabin`,`cabin`,`cabin`),(o2||s2)&&_2.splice(0,_2.length,`rock`,`rock`,`rock`,`drop`,`kicker`,`log`);for(let e4=0;e4<(a2?205:o2?49:133);e4++){let t3=Ti((r2()>.5?1:-1)*(7+r2()**1.8*67)),n3=Ti(27+r2()*1015),i3=_2[e4%_2.length],a3=Oi(i3,t3,n3,f2.length,i3===`rock`?.6+r2()*1.8:1);g2(a3)&&f2.push(a3)}let v2=f2.length;for(let e4=0;e4<d2.treeDensity*2&&f2.length-v2<d2.treeDensity;e4++){let e5=wi(5+r2()*1100),t3=(r2()>.5?1:-1)*(o2?3+r2()**1.42*88:6+r2()*85);if(!o2&&e5<26&&Math.abs(t3)<12)continue;let n3=Oi(`tree`,t3,e5,f2.length,(o2?1.09:.58)+r2()*.92);g2(n3)&&f2.push(n3)}return d2}var Ai=97,ji=class{m;grade;grid;bins=[];surfaces=[];limits;constructor(e3){this.m=e3,this.grade=Math.tan(e3.steepness*bi),this.limits=e3.finish.s+76,this.grid=new Float32Array(Ai*((this.limits+80)/2+1));for(let e4=-80;e4<=this.limits;e4+=2)for(let t2=-96;t2<=96;t2+=2)this.grid[this.index(t2,e4)]=this.field(t2,e4);this.reindex()}get features(){return this.m.features.concat(...this.m.additions.map(e3=>e3.features))}reindex(){this.bins=Array.from({length:Math.ceil(this.limits/12)+10},()=>[]),this.surfaces=this.bins.map(()=>[]);for(let e3 of this.features)for(let t2=this.bin(e3.s-e3.l/2-2);t2<=this.bin(e3.s+e3.l/2+2);t2++)this.bins[t2]?.push(e3),[`gate`,`flag`,`sign`,`tree`].includes(e3.kind)||this.surfaces[t2]?.push(e3)}bin(e3){return Math.max(0,Math.floor(e3/12)+6)}near(e3){return this.bins[this.bin(e3)]||[]}line(e3){let t2=Math.floor(e3/2)*2;return Di(this.m,t2)+(Di(this.m,t2+2)-Di(this.m,t2))*(e3-t2)/2}field(e3,t2){let n2=this.m,r2=n2.phase,i2=Math.abs(e3-this.line(t2)),a2=Math.abs(e3),o2=Math.sin(t2*.057+e3*.045+r2)+.56*Math.sin(t2*.096-e3*.071)+.22*Math.cos(t2*.175+e3*.096+r2),s2=t2<-2?(2-(t2+2)*.12)*this.grade:-t2*this.grade,c2=Ei((i2-5)/37),l2=Math.max(0,a2-72)**2*.024,u2=n2.shape===`dunes`,d2=u2?3.7*Math.sin(.11*e3+.048*t2+r2)+1.65*Math.sin(e3*.15-.1*t2):n2.shape===`bowl`?.0055*e3*e3:Math.sin(e3*.131+t2*.033+r2)*2.65+Math.sin(t2*.18+e3*.16)*.85,f2=o2*n2.relief*(u2?.66:.72)+c2*(o2*1.08+d2+.002*e3*e3)+l2,p2=n2.prompt===yi[3],m2=p2?Ei((t2-189)/32+Math.max(0,a2-12)/18):1;return s2+(p2?Ei((a2-6)/22)*(1-Ei((t2-175)/53))*(6.2+3.4*Math.sin(t2*.038+e3*.165)+1.7*o2):0)+m2*Ei((t2-3)/18)*(n2.groomed?Ei((i2-4)/12):1)*f2}index(e3,t2){return(t2+80)/2*Ai+(e3+96)/2}base(e3,t2){e3=J(e3,-96,95.99999),t2=J(t2,-80,this.limits-1e-5);let n2=Math.floor(e3/2)*2,r2=Math.floor(t2/2)*2,i2=(e3-n2)/2,a2=(t2-r2)/2,o2=this.index(n2,r2),s2=this.grid;return i2+a2<1?s2[o2]*(1-i2-a2)+s2[o2+1]*i2+s2[o2+Ai]*a2:s2[o2+Ai+1]*(i2+a2-1)+s2[o2+1]*(1-a2)+s2[o2+Ai]*(1-i2)}lift(e3,t2,n2){let r2=Math.abs(t2-e3.x),i2=(n2-e3.s)/e3.l+.5;switch(e3.kind){case`kicker`:return e3.h*i2*(.48+.52*i2)*(e3.h>5.5?1-.64*Ei((r2-2.1)/3):1);case`drop`:return e3.h*i2+(this.m.prompt===yi[3]&&e3.s<150?i2*Ei((r2-1.4)/2.5)*(.3+.35*Math.sin(3*t2)+.16*Math.cos(7*t2)):0);case`log`:case`rail`:case`box`:return e3.h*J(i2*4,0,1);case`pipe`:return e3.h*J((r2-4)/(e3.w*.5-4),0,1)**2*Ei(Math.min(i2,1-i2)*9);case`cabin`:return e3.h*(1-.3*r2/(e3.w*.5));case`rock`:return e3.h*(1-.66*Math.max(r2*2/e3.w,Math.abs(i2-.5)*2));default:return 0}}surface(e3,t2,n2){if(e3.kind===`tree`||e3.kind===`sign`||e3.kind===`gate`||e3.kind===`flag`)return this.base(e3.x,e3.s)+e3.h;if(e3.kind===`cabin`||e3.kind===`rock`)return this.base(e3.x,e3.s)+this.lift(e3,t2,n2)-this.grade*(n2-e3.s)*.5;if(e3.kind===`rail`||e3.kind===`box`||e3.kind===`log`){let r2=e3.s-e3.l/2,i2=e3.s+e3.l/2;return this.base(e3.x,r2)+(this.base(e3.x,i2)-this.base(e3.x,r2))*(n2-r2)/e3.l+this.lift(e3,t2,n2)}return this.base(t2,n2)+this.lift(e3,t2,n2)}contact(e3,t2,n2=-1/0){let r2=this.base(e3,t2),i2;for(let n3 of this.surfaces[this.bin(t2)]||[]){if(Math.abs(e3-n3.x-(n3.skew||0)*(t2-n3.s))>n3.w*.5||Math.abs(t2-n3.s)>n3.l*.5)continue;let a2=this.surface(n3,e3,t2);a2>=r2-.001&&(r2=a2,i2=n3)}if(n2>r2+1.65)for(let a2 of this.near(t2)){if(![`sign`,`tree`,`gate`,`flag`].includes(a2.kind)||Math.abs(a2.s-t2)>a2.l/2||Math.abs(a2.x-e3)>(a2.kind===`sign`?1.5:a2.kind===`tree`?.21:a2.w/2))continue;let o2=this.surface(a2,e3,t2);n2>=o2-.24&&o2>r2&&(r2=o2,i2=a2)}return{y:r2,feature:i2}}height(e3,t2,n2=-1/0){return this.contact(e3,t2,n2).y}tangent(e3,t2,n2=-1/0){let r2=this.contact(e3,t2,n2).feature,i2=(e4,t3)=>r2?this.surface(r2,e4,t3):this.base(e4,t3),a2=r2?Math.max(r2.s-r2.l/2,t2-.15):t2-.15,o2=r2?Math.min(r2.s+r2.l/2,t2+.15):t2+.15;return{dx:(i2(e3+.15,t2)-i2(e3-.15,t2))/.3,ds:(i2(e3,o2)-i2(e3,a2))/(o2-a2)}}obstacle(e3,t2,n2,r2){let i2=Math.abs(t2-e3.x);if(Math.abs(n2-e3.s)>e3.l/2+.34)return false;if(e3.kind===`gate`||e3.kind===`flag`){let t3=this.base(e3.x,e3.s)+e3.h;return Math.abs(i2-e3.w/2)<.49&&r2<t3||i2<e3.w/2&&r2+1.48>=t3-1.05&&r2<t3}return e3.kind===`sign`&&i2<1.54&&r2+1.42>this.base(e3.x,e3.s)+2.13&&r2<this.base(e3.x,e3.s)+3?true:i2>e3.w*.5+.26?false:e3.kind===`tree`||e3.kind===`sign`?r2<this.base(e3.x,e3.s)+e3.h:(e3.kind===`rock`||e3.kind===`cabin`)&&r2<this.surface(e3,t2,n2)-.3}safeCheckpoint(e3){let t2=Math.min(this.m.finish.s-26,Math.floor(e3/10)*10);for(;t2>0&&this.near(t2).some(e4=>Math.abs(e4.x-this.line(t2))<e4.w/2+1);)t2-=4;return Math.max(0,t2)}validate(){let e3={valid:true,reason:``,samples:0,minSlope:90,maxSlope:0,widestGap:0,maxDrop:0},t2=(t3,n3)=>({...e3,valid:false,reason:n3+` at `+t3.toFixed(2)+` m`}),n2=new Set;for(let e4=0;e4<this.m.finish.s;e4+=2){let t3=this.line(e4),r3=(this.line(e4+2)-t3)/2;for(let t4=0;t4<8;t4++)n2.add(e4+t4*.25);for(let i3 of[r3,1+r3])if(i3)for(let r4=Math.floor(t3/2)*2-2;r4<=t3+4;r4+=2){let a3=(r4-t3)/i3;a3>0&&a3<2&&n2.add(e4+a3)}for(let i3 of this.near(e4+1))if(!(Math.abs(i3.x-t3)>i3.w/2+2))for(let a3 of[-1,1]){let o2=i3.s+a3*i3.l/2,s2=e4+(i3.x+(i3.skew||0)*(e4-i3.s)+a3*i3.w/2-t3)/(r3-(i3.skew||0));for(let t4 of[o2,s2])t4>e4&&t4<e4+2&&n2.add(t4)}}n2.add(this.m.finish.s);let r2=this.height(0,0),i2=0,a2=0;for(let o2 of Array.from(n2).sort((e4,t3)=>e4-t3)){let n3=this.line(o2),{y:s2}=this.contact(n3,o2);if(!Number.isFinite(s2))return t2(o2,`Missing ground`);if(this.near(o2).some(e4=>this.obstacle(e4,n3,o2,s2)))return t2(o2,`Obstacle`);let c2=Math.hypot(o2-a2,n3-i2);if(c2<1e-6)continue;let l2=r2-s2,u2=Math.atan2(l2,c2)/bi;if(l2<-1e-5)return t2(o2,`Uphill`);if(u2>41){let n4=this.contact(i2,a2).feature;if(!n4||![`rail`,`log`,`kicker`,`box`,`drop`].includes(n4.kind)||l2>3.1)return t2(o2,`Wall`);e3.maxDrop=Math.max(e3.maxDrop,l2)}else e3.minSlope=Math.min(e3.minSlope,u2),e3.maxSlope=Math.max(e3.maxSlope,u2);e3.samples++,r2=s2,a2=o2,i2=n3}return Math.abs(i2-this.m.finish.x)>.01?t2(a2,`Missed flag`):e3}};function Mi(e3,t2){let n2=ki(e3,t2);for(let e4 of n2.features)e4.kind===`kicker`&&!(n2.prompt===yi[3]&&e4.s<70)&&(e4.h=Math.min(e4.h,wi((Math.tan(n2.steepness*bi)-.03)*e4.l/1.52)));let r2=new ji(n2),i2=r2.validate(),a2=i2;if(a2.valid||(n2.groomed=true,n2.features=n2.features.filter(e4=>[`kicker`,`gate`,`flag`].includes(e4.kind)||e4.skew!==void 0||e4.kind===`drop`&&e4.h<3||Math.abs(e4.x-Di(n2,e4.s))>e4.w/2+3),r2=new ji(n2),a2=r2.validate()),!a2.valid)throw Error(a2.reason);return{hill:r2,validation:a2,initial:i2}}function Ni(e3,t2,n2,r2=[]){let i2=xi(t2,4);if(i2.split(` `).length<2||t2.trim().split(/\s+/).length>4)throw Error(`Use 2 to 4 words`);let a2=/log|timber/.test(i2)?`log`:/rail|grind/.test(i2)?`rail`:/box/.test(i2)?`box`:/pipe|wall/.test(i2)?`pipe`:/tree|forest|pine/.test(i2)?`tree`:/cabin|roof|house/.test(i2)?`cabin`:/cliff|drop|ledge/.test(i2)?`drop`:/rock|boulder/.test(i2)?`rock`:/sign/.test(i2)?`sign`:`kicker`,o2=e3.m.additions.length+1,s2=parseInt(Si(e3.m.seed+i2+o2),16),c2=Ci(s2),l2=Oi(a2,0,0,1e5+o2*10);a2===`pipe`&&(l2.l=32),a2===`kicker`&&(l2.h=Math.min(2.1,wi((e3.grade-.025)*l2.l/1.52)));let u2=[`cabin`,`tree`,`sign`,`rock`,`pipe`,`drop`].includes(a2),d2=c2()>.5?1:-1,f2=e3.features;for(let t3 of[0,4,-4,8,-8,13,-13,20,-20,31,-31])for(let c3 of[42,36,48,30,54,27]){let p2=Ti(n2.s+c3);if(p2+l2.l/2>e3.m.finish.s-9||p2-l2.l/2<n2.s+20||p2+l2.l/2>n2.s+60)continue;let m2=wi(J(n2.x+Math.tan(J(n2.yaw,-.45,.45))*c3+d2*t3,-78,78));u2&&Math.abs(m2-e3.line(p2))<l2.w*.5+5&&(m2=wi(e3.line(p2)+d2*(l2.w*.5+7)));let h2=[{...l2,x:m2,s:p2}];if(a2===`tree`)for(let t4=1;t4<5;t4++)h2.push({...l2,id:l2.id+t4,x:wi(m2+Math.sign(m2-e3.line(p2))*t4*3),s:p2+t4%2*3});if(h2.some(e4=>r2.some(t4=>Math.abs(t4.s-e4.s)<e4.l/2+12&&Math.abs(t4.x-e4.x)<e4.w/2+4)||f2.some(t4=>Math.abs(t4.s-e4.s)<(t4.l+e4.l)/2+1&&Math.abs(t4.x-e4.x)<(t4.w+e4.w)/2+.8)))continue;let g2={seq:o2,seed:s2,words:i2,position:{x:m2,s:p2},features:h2};if(e3.m.additions.push(g2),e3.reindex(),e3.validate().valid)return g2;e3.m.additions.pop(),e3.reindex()}throw Error(`No safe space ahead. Try on the next run.`)}var Pi=1/120,Fi=9.81,Ii=Math.PI;function Li(e3,t2,n2){return t2+(e3-t2)*Math.exp(-n2*Pi)}var Ri=class{hill;guided=false;x=0;s=0;y=0;time=0;speed=0;yaw=0;done=false;edge=0;load=0;tuck=0;brake=0;air=false;pitch=0;bank=0;spin=0;spinV=0;switch=0;grab=``;held=``;peak=0;flight=0;cause=``;takeS=0;takeY=0;vx=0;vy=0;vs=0;grinding=false;grindTime=0;grinds=0;railId=-1;falls=0;fall=0;cool=0;impact=0;spray=0;tricks=0;best=``;bestScore=0;methods=0;spins=0;checkpoint=0;message=``;detail=``;until=0;landings=[];constructor(e3,t2=0){this.hill=e3,this.x=t2,e3.m.prompt===yi[3]&&(this.speed=15.74,this.edge=.28,this.yaw=.14),e3.m.prompt===yi[4]&&(this.speed=10,this.edge=.23,this.yaw=.105),this.y=e3.height(t2,0),this.align()}get score(){return Math.max(0,Math.round(12e3-this.time*70)+this.tricks-this.falls*250)}note(e3,t2=``){this.message=e3,this.detail=t2,this.until=this.time+1.65}reset(){this.guided=false;let e3=this.checkpoint,t2=this.hill;this.s=e3,this.x=t2.line(e3),this.y=t2.height(this.x,e3),this.switch=this.load=this.yaw=this.edge=this.spin=this.spinV=this.fall=this.flight=this.speed=0,this.air=this.grinding=false,this.railId=-1,this.grab=this.held=``,this.cool=.6,this.align(),this.note(`Checkpoint`,Math.round(t2.m.finish.s-e3)+` m to the flag`)}align(){let{dx:e3,ds:t2}=this.hill.tangent(this.x,this.s,this.y);this.pitch=Math.atan(e3*Math.sin(this.yaw)+t2*Math.cos(this.yaw)),this.bank=Math.atan((e3*Math.cos(this.yaw)-t2*Math.sin(this.yaw))*Math.cos(this.pitch))}crash(e3){this.cool>0||this.fall>0||(this.falls++,this.fall=1.12,this.cool=1.82,this.speed*=.16,this.load=this.edge=this.yaw=this.switch=0,this.impact=1,this.note(`Washed out`,e3+`  /  −250`))}launch(e3,t2){this.air=true,this.takeS=this.s,this.takeY=this.y,this.cause=t2,this.grab=this.held=``,this.spinV=this.spin=this.load=this.peak=this.flight=0;let n2=this.speed*Math.cos(this.pitch);this.vx=n2*Math.sin(this.yaw),this.vs=n2*Math.cos(this.yaw),this.vy=this.speed*Math.sin(this.pitch)+e3,this.grinding=false,this.railId=-1}land(){let e3=Math.round(this.spin/Ii)*180,t2=this.pitch;this.align();let n2=Math.abs(this.spin/bi-e3),r2=Math.max(0,Math.hypot(this.vx,this.vs)*Math.sin(this.pitch)-this.vy*Math.cos(this.pitch)),i2=n2+Math.abs(t2-this.pitch)/bi*.82+Math.max(0,r2-6)*2+Math.max(0,this.speed-16)*.7,a2=i2<10?`STOMPED`:i2<25?`Clean`:i2<56?`Sketchy`:`Washed out`;this.impact=J(r2/7,.2,1),this.air=false,this.switch=(this.switch+e3*bi+Ii*32)%(2*Ii),this.switch>1.9*Ii&&(this.switch=0),this.speed=J((Math.hypot(this.vx,this.vs)*Math.cos(this.pitch)+this.vy*Math.sin(this.pitch))*(1-J(i2*.002,.025,.21)),0,31);let o2=[this.held===`method`?`Method`:this.held?`Indy`:``,e3?Math.abs(e3)+`°`:``].filter(Boolean).join(` `)||`Straight air`,s2=Math.round((this.flight*45+Math.abs(e3)*.85+(this.held?240:0))*(a2===`STOMPED`?1.25:a2===`Clean`?1:a2===`Sketchy`?.5:0));this.landings.push({s:this.s,x:this.x,from:this.takeS,fromY:this.takeY,height:this.peak,flight:this.flight,pitch:t2/bi,landing:this.pitch/bi,spin:e3,grab:this.held,grade:a2,impact:r2,points:s2,cause:this.cause}),this.spin=this.spinV=0,this.grab=``,s2?(this.held===`method`&&this.methods++,Math.abs(e3)>=360&&this.spins++,this.flight>.26&&(this.tricks+=s2,s2>this.bestScore&&(this.bestScore=s2,this.best=o2),this.note(a2,o2+`  +`+s2))):this.crash(`Landing`)}obstacles(){let e3=this.hill;for(let t2 of e3.near(this.s))e3.obstacle(t2,this.x,this.s,this.y)&&(this.speed>4.8&&this.cool<=0?this.crash(t2.kind[0].toUpperCase()+t2.kind.slice(1)):this.cool<=0&&(this.speed*=.96,this.yaw=(this.x>t2.x?1:-1)*1.12))}step(e3={}){if(this.done)return;let t2=this.hill,n2=t2.m.finish,r2=e3.turn||0;if(this.time+=Pi,this.cool-=Pi,this.impact*=.966,this.fall=Math.max(0,this.fall-Pi),this.tuck=Li(this.tuck,+!!e3.tuck,8),this.brake=Li(this.brake,+!!e3.brake,10),this.edge=Li(this.edge,this.air||this.fall?0:r2,7.5),this.spray=0,!this.air){let n3=this.grinding,i2=t2.contact(this.x,this.s,this.y).feature;this.grinding=!!i2&&(i2.kind===`rail`||i2.kind===`box`||i2.kind===`log`)&&Math.abs(this.yaw)<.67;let a2=this.speed;if(this.grinding&&i2)n3||(this.grindTime=0,this.grinds++,this.note(`50-50`,i2.kind===`rail`?`Rail`:i2.kind===`log`?`Fallen log`:`Box`)),this.railId=i2.id,this.grindTime+=Pi,this.yaw=Li(this.yaw,J((i2.x+(i2.skew||0)*(this.s-i2.s)-this.x)*.9+(i2.skew||0),-.28,.28)+.16*this.edge,17),this.tricks+=Math.floor(this.grindTime*90)-Math.floor((this.grindTime-Pi)*90);else{this.railId=-1;let e4=t2.near(this.s+4).find(e5=>(e5.kind===`rail`||e5.kind===`log`)&&Math.abs(e5.x-this.x)<1.35&&this.s<=e5.s-e5.l/2+1.3&&this.s>=e5.s-e5.l/2-7),n4=-J(t2.tangent(this.x,this.s).dx*.48,-1.15,1.15),i3=J(this.edge*1.18+n4,-1.38,1.38);this.yaw=e4&&Math.abs(r2)<.12?Li(this.yaw,J((e4.x+(e4.skew||0)*(this.s-e4.s)-this.x)/Math.max(1,e4.s-e4.l/2-this.s),-.34,.34)+(e4.skew||0),16):Li(this.yaw,i3,3.7)}this.align();let o2=this.grinding?.015:t2.m.snow===`powder`?.058:t2.m.snow===`packed`?.037:.024,s2=(.014-.0058*this.tuck+.007*this.edge**2)*a2**2,c2=Math.abs(this.edge)>.12&&Math.abs(r2)<.2?Math.abs(this.edge)*3:0,l2=-9.81*Math.sin(this.pitch)-Fi*Math.cos(this.pitch)*(o2+this.brake*.92+.14*this.edge**2)-s2+c2;this.speed=J(a2+Pi*l2,0,32),this.fall>0&&(this.speed*=.986),this.spray=J((this.edge**2+this.brake)*this.speed*.1,0,1);let u2=Pi*this.speed*Math.cos(this.pitch),d2=this.x+u2*Math.sin(this.yaw),f2=this.s+u2*Math.cos(this.yaw);d2=J(d2,-95,95);let p2=t2.contact(d2,f2,this.y),m2=!e3.pop&&this.load>0;e3.pop&&(this.load=J(this.load+Pi*2.4,0,1)),m2&&!this.fall?this.launch(2.7+this.load*2.4,i2?.kind===`kicker`?`kicker pop`:`ollie`):p2.y<this.y-.22?this.launch(i2?.kind===`kicker`?.85:0,i2?.kind||`drop`):p2.y>this.y+.26?(this.speed>4.8&&this.crash(p2.feature?.kind||`Wall`),this.yaw=0,this.cool>0&&(this.x=d2,this.s=f2,this.y=p2.y)):(this.x=d2,this.s=f2,this.y=p2.y,this.align())}if(this.air){this.flight+=Pi,this.x=J(this.x+this.vx*Pi,-95,95),this.s+=this.vs*Pi,this.y+=this.vy*Pi-.5*Fi*Pi*Pi,this.vy-=Fi*Pi;let n3=t2.height(this.x,this.s,this.y),i2=this.y-n3;this.peak=Math.max(this.peak,i2);let{dx:a2,ds:o2}=t2.tangent(this.x,this.s),s2=Math.atan(a2*Math.sin(this.yaw)+o2*Math.cos(this.yaw));this.pitch=Li(this.pitch,s2+J((this.vy-this.vs*Math.tan(s2))*.025,0,.19),this.flight<.19?3:6),this.bank=Li(this.bank,Math.atan(a2),4),this.spinV=Li(this.spinV,e3.pop?r2*6.15:0,13),this.spin+=this.spinV*Pi;let c2=Math.round(this.spin/Ii)*Ii-this.spin;!e3.pop&&Math.abs(c2)<.6&&(this.spin+=c2*Pi*6),this.grab=e3.grab?e3.indy?`indy`:`method`:``,this.grab&&i2>.16&&(this.held=this.grab),i2<=0&&(this.y=n3,this.land())}this.obstacles(),this.s>this.checkpoint+94&&this.s<n2.s-15&&(this.checkpoint=t2.safeCheckpoint(this.s-8)),this.s>=n2.s&&Math.abs(this.x-n2.x)<=n2.width/2&&this.s<n2.s+3&&(this.done=true),this.s>=n2.s+3&&(this.speed=0,this.until<this.time&&this.note(`Missed the flag`,`R  /  Retry from checkpoint`))}},zi=[[6.9,-.1],[7.26,.4],[7.78,.36],[8.49,-.18],[9.1,.23],[9.92,-.21],[10.36,-.18],[10.78,.09],[11.93,.53],[12.22,.54],[13.21,-.14],[14.1,.37],[15.28,-.119],[15.67,-.15],[16.59,.36],[17.2,0]];function Bi(e3){if(e3<6.9)return .555*Math.cos(1.785*(e3-2.39));let t2=zi.findIndex(([t3])=>t3>e3);if(t2<1)return 0;let[n2,r2]=zi[t2-1],[i2,a2]=zi[t2];return r2+(a2-r2)*(.5-.5*Math.cos(Math.PI*(e3-n2)/(i2-n2)))}function Vi(e3){e3.guided=true;let t2=e3.hill;if(t2.m.prompt===yi[3]&&e3.s<185){let n3=t2.contact(e3.x,e3.s,e3.y).feature;if(e3.air){let t3=e3.cause===`kicker pop`,n4=t3?1.88:.08,r3=t3?.543:.519,i3=e3.flight>n4&&Math.abs(e3.spin)<Math.PI-.36;return{turn:i3?r3:0,pop:i3}}return{turn:J(.41*Math.cos((e3.time+.12)*2.49)*J((2.86-e3.time)/.66,0,1)-.068*e3.x-.51*e3.yaw,-.6,.6),pop:!!n3&&(n3.kind===`kicker`||n3.kind===`drop`&&e3.s>n3.s+n3.l*.5-1.72)&&e3.s<n3.s+n3.l*.5-.21}}let n2=J(e3.speed*.67,4.2,13);if(t2.m.treeDensity>1800&&e3.time<(t2.m.prompt===yi[4]?15.22:17.2)&&e3.s<205&&!e3.air){let n3=e3.time+(t2.m.prompt===yi[4]?43/24:0),r3=Bi(n3)-J((n3-6.37)*1.17,0,1)*e3.x*.065;if(t2.near(e3.s+5).every(t3=>t3.kind!==`tree`||t3.s<=e3.s||t3.s>e3.s+10||Math.abs(t3.x-(e3.x+Math.sin(e3.yaw)*(t3.s-e3.s)))>1.3))return{turn:r3}}let r2=t2.m.treeDensity>1800&&[0,12,24,36].some(n3=>t2.near(e3.s+n3).some(t3=>Math.abs(t3.x-e3.x)<7&&(t3.kind===`kicker`||t3.kind===`log`))),i2=t2.m.treeDensity>1800&&!r2?2.12*Math.sin((e3.s+n2)*.137):0,a2=t2.line(e3.s+n2)+i2,o2=t2.tangent(e3.x,e3.s).dx,s2=J((Math.atan2(a2-e3.x,n2)+.48*o2-.32*e3.yaw+.28*(t2.line(e3.s+12)-t2.line(e3.s))/12)/1.18,-1,1),c2=t2.contact(e3.x,e3.s).feature,l2=t2.m.prompt.includes(`backcountry`),u2=l2&&c2?.kind===`log`&&c2.s<129;if(!e3.air)return{turn:s2,pop:!!(c2?.kind===`kicker`&&e3.s<c2.s+c2.l*.5-.5||u2&&e3.grinding&&e3.s>c2.s-1&&e3.s<c2.s+c2.l*.5-1)};if(l2&&e3.cause===`ollie`&&e3.s<143){let t3=e3.flight>.08&&e3.spin<2.72;return{turn:+!!t3,pop:t3}}if(l2&&e3.cause===`kicker pop`&&e3.s<140){let t3=e3.flight>.973&&Math.abs(e3.spin)<2.847;return{turn:t3?-.734:0,pop:t3}}let d2=e3.cause===`kicker pop`&&e3.s<(l2?310:180)&&e3.flight>.12&&e3.spin<5.83,f2=e3.cause===`kicker pop`&&e3.flight>.32&&(e3.vy>-11||e3.y-t2.height(e3.x,e3.s)>2.2);return{turn:+!!d2,pop:d2,grab:f2,indy:e3.s>185&&e3.s<410||e3.s>715&&e3.s<910}}var Hi=class{target=new T(1,1,{samples:2,colorSpace:me});scene=new Ke;view=new Ue(-1,1,1,-1,0,1);mat=new ye({uniforms:{picture:{value:this.target.texture},flow:{value:0},sun:{value:new B},strength:{value:0}},depthWrite:false,depthTest:false,vertexShader:`varying vec2 st;
        void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D picture;
      uniform vec3 sun;
      uniform float strength,flow;
      void main(){
        vec2 p=st-.5;
        float edge=smoothstep(.12,.64,length(p));
        vec2 motion=p*edge*flow*.023;
        vec3 col=texture2D(picture,st).rgb*2.;
        col+=texture2D(picture,st-motion).rgb;
        col+=texture2D(picture,st-motion*.5).rgb;
        col+=texture2D(picture,st+motion*.5).rgb;
        col+=texture2D(picture,st+motion).rgb;
        col/=6.;
        vec2 delta=st-sun.xy;
        float ds=length(delta*vec2(sun.z,1.));
        vec3 glow=vec3(0.);
        for(int i=1;i<=7;i++){
          vec2 q=st-delta*(float(i)*.049);
          vec3 c=texture2D(picture,q).rgb;
          glow+=c*smoothstep(.4,.91,c.r);
        }
        col+=strength*exp(-ds*2.7)*(vec3(1.,.7,.41)*.14+glow*.088);
        col=col/(1.+.28*col)*1.15;
        col=mix(col,vec3(dot(col,vec3(.235,.675,.09))),.085);
        col=pow(max(vec3(.0),col),vec3(.986,.974,.96));
        col*=1.-.215*edge;
        float grain=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        gl_FragColor=vec4(col+.006*(grain-.5),1.);
        #include <colorspace_fragment>
      }`});constructor(){this.scene.add(new R(new Le(2,2),this.mat))}draw(e3,t2,n2,r2,i2){let a2=e3.domElement;this.target.setSize(a2.width,a2.height),e3.info.autoReset=false,e3.info.reset(),e3.setRenderTarget(this.target),e3.render(t2,n2),e3.setRenderTarget(null);let o2=new B(.145,.061,-1).normalize(),s2=o2.dot(n2.getWorldDirection(new B));o2.multiplyScalar(800).add(n2.position).project(n2),this.mat.uniforms.sun.value.set(.5+o2.x*.5,.5+o2.y*.5,n2.aspect),this.mat.uniforms.strength.value=i2?x.smoothstep(s2,.48,.92):0,this.mat.uniforms.flow.value=Math.min(1,r2/22),e3.render(this.scene,this.view)}},Ui=new ze().load(`/game-library/freeride/rider-reference.png`);Ui.colorSpace=me,Ui.anisotropy=8;var Wi=(e3,t2)=>[e3/2720,1-t2/1520],Gi={jacket:`
    float arm=smoothstep(.197,.224,ax-.24*max(0.,p.y-1.26));
    float h=clamp((p.y-.84)/.615,.0,1.);
    float px=p.x*(373.-26.*smoothstep(.32,.81,h));
    vec3 front=sampleKit(vec2(291.+clamp(px,-57.,57.),563.-h*276.));
    vec3 back=sampleKit(vec2(1557.-clamp(px,-61.,61.),562.-h*280.));
    vec3 shell=mix(back,front,smoothstep(-.04,.035,p.z));
    float l=clamp((ax-.185+1.405-p.y)*1.26,0.,1.);
    vec3 armCol=sampleKit(vec2(378.+42.*l+clamp(p.z*158.,-11.,11.),308.+258.*l));
    shell=mix(shell,armCol,arm);
    if(p.z<-.097&&p.y>1.267) shell=mix(shell,sampleKit(vec2(1557.-clamp(px,-58.,58.),331.-clamp(p.y-1.267,0.,.19)*412.)),smoothstep(.097,.123,-p.z)*smoothstep(1.267,1.294,p.y));
    shell=mix(shell,mix(vec3(.021,.073,.33),vec3(.35,.441,.43),smoothstep(1.207,1.232,p.y)),smoothstep(.62,.79,min(shell.r,shell.g)));
    diffuseColor.rgb*=shell*1.19;`,trousers:`
    float h=clamp((p.y-.066)/.83,.0,1.);
    float leg=sign(p.x)*(73.-h*24.)+clamp((p.x-sign(p.x)*(.15-.054*h))*305.,-33.,33.);
    vec3 f=sampleKit(vec2(291.+leg,973.-h*402.));
    vec3 b=sampleKit(vec2(1557.-leg,974.-h*400.));
    vec3 pants=mix(b,f,smoothstep(-.019,.015,p.z));
    float inner=1.-smoothstep(.064,.091,ax);
    vec3 stripe=mix(vec3(.012,.019,.036),vec3(.023,.065,.26),smoothstep(.17,.42,p.y));
    pants=mix(pants,stripe,max(smoothstep(.30,.60,min(pants.r,pants.g)),inner*.79));
    diffuseColor.rgb*=pants*1.24;`,gloves:`
    float h=clamp((ax-.565+1.024-p.y)*3.85,-.32,.95);
    vec3 turquoise=sampleKit(vec2(1649.+clamp(p.z*598.-15.,-36.,34.),1346.-h*125.));
    diffuseColor.rgb*=mix(vec3(.274,.745,.85),turquoise,.44);`,boots:`
    vec3 leather=sampleKit(vec2(2415.+clamp((p.z+.06)*367.,0.,104.),1424.-clamp(p.y*550.,0.,155.)));
    diffuseColor.rgb*=mix(vec3(.009,.014,.025),leather,.83)*(.8+.28*step(.036,p.y));`,body:`diffuseColor.rgb*=vec3(.014,.035,.19);`};function Ki(e3,t2){let n2=new Te({map:Ui,roughness:.83}),r2=(e3===`jacket`||e3===`trousers`)&&t2!==1127831;return r2&&n2.color.setHex(t2),n2.customProgramCacheKey=()=>e3+`_`+r2,n2.onBeforeCompile=t3=>{t3.vertexShader=`varying vec3 suitPos;
`+t3.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
suitPos=position;`),t3.fragmentShader=`varying vec3 suitPos;
`+t3.fragmentShader.replace(`void main() {`,`
      vec3 sampleKit(vec2 pixel){return texture2D(map,vec2(pixel.x/2720.,1.-pixel.y/1520.)).rgb;}
      void main() {`).replace(`#include <map_fragment>`,`
        vec3 p=suitPos;
        float ax=abs(p.x);
        ${Gi[e3]||``}
        ${r2?`diffuseColor.rgb=mix(diffuseColor.rgb,diffuse, .64);`:``}
        ${e3===`jacket`||e3===`trousers`?`
        float fold=sin(p.y*340.+sin(p.x*43.)*5.+sin(p.z*58.)*2.);
        diffuseColor.rgb*=.997+.026*fold;
        `:``}
      `)},n2}function qi(){let e3=Ci(711),t2=[];function n2(n3,r3,i2,a2,o2,s2){let c2=new De(1,a2>.045?22:7,a2>.045?14:5),l2=c2.attributes.position;for(let e4=0;e4<l2.count;e4++){let t3=l2.getX(e4),c3=l2.getY(e4),u3=l2.getZ(e4),d3=1+.147*Math.sin(t3*8+c3*4)*Math.cos(u3*7);l2.setXYZ(e4,n3+t3*a2*d3,r3+c3*o2*d3,i2+u3*s2*d3)}c2.computeVertexNormals();let u2=new H().setScalar(.004+e3()*.007),d2=new Float32Array(l2.count*3);for(let e4=0;e4<l2.count;e4++)d2.set([u2.r,u2.g*.67,u2.b*.62],e4*3);c2.setAttribute(`color`,new Ge(d2,3)),t2.push(c2)}n2(0,.136,-.014,.09,.075,.097);for(let t3=0;t3<1330;t3++){let r3=e3()*1.81-.81,i2=Math.sqrt(1-r3*r3),a2=t3*2.39996,o2=Math.cos(a2)*i2,s2=Math.sin(a2)*i2;if(r3<-.35&&s2>-.11||s2>.34&&r3<-.18||s2>.71&&r3<.02)continue;let c2=.0065+.0079*e3(),l2=e3()*.011;n2(o2*(.087+l2),.141+(.079+l2)*r3,s2*(.093+l2)-.011,c2,c2*1.17,c2)}let r2=new R(Be(t2),new Te({vertexColors:true,roughness:.98}));return r2.material.onBeforeCompile=e4=>{e4.vertexShader=`varying vec3 strand;
`+e4.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 strand=position;`),e4.fragmentShader=`varying vec3 strand;
`+e4.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 c=strand*1580.;
      float curl=sin(c.x+sin(c.y+sin(c.z)*3.)*3.)*sin(.74*c.z+c.y);
      diffuseColor.rgb*=.75+.64*curl;
    `)},r2.castShadow=true,r2}var Ji={forest:JSON.parse(`{"cuts":[0,128,245,362],"frames":[[0.19195,0.31626,3.69425,0.02007,-0.10128,0.0397,0.37892,-0.28549,0.08116,0.76863,-0.58833,-0.25108,-0.12209,-0.23939,0.36606,-0.44785,-0.66095,0.602],[0.18545,0.31575,3.69062,0.02047,-0.10591,0.04145,0.37872,-0.28543,0.07987,0.76881,-0.58704,-0.25352,-0.12182,-0.23868,0.36765,-0.4437,-0.65824,0.60784],[0.17808,0.3151,3.68695,0.0209,-0.11202,0.04385,0.37841,-0.28549,0.07848,0.76928,-0.58555,-0.25556,-0.12157,-0.23779,0.37072,-0.43741,-0.65366,0.61701],[0.16988,0.31429,3.68403,0.02134,-0.11931,0.04675,0.37816,-0.2857,0.07723,0.77006,-0.58406,-0.25665,-0.1214,-0.23621,0.3752,-0.42945,-0.64707,0.62917],[0.16098,0.31334,3.68254,0.02179,-0.1273,0.04987,0.37831,-0.28598,0.07634,0.77114,-0.58269,-0.2565,-0.12132,-0.23328,0.38072,-0.42044,-0.63848,0.64365],[0.15149,0.31224,3.68277,0.02223,-0.13545,0.05279,0.37921,-0.28621,0.07595,0.77246,-0.58147,-0.25527,-0.12128,-0.22857,0.38667,-0.41084,-0.62831,0.65953],[0.14153,0.31098,3.68418,0.02266,-0.14332,0.05506,0.38097,-0.28619,0.07607,0.77393,-0.58027,-0.25353,-0.12127,-0.22201,0.39233,-0.40114,-0.61713,0.67581],[0.1312,0.30959,3.68514,0.02307,-0.15051,0.05621,0.38337,-0.28563,0.07659,0.77544,-0.57878,-0.25232,-0.12125,-0.21351,0.39715,-0.39199,-0.60484,0.69206],[0.12057,0.30807,3.68331,0.02347,-0.15682,0.05582,0.38604,-0.28426,0.07713,0.77682,-0.57661,-0.25295,-0.12122,-0.20276,0.40073,-0.38449,-0.59065,0.70824],[0.10968,0.30645,3.67681,0.02386,-0.16212,0.05366,0.38859,-0.28208,0.07721,0.77788,-0.57358,-0.25638,-0.1211,-0.18949,0.40285,-0.37949,-0.57376,0.72444],[0.09867,0.30479,3.66519,0.02425,-0.16631,0.04976,0.39077,-0.27948,0.07647,0.77851,-0.56992,-0.26241,-0.12076,-0.17406,0.40366,-0.3767,-0.55429,0.7407],[0.08759,0.3031,3.65021,0.02465,-0.16931,0.04445,0.39249,-0.2772,0.07493,0.77869,-0.56638,-0.26941,-0.12,-0.15812,0.40383,-0.37416,-0.534,0.75669],[0.07653,0.30143,3.63568,0.02506,-0.17104,0.0383,0.39374,-0.27618,0.07295,0.77857,-0.56402,-0.27477,-0.11863,-0.14441,0.40449,-0.36887,-0.51628,0.77161],[0.06561,0.29982,3.62618,0.0255,-0.17141,0.03197,0.39457,-0.27711,0.07097,0.77826,-0.56374,-0.27627,-0.11659,-0.13579,0.40665,-0.3585,-0.50511,0.78396],[0.05496,0.2983,3.62558,0.02594,-0.17041,0.02597,0.39502,-0.27998,0.06934,0.77784,-0.56569,-0.27339,-0.11397,-0.13369,0.41081,-0.34283,-0.50255,0.7926],[0.04473,0.2969,3.63571,0.02639,-0.16805,0.02056,0.3951,-0.284,0.06812,0.77727,-0.56911,-0.26784,-0.11099,-0.13733,0.41665,-0.32405,-0.50769,0.79721],[0.03508,0.29562,3.65624,0.02682,-0.16446,0.01577,0.39487,-0.28811,0.06713,0.77644,-0.57285,-0.26232,-0.10787,-0.14433,0.42325,-0.30535,-0.51752,0.79839],[0.02622,0.29446,3.68508,0.02722,-0.15984,0.01144,0.39438,-0.2916,0.06619,0.77533,-0.57608,-0.25868,-0.10479,-0.15218,0.42971,-0.289,-0.52851,0.79753],[0.01834,0.2934,3.71914,0.02756,-0.15443,0.00744,0.39375,-0.29422,0.06512,0.77396,-0.57844,-0.25759,-0.1019,-0.159,0.4352,-0.27621,-0.53825,0.79582],[0.01161,0.29243,3.75511,0.02782,-0.14847,0.00368,0.39314,-0.29606,0.06377,0.77244,-0.57998,-0.25869,-0.09941,-0.16393,0.43909,-0.26731,-0.5458,0.79392],[0.00618,0.29154,3.79097,0.02799,-0.14217,0.00022,0.39265,-0.29739,0.06206,0.77088,-0.58094,-0.26117,-0.09747,-0.16694,0.44112,-0.26204,-0.55131,0.79198],[0.00211,0.29075,3.82649,0.02806,-0.13565,-0.00277,0.39233,-0.29857,0.05994,0.76935,-0.5817,-0.26397,-0.0962,-0.16879,0.44145,-0.25961,-0.55546,0.78993],[-0.00057,0.29007,3.86341,0.02804,-0.12891,-0.00506,0.39203,-0.29997,0.05752,0.76784,-0.5827,-0.26616,-0.09555,-0.17087,0.4408,-0.25827,-0.55916,0.78773],[-0.0019,0.28949,3.90455,0.02792,-0.12183,-0.00643,0.39152,-0.30185,0.05501,0.76623,-0.58428,-0.2673,-0.09525,-0.17496,0.44015,-0.25541,-0.56402,0.78503],[-0.00197,0.28904,3.95191,0.02771,-0.11431,-0.00682,0.39063,-0.30415,0.05274,0.76442,-0.58641,-0.26772,-0.09459,-0.18246,0.44027,-0.2473,-0.5724,0.78089],[-0.00088,0.28869,4.00467,0.02743,-0.10626,-0.00646,0.38933,-0.3062,0.05092,0.76235,-0.58833,-0.26927,-0.09289,-0.19332,0.44102,-0.23211,-0.58705,0.77337],[0.00118,0.28841,4.05864,0.02709,-0.09768,-0.00585,0.38779,-0.30703,0.04964,0.76001,-0.58889,-0.27428,-0.08971,-0.2058,0.44152,-0.21091,-0.60934,0.76065],[0.00407,0.28817,4.10755,0.02668,-0.08863,-0.00561,0.38627,-0.30603,0.04894,0.75757,-0.58741,-0.28366,-0.08543,-0.21735,0.44081,-0.18838,-0.63733,0.74269],[0.00765,0.28795,4.14555,0.02622,-0.07919,-0.00625,0.38487,-0.3034,0.04873,0.75506,-0.58422,-0.29637,-0.08164,-0.22588,0.43848,-0.17258,-0.66589,0.72161],[0.01173,0.28772,4.16948,0.02573,-0.06939,-0.00794,0.38349,-0.30007,0.0488,0.75256,-0.58042,-0.30997,-0.08029,-0.23062,0.43481,-0.17023,-0.6897,0.70046],[0.01613,0.28747,4.17958,0.02523,-0.05922,-0.01052,0.38194,-0.29716,0.04893,0.75022,-0.57722,-0.32173,-0.08212,-0.23217,0.43019,-0.18193,-0.70645,0.6813],[0.02071,0.28717,4.17866,0.02474,-0.04858,-0.01358,0.38001,-0.29562,0.04891,0.7483,-0.57559,-0.32942,-0.08602,-0.23227,0.42486,-0.20146,-0.71774,0.66433],[0.02539,0.28683,4.17092,0.02428,-0.03733,-0.01657,0.3774,-0.29596,0.0487,0.74688,-0.57603,-0.332,-0.09017,-0.23274,0.41893,-0.2207,-0.72697,0.64844],[0.02995,0.28642,4.16005,0.02387,-0.02533,-0.0191,0.3738,-0.29821,0.04844,0.74563,-0.57875,-0.33,-0.09355,-0.23475,0.41266,-0.23233,-0.73754,0.63244],[0.03431,0.28596,4.14882,0.02354,-0.01248,-0.021,0.36936,-0.30195,0.04859,0.74452,-0.58353,-0.32374,-0.09597,-0.2386,0.4064,-0.23265,-0.75113,0.61567],[0.0384,0.28541,4.13911,0.02331,0.0012,-0.0223,0.36466,-0.30648,0.04941,0.74345,-0.58982,-0.31429,-0.09792,-0.2437,0.40001,-0.22409,-0.76768,0.59706],[0.04217,0.28479,4.13233,0.02318,0.01562,-0.02325,0.36069,-0.31103,0.05116,0.7428,-0.59678,-0.30215,-0.0998,-0.24885,0.3934,-0.21293,-0.78557,0.57602],[0.04558,0.28404,4.12927,0.02318,0.03051,-0.02415,0.35813,-0.31485,0.05365,0.74276,-0.60329,-0.289,-0.10185,-0.25282,0.38623,-0.20974,-0.80253,0.55148],[0.04861,0.28317,4.13056,0.02329,0.04555,-0.02525,0.35701,-0.31747,0.05652,0.74331,-0.60846,-0.27678,-0.10419,-0.25478,0.37844,-0.22394,-0.81633,0.52295],[0.0513,0.28218,4.13646,0.02351,0.06044,-0.02674,0.35679,-0.31899,0.05938,0.74395,-0.61219,-0.26707,-0.10722,-0.25486,0.37073,-0.255,-0.82601,0.49162],[0.05369,0.28105,4.14685,0.02383,0.07493,-0.02867,0.35705,-0.31984,0.06211,0.74445,-0.61502,-0.25928,-0.11167,-0.25374,0.36456,-0.29399,-0.83137,0.46071],[0.05581,0.27979,4.16116,0.02423,0.08876,-0.03102,0.35796,-0.32055,0.06433,0.74516,-0.61728,-0.25175,-0.1185,-0.2522,0.36051,-0.33458,-0.83221,0.43147],[0.05779,0.27841,4.17887,0.02469,0.10172,-0.03373,0.36,-0.32133,0.0658,0.74666,-0.61905,-0.24257,-0.1286,-0.25056,0.35832,-0.37777,-0.82718,0.40443],[0.0597,0.27693,4.19949,0.02517,0.11364,-0.03678,0.36322,-0.32231,0.06658,0.74891,-0.62067,-0.23077,-0.14244,-0.24875,0.3576,-0.42441,-0.81492,0.38169],[0.06164,0.27536,4.22329,0.02566,0.12441,-0.04013,0.36741,-0.32337,0.06727,0.75173,-0.62242,-0.21577,-0.15966,-0.24637,0.35851,-0.47207,-0.79438,0.36814],[0.06369,0.2737,4.25112,0.02613,0.13396,-0.04374,0.37234,-0.32433,0.06823,0.75493,-0.62422,-0.19766,-0.17916,-0.24309,0.36041,-0.5188,-0.76616,0.36532],[0.06594,0.272,4.28496,0.02656,0.14221,-0.04748,0.37793,-0.32503,0.06986,0.75868,-0.62584,-0.17569,-0.19956,-0.23921,0.36228,-0.5618,-0.73255,0.37163],[0.06848,0.27029,4.327,0.02692,0.14909,-0.05115,0.38367,-0.32569,0.07191,0.76255,-0.62739,-0.15049,-0.21974,-0.23584,0.36294,-0.59938,-0.69743,0.38216],[0.07138,0.2686,4.37852,0.02719,0.15456,-0.0545,0.3889,-0.32659,0.07396,0.76588,-0.62914,-0.12336,-0.23847,-0.2346,0.36203,-0.63116,-0.66489,0.3915],[0.07469,0.26697,4.43827,0.02735,0.15858,-0.05735,0.39301,-0.32787,0.07564,0.76797,-0.6314,-0.09681,-0.25543,-0.23648,0.35908,-0.65762,-0.63839,0.39483],[0.07842,0.26543,4.50257,0.0274,0.16114,-0.0596,0.39571,-0.32908,0.07731,0.76868,-0.63413,-0.07323,-0.26981,-0.24102,0.35414,-0.6787,-0.6194,0.39131],[0.08254,0.26401,4.5656,0.02733,0.16226,-0.06126,0.39692,-0.32955,0.07954,0.76812,-0.63712,-0.0553,-0.28146,-0.24604,0.34629,-0.69591,-0.60678,0.38127],[0.08706,0.26271,4.62204,0.02714,0.16202,-0.06238,0.39668,-0.32902,0.08273,0.76632,-0.64049,-0.04422,-0.29085,-0.24881,0.33406,-0.71175,-0.5978,0.36547],[0.09189,0.26154,4.66933,0.02683,0.16055,-0.06305,0.3953,-0.32808,0.08651,0.76342,-0.64448,-0.0379,-0.29842,-0.24841,0.31717,-0.72757,-0.59047,0.34546],[0.0969,0.26048,4.7088,0.02644,0.15804,-0.0633,0.39339,-0.32768,0.09014,0.75984,-0.64896,-0.03193,-0.30409,-0.24623,0.29799,-0.74178,-0.58438,0.32577],[0.10195,0.2595,4.74395,0.026,0.15472,-0.06316,0.39157,-0.32838,0.09302,0.75624,-0.65339,-0.02277,-0.30754,-0.24465,0.27963,-0.75229,-0.5803,0.30998],[0.10693,0.25859,4.77806,0.02551,0.15075,-0.06262,0.39024,-0.32994,0.09519,0.7532,-0.65712,-0.01001,-0.30875,-0.24493,0.26384,-0.75819,-0.57894,0.2991],[0.1117,0.25772,4.81201,0.02502,0.14625,-0.06169,0.38939,-0.33174,0.0969,0.75091,-0.65987,0.00405,-0.30814,-0.24673,0.25045,-0.76035,-0.58033,0.29132],[0.11612,0.25686,4.8443,0.02454,0.14131,-0.06043,0.38894,-0.33319,0.09833,0.74932,-0.66164,0.01667,-0.30555,-0.24895,0.23885,-0.76063,-0.58339,0.28437],[0.12003,0.25599,4.87189,0.0241,0.13603,-0.05897,0.38862,-0.33412,0.09958,0.74814,-0.66286,0.02597,-0.30151,-0.25035,0.22802,-0.76121,-0.58645,0.27619],[0.12331,0.25512,4.89173,0.02371,0.1305,-0.05742,0.38816,-0.33463,0.10067,0.74694,-0.66406,0.03159,-0.2963,-0.25031,0.21765,-0.76352,-0.58792,0.26627],[0.12585,0.25424,4.90219,0.0234,0.12481,-0.05584,0.38735,-0.33504,0.10143,0.74541,-0.66569,0.03417,-0.29046,-0.2488,0.20791,-0.76794,-0.58686,0.25554],[0.12756,0.25336,4.90395,0.02317,0.11904,-0.05425,0.38599,-0.33561,0.10147,0.74338,-0.66793,0.0347,-0.28465,-0.24623,0.19922,-0.77358,-0.58363,0.2458],[0.1284,0.25249,4.89931,0.02302,0.11323,-0.05258,0.38391,-0.3366,0.09989,0.74082,-0.6708,0.03341,-0.27946,-0.24314,0.19208,-0.77863,-0.57971,0.23934],[0.12835,0.25169,4.89159,0.02294,0.10738,-0.05069,0.38077,-0.33829,0.09542,0.73754,-0.67445,0.02952,-0.27514,-0.23992,0.18691,-0.78123,-0.57683,0.238],[0.12742,0.25096,4.88351,0.02293,0.10141,-0.0484,0.37589,-0.34098,0.08701,0.73294,-0.67945,0.02153,-0.27151,-0.23687,0.18369,-0.78038,-0.57623,0.2421],[0.12564,0.25033,4.8765,0.023,0.09522,-0.04552,0.36878,-0.3449,0.07436,0.72628,-0.68636,0.00817,-0.26814,-0.23433,0.1821,-0.7764,-0.57809,0.25007],[0.12308,0.24984,4.87,0.02311,0.08872,-0.04195,0.35948,-0.35002,0.05801,0.7172,-0.69518,-0.01095,-0.26486,-0.23291,0.18177,-0.77055,-0.58176,0.25939],[0.1198,0.24953,4.86129,0.02326,0.08179,-0.03772,0.34887,-0.35604,0.03916,0.70602,-0.70516,-0.03531,-0.26194,-0.23333,0.18262,-0.76448,-0.58604,0.26779],[0.11587,0.2494,4.8463,0.02345,0.07437,-0.03295,0.33816,-0.36244,0.01923,0.6939,-0.71489,-0.06333,-0.25972,-0.23611,0.18481,-0.75974,-0.58952,0.27386],[0.1114,0.2495,4.82148,0.02365,0.06639,-0.02779,0.32855,-0.36875,-0.0003,0.68226,-0.72296,-0.09268,-0.25851,-0.2415,0.18894,-0.75717,-0.59097,0.27799],[0.10648,0.24984,4.78581,0.02384,0.0578,-0.02236,0.32007,-0.37495,-0.01834,0.67147,-0.72918,-0.12111,-0.25822,-0.24968,0.19571,-0.75627,-0.59045,0.28148],[0.10123,0.25042,4.74139,0.02402,0.04856,-0.01661,0.31171,-0.38152,-0.03426,0.66108,-0.73437,-0.14629,-0.25846,-0.26106,0.20563,-0.75513,-0.58985,0.2856],[0.09573,0.25125,4.69185,0.02416,0.03865,-0.01048,0.3018,-0.38904,-0.04809,0.64943,-0.74025,-0.16775,-0.2585,-0.27594,0.21841,-0.75126,-0.59231,0.29018],[0.09012,0.25234,4.64077,0.02424,0.02805,-0.0039,0.29045,-0.39734,-0.05915,0.63535,-0.74803,-0.18602,-0.2575,-0.2934,0.23343,-0.74282,-0.59968,0.29565],[0.08453,0.25366,4.58982,0.02423,0.01679,0.00304,0.27974,-0.40547,-0.06579,0.61989,-0.75719,-0.20111,-0.25471,-0.31107,0.25,-0.72915,-0.61172,0.30337],[0.07913,0.25519,4.53916,0.02411,0.00487,0.01015,0.27358,-0.41174,-0.06532,0.60619,-0.76576,-0.21177,-0.24979,-0.32518,0.2679,-0.7098,-0.62596,0.31728],[0.07404,0.25693,4.48789,0.02384,-0.00768,0.01715,0.27456,-0.41467,-0.05648,0.59728,-0.77144,-0.21793,-0.24272,-0.33181,0.28634,-0.68535,-0.63999,0.33924],[0.0694,0.25882,4.43504,0.0234,-0.02086,0.02377,0.28216,-0.41363,-0.04047,0.59436,-0.77291,-0.2214,-0.23367,-0.3282,0.304,-0.65652,-0.65269,0.36844],[0.06531,0.26083,4.3805,0.02276,-0.03464,0.02983,0.29311,-0.40904,-0.02088,0.59705,-0.76969,-0.22498,-0.22282,-0.31399,0.319,-0.62521,-0.66438,0.40031],[0.06186,0.26291,4.32457,0.02192,-0.04901,0.03526,0.3037,-0.4019,-0.00179,0.60435,-0.76189,-0.23085,-0.21025,-0.29167,0.32997,-0.59393,-0.67573,0.42939],[0.05912,0.26502,4.26797,0.02086,-0.06384,0.04,0.31153,-0.39321,0.01348,0.61452,-0.75021,-0.24085,-0.19612,-0.26609,0.33627,-0.56599,-0.68701,0.45086],[0.05712,0.26709,4.21141,0.01959,-0.07896,0.04407,0.31588,-0.38368,0.02399,0.62638,-0.73572,-0.25386,-0.18088,-0.24317,0.33913,-0.5418,-0.69746,0.46576],[0.05582,0.26907,4.15541,0.01813,-0.09409,0.04747,0.31701,-0.37386,0.03017,0.63902,-0.7198,-0.26757,-0.1655,-0.22786,0.34042,-0.52049,-0.70617,0.47745],[0.05519,0.27091,4.1008,0.01649,-0.10896,0.05025,0.31591,-0.36409,0.03336,0.65185,-0.70358,-0.27982,-0.15132,-0.22169,0.34168,-0.502,-0.71178,0.4892],[0.05509,0.27255,4.04855,0.01471,-0.12325,0.05248,0.31383,-0.3546,0.03487,0.66469,-0.68774,-0.2893,-0.13954,-0.22239,0.34346,-0.48714,-0.71311,0.50222],[0.05541,0.27395,4.0004,0.01282,-0.13671,0.0543,0.31304,-0.34525,0.03656,0.67753,-0.67287,-0.29487,-0.13085,-0.2257,0.34627,-0.47469,-0.70915,0.51914],[0.05598,0.27509,3.95861,0.01088,-0.14909,0.05586,0.31525,-0.33601,0.03964,0.69024,-0.65925,-0.29651,-0.12521,-0.22803,0.35029,-0.46267,-0.70004,0.54115],[0.05669,0.27596,3.92524,0.00894,-0.16025,0.05733,0.32072,-0.32701,0.04441,0.7025,-0.64692,-0.29511,-0.12205,-0.22794,0.35543,-0.44919,-0.68734,0.56748],[0.05741,0.27659,3.90118,0.00704,-0.17012,0.05884,0.32836,-0.31859,0.05033,0.71404,-0.63578,-0.29184,-0.12064,-0.22581,0.36151,-0.43371,-0.67303,0.59565],[0.05806,0.277,3.88556,0.00522,-0.1787,0.0604,0.33682,-0.31103,0.05662,0.72467,-0.62576,-0.28745,-0.12035,-0.2228,0.36843,-0.41618,-0.65878,0.62368],[0.05855,0.27722,3.87585,0.00353,-0.18604,0.06186,0.34523,-0.30437,0.06232,0.7342,-0.61659,-0.28322,-0.12075,-0.21953,0.37564,-0.39877,-0.64526,0.64916],[0.05887,0.2773,3.86773,0.00198,-0.19223,0.06293,0.35297,-0.29844,0.0668,0.74247,-0.60804,-0.28032,-0.12158,-0.2156,0.38264,-0.3836,-0.63194,0.67154],[0.059,0.2773,3.85717,0.00061,-0.19732,0.06324,0.35991,-0.29299,0.06966,0.74916,-0.59994,-0.28009,-0.12269,-0.20985,0.38883,-0.3727,-0.61798,0.69082],[0.05896,0.2773,3.84177,-0.00055,-0.20136,0.06251,0.36596,-0.2881,0.07077,0.75397,-0.59253,-0.28302,-0.12391,-0.20161,0.39374,-0.36665,-0.60312,0.70729],[0.05882,0.27735,3.82204,-0.00149,-0.20434,0.06069,0.37112,-0.28409,0.07044,0.75689,-0.58632,-0.28818,-0.12499,-0.19138,0.39733,-0.36422,-0.58787,0.72143],[0.05867,0.27752,3.80142,-0.00222,-0.20622,0.05798,0.37549,-0.2814,0.06941,0.75841,-0.58192,-0.29315,-0.12564,-0.18097,0.40016,-0.3625,-0.57345,0.7339],[0.05856,0.27787,3.78531,-0.00271,-0.20692,0.05485,0.3791,-0.28047,0.06861,0.75937,-0.57978,-0.2949,-0.12559,-0.1727,0.40319,-0.35829,-0.56112,0.74546],[0.05855,0.27845,3.779,-0.00299,-0.20642,0.05181,0.38185,-0.2815,0.06869,0.76043,-0.58005,-0.2914,-0.1247,-0.16824,0.40718,-0.34964,-0.55183,0.7564],[0.05872,0.2793,3.7859,-0.00305,-0.20476,0.04925,0.3836,-0.2842,0.06972,0.76173,-0.58242,-0.28292,-0.12304,-0.16768,0.41243,-0.33682,-0.54544,0.76676],[0.05911,0.28042,3.80625,-0.00292,-0.20203,0.04733,0.38437,-0.28777,0.07119,0.76285,-0.58611,-0.27207,-0.12078,-0.16965,0.41857,-0.322,-0.54107,0.77623],[0.05974,0.2818,3.83691,-0.00264,-0.19844,0.04603,0.38439,-0.29143,0.0723,0.7633,-0.59019,-0.26207,-0.11815,-0.17241,0.42496,-0.30771,-0.53775,0.78443],[0.06062,0.28341,3.87244,-0.00221,-0.19422,0.04523,0.38409,-0.29478,0.07239,0.76294,-0.59393,-0.25491,-0.11537,-0.17485,0.43105,-0.29543,-0.53489,0.79125],[0.06172,0.28522,3.9067,-0.00168,-0.18963,0.04481,0.38385,-0.29769,0.07109,0.7619,-0.59687,-0.25134,-0.1127,-0.1766,0.43628,-0.28584,-0.53265,0.79641],[0.06299,0.28717,3.935,-0.00107,-0.18487,0.04471,0.38382,-0.30025,0.06843,0.76038,-0.59903,-0.25091,-0.11039,-0.17791,0.4402,-0.27894,-0.53166,0.7996],[0.06439,0.28924,3.95612,-0.00038,-0.18001,0.04497,0.38382,-0.30262,0.06475,0.75862,-0.6006,-0.25244,-0.10865,-0.17945,0.44249,-0.27414,-0.53277,0.80055],[0.06582,0.29138,3.97256,0.00036,-0.17502,0.04565,0.38351,-0.30492,0.06071,0.75692,-0.6019,-0.25443,-0.10759,-0.18215,0.44311,-0.26916,-0.53712,0.79912],[0.06718,0.29357,3.98976,0.00117,-0.16974,0.04686,0.38268,-0.30724,0.05696,0.75556,-0.60312,-0.25554,-0.10715,-0.18719,0.44239,-0.261,-0.54624,0.79495],[0.06837,0.29576,4.01333,0.00206,-0.16397,0.04864,0.38137,-0.30954,0.05406,0.75478,-0.60432,-0.25497,-0.10714,-0.19576,0.44082,-0.24638,-0.56199,0.78725],[0.06923,0.29791,4.04606,0.00305,-0.15751,0.05088,0.37981,-0.31145,0.05213,0.75461,-0.60506,-0.25365,-0.10731,-0.2082,0.43859,-0.22483,-0.58607,0.77426],[0.06971,0.29994,4.08654,0.00412,-0.15024,0.05329,0.37837,-0.31224,0.05089,0.75486,-0.60444,-0.25423,-0.10745,-0.22336,0.43528,-0.20126,-0.6185,0.75365],[0.06964,0.3018,4.12996,0.0053,-0.14208,0.05544,0.3773,-0.31132,0.04991,0.75524,-0.60178,-0.259,-0.10737,-0.23915,0.43026,-0.18325,-0.65671,0.72443],[0.06892,0.30342,4.17078,0.00659,-0.13299,0.05691,0.37673,-0.30868,0.04893,0.75549,-0.59722,-0.26825,-0.10694,-0.25362,0.42313,-0.17525,-0.69692,0.68764],[0.06749,0.30474,4.20597,0.00801,-0.1229,0.05743,0.37659,-0.30501,0.04802,0.75559,-0.59176,-0.27977,-0.10603,-0.26591,0.41409,-0.1758,-0.7357,0.64622],[0.06529,0.30573,4.23664,0.00958,-0.11175,0.05701,0.37675,-0.30131,0.04758,0.75566,-0.58684,-0.29,-0.10412,-0.27644,0.4038,-0.17993,-0.77093,0.60361],[0.06228,0.30634,4.26669,0.01128,-0.09944,0.05577,0.37711,-0.29862,0.04821,0.756,-0.584,-0.29502,-0.1,-0.2864,0.39316,-0.18321,-0.80156,0.56273],[0.05849,0.30656,4.3001,0.01314,-0.08598,0.05394,0.37768,-0.29762,0.05064,0.75697,-0.58424,-0.29152,-0.09242,-0.29667,0.38304,-0.18273,-0.82744,0.5257],[0.05396,0.30641,4.33859,0.01512,-0.07143,0.05171,0.37854,-0.29821,0.05512,0.75867,-0.58752,-0.27902,-0.08033,-0.30699,0.37373,-0.17859,-0.84935,0.49229],[0.04877,0.30589,4.37979,0.01721,-0.05598,0.04909,0.37969,-0.29976,0.0617,0.76105,-0.59309,-0.25865,-0.06466,-0.31603,0.36537,-0.17237,-0.86791,0.46191],[0.04308,0.30506,4.41883,0.01938,-0.03997,0.04602,0.38093,-0.30142,0.06957,0.76361,-0.59965,-0.23445,-0.04882,-0.32238,0.35781,-0.16631,-0.88428,0.43194],[0.03707,0.30395,4.45093,0.0216,-0.0238,0.04239,0.38204,-0.30258,0.07721,0.76564,-0.60591,-0.21175,-0.03693,-0.32526,0.35068,-0.16312,-0.89964,0.39889],[0.03095,0.30261,4.47349,0.02381,-0.00797,0.03817,0.38288,-0.30321,0.08301,0.76654,-0.6111,-0.19477,-0.03147,-0.32502,0.34354,-0.16544,-0.91436,0.36062],[0.02494,0.30112,4.4871,0.02598,0.00698,0.03344,0.3836,-0.30386,0.08599,0.76622,-0.61523,-0.18416,-0.03275,-0.32247,0.33635,-0.17552,-0.92738,0.31869],[0.01923,0.29956,4.49419,0.02805,0.02048,0.02847,0.38454,-0.30528,0.08632,0.76513,-0.61886,-0.17665,-0.04001,-0.31823,0.32994,-0.19439,-0.93644,0.27906],[0.014,0.298,4.4977,0.02999,0.032,0.02361,0.38586,-0.30795,0.08534,0.76402,-0.62261,-0.16671,-0.05199,-0.31381,0.325,-0.22163,-0.93917,0.24957],[0.00937,0.2965,4.49988,0.03175,0.04115,0.01925,0.38715,-0.31208,0.08462,0.7633,-0.62692,-0.14998,-0.06641,-0.31088,0.32189,-0.25425,-0.9348,0.23603],[0.0054,0.29512,4.50193,0.03333,0.0478,0.01572,0.38741,-0.31782,0.08539,0.76277,-0.63211,-0.12483,-0.08094,-0.31228,0.31968,-0.28785,-0.92443,0.23903],[0.00213,0.2939,4.50426,0.03469,0.05217,0.01317,0.38544,-0.32525,0.0878,0.76161,-0.63825,-0.09389,-0.09294,-0.3197,0.31718,-0.31729,-0.91117,0.25369],[-2.9084,-0.18094,6.41212,-0.08844,-0.06126,0.05421,0.38022,-0.33429,0.09132,0.75874,-0.64569,-0.06267,-0.09989,-0.33167,0.3147,-0.33703,-0.89871,0.27406],[-2.92206,-0.1803,6.39912,-0.08807,-0.05852,0.05682,0.37137,-0.34444,0.09532,0.7532,-0.65479,-0.03783,-0.1002,-0.34412,0.31405,-0.34351,-0.88972,0.29605],[-2.93773,-0.17954,6.37503,-0.08771,-0.05496,0.05989,0.35916,-0.35505,0.09945,0.7444,-0.66595,-0.02431,-0.09385,-0.35367,0.31668,-0.33695,-0.88512,0.31714],[-2.9553,-0.17869,6.33658,-0.08738,-0.05082,0.06308,0.34424,-0.36567,0.10385,0.7322,-0.67936,-0.02293,-0.08219,-0.35957,0.3224,-0.3209,-0.88448,0.33513],[-2.97455,-0.17774,6.28197,-0.0871,-0.04641,0.06609,0.32707,-0.37616,0.10886,0.71638,-0.69519,-0.03106,-0.0671,-0.36299,0.3297,-0.30049,-0.88701,0.34751],[-2.99523,-0.17672,6.2114,-0.08688,-0.04207,0.06874,0.30789,-0.38661,0.11465,0.69602,-0.71393,-0.04515,-0.05016,-0.36518,0.337,-0.2811,-0.89172,0.35227],[-3.01706,-0.17565,6.12701,-0.08673,-0.03806,0.07099,0.28664,-0.39703,0.12136,0.67062,-0.73572,-0.0615,-0.03267,-0.36771,0.34264,-0.26817,-0.89715,0.34877],[-3.03974,-0.17453,6.03228,-0.08664,-0.03464,0.07284,0.26308,-0.40723,0.12903,0.6404,-0.76012,-0.07708,-0.01655,-0.37099,0.34596,-0.26577,-0.90184,0.33769],[-3.06297,-0.1734,5.93143,-0.0866,-0.03196,0.07434,0.23757,-0.41681,0.13746,0.60772,-0.78533,-0.08921,-0.00425,-0.37526,0.34655,-0.27459,-0.9051,0.32027],[-3.08639,-0.17229,5.82828,-0.08659,-0.03011,0.0755,0.21115,-0.4252,0.14629,0.57695,-0.80832,-0.09559,0.00095,-0.38053,0.34434,-0.28991,-0.90748,0.29861],[-3.10969,-0.17122,5.72555,-0.08658,-0.02915,0.07631,0.18627,-0.4319,0.15465,0.55193,-0.82668,-0.09564,-0.00353,-0.38672,0.33919,-0.30362,-0.91077,0.27428],[-3.1326,-0.17023,5.62454,-0.08655,-0.02907,0.07669,0.1663,-0.43643,0.16202,0.53397,-0.8398,-0.08981,-0.01694,-0.3933,0.33132,-0.31002,-0.91612,0.24866],[-3.15489,-0.16933,5.52587,-0.08646,-0.02987,0.07657,0.15359,-0.43872,0.16814,0.52169,-0.84883,-0.07988,-0.03488,-0.39948,0.32099,-0.30871,-0.92342,0.22199],[-3.17618,-0.16856,5.42954,-0.08631,-0.03151,0.07586,0.14787,-0.43917,0.17328,0.51307,-0.85523,-0.06752,-0.05216,-0.40447,0.30845,-0.30274,-0.93154,0.1945],[-3.19629,-0.16795,5.33566,-0.08606,-0.03399,0.07452,0.14675,-0.43848,0.17791,0.50729,-0.85965,-0.05412,-0.0657,-0.4077,0.29394,-0.29552,-0.93926,0.16679],[-3.21504,-0.16754,5.24462,-0.08571,-0.03733,0.07248,0.15009,-0.43671,0.18158,0.50612,-0.86083,-0.04166,-0.07494,-0.409,0.27821,-0.28937,-0.94573,0.13981],[-3.23226,-0.16735,5.15691,-0.08525,-0.04162,0.06975,0.15959,-0.43341,0.18246,0.51323,-0.856,-0.03289,-0.08037,-0.4087,0.26303,-0.28474,-0.95073,0.11491],[-3.24784,-0.16741,5.07301,-0.0847,-0.04698,0.0663,0.17947,-0.42738,0.17705,0.53318,-0.84139,-0.03164,-0.08223,-0.40774,0.25096,-0.28114,-0.95444,0.09329],[-3.26167,-0.16775,4.99336,-0.08408,-0.05355,0.06211,0.21296,-0.41722,0.16173,0.56764,-0.81474,-0.04131,-0.07943,-0.40707,0.24413,-0.27807,-0.95715,0.07556],[-3.27373,-0.16838,4.91818,-0.08342,-0.0614,0.05718,0.25686,-0.40271,0.13516,0.61213,-0.77795,-0.06277,-0.06999,-0.40703,0.24304,-0.27547,-0.95907,0.06145],[-3.28403,-0.16929,4.84713,-0.08273,-0.07054,0.05151,0.30186,-0.38546,0.09956,0.65746,-0.73686,-0.09371,-0.05277,-0.40704,0.24591,-0.27379,-0.96031,0.04949],[-3.29264,-0.17045,4.77931,-0.08206,-0.08083,0.04516,0.33858,-0.36799,0.05959,0.69562,-0.6975,-0.12958,-0.03023,-0.40613,0.25026,-0.27386,-0.96077,0.03784],[-3.29968,-0.17184,4.71282,-0.08141,-0.09205,0.03823,0.36314,-0.35243,0.01959,0.72354,-0.66334,-0.16597,-0.0084,-0.40406,0.25432,-0.2765,-0.9603,0.02463],[-3.3053,-0.17341,4.64544,-0.08082,-0.10396,0.03083,0.37742,-0.33967,-0.01785,0.74248,-0.63507,-0.19919,0.00611,-0.40141,0.25781,-0.28241,-0.95864,0.00895],[-3.30963,-0.17511,4.57523,-0.08027,-0.11632,0.0231,0.38479,-0.32984,-0.05169,0.75514,-0.6123,-0.22626,0.00917,-0.39882,0.26113,-0.29208,-0.95553,-0.00861],[-3.31283,-0.17686,4.5012,-0.07978,-0.12894,0.01513,0.38924,-0.32221,-0.08157,0.76521,-0.59378,-0.24432,-0.00083,-0.39621,0.26484,-0.30592,-0.95073,-0.02584],[-3.315,-0.17861,4.42376,-0.07931,-0.14165,0.00705,0.39227,-0.3161,-0.10711,0.77475,-0.57886,-0.2515,-0.02492,-0.39286,0.26894,-0.32409,-0.94407,-0.04012],[-3.31626,-0.18028,4.34496,-0.07886,-0.15424,-0.00098,0.39412,-0.31127,-0.12828,0.78426,-0.56757,-0.24813,-0.0616,-0.38783,0.27246,-0.34638,-0.9355,-0.04975],[-3.31669,-0.1818,4.26775,-0.07838,-0.16643,-0.00873,0.39414,-0.30826,-0.14583,0.79245,-0.56084,-0.23719,-0.10513,-0.38066,0.27371,-0.37193,-0.92521,-0.05457],[-3.31637,-0.18314,4.19507,-0.07785,-0.17785,-0.01592,0.39104,-0.30812,-0.16117,0.7973,-0.55975,-0.22328,-0.14774,-0.37185,0.27117,-0.39952,-0.91346,-0.05544],[-3.31538,-0.18425,4.12869,-0.07726,-0.18819,-0.0223,0.38361,-0.31174,-0.17578,0.79697,-0.56487,-0.21138,-0.18337,-0.36259,0.26405,-0.42793,-0.90052,-0.05365],[-3.31377,-0.1851,4.06847,-0.07656,-0.19721,-0.02772,0.37171,-0.31905,-0.19001,0.79137,-0.57523,-0.20432,-0.21033,-0.35372,0.25283,-0.45655,-0.8865,-0.04944],[-3.31169,-0.18567,4.01247,-0.07573,-0.2048,-0.03212,0.35609,-0.32925,-0.20322,0.78163,-0.58885,-0.20268,-0.22985,-0.34542,0.23885,-0.48509,-0.87146,-0.04256],[-3.30908,-0.18598,3.9585,-0.07476,-0.21097,-0.03545,0.33716,-0.34149,-0.2148,0.76849,-0.60435,-0.20595,-0.24388,-0.33761,0.22387,-0.51303,-0.85573,-0.03316],[-3.306,-0.18604,3.90471,-0.07368,-0.21576,-0.03763,0.31344,-0.35566,-0.22512,0.74885,-0.62313,-0.21528,-0.25404,-0.33058,0.20938,-0.53911,-0.84012,-0.02218],[-3.30242,-0.1859,3.85037,-0.07248,-0.21926,-0.03854,0.28331,-0.37214,-0.2343,0.71878,-0.64794,-0.23102,-0.26097,-0.32502,0.19664,-0.56171,-0.82583,-0.01064],[-3.29836,-0.1856,3.79561,-0.07121,-0.2215,-0.0381,0.24654,-0.391,-0.24149,0.67485,-0.68072,-0.25311,-0.26498,-0.32129,0.18679,-0.57959,-0.81394,0.00077],[-3.29379,-0.18518,3.74096,-0.06987,-0.22243,-0.03633,0.20809,-0.41115,-0.24316,0.61949,-0.71954,-0.27819,-0.26636,-0.31887,0.18046,-0.59236,-0.80504,0.01114],[-3.28867,-0.18469,3.68704,-0.06851,-0.22194,-0.03339,0.17651,-0.4308,-0.23467,0.56228,-0.7589,-0.29872,-0.26537,-0.31655,0.17767,-0.60026,-0.79929,0.01934],[-3.28293,-0.18419,3.6353,-0.06716,-0.21989,-0.0295,0.16049,-0.44801,-0.21208,0.51474,-0.79293,-0.30676,-0.2621,-0.3134,0.17801,-0.60356,-0.79675,0.02451],[-3.27656,-0.18373,3.5875,-0.06587,-0.21618,-0.02491,0.16241,-0.4614,-0.1757,0.48226,-0.81911,-0.2998,-0.25649,-0.30991,0.18055,-0.60151,-0.79808,0.02591],[-3.26956,-0.18337,3.54551,-0.0647,-0.21075,-0.01984,0.17727,-0.47011,-0.13063,0.46265,-0.83837,-0.2818,-0.24838,-0.30742,0.1842,-0.59297,-0.80407,0.02323],[-3.26193,-0.18316,3.50996,-0.06367,-0.20368,-0.0145,0.19706,-0.47389,-0.08405,0.45072,-0.85269,-0.25945,-0.23772,-0.30702,0.18798,-0.57753,-0.81483,0.01695],[-3.25367,-0.18313,3.47958,-0.06284,-0.19519,-0.00918,0.21707,-0.47261,-0.04087,0.44273,-0.8636,-0.23735,-0.22473,-0.30835,0.19209,-0.55669,-0.82897,0.01014],[-3.2448,-0.18331,3.45163,-0.0622,-0.1856,-0.00421,0.23653,-0.46639,-0.00337,0.43563,-0.87222,-0.21958,-0.21,-0.3099,0.19734,-0.53317,-0.84431,0.00654],[-3.23535,-0.1837,3.42333,-0.06175,-0.17529,0.00014,0.25668,-0.45596,0.02727,0.42902,-0.87848,-0.20844,-0.19419,-0.31011,0.20418,-0.50922,-0.85909,0.00802],[-3.22527,-0.1843,3.39289,-0.06149,-0.16463,0.00373,0.27695,-0.44323,0.04862,0.42292,-0.88192,-0.20649,-0.1779,-0.30834,0.21197,-0.48571,-0.87266,0.01362],[-3.21459,-0.18506,3.35993,-0.0614,-0.15403,0.00652,0.29623,-0.43044,0.05895,0.41741,-0.88234,-0.21468,-0.16159,-0.30487,0.21988,-0.46247,-0.88503,0.02213],[-3.20328,-0.18595,3.32537,-0.06144,-0.14393,0.00855,0.31246,-0.41969,0.05757,0.41256,-0.87996,-0.23171,-0.14576,-0.30045,0.22763,-0.43929,-0.89622,0.03369],[-3.19129,-0.18689,3.29095,-0.06156,-0.13484,0.00988,0.32393,-0.4125,0.04589,0.40842,-0.8756,-0.25394,-0.13101,-0.29582,0.23616,-0.41641,-0.90575,0.05072],[-3.17855,-0.18782,3.2585,-0.06171,-0.12721,0.01059,0.32905,-0.40978,0.02663,0.40499,-0.87047,-0.27666,-0.11803,-0.29171,0.24725,-0.39433,-0.91288,0.0766],[-3.16488,-0.18866,3.22974,-0.06182,-0.12143,0.01069,0.32655,-0.41171,0.00252,0.40241,-0.86545,-0.2964,-0.10752,-0.28832,0.26227,-0.37424,-0.91673,0.11274],[-3.15017,-0.18934,3.20555,-0.06184,-0.11774,0.01017,0.31362,-0.41817,-0.02595,0.40118,-0.86016,-0.3134,-0.09985,-0.28528,0.28057,-0.3575,-0.91693,0.15552],[-3.13425,-0.18979,3.18621,-0.06172,-0.11623,0.00898,0.28906,-0.42811,-0.05891,0.40189,-0.85366,-0.32962,-0.09492,-0.28172,0.30002,-0.34523,-0.91368,0.19933],[-3.11697,-0.18998,3.17132,-0.0614,-0.1169,0.00712,0.25273,-0.43992,-0.09626,0.40504,-0.84522,-0.34664,-0.0923,-0.27667,0.31811,-0.33794,-0.90758,0.23941],[-3.09824,-0.18988,3.15965,-0.06087,-0.11969,0.00464,0.20953,-0.45096,-0.13544,0.41077,-0.83516,-0.3637,-0.09148,-0.26958,0.33331,-0.33565,-0.89929,0.2741],[-3.07807,-0.18949,3.14924,-0.06008,-0.12448,0.00166,0.16976,-0.4584,-0.17173,0.41883,-0.82459,-0.3786,-0.09222,-0.2605,0.34522,-0.3382,-0.88933,0.30321],[-3.05644,-0.18883,3.13779,-0.059,-0.13103,-0.00162,0.14349,-0.46061,-0.20051,0.42864,-0.81477,-0.3892,-0.09451,-0.24997,0.35413,-0.34582,-0.87835,0.32637],[-3.03347,-0.18794,3.1227,-0.05766,-0.13899,-0.00502,0.13399,-0.45802,-0.22026,0.43963,-0.80596,-0.3955,-0.09867,-0.23875,0.35972,-0.3594,-0.8674,0.34071],[-3.00936,-0.18689,3.10209,-0.05606,-0.14789,-0.00833,0.13724,-0.45256,-0.23248,0.45137,-0.79787,-0.39876,-0.10513,-0.2274,0.36137,-0.38002,-0.85693,0.34366],[-2.98435,-0.18576,3.07537,-0.05426,-0.15725,-0.01143,0.14702,-0.44612,-0.23968,0.46358,-0.79013,-0.40017,-0.11398,-0.21649,0.35841,-0.40769,-0.84694,0.33431],[-2.95871,-0.18464,3.04364,-0.05229,-0.16658,-0.01431,0.15923,-0.43987,-0.24366,0.47598,-0.78277,-0.40008,-0.12477,-0.20647,0.35074,-0.441,-0.83677,0.31455],[-2.93272,-0.18362,3.00957,-0.05022,-0.17549,-0.01707,0.1707,-0.43457,-0.24564,0.48826,-0.77613,-0.39825,-0.13656,-0.19762,0.33905,-0.47747,-0.82552,0.28858],[-2.90654,-0.18279,2.97643,-0.04809,-0.18362,-0.01983,0.18112,-0.43032,-0.24587,0.5001,-0.77059,-0.39434,-0.14827,-0.18992,0.32473,-0.51464,-0.81219,0.26157],[-2.88033,-0.18225,2.94701,-0.04596,-0.19073,-0.02269,0.1903,-0.42719,-0.24456,0.5113,-0.76627,-0.38839,-0.159,-0.18297,0.30933,-0.55081,-0.79599,0.2381],[-2.85417,-0.18206,2.92282,-0.04388,-0.19667,-0.02559,0.19816,-0.42514,-0.24202,0.52177,-0.76292,-0.38102,-0.168,-0.17619,0.29398,-0.58514,-0.7768,0.22072],[-2.82809,-0.18228,2.90415,-0.04193,-0.20133,-0.02836,0.20462,-0.42411,-0.2385,0.53136,-0.7604,-0.37277,-0.17466,-0.16915,0.27907,-0.61718,-0.75515,0.20999],[-2.80203,-0.18295,2.89031,-0.04016,-0.20467,-0.03068,0.20957,-0.42418,-0.23409,0.53974,-0.75887,-0.36378,-0.17839,-0.16187,0.26444,-0.64647,-0.73208,0.20507],[-2.7759,-0.1841,2.88014,-0.03862,-0.2067,-0.0323,0.21289,-0.42538,-0.22886,0.54649,-0.7586,-0.35418,-0.17857,-0.15473,0.24942,-0.67263,-0.70891,0.20388],[-2.74961,-0.18572,2.87277,-0.03735,-0.20743,-0.03303,0.21451,-0.42772,-0.22285,0.55118,-0.75994,-0.34391,-0.17478,-0.14798,0.23376,-0.69568,-0.68627,0.20532],[-2.72297,-0.1878,2.86752,-0.03639,-0.20692,-0.03288,0.21447,-0.4311,-0.21619,0.5535,-0.76304,-0.33311,-0.16682,-0.1416,0.21758,-0.71584,-0.66442,0.20879],[-2.69586,-0.19032,2.86434,-0.0358,-0.20523,-0.03197,0.21297,-0.43528,-0.20908,0.55342,-0.76779,-0.32207,-0.15479,-0.13535,0.20133,-0.73342,-0.6436,0.21378],[-2.66811,-0.19324,2.86356,-0.03558,-0.20245,-0.03047,0.21025,-0.44001,-0.20174,0.55106,-0.77395,-0.3111,-0.13913,-0.12901,0.18567,-0.74822,-0.62458,0.21985],[-2.63961,-0.19651,2.86552,-0.03578,-0.19871,-0.02859,0.20659,-0.44501,-0.19437,0.54666,-0.7812,-0.30048,-0.1207,-0.12285,0.1713,-0.75946,-0.60901,0.22618],[-2.6103,-0.20008,2.8705,-0.03641,-0.19416,-0.02646,0.20226,-0.45006,-0.18718,0.54055,-0.78918,-0.29044,-0.10091,-0.11783,0.15887,-0.76603,-0.59899,0.23183],[-2.58026,-0.20383,2.87856,-0.03742,-0.18895,-0.02414,0.19761,-0.45492,-0.18032,0.5332,-0.7975,-0.28118,-0.08158,-0.11538,0.14897,-0.76716,-0.5961,0.23596],[-2.54952,-0.20767,2.88945,-0.03879,-0.18324,-0.02167,0.19309,-0.45935,-0.174,0.52521,-0.80566,-0.27291,-0.0647,-0.11684,0.14209,-0.76299,-0.60044,0.23816],[-2.51814,-0.2115,2.90262,-0.04047,-0.17718,-0.01909,0.18929,-0.46308,-0.16836,0.51731,-0.81319,-0.26579,-0.05203,-0.12285,0.13863,-0.75475,-0.61035,0.23868],[-2.48631,-0.21523,2.91774,-0.04239,-0.17088,-0.01641,0.1868,-0.46591,-0.16342,0.51027,-0.81964,-0.25974,-0.0448,-0.13299,0.13896,-0.74427,-0.62309,0.23841],[-2.45418,-0.21876,2.93417,-0.04447,-0.16446,-0.01368,0.18614,-0.46773,-0.15902,0.50469,-0.8248,-0.25452,-0.04346,-0.14599,0.14316,-0.73324,-0.63628,0.23791],[-2.42201,-0.222,2.95155,-0.04663,-0.15804,-0.01092,0.18752,-0.46859,-0.15476,0.50077,-0.82874,-0.24954,-0.04778,-0.16012,0.1513,-0.72283,-0.6481,0.23823],[-2.3901,-0.22485,2.96956,-0.04877,-0.15169,-0.00812,0.19085,-0.4687,-0.15013,0.49833,-0.83175,-0.2444,-0.05693,-0.174,0.16295,-0.71348,-0.65815,0.23914],[-2.3588,-0.22727,2.98763,-0.05081,-0.14551,-0.00526,0.19571,-0.46831,-0.14478,0.49691,-0.83416,-0.23902,-0.06968,-0.1869,0.17736,-0.70505,-0.66697,0.23986],[-2.32849,-0.2292,3.00483,-0.05268,-0.13956,-0.00231,0.20167,-0.46759,-0.13862,0.49623,-0.83603,-0.23391,-0.08457,-0.19865,0.19359,-0.69709,-0.67538,0.23961],[-2.29959,-0.23063,3.01981,-0.05431,-0.13387,0.00072,0.2084,-0.46651,-0.13198,0.49653,-0.83692,-0.23005,-0.10002,-0.2093,0.21078,-0.68913,-0.6839,0.23843],[-2.27253,-0.23158,3.03112,-0.05569,-0.12845,0.00375,0.21584,-0.46489,-0.12552,0.49862,-0.83605,-0.22852,-0.11449,-0.21884,0.22819,-0.68066,-0.69261,0.23748],[-2.24774,-0.2321,3.03759,-0.05683,-0.12325,0.00665,0.22408,-0.46239,-0.1201,0.50357,-0.83254,-0.23005,-0.12659,-0.22708,0.24518,-0.67128,-0.70122,0.23853],[-2.22563,-0.23225,3.03909,-0.05775,-0.11822,0.00927,0.23306,-0.45883,-0.11652,0.51192,-0.82601,-0.23441,-0.13557,-0.234,0.26138,-0.66034,-0.70935,0.2442],[-2.20659,-0.23211,3.03694,-0.05852,-0.11326,0.01151,0.24246,-0.45421,-0.11535,0.52328,-0.8168,-0.2408,-0.14141,-0.23985,0.27648,-0.64736,-0.71668,0.25618],[-2.1909,-0.23178,3.03363,-0.05919,-0.1083,0.01332,0.25178,-0.4487,-0.11682,0.53659,-0.80567,-0.24844,-0.14462,-0.24535,0.28984,-0.63235,-0.72348,0.27309],[-2.17881,-0.23132,3.03283,-0.05985,-0.10325,0.01475,0.26039,-0.44272,-0.12069,0.55039,-0.79375,-0.25652,-0.14601,-0.25122,0.30129,-0.61579,-0.72963,0.29325],[-2.17043,-0.2308,3.03779,-0.06055,-0.09805,0.01591,0.26761,-0.43686,-0.1263,0.56313,-0.78229,-0.2644,-0.14634,-0.25807,0.31113,-0.59831,-0.73484,0.31526],[-2.16576,-0.23026,3.05116,-0.06135,-0.09267,0.01693,0.27279,-0.43182,-0.13275,0.57363,-0.77231,-0.27166,-0.14626,-0.26621,0.32004,-0.58098,-0.73822,0.33879],[-2.1647,-0.22971,3.07468,-0.06227,-0.08709,0.01792,0.27557,-0.42813,-0.13914,0.58134,-0.76428,-0.27835,-0.14615,-0.27557,0.32856,-0.56519,-0.73865,0.36367],[-2.16701,-0.22916,3.10893,-0.06331,-0.08128,0.01896,0.27589,-0.42612,-0.1448,0.58635,-0.75815,-0.28484,-0.14612,-0.28582,0.33691,-0.55203,-0.73541,0.38954],[-2.17242,-0.22856,3.15348,-0.06448,-0.07521,0.02007,0.2739,-0.42588,-0.14928,0.589,-0.75364,-0.29138,-0.14609,-0.29658,0.34519,-0.54054,-0.7287,0.41695],[-2.18048,-0.2279,3.20677,-0.06574,-0.06887,0.02121,0.2699,-0.42729,-0.15241,0.5898,-0.75037,-0.29816,-0.14587,-0.30746,0.35306,-0.52806,-0.71958,0.4465],[-2.19077,-0.22713,3.26623,-0.06704,-0.06227,0.02233,0.26422,-0.43013,-0.1542,0.58911,-0.74811,-0.30514,-0.14496,-0.31796,0.36023,-0.5109,-0.7095,0.47926],[-2.2027,-0.22626,3.32825,-0.06834,-0.05543,0.02335,0.25715,-0.43412,-0.15475,0.58711,-0.74681,-0.31209,-0.14275,-0.32745,0.36637,-0.48585,-0.69984,0.5158],[-2.21583,-0.22523,3.38859,-0.06959,-0.04845,0.02422,0.24893,-0.43902,-0.15412,0.58387,-0.74653,-0.31875,-0.13832,-0.33517,0.37143,-0.45314,-0.69146,0.55433],[-2.22969,-0.22403,3.44306,-0.07073,-0.04142,0.0249,0.23969,-0.44467,-0.15227,0.57936,-0.74745,-0.32475,-0.13068,-0.34046,0.37586,-0.41702,-0.68443,0.59101],[-2.24382,-0.22265,3.48837,-0.07169,-0.03447,0.02538,0.22958,-0.45094,-0.14904,0.57351,-0.74976,-0.32971,-0.11953,-0.34318,0.38031,-0.38272,-0.6782,0.62241],[-2.2579,-0.22109,3.52266,-0.07245,-0.0277,0.02564,0.21883,-0.45764,-0.14444,0.56634,-0.75353,-0.33341,-0.10563,-0.34371,0.38516,-0.35298,-0.67219,0.64767],[-2.27159,-0.21936,3.54562,-0.07298,-0.0212,0.02567,0.20783,-0.46445,-0.13874,0.55802,-0.75854,-0.33598,-0.09135,-0.34282,0.39002,-0.32753,-0.66608,0.66806],[-2.28466,-0.21748,3.5582,-0.07326,-0.01505,0.02543,0.19704,-0.47096,-0.13257,0.54889,-0.7643,-0.33789,-0.07977,-0.34133,0.39408,-0.30516,-0.65986,0.68504],[-2.29697,-0.21548,3.5619,-0.07329,-0.0093,0.02484,0.18692,-0.47677,-0.12674,0.53935,-0.77023,-0.33979,-0.07408,-0.3399,0.39646,-0.28469,-0.65373,0.69979],[-2.30839,-0.21339,3.55796,-0.0731,-0.00402,0.02379,0.17771,-0.48165,-0.1219,0.52976,-0.77583,-0.34214,-0.07678,-0.33881,0.39645,-0.26548,-0.64779,0.71294],[-2.31889,-0.21125,3.5469,-0.0727,0.0007,0.02217,0.1695,-0.48555,-0.11849,0.52033,-0.78089,-0.34511,-0.08709,-0.33761,0.39433,-0.25087,-0.64183,0.72361],[-2.32845,-0.2091,3.52843,-0.07213,0.00479,0.01989,0.1622,-0.48853,-0.11676,0.51107,-0.78535,-0.34879,-0.10087,-0.3354,0.39122,-0.24475,-0.63569,0.73062],[-2.33709,-0.20695,3.50168,-0.07141,0.00821,0.0169,0.15574,-0.49058,-0.11707,0.50196,-0.78902,-0.35367,-0.11325,-0.33141,0.38823,-0.25268,-0.62946,0.73194],[-2.34486,-0.20485,3.46593,-0.0706,0.01095,0.01326,0.15008,-0.49166,-0.11983,0.49303,-0.79149,-0.36054,-0.12176,-0.32548,0.38581,-0.27706,-0.6233,0.72666],[-2.35178,-0.20282,3.42138,-0.06971,0.01307,0.00913,0.14513,-0.49176,-0.12519,0.48438,-0.79239,-0.36997,-0.1268,-0.31801,0.38398,-0.31208,-0.61718,0.71714],[-2.3579,-0.20089,3.37026,-0.06881,0.01462,0.00479,0.14072,-0.49101,-0.13269,0.47614,-0.79166,-0.38187,-0.12964,-0.30962,0.38297,-0.34586,-0.61096,0.70829],[-2.36326,-0.19909,3.31629,-0.06792,0.01569,0.00058,0.13392,-0.49013,-0.1409,0.46475,-0.79072,-0.39614,-0.13068,-0.29859,0.38424,-0.36664,-0.60079,0.7072],[-2.36792,-0.19743,3.26435,-0.06707,0.01637,-0.00315,0.12209,-0.48993,-0.14799,0.44693,-0.79123,-0.41212,-0.1297,-0.28375,0.38892,-0.37061,-0.58438,0.71694],[-2.3719,-0.19594,3.21923,-0.06629,0.01675,-0.00616,0.10126,-0.49145,-0.15179,0.41741,-0.79575,-0.42909,-0.12532,-0.26298,0.39839,-0.3581,-0.55871,0.73919],[-2.37526,-0.19462,3.1843,-0.0656,0.01693,-0.00833,0.07074,-0.49523,-0.15082,0.37508,-0.80545,-0.44574,-0.11714,-0.23739,0.41225,-0.33198,-0.52652,0.77104],[-2.87165,-0.19501,4.34928,0.00914,0.0422,0.03808,0.03632,-0.50059,-0.14524,0.32739,-0.81826,-0.4601,-0.10694,-0.21346,0.42731,-0.30106,-0.4991,0.80207],[-2.87706,-0.19513,4.34313,0.00694,0.04459,0.0384,0.00734,-0.50607,-0.13662,0.28654,-0.8302,-0.47014,-0.09772,-0.19951,0.43932,-0.27411,-0.48967,0.82035],[-2.88342,-0.19528,4.33075,0.00443,0.04762,0.03865,-0.01047,-0.5106,-0.12658,0.26005,-0.83867,-0.47498,-0.0913,-0.19895,0.44608,-0.25588,-0.5024,0.82082],[-2.89073,-0.19548,4.31069,0.00164,0.051,0.03873,-0.01793,-0.51402,-0.11595,0.24689,-0.84396,-0.47518,-0.0874,-0.20846,0.44845,-0.24537,-0.53032,0.80746],[-2.89902,-0.19573,4.28287,-0.00138,0.05437,0.0386,-0.01909,-0.51671,-0.10511,0.24186,-0.84782,-0.47175,-0.08462,-0.22224,0.4486,-0.23888,-0.56298,0.78786],[-2.90833,-0.19606,4.24865,-0.0046,0.05732,0.0383,-0.01631,-0.51877,-0.09499,0.24153,-0.85122,-0.46569,-0.08206,-0.23687,0.44787,-0.23415,-0.59474,0.76651],[-2.91868,-0.19648,4.21006,-0.00796,0.05956,0.03788,-0.01189,-0.52029,-0.08703,0.24197,-0.85476,-0.45891,-0.07869,-0.2497,0.44721,-0.22921,-0.62216,0.74644],[-2.93008,-0.19703,4.16898,-0.0114,0.06086,0.03744,-0.00525,-0.52084,-0.0836,0.2427,-0.85735,-0.45372,-0.07439,-0.26132,0.4459,-0.2247,-0.64741,0.72606],[-2.94252,-0.19773,4.12684,-0.01489,0.0611,0.03709,0.00346,-0.52001,-0.08676,0.24333,-0.85784,-0.45244,-0.06889,-0.27258,0.44318,-0.22104,-0.67239,0.70386],[-2.95602,-0.19863,4.08449,-0.01838,0.0602,0.03693,0.0123,-0.51758,-0.09721,0.24377,-0.85556,-0.45635,-0.06129,-0.28418,0.43858,-0.21807,-0.69783,0.6793],[-2.97052,-0.19974,4.04261,-0.02184,0.05806,0.03706,0.01772,-0.51353,-0.11401,0.2444,-0.85057,-0.46501,-0.04927,-0.29653,0.4319,-0.21426,-0.72349,0.65298],[-2.98594,-0.20109,4.00231,-0.02524,0.05451,0.03758,0.01676,-0.50797,-0.13517,0.24594,-0.84371,-0.47642,-0.02968,-0.30944,0.423,-0.20602,-0.74898,0.62581],[-3.00211,-0.20272,3.9652,-0.02857,0.04937,0.03851,0.01135,-0.50082,-0.15888,0.24927,-0.83648,-0.48734,-0.00058,-0.32196,0.41222,-0.19001,-0.77381,0.59908],[-3.01874,-0.20465,3.9329,-0.0318,0.04249,0.0398,0.00849,-0.49153,-0.18384,0.25899,-0.82876,-0.49411,0.0368,-0.33247,0.4004,-0.16371,-0.79779,0.57348],[-3.03548,-0.20689,3.90657,-0.03491,0.03376,0.04132,0.01683,-0.47935,-0.20872,0.2808,-0.81913,-0.49325,0.07619,-0.33927,0.38964,-0.12956,-0.82013,0.54977],[-3.05193,-0.2094,3.88609,-0.03784,0.02328,0.04282,0.04269,-0.46342,-0.23183,0.32267,-0.80375,-0.48231,0.10836,-0.34159,0.38264,-0.09604,-0.83942,0.52857],[-3.06757,-0.21216,3.87006,-0.04058,0.01132,0.04403,0.08607,-0.44313,-0.25128,0.38911,-0.77822,-0.46116,0.12652,-0.34016,0.381,-0.07283,-0.85489,0.50952],[-3.08188,-0.21512,3.8565,-0.04306,-0.00169,0.04469,0.13988,-0.41893,-0.26583,0.47374,-0.74202,-0.4329,0.12974,-0.33704,0.38393,-0.06468,-0.86727,0.49088],[-3.09431,-0.21819,3.84289,-0.04527,-0.01524,0.04456,0.19402,-0.39269,-0.27513,0.56048,-0.70037,-0.4022,0.1214,-0.33454,0.38885,-0.07045,-0.87787,0.47092],[-3.10436,-0.22129,3.82687,-0.04713,-0.02884,0.0435,0.24098,-0.36689,-0.27957,0.63387,-0.66073,-0.37305,0.1054,-0.33424,0.3933,-0.0873,-0.88697,0.44972],[-3.11161,-0.22433,3.806,-0.04862,-0.04215,0.04147,0.27801,-0.34383,-0.28009,0.68733,-0.62847,-0.34743,0.08182,-0.33652,0.39518,-0.11337,-0.89358,0.42925],[-3.11577,-0.22722,3.77775,-0.04971,-0.05496,0.03854,0.30595,-0.32492,-0.27693,0.7235,-0.60495,-0.32378,0.0496,-0.34009,0.39315,-0.14681,-0.8959,0.4128],[-3.1167,-0.22987,3.74012,-0.05036,-0.06713,0.03488,0.32728,-0.31092,-0.27022,0.74719,-0.58993,-0.29928,0.00545,-0.34258,0.38593,-0.18888,-0.89146,0.4024],[-3.11439,-0.23223,3.6924,-0.05059,-0.07858,0.0308,0.34354,-0.3022,-0.26077,0.76338,-0.58237,-0.27275,-0.05042,-0.34162,0.37189,-0.24081,-0.87894,0.39634],[-3.10904,-0.23426,3.63563,-0.05038,-0.08917,0.02662,0.35388,-0.29916,-0.25103,0.77199,-0.58273,-0.24727,-0.11065,-0.33624,0.3498,-0.30407,-0.85866,0.38864],[-3.10098,-0.23596,3.57243,-0.04976,-0.09868,0.02262,0.35663,-0.30186,-0.24413,0.77126,-0.59158,-0.22844,-0.16372,-0.32738,0.32007,-0.37803,-0.8325,0.37218],[-3.09066,-0.23735,3.5066,-0.04875,-0.10689,0.01895,0.35198,-0.3092,-0.24158,0.76147,-0.60727,-0.22008,-0.20167,-0.31684,0.28523,-0.45626,-0.80386,0.34452],[-3.0786,-0.23846,3.44207,-0.0474,-0.11365,0.01561,0.34249,-0.31909,-0.24232,0.74586,-0.62585,-0.22183,-0.22409,-0.30608,0.24904,-0.528,-0.77663,0.31033],[-3.06529,-0.23936,3.3825,-0.04577,-0.1189,0.01249,0.33164,-0.32925,-0.24416,0.7289,-0.64294,-0.23036,-0.23517,-0.29577,0.21497,-0.58469,-0.7534,0.27752],[-3.05126,-0.2401,3.33171,-0.0439,-0.12263,0.00962,0.32134,-0.33795,-0.24634,0.71351,-0.65591,-0.24273,-0.23868,-0.28641,0.18557,-0.62458,-0.7347,0.25196],[-3.037,-0.24075,3.29306,-0.04187,-0.1249,0.00713,0.31037,-0.34451,-0.25074,0.69838,-0.66518,-0.25977,-0.23888,-0.27932,0.162,-0.65067,-0.72019,0.2353],[-3.02288,-0.24139,3.26895,-0.03975,-0.12583,0.00528,0.29664,-0.34913,-0.25938,0.68085,-0.67294,-0.28199,-0.23758,-0.27633,0.14496,-0.66609,-0.70971,0.22721],[-3.00917,-0.24207,3.25994,-0.03761,-0.12556,0.0043,0.27889,-0.35232,-0.27288,0.65843,-0.68111,-0.3103,-0.23627,-0.27903,0.13448,-0.67405,-0.70311,0.22555],[-2.99605,-0.24284,3.26446,-0.03552,-0.12424,0.00429,0.25881,-0.35495,-0.28853,0.63201,-0.69032,-0.3418,-0.23612,-0.28782,0.1302,-0.67669,-0.70003,0.22774],[-2.98355,-0.24371,3.27937,-0.03351,-0.12204,0.00518,0.24041,-0.3581,-0.30138,0.60639,-0.69999,-0.36945,-0.23764,-0.30166,0.13143,-0.67566,-0.69985,0.23139],[-2.97168,-0.24467,3.30115,-0.0316,-0.11906,0.0068,0.22727,-0.36265,-0.30747,0.58706,-0.70925,-0.38595,-0.24066,-0.31854,0.13751,-0.67265,-0.70156,0.23497],[-2.96028,-0.24569,3.32687,-0.0298,-0.11541,0.00888,0.22003,-0.36871,-0.30631,0.57602,-0.71763,-0.3894,-0.24402,-0.33649,0.14822,-0.66854,-0.70447,0.23788],[-2.94923,-0.24676,3.35517,-0.02812,-0.11119,0.01124,0.21668,-0.37595,-0.30003,0.57073,-0.72564,-0.38315,-0.24576,-0.35418,0.16376,-0.66069,-0.70951,0.24257],[-2.93831,-0.24783,3.3859,-0.02655,-0.10647,0.01375,0.21472,-0.38395,-0.29112,0.56709,-0.73425,-0.37207,-0.24341,-0.37114,0.18372,-0.64545,-0.71882,0.25037],[-2.92734,-0.24886,3.41906,-0.02509,-0.10127,0.01636,0.21252,-0.39241,-0.28124,0.56251,-0.744,-0.35934,-0.23465,-0.38652,0.20685,-0.61798,-0.73484,0.26342],[-2.91615,-0.24981,3.45351,-0.02369,-0.09562,0.01895,0.2093,-0.40099,-0.27134,0.55574,-0.75457,-0.34758,-0.21929,-0.39861,0.23109,-0.57718,-0.7573,0.28308],[-2.90464,-0.25065,3.48614,-0.02236,-0.08954,0.02129,0.2052,-0.4095,-0.26159,0.5475,-0.76507,-0.33772,-0.20003,-0.40562,0.25442,-0.52857,-0.78191,0.30824],[-2.89271,-0.25134,3.51322,-0.02106,-0.08305,0.02316,0.20039,-0.41769,-0.25227,0.53862,-0.77411,-0.33158,-0.18056,-0.407,0.27564,-0.48143,-0.80282,0.33533],[-2.88034,-0.25187,3.53168,-0.0198,-0.07612,0.02439,0.19515,-0.42519,-0.24386,0.52989,-0.78016,-0.3315,-0.16278,-0.40415,0.29431,-0.44394,-0.81687,0.35889],[-2.86755,-0.25223,3.5401,-0.01858,-0.06865,0.02496,0.19139,-0.43145,-0.23558,0.52188,-0.7822,-0.33887,-0.14716,-0.39948,0.30975,-0.4181,-0.82506,0.37519],[-2.85442,-0.25242,3.53882,-0.01741,-0.0606,0.02492,0.19121,-0.43583,-0.22657,0.51505,-0.77974,-0.35386,-0.13341,-0.39478,0.32057,-0.4045,-0.83001,0.38083],[-2.8411,-0.25246,3.52908,-0.01633,-0.05203,0.02435,0.1978,-0.43774,-0.21464,0.50931,-0.77348,-0.37459,-0.12223,-0.39046,0.32513,-0.40318,-0.8334,0.37438],[-2.82776,-0.25236,3.51271,-0.01539,-0.04308,0.02335,0.21281,-0.437,-0.19821,0.50406,-0.76509,-0.39798,-0.11426,-0.3852,0.32239,-0.40896,-0.83668,0.36045],[-2.81461,-0.25212,3.49138,-0.01465,-0.03402,0.02198,0.23416,-0.434,-0.1782,0.49858,-0.75651,-0.42093,-0.10902,-0.37764,0.31267,-0.41493,-0.84055,0.34521],[-2.80188,-0.25179,3.4668,-0.01418,-0.02517,0.02037,0.2568,-0.42978,-0.15742,0.49223,-0.74966,-0.44076,-0.10496,-0.36771,0.29851,-0.41584,-0.84474,0.33493],[-2.78983,-0.25138,3.44034,-0.01403,-0.01684,0.01868,0.27621,-0.42558,-0.13798,0.48445,-0.74637,-0.45527,-0.10114,-0.35702,0.28356,-0.41133,-0.84793,0.33308],[-2.77871,-0.25093,3.41314,-0.01428,-0.00932,0.01708,0.29074,-0.42229,-0.12024,0.47491,-0.74772,-0.46329,-0.09785,-0.34803,0.2708,-0.40362,-0.84904,0.3396],[-2.76866,-0.25047,3.38629,-0.01497,-0.00278,0.01576,0.30083,-0.4202,-0.10394,0.4637,-0.75359,-0.46507,-0.09577,-0.34247,0.26161,-0.39418,-0.84808,0.3526],[-2.75995,-0.25002,3.36036,-0.01612,0.00264,0.01486,0.30723,-0.41913,-0.08975,0.45149,-0.76262,-0.4622,-0.09479,-0.34091,0.25601,-0.38491,-0.8458,0.36794],[-2.75266,-0.24962,3.3357,-0.01775,0.00685,0.01447,0.3115,-0.41867,-0.07776,0.43904,-0.77336,-0.45625,-0.09494,-0.3428,0.25328,-0.37584,-0.84321,0.38317],[-2.74682,-0.24927,3.31246,-0.0198,0.00975,0.0146,0.31404,-0.41856,-0.06894,0.42725,-0.78418,-0.44901,-0.09558,-0.34697,0.2526,-0.36701,-0.8412,0.39623],[-2.74248,-0.24903,3.29049,-0.02225,0.01127,0.01523,0.31512,-0.41871,-0.06377,0.41684,-0.79393,-0.44183,-0.0963,-0.35225,0.25333,-0.35861,-0.84018,0.40624],[-2.73958,-0.24889,3.26938,-0.02505,0.01134,0.01631,0.31483,-0.41914,-0.06255,0.40834,-0.80184,-0.43572,-0.09686,-0.35777,0.25495,-0.35082,-0.84032,0.41292],[-2.73809,-0.24887,3.2484,-0.02814,0.00989,0.0178,0.3132,-0.41985,-0.06533,0.40337,-0.80725,-0.43045,-0.09715,-0.36305,0.25721,-0.3438,-0.84146,0.4166],[-2.73796,-0.24898,3.2268,-0.03144,0.00688,0.01959,0.31033,-0.42073,-0.07187,0.4044,-0.80965,-0.42419,-0.09715,-0.36791,0.26023,-0.33766,-0.84313,0.41831],[-2.73906,-0.24919,3.20413,-0.03483,0.00231,0.02154,0.30652,-0.42162,-0.08138,0.41521,-0.80855,-0.41317,-0.09698,-0.37228,0.26461,-0.33242,-0.84443,0.41986],[-2.74129,-0.24949,3.18052,-0.03824,-0.00375,0.02346,0.30233,-0.42227,-0.09259,0.43893,-0.80361,-0.39324,-0.09682,-0.37609,0.27118,-0.32823,-0.84435,0.42322],[-2.7445,-0.24981,3.15694,-0.04159,-0.01119,0.02509,0.29839,-0.42238,-0.10431,0.47444,-0.79516,-0.36373,-0.09693,-0.37903,0.28026,-0.32559,-0.84242,0.42891],[-2.74851,-0.25013,3.13485,-0.04476,-0.01978,0.02617,0.29555,-0.4216,-0.11528,0.51585,-0.7844,-0.32776,-0.09755,-0.38072,0.29154,-0.32415,-0.83904,0.43645],[-2.75312,-0.25037,3.11554,-0.0477,-0.02921,0.02647,0.29418,-0.41976,-0.12527,0.55508,-0.77289,-0.29252,-0.09883,-0.3808,0.30346,-0.32272,-0.83599,0.44319],[-2.75813,-0.25049,3.09962,-0.05032,-0.03915,0.02591,0.29434,-0.41695,-0.13414,0.58692,-0.7619,-0.26356,-0.10087,-0.37912,0.31429,-0.31931,-0.83514,0.44701],[-2.76335,-0.25042,3.08657,-0.05259,-0.04928,0.02457,0.29584,-0.4136,-0.14124,0.61047,-0.75228,-0.24175,-0.10385,-0.37588,0.32294,-0.31207,-0.83728,0.44778],[-2.76859,-0.25012,3.07438,-0.05444,-0.05935,0.02267,0.29797,-0.41033,-0.14645,0.62645,-0.74484,-0.22628,-0.10803,-0.37156,0.32854,-0.30471,-0.84139,0.44426],[-2.77371,-0.24953,3.06038,-0.05586,-0.06915,0.02052,0.29996,-0.40757,-0.15016,0.63659,-0.73977,-0.21588,-0.11371,-0.36643,0.33026,-0.30477,-0.84527,0.43448],[-2.77862,-0.24864,3.04194,-0.05685,-0.07851,0.01844,0.30066,-0.40563,-0.15393,0.64117,-0.73729,-0.2114,-0.12101,-0.3606,0.32695,-0.32097,-0.84661,0.41522],[-2.78326,-0.24742,3.01742,-0.0574,-0.08736,0.0166,0.29908,-0.40461,-0.15926,0.6399,-0.73757,-0.21389,-0.12955,-0.35396,0.31804,-0.35537,-0.84423,0.3857],[-2.78765,-0.24587,2.987,-0.05754,-0.09566,0.01503,0.29514,-0.40451,-0.16631,0.63353,-0.74043,-0.22198,-0.13853,-0.34621,0.30427,-0.40075,-0.83867,0.34976],[-2.79181,-0.24399,2.95266,-0.0573,-0.1034,0.01361,0.28908,-0.4052,-0.17477,0.62311,-0.74528,-0.23419,-0.14704,-0.33693,0.28706,-0.44622,-0.83179,0.31272],[-2.79583,-0.24178,2.91749,-0.05671,-0.11049,0.0121,0.28182,-0.40646,-0.18346,0.61087,-0.75102,-0.24762,-0.15439,-0.32582,0.26848,-0.48421,-0.82463,0.27978],[-2.7998,-0.23927,2.88504,-0.05581,-0.11686,0.01025,0.27404,-0.40802,-0.19172,0.59801,-0.75657,-0.26162,-0.16035,-0.31292,0.25033,-0.51372,-0.81716,0.25316],[-2.80384,-0.2365,2.85852,-0.05465,-0.12236,0.0079,0.26564,-0.4095,-0.19991,0.58555,-0.76105,-0.27597,-0.16502,-0.29873,0.23397,-0.53763,-0.8088,0.23298],[-2.80797,-0.2335,2.84035,-0.05327,-0.12686,0.00506,0.25592,-0.41065,-0.20908,0.57264,-0.7643,-0.29227,-0.16867,-0.28426,0.22014,-0.55765,-0.79954,0.21876],[-2.81234,-0.23033,2.83173,-0.05175,-0.13027,0.00186,0.24358,-0.41131,-0.22103,0.55839,-0.76671,-0.31194,-0.17145,-0.27072,0.20867,-0.57547,-0.78995,0.2084],[-2.81705,-0.22704,2.83259,-0.05014,-0.13255,-0.00147,0.22942,-0.41146,-0.23502,0.54505,-0.76833,-0.33148,-0.17351,-0.25896,0.1993,-0.59081,-0.78071,0.20116],[-2.82204,-0.22369,2.84147,-0.04849,-0.13379,-0.0047,0.21633,-0.41142,-0.24787,0.53612,-0.76916,-0.34538,-0.17494,-0.24944,0.19166,-0.60361,-0.77225,0.1965],[-2.82733,-0.22034,2.8562,-0.04684,-0.13412,-0.00762,0.20708,-0.41163,-0.25648,0.53277,-0.76945,-0.35122,-0.17588,-0.24236,0.18543,-0.61393,-0.76492,0.19381],[-2.83286,-0.21706,2.87447,-0.04526,-0.13372,-0.01009,0.20253,-0.4124,-0.25969,0.5336,-0.76963,-0.3502,-0.17649,-0.23774,0.1805,-0.6218,-0.75896,0.19261],[-2.83854,-0.21389,2.89421,-0.04379,-0.13273,-0.01202,0.20133,-0.41374,-0.25882,0.5361,-0.77005,-0.34563,-0.177,-0.23556,0.17689,-0.62729,-0.75459,0.1923],[-2.84427,-0.21091,2.91389,-0.04249,-0.1313,-0.01342,0.20164,-0.41548,-0.25583,0.53878,-0.77074,-0.33995,-0.17776,-0.23571,0.17483,-0.63072,-0.75171,0.19256],[-2.84993,-0.20814,2.93272,-0.04139,-0.12948,-0.01437,0.20223,-0.41741,-0.2522,0.5404,-0.77164,-0.33538,-0.17917,-0.23808,0.1747,-0.6326,-0.74987,0.19361],[-2.85538,-0.20564,2.95051,-0.0405,-0.12729,-0.01499,0.20242,-0.41931,-0.2489,0.54114,-0.77258,-0.33204,-0.18157,-0.24256,0.1769,-0.63343,-0.74853,0.19598],[-2.86048,-0.20343,2.96761,-0.03985,-0.12472,-0.01538,0.20231,-0.42103,-0.24608,0.54112,-0.77351,-0.32993,-0.18512,-0.24914,0.18163,-0.63356,-0.74727,0.20022],[-2.86514,-0.20155,2.98442,-0.03942,-0.1217,-0.01568,0.20206,-0.42249,-0.2438,0.54052,-0.77441,-0.32882,-0.18974,-0.25783,0.18881,-0.633,-0.74597,0.20652],[-2.86927,-0.19997,3.00127,-0.03918,-0.1182,-0.01593,0.20175,-0.42366,-0.24204,0.5395,-0.77525,-0.32849,-0.19512,-0.26855,0.19818,-0.63159,-0.7448,0.21469],[-2.87282,-0.1987,3.01829,-0.0391,-0.11417,-0.01616,0.20137,-0.4246,-0.24071,0.53825,-0.77602,-0.32874,-0.20077,-0.28103,0.20921,-0.62897,-0.74419,0.22413],[-2.87572,-0.19769,3.03536,-0.03912,-0.10962,-0.01631,0.20083,-0.42547,-0.23962,0.53684,-0.77671,-0.32942,-0.20603,-0.29475,0.22121,-0.62474,-0.74472,0.23387],[-2.87798,-0.19691,3.05232,-0.03919,-0.10458,-0.0163,0.19997,-0.42649,-0.23851,0.53512,-0.77753,-0.33026,-0.21022,-0.30899,0.23351,-0.61846,-0.74685,0.24339],[-2.87955,-0.19629,3.06899,-0.0392,-0.09908,-0.01606,0.20008,-0.42783,-0.23544,0.53267,-0.77893,-0.33087,-0.21271,-0.32298,0.24565,-0.60871,-0.75106,0.25366],[-2.88038,-0.19579,3.08489,-0.03908,-0.09318,-0.01551,0.20283,-0.42947,-0.22816,0.52897,-0.78139,-0.33089,-0.2131,-0.33603,0.25734,-0.59416,-0.75749,0.26627],[-2.88044,-0.19536,3.09954,-0.03873,-0.08693,-0.01464,0.21136,-0.43097,-0.21272,0.52496,-0.78508,-0.32806,-0.2112,-0.34754,0.26894,-0.57155,-0.76615,0.28506],[-2.87968,-0.19495,3.11248,-0.03806,-0.08035,-0.01339,0.22766,-0.43165,-0.18675,0.52162,-0.78975,-0.3212,-0.20691,-0.35724,0.28055,-0.53907,-0.77693,0.31144],[-2.87799,-0.19453,3.12356,-0.037,-0.07339,-0.01175,0.25036,-0.43081,-0.15168,0.52083,-0.79455,-0.30915,-0.20023,-0.36507,0.29205,-0.49683,-0.78918,0.3441],[-2.87529,-0.19408,3.13298,-0.03547,-0.06597,-0.00969,0.27456,-0.42839,-0.11334,0.52232,-0.79871,-0.29447,-0.19108,-0.37111,0.30271,-0.45119,-0.80149,0.37667],[-2.87145,-0.19359,3.14115,-0.03343,-0.05796,-0.00724,0.29494,-0.42514,-0.07853,0.5226,-0.80237,-0.28332,-0.1796,-0.37543,0.31167,-0.41042,-0.81239,0.40248],[-2.86639,-0.19309,3.14843,-0.03083,-0.04927,-0.00451,0.30871,-0.42221,-0.05228,0.51697,-0.80566,-0.28361,-0.16615,-0.37797,0.3176,-0.38452,-0.82086,0.41454],[-2.86006,-0.19261,3.15493,-0.0277,-0.0399,-0.00168,0.31581,-0.42055,-0.0363,0.50437,-0.80818,-0.2977,-0.15142,-0.37854,0.31975,-0.37736,-0.82673,0.41138],[-2.85243,-0.19218,3.1604,-0.02404,-0.02993,0.00102,0.31705,-0.42065,-0.03047,0.48883,-0.80868,-0.32117,-0.13646,-0.37696,0.31808,-0.38365,-0.83076,0.39813],[-2.84362,-0.19184,3.16414,-0.01993,-0.01958,0.00336,0.31412,-0.42255,-0.03288,0.47568,-0.80602,-0.34749,-0.12277,-0.37324,0.31299,-0.39243,-0.83423,0.38356],[-2.83376,-0.19164,3.16528,-0.01544,-0.00918,0.00513,0.30714,-0.42627,-0.04226,0.46697,-0.80043,-0.37276,-0.1118,-0.36767,0.3053,-0.39712,-0.8372,0.37379],[-2.82305,-0.19158,3.16327,-0.01068,0.00093,0.00627,0.29499,-0.43209,-0.05643,0.46211,-0.79374,-0.39365,-0.10445,-0.36089,0.297,-0.39626,-0.83816,0.3733],[-2.8118,-0.19168,3.15758,-0.00576,0.01035,0.00679,0.27569,-0.4404,-0.07345,0.45821,-0.78843,-0.40941,-0.1007,-0.35397,0.29027,-0.39234,-0.83559,0.38279],[-2.8003,-0.19193,3.14778,-0.0008,0.01884,0.00678,0.2478,-0.45124,-0.09172,0.45346,-0.78583,-0.41998,-0.09993,-0.34798,0.28657,-0.38642,-0.82934,0.40116],[-2.78889,-0.1923,3.13289,0.00408,0.02622,0.00633,0.21231,-0.46363,-0.11019,0.44709,-0.78585,-0.42693,-0.1012,-0.34367,0.28612,-0.38032,-0.82022,0.4244],[-2.77788,-0.19275,3.11128,0.0088,0.03245,0.00548,0.17435,-0.47543,-0.12724,0.43939,-0.78787,-0.43118,-0.10364,-0.34118,0.2888,-0.37316,-0.80946,0.45037],[-2.76755,-0.19323,3.08133,0.01325,0.03753,0.0042,0.14118,-0.48428,-0.14185,0.43091,-0.79091,-0.43416,-0.10657,-0.34007,0.29389,-0.36494,-0.79811,0.47664],[-2.75811,-0.19368,3.04227,0.01737,0.04149,0.0024,0.11768,-0.48894,-0.1541,0.42215,-0.79414,-0.43687,-0.10951,-0.33949,0.3007,-0.35595,-0.7868,0.5018],[-2.74974,-0.19406,2.99514,0.0211,0.04431,0.00006,0.1039,-0.48969,-0.16515,0.41349,-0.79706,-0.43982,-0.11212,-0.33847,0.30866,-0.34672,-0.77579,0.52518],[-2.74252,-0.19435,2.94342,0.0244,0.04602,-0.00272,0.09677,-0.48772,-0.17618,0.4053,-0.7996,-0.44287,-0.1141,-0.33631,0.31737,-0.33761,-0.76509,0.54665],[-2.7365,-0.19452,2.89201,0.02725,0.04665,-0.00569,0.09323,-0.4843,-0.18733,0.39793,-0.80189,-0.44546,-0.11528,-0.33282,0.32639,-0.32891,-0.75479,0.56616],[-2.73161,-0.19458,2.84597,0.02967,0.04637,-0.00852,0.09111,-0.4806,-0.19782,0.39171,-0.80426,-0.44675,-0.11561,-0.32846,0.3353,-0.32072,-0.74516,0.58359],[-2.7278,-0.19452,2.80898,0.03166,0.04547,-0.01089,0.08955,-0.47741,-0.20642,0.38692,-0.8068,-0.44639,-0.11526,-0.32414,0.34341,-0.31338,-0.73681,0.5983],[-2.72496,-0.19437,2.78253,0.03326,0.04433,-0.01263,0.08853,-0.47513,-0.21233,0.38364,-0.8092,-0.44491,-0.11459,-0.3207,0.34985,-0.30751,-0.73047,0.60935]]}`),backcountry:JSON.parse(`{"cuts":[0,69,169,244,318,362],"frames":[[-2.63785,0.03012,4.7401,-0.03373,0.004,-0.02983,0.25435,-0.46103,0.0171,0.62991,-0.73352,-0.25177,-0.06454,-0.3749,0.27684,-0.2734,-0.88091,0.38632],[-2.64884,0.02739,4.70659,-0.03284,0.00109,-0.03033,0.25377,-0.4606,-0.00428,0.62404,-0.72914,-0.2757,-0.06615,-0.3774,0.28233,-0.273,-0.88067,0.38715],[-2.66177,0.0244,4.66114,-0.03183,-0.00339,-0.03098,0.25237,-0.45929,-0.03248,0.61628,-0.72322,-0.30574,-0.06795,-0.38065,0.29084,-0.27211,-0.88024,0.38872],[-2.67662,0.02126,4.60606,-0.03072,-0.00965,-0.03174,0.25007,-0.45657,-0.0649,0.60759,-0.7161,-0.33811,-0.06944,-0.38415,0.3018,-0.27058,-0.87986,0.39064],[-2.6933,0.01809,4.54524,-0.02953,-0.01773,-0.03251,0.2471,-0.45207,-0.0987,0.5992,-0.70817,-0.36919,-0.07013,-0.38729,0.31384,-0.26844,-0.87992,0.39198],[-2.71166,0.01501,4.48261,-0.02824,-0.02757,-0.03321,0.24402,-0.44576,-0.13149,0.59221,-0.69998,-0.39631,-0.06942,-0.38949,0.32556,-0.26594,-0.88069,0.39191],[-2.73155,0.01216,4.42071,-0.0269,-0.03901,-0.03376,0.24144,-0.43806,-0.16111,0.58748,-0.69236,-0.41726,-0.06641,-0.39006,0.3362,-0.26359,-0.88207,0.39038],[-2.75235,0.00965,4.36032,-0.0255,-0.05182,-0.03415,0.23998,-0.42971,-0.18618,0.58546,-0.68601,-0.43116,-0.06101,-0.38869,0.34554,-0.26227,-0.88368,0.38759],[-2.77367,0.00756,4.30064,-0.02404,-0.06574,-0.03446,0.24003,-0.42156,-0.20565,0.58618,-0.68157,-0.43761,-0.05429,-0.38538,0.35382,-0.26317,-0.88492,0.38401],[-2.79501,0.00595,4.24012,-0.02251,-0.08047,-0.03481,0.24172,-0.41429,-0.2193,0.58924,-0.67904,-0.43754,-0.04887,-0.38071,0.36082,-0.26764,-0.88556,0.379],[-2.8158,0.00487,4.17744,-0.02092,-0.09564,-0.03538,0.24494,-0.40805,-0.22793,0.59395,-0.67756,-0.43344,-0.04859,-0.37565,0.36533,-0.27704,-0.88596,0.37028],[-2.83545,0.0043,4.11195,-0.01923,-0.11082,-0.03627,0.24939,-0.40278,-0.23269,0.59958,-0.67624,-0.4277,-0.05562,-0.37084,0.3658,-0.29225,-0.88644,0.3556],[-2.85333,0.00421,4.04374,-0.01745,-0.12563,-0.0375,0.2547,-0.39842,-0.23453,0.60571,-0.67468,-0.42147,-0.06845,-0.36592,0.36133,-0.3134,-0.88673,0.33398],[-2.86875,0.00455,3.97348,-0.01556,-0.13974,-0.03898,0.26049,-0.39503,-0.23391,0.61215,-0.6732,-0.41441,-0.0834,-0.36016,0.35206,-0.34016,-0.88584,0.30632],[-2.88113,0.00522,3.90221,-0.01356,-0.15294,-0.04064,0.2665,-0.3925,-0.23137,0.61897,-0.67189,-0.40622,-0.09787,-0.35344,0.33842,-0.3719,-0.88284,0.2735],[-2.88999,0.0061,3.8314,-0.01144,-0.16512,-0.04245,0.27249,-0.39072,-0.22733,0.62624,-0.67091,-0.39639,-0.11137,-0.34651,0.3213,-0.40734,-0.87699,0.23766],[-2.89492,0.00706,3.76276,-0.00921,-0.17627,-0.04446,0.27826,-0.38967,-0.22204,0.6339,-0.6706,-0.38431,-0.12386,-0.34008,0.30216,-0.44431,-0.86798,0.20202],[-2.89569,0.00798,3.69777,-0.00689,-0.18642,-0.04679,0.28364,-0.3893,-0.21577,0.64172,-0.67111,-0.36997,-0.13538,-0.33448,0.28252,-0.48056,-0.85614,0.16958],[-2.8922,0.00874,3.63739,-0.00448,-0.19557,-0.04958,0.28848,-0.38952,-0.20882,0.64939,-0.67229,-0.35396,-0.14581,-0.32955,0.26361,-0.51446,-0.84216,0.14239],[-2.8845,0.00923,3.58193,-0.00199,-0.20365,-0.05286,0.29273,-0.39024,-0.20146,0.65661,-0.67398,-0.33697,-0.15466,-0.32507,0.24626,-0.54485,-0.82713,0.12108],[-2.87279,0.00939,3.531,0.00055,-0.21054,-0.05653,0.29631,-0.39137,-0.1939,0.66313,-0.67603,-0.31971,-0.16166,-0.32107,0.23082,-0.57096,-0.81238,0.10486],[-2.85733,0.00916,3.48318,0.00314,-0.21613,-0.06036,0.29918,-0.39293,-0.1862,0.66872,-0.67848,-0.3025,-0.16687,-0.31781,0.2176,-0.59243,-0.79899,0.09283],[-2.8385,0.00852,3.43645,0.00575,-0.22039,-0.06404,0.30127,-0.39494,-0.17841,0.67322,-0.68134,-0.28573,-0.17057,-0.31533,0.20675,-0.60954,-0.78749,0.08404],[-2.81669,0.00746,3.38878,0.00835,-0.22332,-0.06726,0.30251,-0.39749,-0.17045,0.67655,-0.6847,-0.26955,-0.17311,-0.31353,0.19842,-0.62284,-0.77795,0.07822],[-2.79224,0.00598,3.33889,0.01091,-0.22497,-0.06978,0.30296,-0.40049,-0.16239,0.67874,-0.68841,-0.25434,-0.17479,-0.31224,0.19231,-0.63304,-0.77022,0.07461],[-2.76546,0.00411,3.28692,0.01341,-0.22538,-0.07142,0.30273,-0.40385,-0.15429,0.67999,-0.69233,-0.24018,-0.17588,-0.3113,0.1883,-0.64097,-0.76385,0.07342],[-2.73662,0.00187,3.23426,0.0158,-0.22459,-0.07212,0.30207,-0.40734,-0.14623,0.68063,-0.69617,-0.22708,-0.17669,-0.31071,0.18639,-0.64738,-0.75828,0.07506],[-2.70597,-0.00068,3.1833,0.01807,-0.22258,-0.07188,0.30139,-0.4106,-0.13835,0.68107,-0.69961,-0.21508,-0.17746,-0.31066,0.1865,-0.65268,-0.75328,0.07927],[-2.67375,-0.00348,3.13689,0.02015,-0.21933,-0.07074,0.3012,-0.41325,-0.13076,0.68174,-0.70223,-0.20437,-0.1783,-0.31156,0.18827,-0.65668,-0.74924,0.08459],[-2.64008,-0.0065,3.09764,0.02204,-0.21481,-0.06874,0.30195,-0.41496,-0.12348,0.6829,-0.70381,-0.19509,-0.17909,-0.31391,0.19111,-0.65867,-0.74703,0.08887],[-2.6054,-0.00967,3.06721,0.0237,-0.20904,-0.06595,0.30379,-0.41565,-0.11642,0.68454,-0.70441,-0.18716,-0.17955,-0.31821,0.19446,-0.65789,-0.74753,0.09047],[-2.56981,-0.01296,3.046,0.0251,-0.20212,-0.06252,0.30658,-0.41551,-0.10937,0.68644,-0.7044,-0.18025,-0.17948,-0.32478,0.19818,-0.65401,-0.75101,0.08929],[-2.53348,-0.01632,3.03326,0.02623,-0.19424,-0.05861,0.30992,-0.41486,-0.1021,0.68823,-0.70425,-0.17394,-0.17884,-0.33369,0.20251,-0.64736,-0.75697,0.08662],[-2.4967,-0.01973,3.02757,0.02706,-0.18562,-0.05442,0.31337,-0.41405,-0.09448,0.68961,-0.70435,-0.16801,-0.17778,-0.34475,0.20783,-0.6386,-0.76459,0.084],[-2.45971,-0.02318,3.02691,0.02759,-0.17652,-0.05018,0.31664,-0.41329,-0.08649,0.69046,-0.70479,-0.16265,-0.17645,-0.35735,0.21432,-0.6285,-0.77308,0.08214],[-2.42283,-0.02666,3.02928,0.02783,-0.16718,-0.04607,0.3196,-0.41265,-0.07824,0.69085,-0.70546,-0.15811,-0.17507,-0.37047,0.22223,-0.61795,-0.78156,0.08197],[-2.38635,-0.03016,3.03275,0.02778,-0.15779,-0.04224,0.3222,-0.41214,-0.06993,0.69094,-0.70614,-0.15473,-0.17391,-0.38299,0.23143,-0.60764,-0.78944,0.08377],[-2.35057,-0.0337,3.03576,0.02747,-0.14851,-0.03873,0.32435,-0.41177,-0.06177,0.69082,-0.70672,-0.15264,-0.17357,-0.39411,0.24095,-0.59786,-0.79644,0.08782],[-2.31569,-0.0373,3.03709,0.02692,-0.13941,-0.03556,0.32597,-0.41163,-0.05397,0.69055,-0.70713,-0.15198,-0.17417,-0.40314,0.25002,-0.58858,-0.80259,0.09412],[-2.28191,-0.04098,3.03582,0.02618,-0.13056,-0.03269,0.32693,-0.41178,-0.0467,0.69019,-0.70729,-0.1528,-0.17556,-0.40943,0.25791,-0.57974,-0.80786,0.10299],[-2.24936,-0.04477,3.03123,0.02528,-0.12195,-0.03008,0.32716,-0.41234,-0.04004,0.68982,-0.70716,-0.15504,-0.17663,-0.41214,0.26517,-0.57138,-0.81205,0.11498],[-2.21817,-0.04867,3.02311,0.02425,-0.11355,-0.02767,0.32656,-0.41337,-0.03398,0.68953,-0.70671,-0.15831,-0.17526,-0.41037,0.27378,-0.56365,-0.81482,0.13077],[-2.1884,-0.05269,3.01187,0.02314,-0.10533,-0.02537,0.32509,-0.41495,-0.02844,0.68936,-0.70605,-0.16195,-0.16994,-0.40392,0.28501,-0.5567,-0.81574,0.1511],[-2.16015,-0.05682,2.99849,0.02196,-0.09722,-0.02311,0.32279,-0.41705,-0.02332,0.68938,-0.70526,-0.16531,-0.16113,-0.39373,0.29738,-0.55061,-0.81455,0.17599],[-2.13352,-0.06102,2.98438,0.02074,-0.08917,-0.02083,0.31991,-0.4195,-0.01857,0.68975,-0.70421,-0.16824,-0.15052,-0.38148,0.30759,-0.54531,-0.81137,0.20391],[-2.10864,-0.06523,2.97142,0.01948,-0.0811,-0.0185,0.31678,-0.42205,-0.01417,0.69063,-0.70269,-0.17094,-0.13948,-0.36878,0.31356,-0.54052,-0.80661,0.23326],[-2.08572,-0.06935,2.96147,0.01819,-0.07298,-0.0162,0.31376,-0.42444,-0.01007,0.69218,-0.70038,-0.174,-0.12836,-0.35674,0.31537,-0.53576,-0.80091,0.26235],[-2.06503,-0.07327,2.95635,0.01684,-0.06477,-0.01413,0.31111,-0.42648,-0.00618,0.69446,-0.69706,-0.17799,-0.11748,-0.34615,0.31382,-0.53052,-0.79493,0.29023],[-2.04687,-0.07687,2.95744,0.01541,-0.05642,-0.01258,0.30897,-0.42808,-0.0024,0.69743,-0.69266,-0.18326,-0.10694,-0.3375,0.31043,-0.52446,-0.78915,0.31633],[-2.0316,-0.08002,2.96538,0.01387,-0.0479,-0.01188,0.30734,-0.42927,0.00139,0.70085,-0.68741,-0.18972,-0.09705,-0.33111,0.3064,-0.5176,-0.78367,0.34064],[-2.01956,-0.0827,2.97966,0.01215,-0.03924,-0.01236,0.30607,-0.43015,0.00521,0.70433,-0.68179,-0.19692,-0.08832,-0.32728,0.30251,-0.51028,-0.77824,0.3636],[-2.01108,-0.08484,2.9986,0.01021,-0.03048,-0.0142,0.30493,-0.4309,0.00897,0.70742,-0.67639,-0.20441,-0.08104,-0.32606,0.29931,-0.50313,-0.77238,0.38553],[-2.00653,-0.08644,3.01975,0.00799,-0.02176,-0.01746,0.30364,-0.43173,0.01248,0.70965,-0.6718,-0.21179,-0.07526,-0.32745,0.29715,-0.49654,-0.76584,0.40667],[-2.00616,-0.08757,3.04079,0.00542,-0.01332,-0.02197,0.30182,-0.43289,0.01551,0.71053,-0.66866,-0.21875,-0.07088,-0.33156,0.29626,-0.48774,-0.7582,0.42955],[-2.01007,-0.08834,3.06044,0.00243,-0.00542,-0.02744,0.29907,-0.43468,0.01787,0.70956,-0.66766,-0.22491,-0.06765,-0.33875,0.29687,-0.47358,-0.74977,0.45601],[-2.01827,-0.08891,3.07898,-0.00102,0.0016,-0.03348,0.29502,-0.43732,0.0195,0.70633,-0.66939,-0.22979,-0.06445,-0.34896,0.29959,-0.44933,-0.74096,0.48879],[-2.03051,-0.08952,3.09835,-0.005,0.00742,-0.03967,0.28944,-0.44091,0.02046,0.70066,-0.67418,-0.2328,-0.06013,-0.36165,0.30457,-0.41352,-0.73307,0.52709],[-2.04638,-0.09041,3.12111,-0.00951,0.01172,-0.04558,0.28228,-0.44541,0.02089,0.69266,-0.682,-0.23349,-0.0531,-0.37533,0.31159,-0.37143,-0.72858,0.56391],[-2.06535,-0.09178,3.14961,-0.01454,0.01428,-0.05088,0.27367,-0.45066,0.02085,0.68272,-0.69236,-0.23176,-0.04279,-0.38809,0.31921,-0.33242,-0.73007,0.58943],[-2.08674,-0.09385,3.18508,-0.02004,0.01494,-0.05533,0.2639,-0.4564,0.02029,0.67141,-0.70444,-0.22799,-0.03087,-0.39884,0.32475,-0.30295,-0.73851,0.59814],[-2.10976,-0.09684,3.22703,-0.02596,0.01367,-0.05888,0.25334,-0.46235,0.01899,0.65933,-0.71727,-0.22306,-0.02051,-0.4078,0.32574,-0.2836,-0.75264,0.59156],[-2.13357,-0.10087,3.27294,-0.03222,0.01059,-0.06165,0.24232,-0.46827,0.01669,0.64701,-0.72996,-0.21803,-0.01421,-0.41582,0.32166,-0.272,-0.76993,0.57489],[-2.15731,-0.10597,3.31877,-0.0387,0.00589,-0.06397,0.23112,-0.47399,0.01323,0.63477,-0.74189,-0.21396,-0.01256,-0.42335,0.31398,-0.26695,-0.78798,0.5523],[-2.18019,-0.11209,3.36,-0.04527,-0.0001,-0.06618,0.21978,-0.47943,0.00862,0.62259,-0.75292,-0.21139,-0.01495,-0.43023,0.30488,-0.26672,-0.8044,0.52837],[-2.20153,-0.11903,3.39273,-0.05178,-0.00692,-0.06855,0.20839,-0.48453,0.003,0.61027,-0.76316,-0.21065,-0.02073,-0.43626,0.29588,-0.2715,-0.81815,0.50447],[-2.22081,-0.12655,3.41494,-0.05807,-0.01402,-0.07115,0.19839,-0.48783,-0.00183,0.59809,-0.77029,-0.21649,-0.03198,-0.44147,0.28256,-0.28457,-0.82877,0.47185],[-2.23768,-0.13432,3.42701,-0.06399,-0.02082,-0.07387,0.19146,-0.48819,-0.00384,0.58632,-0.77315,-0.2313,-0.05103,-0.44612,0.25989,-0.30829,-0.83598,0.42186],[-2.25196,-0.14201,3.43132,-0.06941,-0.02673,-0.07644,0.19013,-0.48409,0.00034,0.57561,-0.76987,-0.25824,-0.08183,-0.4507,0.21991,-0.34675,-0.83927,0.34069],[-2.26365,-0.14934,3.43121,-0.07424,-0.03136,-0.07859,0.19502,-0.47565,0.01402,0.56644,-0.7618,-0.29398,-0.1245,-0.45525,0.16062,-0.39984,-0.83801,0.22459],[-1.1057,0.14589,4.36861,-0.00929,-0.0958,0.01354,0.20383,-0.46599,0.03655,0.55816,-0.75573,-0.32425,-0.17162,-0.45907,0.09256,-0.4592,-0.83188,0.09127],[-1.10025,0.14358,4.34665,-0.00873,-0.09226,0.01464,0.21128,-0.45908,0.06533,0.54839,-0.76006,-0.33031,-0.21195,-0.46115,0.03354,-0.51264,-0.82083,-0.02892],[-1.09413,0.14095,4.32056,-0.00818,-0.08744,0.01566,0.21333,-0.45612,0.09722,0.53479,-0.77785,-0.30379,-0.23895,-0.46112,-0.00506,-0.5538,-0.80477,-0.11636],[-1.08743,0.13804,4.29253,-0.00768,-0.08149,0.01622,0.21044,-0.45497,0.12875,0.5155,-0.80589,-0.24898,-0.25405,-0.45945,-0.02439,-0.58519,-0.78367,-0.17253],[-1.08025,0.1349,4.26415,-0.00726,-0.0747,0.01596,0.2065,-0.45288,0.15646,0.4909,-0.83771,-0.17922,-0.26308,-0.45649,-0.03097,-0.61258,-0.758,-0.20914],[-1.07269,0.13157,4.23573,-0.00695,-0.0674,0.01459,0.20492,-0.44878,0.1783,0.46427,-0.86745,-0.10963,-0.27046,-0.45134,-0.02726,-0.63829,-0.72938,-0.23294],[-1.06485,0.12809,4.20622,-0.00675,-0.05986,0.01191,0.20769,-0.4417,0.1959,0.44063,-0.88934,-0.05508,-0.28055,-0.44251,-0.01553,-0.66416,-0.70006,-0.25165],[-1.05678,0.12453,4.17391,-0.00666,-0.05234,0.00779,0.21441,-0.43202,0.21089,0.42314,-0.90293,-0.01756,-0.29335,-0.42761,0.00742,-0.68856,-0.67214,-0.26428],[-1.04865,0.1209,4.13607,-0.00666,-0.04497,0.00219,0.22453,-0.42008,0.22416,0.41226,-0.90993,0.00803,-0.30631,-0.40519,0.04073,-0.71094,-0.64656,-0.2706],[-1.0405,0.11718,4.08989,-0.0067,-0.03783,-0.00493,0.23701,-0.40597,0.23671,0.4071,-0.91238,0.02798,-0.31469,-0.37562,0.07818,-0.73202,-0.62249,-0.27134],[-1.03242,0.1134,4.03281,-0.00677,-0.03099,-0.01361,0.25233,-0.38975,0.24707,0.40813,-0.91111,0.04248,-0.31426,-0.34024,0.11234,-0.75348,-0.59727,-0.26787],[-1.02442,0.1095,3.96341,-0.00677,-0.02451,-0.02386,0.27056,-0.3707,0.25371,0.41583,-0.90619,0.04886,-0.30365,-0.29948,0.13996,-0.77747,-0.56678,-0.26109],[-1.01653,0.10538,3.88242,-0.00661,-0.01842,-0.03558,0.29186,-0.34761,0.25457,0.43243,-0.89632,0.0392,-0.28419,-0.25257,0.16257,-0.80562,-0.52649,-0.25147],[-1.0088,0.10097,3.79405,-0.00622,-0.01277,-0.04855,0.31496,-0.31894,0.24892,0.45868,-0.88071,0.00898,-0.25804,-0.19923,0.18287,-0.8384,-0.4729,-0.23797],[-1.00129,0.09626,3.70469,-0.00556,-0.00761,-0.06238,0.33658,-0.28422,0.23906,0.49145,-0.86068,-0.03624,-0.22736,-0.14127,0.20295,-0.87431,-0.40505,-0.21929],[-0.99402,0.09123,3.62357,-0.00459,-0.00297,-0.07651,0.35304,-0.24598,0.22944,0.52435,-0.83969,-0.08213,-0.194,-0.0826,0.22414,-0.90992,-0.3253,-0.1953],[-0.98708,0.08589,3.55904,-0.00329,0.00105,-0.09031,0.36221,-0.2096,0.22347,0.55144,-0.82172,-0.11545,-0.15925,-0.02954,0.24669,-0.94087,-0.24101,-0.16303],[-0.98052,0.08024,3.51787,-0.00168,0.00444,-0.10323,0.36344,-0.18125,0.22039,0.56942,-0.80894,-0.1349,-0.12496,0.01208,0.26949,-0.96428,-0.16125,-0.12581],[-0.97442,0.07429,3.5032,0.0002,0.00723,-0.11488,0.35671,-0.16432,0.21704,0.57835,-0.80132,-0.14684,-0.09217,0.03779,0.29094,-0.97871,-0.09386,-0.08693],[-0.96888,0.06812,3.51412,0.00229,0.00955,-0.12516,0.34321,-0.15778,0.21061,0.58172,-0.79592,-0.15754,-0.0608,0.04634,0.30794,-0.98342,-0.04363,-0.04477],[-0.96395,0.0618,3.54589,0.00448,0.01156,-0.13419,0.32786,-0.15778,0.20019,0.58782,-0.78632,-0.16748,-0.0284,0.04052,0.31724,-0.97071,-0.01413,0.00258],[-0.95969,0.05547,3.59153,0.00667,0.01349,-0.14217,0.31674,-0.15956,0.18877,0.60635,-0.76491,-0.16265,0.00917,0.02577,0.31833,-0.92688,-0.00614,0.07663],[-0.95613,0.04923,3.64312,0.00871,0.01539,-0.14926,0.31408,-0.15984,0.18093,0.64343,-0.72538,-0.12345,0.05465,0.0072,0.31505,-0.83348,-0.03104,0.20755],[-0.95329,0.04319,3.69304,0.01051,0.01705,-0.15541,0.31904,-0.15729,0.17954,0.69571,-0.6659,-0.04184,0.10515,-0.01207,0.31264,-0.68139,-0.10029,0.39487],[-0.95118,0.03745,3.7345,0.01194,0.01805,-0.16038,0.32681,-0.15234,0.18428,0.7505,-0.59278,0.0693,0.15211,-0.03051,0.3136,-0.48785,-0.20832,0.58999],[-0.94975,0.03202,3.76337,0.01293,0.01792,-0.16396,0.33263,-0.14693,0.19332,0.79311,-0.5206,0.18413,0.18658,-0.0471,0.31698,-0.29564,-0.33106,0.73182],[-0.94896,0.02692,3.77736,0.01342,0.01653,-0.16627,0.33465,-0.14334,0.20602,0.81499,-0.46722,0.28008,0.20484,-0.06222,0.32179,-0.14833,-0.44665,0.79737],[-0.94876,0.02207,3.77761,0.01339,0.01409,-0.16768,0.33335,-0.14365,0.22228,0.81525,-0.44473,0.34533,0.20839,-0.07672,0.32703,-0.06663,-0.5468,0.79605],[-0.94906,0.01738,3.7661,0.01287,0.01098,-0.16874,0.32922,-0.14919,0.24195,0.79746,-0.4542,0.38293,0.20162,-0.09213,0.33258,-0.04434,-0.63163,0.75008],[-0.94976,0.01272,3.74524,0.01189,0.00761,-0.16998,0.32159,-0.16029,0.26384,0.76606,-0.48706,0.40473,0.18817,-0.10981,0.33795,-0.06347,-0.70209,0.6853],[-0.9508,0.00794,3.71688,0.01051,0.00428,-0.17178,0.30941,-0.1764,0.28619,0.72429,-0.53112,0.42251,0.17004,-0.13049,0.34213,-0.10329,-0.76148,0.61517],[-0.952,0.00296,3.68235,0.00881,0.00111,-0.17438,0.29232,-0.19611,0.30727,0.67478,-0.5765,0.44276,0.1482,-0.15381,0.34409,-0.14983,-0.80788,0.54678],[-0.95328,-0.00233,3.64242,0.00685,-0.00188,-0.1778,0.27085,-0.2174,0.32584,0.62022,-0.61828,0.46567,0.12389,-0.17857,0.34358,-0.19506,-0.84103,0.48566],[-0.95458,-0.00802,3.59787,0.00475,-0.00476,-0.182,0.24332,-0.23701,0.33885,0.5639,-0.65492,0.4882,0.09905,-0.2032,0.3413,-0.23419,-0.86195,0.43673],[-0.95585,-0.01411,3.54969,0.00254,-0.00756,-0.18688,0.20858,-0.25229,0.34408,0.50888,-0.6865,0.50732,0.07583,-0.22642,0.33851,-0.26416,-0.87295,0.40311],[-0.95705,-0.02056,3.499,0.00028,-0.01031,-0.19232,0.16416,-0.26075,0.33873,0.45768,-0.71246,0.52275,0.05588,-0.24747,0.3363,-0.28359,-0.87693,0.38519],[-0.95816,-0.02734,3.44668,-0.00197,-0.01299,-0.19823,0.11085,-0.26189,0.3231,0.41176,-0.73226,0.5358,0.0399,-0.266,0.33506,-0.29309,-0.87671,0.38043],[-0.95912,-0.03449,3.39319,-0.00413,-0.0156,-0.20457,0.05566,-0.25837,0.3027,0.37133,-0.74663,0.54717,0.02778,-0.2817,0.33451,-0.29509,-0.87465,0.38408],[-0.9599,-0.04195,3.33881,-0.00614,-0.01814,-0.21127,0.00843,-0.25454,0.28554,0.3357,-0.75723,0.55675,0.01894,-0.2942,0.33392,-0.29294,-0.87261,0.39041],[-0.96052,-0.04967,3.28419,-0.00798,-0.02059,-0.21825,-0.02554,-0.2533,0.27621,0.30399,-0.76532,0.56465,0.0127,-0.30325,0.3327,-0.28963,-0.87196,0.39438],[-0.96097,-0.05754,3.23049,-0.00963,-0.02292,-0.22532,-0.04788,-0.25489,0.27387,0.2755,-0.77106,0.57194,0.00854,-0.30905,0.33058,-0.28675,-0.87343,0.39316],[-0.96129,-0.06552,3.17964,-0.01107,-0.02513,-0.23218,-0.06319,-0.25825,0.27527,0.24959,-0.77402,0.58003,0.006,-0.31229,0.32776,-0.28442,-0.87704,0.38656],[-0.96147,-0.07353,3.13394,-0.01229,-0.02718,-0.23849,-0.07406,-0.26316,0.27865,0.22542,-0.77378,0.59017,0.00466,-0.3142,0.32475,-0.28156,-0.8821,0.37689],[-0.96154,-0.08157,3.0958,-0.01326,-0.02909,-0.24388,-0.08297,-0.26938,0.28212,0.20262,-0.76996,0.60317,0.00413,-0.31626,0.32224,-0.2767,-0.88755,0.36761],[-0.9615,-0.0896,3.06721,-0.014,-0.03084,-0.24811,-0.08931,-0.27766,0.2859,0.18139,-0.7633,0.61821,0.00408,-0.31974,0.32078,-0.26888,-0.89243,0.36159],[-0.96137,-0.09764,3.04952,-0.01451,-0.03244,-0.2511,-0.0927,-0.28834,0.28986,0.16278,-0.75538,0.63324,0.00431,-0.32538,0.32063,-0.25808,-0.89606,0.36034],[-0.9613,-0.10561,3.04318,-0.01481,-0.03384,-0.25294,-0.09306,-0.30136,0.29364,0.14841,-0.74842,0.64544,0.00475,-0.33331,0.32185,-0.24498,-0.89799,0.36433],[-0.96134,-0.11348,3.04756,-0.01494,-0.03494,-0.25382,-0.09081,-0.31638,0.29687,0.13967,-0.74433,0.65255,0.00542,-0.34308,0.32431,-0.23081,-0.89784,0.3734],[-0.96161,-0.12121,3.06078,-0.01495,-0.03562,-0.25404,-0.0868,-0.33263,0.29926,0.13698,-0.74378,0.65396,0.0064,-0.35376,0.32774,-0.21726,-0.89551,0.38664],[-0.96224,-0.12873,3.0795,-0.01489,-0.03575,-0.25384,-0.08226,-0.349,0.30071,0.13914,-0.74581,0.65125,0.00767,-0.3641,0.33161,-0.20631,-0.89142,0.40191],[-0.96336,-0.13596,3.09927,-0.01481,-0.03531,-0.25345,-0.07839,-0.3643,0.30121,0.14364,-0.74838,0.64735,0.00919,-0.37292,0.33535,-0.19954,-0.88652,0.41633],[-0.96514,-0.14282,3.1154,-0.01477,-0.03434,-0.25296,-0.07605,-0.37754,0.30077,0.14814,-0.74998,0.64455,0.01087,-0.37946,0.33846,-0.19754,-0.88183,0.42757],[-0.96777,-0.14922,3.12401,-0.01481,-0.03298,-0.2524,-0.0755,-0.38842,0.29953,0.1514,-0.7502,0.64359,0.01267,-0.38366,0.3409,-0.19928,-0.87768,0.43548],[-0.97143,-0.15507,3.12286,-0.01496,-0.03144,-0.25173,-0.07656,-0.39726,0.29769,0.15341,-0.74959,0.64386,0.01462,-0.38598,0.3429,-0.2027,-0.87379,0.44175],[-0.97628,-0.1603,3.11176,-0.01526,-0.02989,-0.25094,-0.07883,-0.40464,0.29547,0.15472,-0.749,0.64424,0.01679,-0.38695,0.34474,-0.20585,-0.86987,0.44799],[-0.98246,-0.16486,3.09236,-0.01573,-0.02849,-0.25008,-0.082,-0.41088,0.29303,0.15606,-0.7492,0.64366,0.01924,-0.38676,0.34636,-0.20809,-0.86628,0.45392],[-0.99006,-0.1687,3.0675,-0.01637,-0.02735,-0.24922,-0.08595,-0.41606,0.29044,0.15809,-0.75065,0.64143,0.02194,-0.38525,0.34742,-0.21008,-0.8638,0.45775],[-0.99912,-0.17182,3.04048,-0.01718,-0.02646,-0.24851,-0.09068,-0.42022,0.28766,0.16108,-0.75329,0.63753,0.02472,-0.38214,0.34745,-0.21331,-0.86302,0.45766],[-1.00962,-0.17426,3.01457,-0.01815,-0.02573,-0.24805,-0.09624,-0.42346,0.28447,0.16497,-0.75665,0.63251,0.02735,-0.37717,0.3461,-0.21945,-0.86385,0.45285],[-1.02148,-0.17606,2.99273,-0.01922,-0.02501,-0.24792,-0.10259,-0.4261,0.28049,0.16938,-0.75996,0.62736,0.02955,-0.37026,0.34322,-0.2298,-0.86556,0.44384],[-1.03463,-0.17732,2.97761,-0.02036,-0.0241,-0.24811,-0.1095,-0.42858,0.27514,0.17362,-0.76232,0.62338,0.03118,-0.36168,0.33901,-0.24466,-0.86711,0.43219],[-1.04892,-0.17814,2.97125,-0.02147,-0.02283,-0.24858,-0.11691,-0.43095,0.26847,0.17691,-0.76303,0.62161,0.0323,-0.35198,0.334,-0.26294,-0.86768,0.41986],[-1.06423,-0.17863,2.97434,-0.0225,-0.02114,-0.24929,-0.12495,-0.43282,0.26112,0.17869,-0.76175,0.62265,0.03295,-0.34191,0.32887,-0.28273,-0.86695,0.40844],[-1.08043,-0.1789,2.9855,-0.02334,-0.0191,-0.25019,-0.13392,-0.43274,0.25414,0.17924,-0.75882,0.626,0.0329,-0.33207,0.32406,-0.30228,-0.86521,0.39823],[-1.09739,-0.17905,3.00063,-0.02392,-0.01694,-0.25131,-0.14391,-0.42871,0.24832,0.17976,-0.755,0.63038,0.0314,-0.32275,0.31946,-0.32099,-0.86305,0.38794],[-1.11504,-0.17919,3.01312,-0.02414,-0.01501,-0.25273,-0.15366,-0.41907,0.24238,0.18249,-0.75146,0.63371,0.02723,-0.31382,0.31412,-0.33974,-0.8614,0.37435],[-1.1333,-0.17938,3.01535,-0.02393,-0.01368,-0.25459,-0.16043,-0.40345,0.2332,0.18957,-0.74912,0.63424,0.0196,-0.30507,0.30673,-0.35902,-0.86136,0.35432],[-1.15194,-0.17966,3.00142,-0.02325,-0.0132,-0.25696,-0.16107,-0.38283,0.21835,0.20132,-0.74767,0.63214,0.00912,-0.29691,0.29671,-0.37613,-0.86411,0.32783],[-1.17082,-0.18006,2.96976,-0.02207,-0.01358,-0.25982,-0.15379,-0.35878,0.19852,0.21603,-0.74594,0.62927,-0.00211,-0.29043,0.28474,-0.3851,-0.8706,0.2991],[-1.18967,-0.18062,2.92397,-0.02041,-0.01457,-0.26305,-0.13878,-0.3326,0.17708,0.23139,-0.74322,0.62709,-0.01143,-0.28665,0.27245,-0.38049,-0.88083,0.27436],[-1.2083,-0.18134,2.87135,-0.01833,-0.01571,-0.26646,-0.11544,-0.30794,0.16259,0.2461,-0.7398,0.62565,-0.01676,-0.28586,0.26164,-0.361,-0.8935,0.2586],[-1.22647,-0.18218,2.82,-0.01592,-0.01648,-0.26982,-0.08462,-0.28819,0.16211,0.25967,-0.73669,0.62394,-0.01719,-0.28736,0.2538,-0.32955,-0.90635,0.25413],[-1.24388,-0.18312,2.77625,-0.0133,-0.01646,-0.27288,-0.0462,-0.27887,0.18352,0.27207,-0.73452,0.62125,-0.01308,-0.29004,0.2499,-0.29112,-0.9169,0.26125],[-1.2602,-0.18409,2.74323,-0.01063,-0.01545,-0.27536,-0.00231,-0.28329,0.22723,0.28371,-0.73387,0.61676,-0.00571,-0.2927,0.25035,-0.25046,-0.92307,0.27933],[-1.27512,-0.18503,2.72099,-0.00804,-0.0135,-0.27706,0.04036,-0.29823,0.28119,0.29534,-0.73544,0.60918,0.00321,-0.29438,0.255,-0.21074,-0.92315,0.30796],[-1.28838,-0.18584,2.70744,-0.00568,-0.01089,-0.27785,0.07365,-0.31524,0.32682,0.30776,-0.74,0.59675,0.0119,-0.29447,0.26333,-0.17344,-0.91557,0.34727],[-1.29979,-0.1864,2.69954,-0.00369,-0.00799,-0.27774,0.09396,-0.32677,0.35195,0.32246,-0.74816,0.57691,0.01875,-0.29271,0.27471,-0.13948,-0.8993,0.39679],[-1.30921,-0.18658,2.69427,-0.00218,-0.00525,-0.27682,0.10406,-0.32982,0.35594,0.34154,-0.75994,0.54684,0.02231,-0.28926,0.28856,-0.10998,-0.87426,0.4545],[-1.31655,-0.18622,2.68902,-0.0012,-0.00306,-0.27533,0.10968,-0.32407,0.34357,0.36682,-0.77426,0.50474,0.02119,-0.28458,0.30436,-0.08742,-0.8425,0.51534],[-1.32183,-0.18521,2.68166,-0.00079,-0.00179,-0.27358,0.11544,-0.30838,0.3176,0.39859,-0.78881,0.45139,0.01412,-0.2793,0.32128,-0.07537,-0.80811,0.57212],[-1.32517,-0.18343,2.67051,-0.00097,-0.00171,-0.2719,0.126,-0.2833,0.28353,0.43545,-0.80027,0.39084,0.00011,-0.27381,0.33799,-0.07679,-0.77529,0.61892],[-1.32677,-0.18075,2.65508,-0.00171,-0.00298,-0.27042,0.14293,-0.24903,0.24516,0.47534,-0.80565,0.32847,-0.02124,-0.2681,0.35255,-0.09253,-0.74604,0.65372],[-1.32683,-0.17702,2.63601,-0.00297,-0.00568,-0.26909,0.16653,-0.20823,0.20911,0.5164,-0.80306,0.27074,-0.04958,-0.26205,0.36269,-0.12152,-0.72034,0.67752],[-1.32555,-0.17214,2.61676,-0.00467,-0.00978,-0.26741,0.19563,-0.16529,0.18261,0.55736,-0.79147,0.22451,-0.08386,-0.25551,0.36609,-0.16229,-0.69707,0.69201],[-1.32312,-0.16599,2.60375,-0.00673,-0.0151,-0.26447,0.22791,-0.12565,0.1708,0.59607,-0.77116,0.19804,-0.1224,-0.24915,0.36069,-0.21336,-0.67678,0.69639],[-1.31966,-0.15853,2.60502,-0.00903,-0.02134,-0.25913,0.26079,-0.09493,0.17461,0.62868,-0.74389,0.19915,-0.16296,-0.2447,0.34507,-0.27233,-0.66238,0.68678],[-1.31526,-0.14975,2.62832,-0.01148,-0.02805,-0.25035,0.29236,-0.07788,0.18914,0.65122,-0.71319,0.22925,-0.20293,-0.24423,0.31891,-0.33661,-0.65782,0.65682],[-1.30998,-0.13972,2.67804,-0.01399,-0.03471,-0.23757,0.32163,-0.07789,0.20451,0.66075,-0.68451,0.28019,-0.23962,-0.2496,0.28368,-0.40287,-0.66565,0.60071],[-1.30383,-0.12856,2.75189,-0.01648,-0.04079,-0.22104,0.34805,-0.09555,0.21057,0.65783,-0.66457,0.33428,-0.2708,-0.26142,0.24294,-0.46792,-0.68375,0.51666],[-1.29691,-0.11649,2.83924,-0.01892,-0.04596,-0.2018,0.37064,-0.12783,0.20224,0.64782,-0.65797,0.37066,-0.29474,-0.27811,0.20088,-0.52933,-0.70409,0.40669],[-1.28938,-0.10382,2.92279,-0.02126,-0.05023,-0.18135,0.38702,-0.16803,0.18502,0.63884,-0.66421,0.37588,-0.30986,-0.29622,0.16035,-0.58519,-0.71503,0.27647],[-1.28133,-0.09081,2.98412,-0.02349,-0.05386,-0.16108,0.39406,-0.20865,0.17087,0.63738,-0.67745,0.3502,-0.31418,-0.31246,0.12163,-0.631,-0.70889,0.13001],[-1.27289,-0.07777,3.01031,-0.02561,-0.05725,-0.14189,0.38871,-0.24426,0.17208,0.64343,-0.68855,0.31162,-0.30573,-0.326,0.08288,-0.66257,-0.68742,-0.02383],[-1.26424,-0.06501,2.99924,-0.02762,-0.06069,-0.1239,0.36906,-0.27259,0.19392,0.6508,-0.68745,0.29012,-0.28394,-0.3382,0.0421,-0.6774,-0.65723,-0.17197],[-1.2556,-0.05281,2.95783,-0.02951,-0.06426,-0.10683,0.33527,-0.29458,0.23176,0.65019,-0.66685,0.31297,-0.25087,-0.35102,-0.00078,-0.67839,-0.63085,-0.29103],[-1.24719,-0.04143,2.89885,-0.03128,-0.06784,-0.09047,0.29013,-0.31277,0.27452,0.63341,-0.62563,0.38783,-0.21135,-0.36526,-0.0433,-0.67485,-0.61576,-0.36337],[-1.23922,-0.03106,2.83565,-0.03292,-0.07116,-0.07475,0.23829,-0.33106,0.30874,0.59873,-0.57417,0.49426,-0.17449,-0.37911,-0.08301,-0.67309,-0.61076,-0.39378],[-1.23188,-0.02183,2.77828,-0.0344,-0.07394,-0.06014,0.18549,-0.35186,0.32616,0.55084,-0.52942,0.59919,-0.14939,-0.38936,-0.11753,-0.67152,-0.6106,-0.40398],[-1.22529,-0.01385,2.73243,-0.03572,-0.07603,-0.04748,0.13703,-0.37731,0.32285,0.50054,-0.50998,0.67234,-0.14447,-0.39278,-0.14721,-0.65922,-0.61765,-0.41273],[-1.21954,-0.00713,2.69987,-0.03687,-0.07741,-0.03754,0.09733,-0.40729,0.30017,0.45853,-0.52548,0.69861,-0.16285,-0.38846,-0.17222,-0.62819,-0.63779,-0.42645],[2.4323,-0.14349,5.68145,0.01386,-0.10018,-0.01769,0.06813,-0.43679,0.26812,0.43054,-0.57138,0.6801,-0.19871,-0.3782,-0.19055,-0.58168,-0.66669,-0.44504],[2.42438,-0.14527,5.54353,0.01313,-0.10059,-0.01946,0.04889,-0.45847,0.23874,0.41427,-0.63377,0.63042,-0.24079,-0.36436,-0.19876,-0.5311,-0.69008,-0.47137],[2.41524,-0.14737,5.35963,0.01232,-0.10105,-0.02203,0.0363,-0.46749,0.21935,0.40485,-0.69876,0.56318,-0.28034,-0.34832,-0.19519,-0.48878,-0.69563,-0.50615],[2.40498,-0.14979,5.14337,0.01143,-0.10143,-0.02526,0.02651,-0.46374,0.20884,0.397,-0.75788,0.48958,-0.31493,-0.33134,-0.18116,-0.4637,-0.67729,-0.54928],[2.39376,-0.1525,4.91407,0.0105,-0.10163,-0.02884,0.01747,-0.45072,0.20145,0.38532,-0.80787,0.42015,-0.34549,-0.31573,-0.15991,-0.46405,-0.64296,-0.5869],[2.38178,-0.15546,4.6886,0.00955,-0.10154,-0.03249,0.00918,-0.43247,0.19305,0.36572,-0.84672,0.3659,-0.37183,-0.30409,-0.1349,-0.49331,-0.60786,-0.6002],[2.36929,-0.15861,4.47591,0.00861,-0.10107,-0.03615,0.00184,-0.41292,0.18123,0.34055,-0.87465,0.33196,-0.39441,-0.29683,-0.11037,-0.54066,-0.58598,-0.58309],[2.35656,-0.16188,4.27803,0.00771,-0.10019,-0.03999,-0.00459,-0.39199,0.16789,0.31761,-0.8907,0.31824,-0.41261,-0.29206,-0.0882,-0.59021,-0.57897,-0.54567],[2.34389,-0.16519,4.09486,0.00686,-0.09889,-0.04419,-0.01032,-0.36817,0.15513,0.30474,-0.89464,0.32158,-0.4266,-0.28672,-0.06978,-0.63084,-0.58012,-0.50373],[2.33154,-0.16848,3.92916,0.00608,-0.09719,-0.04866,-0.01503,-0.34145,0.1443,0.30301,-0.8876,0.33965,-0.43697,-0.27969,-0.05621,-0.66082,-0.58326,-0.46571],[2.31978,-0.17166,3.78791,0.00538,-0.09516,-0.05294,-0.01884,-0.31462,0.13656,0.30635,-0.87288,0.36968,-0.44279,-0.27332,-0.05046,-0.68117,-0.58702,-0.433],[2.30879,-0.17469,3.67979,0.00476,-0.09286,-0.05631,-0.0217,-0.29244,0.13231,0.30425,-0.85626,0.40669,-0.44231,-0.27172,-0.05569,-0.6934,-0.59403,-0.40289],[2.29873,-0.17752,3.61047,0.00421,-0.09039,-0.05814,-0.02382,-0.27903,0.1316,0.29082,-0.84463,0.44046,-0.43325,-0.2779,-0.07505,-0.69834,-0.60703,-0.37357],[2.28974,-0.18013,3.579,0.00371,-0.08785,-0.05829,-0.02546,-0.27531,0.13409,0.26833,-0.84169,0.46218,-0.41618,-0.29101,-0.10639,-0.69615,-0.62454,-0.34847],[2.28181,-0.18255,3.57733,0.00326,-0.08533,-0.05725,-0.0267,-0.27841,0.13918,0.24465,-0.84489,0.47162,-0.39596,-0.30651,-0.14089,-0.6893,-0.64089,-0.33347],[2.27489,-0.18483,3.59295,0.00283,-0.08289,-0.05592,-0.02742,-0.28325,0.14631,0.22783,-0.84719,0.47713,-0.37923,-0.31907,-0.16836,-0.68145,-0.64984,-0.33309],[2.26888,-0.18702,3.61352,0.00239,-0.08053,-0.05517,-0.02736,-0.28536,0.15495,0.22222,-0.84197,0.48833,-0.3699,-0.32573,-0.1843,-0.67549,-0.64829,-0.34731],[2.26362,-0.18919,3.63103,0.00193,-0.07825,-0.05552,-0.02633,-0.28272,0.16469,0.22787,-0.82682,0.50924,-0.36776,-0.32658,-0.19062,-0.67239,-0.63748,-0.37149],[2.25874,-0.19137,3.64343,0.00137,-0.07602,-0.05703,-0.02433,-0.27593,0.17502,0.24123,-0.80377,0.53786,-0.37033,-0.32344,-0.19121,-0.67146,-0.62119,-0.39956],[2.25416,-0.19365,3.65338,0.00074,-0.07382,-0.05934,-0.02156,-0.26715,0.18541,0.25799,-0.77787,0.56777,-0.37503,-0.31839,-0.18881,-0.67107,-0.60336,-0.42718],[2.24969,-0.19606,3.66498,0,-0.07164,-0.06203,-0.01814,-0.25877,0.1955,0.27589,-0.75447,0.59188,-0.37946,-0.31298,-0.18565,-0.66915,-0.58674,-0.45305],[2.24518,-0.19862,3.68128,-0.00084,-0.06945,-0.06476,-0.01383,-0.25217,0.20531,0.29558,-0.73641,0.6058,-0.38287,-0.30771,-0.1819,-0.66432,-0.57223,-0.47802],[2.24045,-0.20135,3.70272,-0.00179,-0.0672,-0.06742,-0.00782,-0.24763,0.21513,0.32067,-0.72379,0.60754,-0.38514,-0.30263,-0.17797,-0.6563,-0.55993,-0.50285],[2.23532,-0.20425,3.7276,-0.00288,-0.06484,-0.07011,0.00132,-0.24496,0.22501,0.3544,-0.71519,0.59692,-0.3865,-0.29781,-0.17415,-0.64689,-0.55046,-0.52525],[2.22963,-0.20731,3.75257,-0.00411,-0.06242,-0.07297,0.01509,-0.24409,0.23434,0.39619,-0.70926,0.57524,-0.38727,-0.29369,-0.17034,-0.64002,-0.54534,-0.53915],[2.22322,-0.21052,3.77446,-0.00551,-0.05999,-0.07612,0.03408,-0.24468,0.24127,0.44321,-0.70473,0.54344,-0.38744,-0.29098,-0.16651,-0.63967,-0.54601,-0.53842],[2.21601,-0.21385,3.78981,-0.00711,-0.05769,-0.07967,0.05841,-0.24598,0.2434,0.49403,-0.69864,0.50142,-0.38702,-0.29005,-0.16306,-0.64739,-0.55226,-0.52115],[2.20798,-0.21727,3.7954,-0.0089,-0.05574,-0.08367,0.08749,-0.24617,0.23763,0.55092,-0.68544,0.44806,-0.38598,-0.29056,-0.16096,-0.66155,-0.56133,-0.49168],[2.19913,-0.22075,3.78916,-0.01092,-0.05424,-0.08815,0.12104,-0.2431,0.22151,0.61751,-0.65742,0.38386,-0.38481,-0.29125,-0.16111,-0.67987,-0.56787,-0.45779],[2.18952,-0.22427,3.77097,-0.01315,-0.0532,-0.09307,0.159,-0.23575,0.1954,0.69312,-0.60919,0.31439,-0.38466,-0.29021,-0.16339,-0.70198,-0.56566,-0.42584],[2.17922,-0.22782,3.74268,-0.01561,-0.05251,-0.09833,0.20027,-0.22558,0.16345,0.77016,-0.54349,0.24933,-0.38675,-0.28568,-0.16637,-0.72881,-0.55052,-0.39805],[2.16835,-0.23139,3.70747,-0.01827,-0.05203,-0.10377,0.24195,-0.21577,0.13234,0.83696,-0.47228,0.19798,-0.39157,-0.27682,-0.16812,-0.76063,-0.52215,-0.37317],[2.15713,-0.23499,3.66812,-0.02105,-0.05165,-0.10924,0.2805,-0.2093,0.10847,0.88511,-0.41095,0.16369,-0.39856,-0.26388,-0.1672,-0.79539,-0.48364,-0.3497],[2.14569,-0.23863,3.6265,-0.02394,-0.05135,-0.11459,0.31369,-0.20702,0.0955,0.91336,-0.37005,0.14337,-0.40663,-0.24773,-0.16316,-0.82977,-0.43932,-0.32721],[2.13427,-0.24229,3.58352,-0.02688,-0.0511,-0.11974,0.34089,-0.20702,0.09345,0.92573,-0.35128,0.13168,-0.41475,-0.22932,-0.15635,-0.86129,-0.39261,-0.30547],[2.12304,-0.24597,3.53986,-0.02982,-0.05086,-0.12466,0.36144,-0.20495,0.09879,0.9284,-0.34934,0.12381,-0.42212,-0.20955,-0.14761,-0.88883,-0.34512,-0.28421],[2.11219,-0.24965,3.49557,-0.03267,-0.05066,-0.12934,0.37454,-0.19641,0.10694,0.92679,-0.35605,0.11756,-0.42836,-0.18904,-0.13775,-0.91264,-0.29701,-0.26255],[2.10191,-0.25334,3.45116,-0.03539,-0.05044,-0.13379,0.3793,-0.17913,0.11396,0.92402,-0.36486,0.11269,-0.43341,-0.16824,-0.12739,-0.93324,-0.24808,-0.23959],[2.09239,-0.25699,3.40776,-0.03789,-0.05003,-0.13801,0.37619,-0.15454,0.11785,0.92151,-0.37238,0.10938,-0.43741,-0.1476,-0.11695,-0.95089,-0.19854,-0.2149],[2.08378,-0.26059,3.36636,-0.04015,-0.0493,-0.14199,0.36831,-0.12777,0.11915,0.91897,-0.37907,0.10765,-0.4407,-0.12728,-0.10685,-0.9655,-0.14851,-0.18837],[2.07625,-0.2641,3.32815,-0.0421,-0.04806,-0.14572,0.35986,-0.10465,0.11958,0.91562,-0.38679,0.1073,-0.4436,-0.10748,-0.09746,-0.97688,-0.09893,-0.16096],[2.07004,-0.26751,3.29413,-0.0437,-0.04614,-0.14918,0.35513,-0.08977,0.1213,0.91043,-0.39788,0.10822,-0.44637,-0.08825,-0.0892,-0.985,-0.0509,-0.13411],[2.06506,-0.27075,3.26478,-0.04497,-0.04355,-0.15234,0.35633,-0.08392,0.12563,0.90328,-0.41266,0.11056,-0.44908,-0.0699,-0.08237,-0.99014,-0.0068,-0.11021],[2.06139,-0.27379,3.23994,-0.04592,-0.04047,-0.15513,0.36254,-0.08328,0.13227,0.8959,-0.42755,0.11409,-0.45161,-0.05338,-0.07714,-0.99287,0.02898,-0.09239],[2.05903,-0.2766,3.21908,-0.04658,-0.03722,-0.15751,0.37111,-0.08189,0.13992,0.89134,-0.43642,0.11774,-0.45388,-0.04021,-0.07355,-0.99398,0.05143,-0.08307],[2.05793,-0.27918,3.2017,-0.04698,-0.03408,-0.15945,0.38021,-0.07554,0.14765,0.8919,-0.43462,0.12017,-0.45605,-0.03165,-0.0717,-0.99419,0.05782,-0.08258],[2.05802,-0.28149,3.18764,-0.04716,-0.03114,-0.16097,0.38994,-0.06374,0.15555,0.89774,-0.42154,0.12092,-0.45846,-0.02803,-0.07177,-0.99385,0.0489,-0.08943],[2.05916,-0.28356,3.1769,-0.04718,-0.02836,-0.16213,0.40124,-0.04842,0.16415,0.9072,-0.39968,0.12114,-0.46133,-0.02877,-0.07385,-0.99285,0.02781,-0.10168],[2.06123,-0.2854,3.16931,-0.04708,-0.02562,-0.163,0.41438,-0.03188,0.17353,0.9181,-0.37215,0.12378,-0.46466,-0.03291,-0.07793,-0.99083,-0.0019,-0.11787],[2.06406,-0.28702,3.1642,-0.0469,-0.02291,-0.16366,0.42876,-0.0166,0.18429,0.92769,-0.34255,0.13329,-0.46836,-0.03909,-0.08382,-0.98741,-0.03614,-0.13638],[2.06749,-0.28844,3.16091,-0.04668,-0.02013,-0.16419,0.44175,-0.00428,0.19773,0.93338,-0.31377,0.15473,-0.47223,-0.04617,-0.09121,-0.98248,-0.07183,-0.15611],[2.07133,-0.28971,3.15829,-0.04647,-0.01731,-0.16467,0.44967,0.00366,0.21596,0.93315,-0.28818,0.19122,-0.47608,-0.05316,-0.09971,-0.97626,-0.10635,-0.17585],[2.07545,-0.29083,3.15517,-0.04629,-0.0145,-0.16516,0.44894,0.00639,0.24107,0.92637,-0.26678,0.24145,-0.47972,-0.05935,-0.10891,-0.96925,-0.13768,-0.19443],[2.07967,-0.29182,3.15062,-0.0462,-0.01173,-0.16573,0.43843,0.00437,0.27257,0.91497,-0.24841,0.2978,-0.48297,-0.06432,-0.11836,-0.96213,-0.16447,-0.21096],[2.08387,-0.29271,3.14402,-0.04621,-0.00904,-0.16641,0.4214,-0.00041,0.30568,0.9027,-0.23062,0.34977,-0.48569,-0.06786,-0.1276,-0.95552,-0.18603,-0.22489],[2.08789,-0.29348,3.13516,-0.04639,-0.00649,-0.16724,0.40385,-0.00538,0.33376,0.89275,-0.21167,0.39019,-0.48786,-0.06988,-0.13615,-0.94994,-0.20216,-0.23604],[2.0917,-0.29416,3.12417,-0.04672,-0.0041,-0.16824,0.39045,-0.00887,0.35279,0.88597,-0.19177,0.41832,-0.48953,-0.07033,-0.14357,-0.94563,-0.2131,-0.24466],[2.09517,-0.29478,3.11143,-0.04721,-0.00192,-0.16943,0.38229,-0.01064,0.36334,0.88143,-0.17275,0.43745,-0.49083,-0.06916,-0.14952,-0.94256,-0.21942,-0.25139],[2.09828,-0.29532,3.09738,-0.04788,0.00002,-0.17081,0.37804,-0.01138,0.36833,0.87787,-0.15698,0.45118,-0.49192,-0.06634,-0.15379,-0.9405,-0.22185,-0.25712],[2.10094,-0.29576,3.08241,-0.0488,0.00171,-0.17239,0.37586,-0.01185,0.37062,0.87455,-0.14655,0.46154,-0.49291,-0.06191,-0.15638,-0.93911,-0.22107,-0.26278],[2.10326,-0.29613,3.06685,-0.04987,0.00315,-0.17415,0.37438,-0.01263,0.37208,0.87119,-0.143,0.46921,-0.49385,-0.05595,-0.1575,-0.93813,-0.21757,-0.26898],[2.10526,-0.29643,3.05095,-0.05107,0.00436,-0.17608,0.37309,-0.014,0.37333,0.8679,-0.14703,0.47393,-0.49471,-0.04868,-0.15745,-0.93748,-0.2115,-0.27578],[2.10698,-0.29667,3.03503,-0.0524,0.00536,-0.17814,0.37193,-0.01602,0.37439,0.86459,-0.15865,0.47578,-0.49542,-0.04037,-0.15658,-0.93731,-0.2027,-0.28263],[2.1085,-0.29684,3.01942,-0.05381,0.0062,-0.18027,0.37088,-0.01876,0.37529,0.86097,-0.17713,0.47512,-0.49586,-0.03138,-0.15523,-0.93789,-0.19075,-0.28858],[2.10988,-0.29698,3.00457,-0.05526,0.00688,-0.1824,0.36986,-0.0222,0.37609,0.85672,-0.20113,0.47255,-0.49593,-0.02206,-0.15369,-0.93949,-0.1752,-0.29261],[2.11119,-0.29708,2.99076,-0.0567,0.00727,-0.18436,0.3688,-0.02629,0.37685,0.85152,-0.2289,0.46879,-0.49558,-0.01267,-0.15221,-0.94225,-0.15571,-0.29393],[2.11253,-0.29715,2.97894,-0.05807,0.00741,-0.18601,0.36863,-0.02945,0.37637,0.84695,-0.25666,0.46234,-0.49471,-0.00448,-0.15081,-0.94556,-0.13579,-0.29254],[2.11398,-0.29723,2.96991,-0.05931,0.00725,-0.18718,0.36945,-0.03122,0.37463,0.84399,-0.28274,0.45176,-0.49327,0.0011,-0.14944,-0.948,-0.12183,-0.28914],[2.11557,-0.29731,2.96466,-0.06038,0.00686,-0.18776,0.37203,-0.0305,0.37077,0.84336,-0.30622,0.43552,-0.49118,0.00195,-0.14789,-0.94725,-0.12416,-0.28527],[2.11735,-0.29741,2.96422,-0.06124,0.00647,-0.18775,0.37564,-0.02843,0.36588,0.84357,-0.33005,0.41395,-0.4885,-0.00306,-0.14612,-0.94098,-0.15184,-0.28254],[2.1193,-0.29754,2.96896,-0.06188,0.00642,-0.18733,0.37818,-0.02851,0.36264,0.83922,-0.36073,0.39285,-0.48555,-0.0123,-0.14443,-0.92849,-0.20424,-0.28161],[2.12139,-0.29769,2.97816,-0.06229,0.00693,-0.18676,0.37753,-0.03919,0.35836,0.82411,-0.40033,0.3628,-0.48117,-0.02688,-0.13767,-0.90815,-0.27084,-0.28531],[2.12355,-0.29787,2.98991,-0.0625,0.00797,-0.18629,0.37378,-0.0644,0.34803,0.79858,-0.44239,0.31033,-0.47407,-0.04793,-0.12066,-0.88041,-0.33692,-0.29564],[2.12571,-0.29806,3.00175,-0.06253,0.00926,-0.18605,0.36791,-0.10819,0.32322,0.76735,-0.47499,0.20741,-0.46156,-0.08149,-0.08451,-0.84327,-0.39524,-0.31704],[2.12779,-0.29826,3.01161,-0.06243,0.01045,-0.18602,0.36081,-0.16866,0.2819,0.73581,-0.49109,0.04436,-0.44233,-0.12956,-0.02614,-0.79696,-0.44516,-0.35083],[2.06486,-0.42821,11.90902,0.0177,-0.01861,-0.14988,0.35346,-0.23325,0.23412,0.70793,-0.49358,-0.14638,-0.41893,-0.18245,0.04426,-0.74863,-0.48522,-0.39039],[2.07032,-0.42695,11.7808,0.01709,-0.01852,-0.15178,0.3482,-0.28269,0.19434,0.68799,-0.48879,-0.31085,-0.39654,-0.22464,0.10851,-0.70922,-0.51381,-0.42459],[2.07659,-0.4255,11.6137,0.01638,-0.01845,-0.15442,0.34544,-0.30755,0.17228,0.67675,-0.48376,-0.41516,-0.37882,-0.24658,0.15456,-0.68493,-0.5303,-0.44632],[2.08363,-0.42388,11.41531,0.01559,-0.01843,-0.15779,0.34494,-0.31114,0.16598,0.67169,-0.48103,-0.4635,-0.36585,-0.25051,0.1831,-0.67378,-0.5376,-0.45649],[2.09157,-0.42205,11.19522,0.01473,-0.01852,-0.16182,0.34566,-0.3017,0.16852,0.67,-0.48,-0.48,-0.35596,-0.24329,0.20096,-0.67,-0.54,-0.46],[2.10044,-0.42,10.96196,0.01382,-0.01873,-0.16644,0.34687,-0.28288,0.17544,0.67,-0.48,-0.48,-0.34836,-0.22798,0.21198,-0.67,-0.54,-0.46],[2.11029,-0.41771,10.72135,0.01288,-0.0191,-0.17157,0.34774,-0.2568,0.18202,0.67,-0.48,-0.48,-0.34232,-0.20644,0.22006,-0.67,-0.54,-0.46],[2.12119,-0.41514,10.47773,0.01191,-0.01961,-0.17716,0.34806,-0.21921,0.18806,0.67,-0.48,-0.48,-0.33874,-0.17504,0.22349,-0.67,-0.54,-0.46],[2.13327,-0.41226,10.23402,0.01093,-0.02022,-0.18322,0.34774,-0.16822,0.19345,0.67,-0.48,-0.48,-0.33803,-0.13215,0.22149,-0.67,-0.54,-0.46],[2.1467,-0.40899,9.99512,0.00996,-0.02089,-0.18976,0.34687,-0.10574,0.1983,0.67,-0.48,-0.48,-0.33979,-0.07941,0.21484,-0.67,-0.54,-0.46],[2.16167,-0.40527,9.76855,0.009,-0.02156,-0.19687,0.34566,-0.03599,0.2028,0.67,-0.48,-0.48,-0.3431,-0.02044,0.20525,-0.67,-0.54,-0.46],[2.17843,-0.40101,9.56384,0.00805,-0.02218,-0.20461,0.34443,0.03557,0.20682,0.67,-0.48,-0.48,-0.34693,0.0395,0.19487,-0.67,-0.54,-0.46],[2.19721,-0.39611,9.3901,0.00712,-0.02271,-0.21301,0.34359,0.10367,0.20984,0.67,-0.48,-0.48,-0.35036,0.09481,0.18574,-0.67,-0.54,-0.46],[2.21821,-0.39051,9.25049,0.0062,-0.02311,-0.22204,0.34367,0.16187,0.21082,0.67,-0.48,-0.48,-0.35242,0.13803,0.1803,-0.67,-0.54,-0.46],[2.24164,-0.3841,9.13662,0.00529,-0.02339,-0.23157,0.34522,0.2044,0.20859,0.67,-0.48,-0.48,-0.35233,0.16212,0.18069,-0.67,-0.54,-0.46],[2.26781,-0.37676,9.02734,0.00439,-0.0236,-0.24135,0.34849,0.22866,0.20261,0.67,-0.48,-0.48,-0.34971,0.16389,0.18787,-0.67,-0.54,-0.46],[2.29682,-0.36841,8.89356,0.0035,-0.02381,-0.25108,0.35323,0.23724,0.19341,0.67,-0.48,-0.48,-0.34493,0.14653,0.20089,-0.67,-0.54,-0.46],[2.32864,-0.35901,8.70876,0.00262,-0.02414,-0.26037,0.3589,0.23592,0.18218,0.67,-0.48,-0.48,-0.33878,0.11708,0.21759,-0.67,-0.54,-0.46],[2.36325,-0.34853,8.45848,0.00176,-0.02472,-0.26886,0.365,0.23,0.17,0.67,-0.48,-0.48,-0.332,0.082,0.236,-0.67,-0.54,-0.46],[2.40057,-0.33691,8.14301,0.00095,-0.02566,-0.27639,0.37084,0.22157,0.15809,0.67,-0.48,-0.48,-0.325,0.045,0.255,-0.67,-0.54,-0.46],[2.44056,-0.32413,7.7754,0.00021,-0.02703,-0.28295,0.37548,0.2104,0.14789,0.67,-0.48,-0.48,-0.318,0.008,0.274,-0.67,-0.54,-0.46],[2.48319,-0.31018,7.37498,-0.00042,-0.02883,-0.28866,0.37756,0.19336,0.14139,0.67,-0.48,-0.48,-0.31069,-0.02857,0.29259,-0.67,-0.54,-0.46],[2.52844,-0.29506,6.9607,-0.00091,-0.03097,-0.29364,0.37555,0.16703,0.14073,0.67,-0.48,-0.48,-0.30245,-0.06386,0.30999,-0.67,-0.54,-0.46],[2.57626,-0.2788,6.54789,-0.00121,-0.03334,-0.2979,0.36881,0.12986,0.14689,0.67,-0.48,-0.48,-0.29224,-0.09642,0.32481,-0.67,-0.54,-0.46],[2.62661,-0.26146,6.14986,-0.0013,-0.03576,-0.30129,0.35798,0.0834,0.15889,0.67,-0.48,-0.48,-0.2789,-0.12467,0.33557,-0.67,-0.54,-0.46],[2.67942,-0.2431,5.78104,-0.00116,-0.03811,-0.30353,0.34459,0.03107,0.17459,0.67,-0.48,-0.48,-0.26191,-0.14787,0.34159,-0.67,-0.54,-0.46],[2.73414,-0.2239,5.45818,-0.00078,-0.0403,-0.3043,0.33,-0.024,0.192,0.67,-0.48,-0.48,-0.24178,-0.16675,0.34354,-0.67,-0.54,-0.46],[2.79031,-0.20406,5.19758,-0.00019,-0.04232,-0.3034,0.315,-0.08,0.21,0.67,-0.48,-0.48,-0.21969,-0.1829,0.34292,-0.67,-0.54,-0.46],[2.84753,-0.18373,5.01135,0.00056,-0.04421,-0.30078,0.3,-0.136,0.228,0.67,-0.48,-0.48,-0.19667,-0.19778,0.34111,-0.67,-0.54,-0.46],[2.90536,-0.16311,4.90316,0.00143,-0.04605,-0.29663,0.28535,-0.19009,0.24421,0.67,-0.48,-0.48,-0.17333,-0.21222,0.33889,-0.67,-0.54,-0.46],[2.96327,-0.1424,4.86638,0.00235,-0.0479,-0.2913,0.27174,-0.23858,0.25518,0.67,-0.48,-0.48,-0.15068,-0.22558,0.33702,-0.67,-0.54,-0.46],[3.02063,-0.12181,4.88397,0.00327,-0.04981,-0.2853,0.26034,-0.27504,0.25489,0.67,-0.48,-0.48,-0.13002,-0.23576,0.33617,-0.67,-0.54,-0.46],[3.07675,-0.10151,4.93162,0.00411,-0.05174,-0.27908,0.25246,-0.29247,0.23678,0.67,-0.48,-0.48,-0.11363,-0.2391,0.33753,-0.67,-0.54,-0.46],[3.13082,-0.08166,4.98192,0.00482,-0.05371,-0.27292,0.24868,-0.28771,0.19789,0.67,-0.48,-0.48,-0.10402,-0.23163,0.34239,-0.67,-0.54,-0.46],[3.18201,-0.06238,5.01196,0.00536,-0.05566,-0.26681,0.24841,-0.26391,0.14118,0.67,-0.48,-0.48,-0.1023,-0.21155,0.35131,-0.67,-0.54,-0.46],[3.22949,-0.04378,5.00994,0.0057,-0.0576,-0.26035,0.25042,-0.22866,0.0735,0.67,-0.48,-0.48,-0.1077,-0.18085,0.36374,-0.67,-0.54,-0.46],[3.27253,-0.02591,4.97787,0.00583,-0.05951,-0.25286,0.25365,-0.18951,0.00142,0.67,-0.48,-0.48,-0.11839,-0.14389,0.37841,-0.67,-0.54,-0.46],[3.31057,-0.0088,4.92885,0.00574,-0.06137,-0.24354,0.25764,-0.15208,-0.07063,0.67,-0.48,-0.48,-0.13325,-0.10501,0.39419,-0.67,-0.54,-0.46],[3.34323,0.00754,4.87896,0.00545,-0.06309,-0.23178,0.26133,-0.12636,-0.12835,0.66874,-0.48609,-0.47004,-0.14794,-0.07636,0.4061,-0.65979,-0.54799,-0.44605],[3.37047,0.02308,4.83715,0.00498,-0.06445,-0.21752,0.26424,-0.11757,-0.16186,0.66594,-0.50043,-0.45017,-0.15852,-0.06753,0.40977,-0.6317,-0.57137,-0.40703],[3.39254,0.03785,4.80175,0.00439,-0.06512,-0.20134,0.26511,-0.13061,-0.15763,0.65561,-0.52429,-0.42208,-0.15861,-0.09038,0.39914,-0.5745,-0.62105,-0.32388],[3.40982,0.05183,4.76213,0.00369,-0.06472,-0.18422,0.26311,-0.15945,-0.11716,0.62947,-0.55845,-0.39805,-0.14639,-0.14438,0.37327,-0.49175,-0.69684,-0.19138],[3.42277,0.06502,4.70446,0.00293,-0.06291,-0.16713,0.25856,-0.18309,-0.06824,0.58871,-0.58287,-0.40839,-0.13028,-0.20648,0.34148,-0.41198,-0.77575,-0.0311],[3.43188,0.07739,4.61871,0.00213,-0.05955,-0.15067,0.25178,-0.17668,-0.04869,0.53636,-0.58189,-0.46573,-0.12399,-0.24337,0.31846,-0.37226,-0.82101,0.1246],[3.43762,0.08891,4.50344,0.00131,-0.05472,-0.13487,0.2421,-0.13103,-0.07511,0.49417,-0.54826,-0.54731,-0.1345,-0.23797,0.31245,-0.38822,-0.80637,0.26157],[3.44047,0.09954,4.36708,0.00049,-0.04879,-0.11922,0.22964,-0.06067,-0.13286,0.48814,-0.47883,-0.62033,-0.15694,-0.20118,0.32041,-0.44268,-0.73503,0.38465],[3.44086,0.10922,4.2242,-0.00031,-0.04229,-0.10321,0.21752,0.00776,-0.19542,0.5218,-0.37896,-0.67265,-0.18044,-0.15852,0.33384,-0.50319,-0.63582,0.49571],[3.43924,0.11787,4.0908,-0.00106,-0.03572,-0.08679,0.21146,0.05371,-0.24714,0.57163,-0.27393,-0.71071,-0.19697,-0.12938,0.34699,-0.54696,-0.54745,0.57906],[3.436,0.12538,3.97869,-0.00173,-0.02937,-0.07081,0.21535,0.06541,-0.27697,0.60918,-0.20718,-0.7296,-0.20064,-0.12744,0.35443,-0.5607,-0.50669,0.62554],[3.43176,0.13173,3.89215,-0.00229,-0.02328,-0.05682,0.23062,0.04755,-0.28936,0.62309,-0.20296,-0.73186,-0.19286,-0.14901,0.35563,-0.55127,-0.52282,0.62584],[3.42676,0.13679,3.82803,-0.00273,-0.01731,-0.04652,0.25575,0.00979,-0.28947,0.61247,-0.25246,-0.72479,-0.17703,-0.18557,0.35126,-0.52707,-0.58243,0.58716],[3.42119,0.1405,3.77801,-0.00303,-0.01132,-0.04099,0.28704,-0.03868,-0.28091,0.57771,-0.33687,-0.71274,-0.15681,-0.2287,0.34337,-0.49285,-0.66146,0.52688],[3.4152,0.14284,3.73254,-0.0032,-0.00528,-0.04032,0.31879,-0.0928,-0.26554,0.53484,-0.42187,-0.70269,-0.13421,-0.27248,0.33472,-0.44996,-0.7386,0.46412],[3.40891,0.14379,3.68385,-0.00325,0.00078,-0.04374,0.34511,-0.15077,-0.24386,0.50325,-0.48264,-0.69326,-0.10951,-0.31371,0.32767,-0.39895,-0.80198,0.41332],[3.40241,0.14329,3.62656,-0.00319,0.00674,-0.05008,0.36065,-0.21137,-0.21672,0.50193,-0.51577,-0.67268,-0.08193,-0.34967,0.3232,-0.34319,-0.84759,0.38135],[3.39578,0.14132,3.55682,-0.00305,0.01254,-0.05838,0.36381,-0.27053,-0.18568,0.53228,-0.53539,-0.63111,-0.05164,-0.37795,0.32071,-0.28879,-0.87772,0.36645],[3.38906,0.13787,3.47115,-0.00285,0.01814,-0.0681,0.35886,-0.32039,-0.15315,0.57656,-0.5557,-0.57307,-0.02219,-0.39772,0.31843,-0.24307,-0.89635,0.36128],[3.38227,0.13292,3.36862,-0.00262,0.02352,-0.07886,0.35246,-0.35433,-0.12192,0.61471,-0.57957,-0.51439,0.00051,-0.41083,0.3145,-0.2108,-0.90752,0.35858],[3.37541,0.12647,3.25154,-0.00239,0.02864,-0.09012,0.35013,-0.36994,-0.09395,0.6377,-0.60268,-0.46811,0.01259,-0.42062,0.30783,-0.19158,-0.91419,0.35511],[3.36847,0.11854,3.12545,-0.00218,0.03336,-0.10097,0.35307,-0.37067,-0.06973,0.64559,-0.62375,-0.43524,0.01559,-0.42963,0.2985,-0.18013,-0.91807,0.35206],[3.36139,0.1092,2.99739,-0.00203,0.03747,-0.11029,0.35731,-0.36534,-0.04888,0.64394,-0.64367,-0.40922,0.01499,-0.43861,0.28739,-0.17018,-0.92019,0.35149],[3.35405,0.09852,2.87291,-0.00196,0.04077,-0.11723,0.35814,-0.36348,-0.0314,0.63772,-0.66457,-0.38355,0.0155,-0.44733,0.27553,-0.15874,-0.92165,0.35286],[3.34631,0.08674,2.75416,-0.00204,0.0431,-0.1217,0.35228,-0.37091,-0.01839,0.62888,-0.68657,-0.35834,0.01787,-0.45515,0.26378,-0.14727,-0.92325,0.35376],[3.33826,0.07399,2.64008,-0.00224,0.0444,-0.12439,0.34148,-0.38544,-0.01103,0.61777,-0.70599,-0.34078,0.01846,-0.46144,0.25286,-0.13968,-0.92467,0.35337],[3.32988,0.06049,2.52851,-0.00255,0.04468,-0.12645,0.33172,-0.39886,-0.00945,0.60476,-0.71902,-0.33795,0.01241,-0.46551,0.24346,-0.13973,-0.92449,0.35368],[3.32121,0.04644,2.41882,-0.00296,0.04403,-0.12881,0.32989,-0.40277,-0.01164,0.59056,-0.72495,-0.35023,-0.00221,-0.46627,0.23609,-0.14867,-0.92135,0.35744],[3.31234,0.03211,2.31347,-0.00346,0.04255,-0.13162,0.33825,-0.39405,-0.01364,0.57639,-0.72646,-0.37033,-0.02287,-0.46252,0.23095,-0.16493,-0.91496,0.36563],[3.30336,0.01778,2.21745,-0.00403,0.04036,-0.13426,0.35094,-0.37786,-0.01151,0.56397,-0.72762,-0.38771,-0.04484,-0.45392,0.22789,-0.18529,-0.90606,0.37735],[3.29441,0.00375,2.1365,-0.00466,0.03757,-0.13567,0.36032,-0.36199,-0.003,0.55505,-0.73089,-0.39523,-0.06438,-0.4414,0.22651,-0.20648,-0.8962,0.38992],[3.2856,-0.00967,2.07448,-0.00533,0.03436,-0.13504,0.3626,-0.35098,0.01126,0.54973,-0.73562,-0.39393,-0.08025,-0.4265,0.22635,-0.22646,-0.88674,0.40086],[3.27706,-0.02217,2.03251,-0.00605,0.03091,-0.13228,0.35754,-0.34274,0.02597,0.54658,-0.73327,-0.39662,-0.09268,-0.41021,0.22886,-0.2436,-0.879,0.40839],[3.26894,-0.03352,2.00852,-0.0068,0.02746,-0.12807,0.34751,-0.33206,0.03561,0.54303,-0.71626,-0.41728,-0.10235,-0.39299,0.23554,-0.25753,-0.87368,0.41157],[3.26138,-0.04353,1.99809,-0.00756,0.02429,-0.1235,0.33643,-0.3127,0.03555,0.53883,-0.6774,-0.46448,-0.10911,-0.37555,0.24884,-0.26636,-0.87185,0.4098],[3.25449,-0.05211,1.996,-0.0083,0.02168,-0.11955,0.32845,-0.28367,0.02658,0.53891,-0.61922,-0.52916,-0.11219,-0.35962,0.26866,-0.26772,-0.87472,0.40202],[-2.66288,-0.11958,7.00768,-0.02039,0.03213,-0.01893,0.32581,-0.25215,0.01617,0.55124,-0.55779,-0.58499,-0.11137,-0.34751,0.28996,-0.26142,-0.88291,0.38635],[-2.66534,-0.1198,7.09797,-0.02106,0.02879,-0.01719,0.3284,-0.22843,0.01383,0.58038,-0.51378,-0.60435,-0.10745,-0.34067,0.30535,-0.25035,-0.89572,0.36085],[-2.66811,-0.12002,7.21258,-0.02181,0.02461,-0.01505,0.33448,-0.218,0.0239,0.62349,-0.49724,-0.57656,-0.1017,-0.33878,0.31048,-0.23788,-0.91157,0.32466],[-2.67116,-0.12024,7.34162,-0.02266,0.02003,-0.01269,0.34208,-0.21909,0.04353,0.67232,-0.50304,-0.5108,-0.09511,-0.34009,0.30618,-0.22586,-0.92844,0.27896],[-2.67444,-0.12043,7.47327,-0.02359,0.01563,-0.01031,0.35016,-0.22638,0.0664,0.71818,-0.51928,-0.42585,-0.08842,-0.34261,0.29595,-0.21506,-0.94455,0.22633],[-2.67793,-0.1206,7.60002,-0.0246,0.01206,-0.00803,0.35796,-0.23595,0.08758,0.75472,-0.53787,-0.33904,-0.08236,-0.34505,0.28267,-0.20656,-0.95808,0.17104],[-2.68159,-0.12071,7.72285,-0.02569,0.00993,-0.00592,0.36416,-0.24433,0.10391,0.77956,-0.55271,-0.2637,-0.07757,-0.34643,0.26982,-0.20098,-0.96808,0.11897],[-2.68542,-0.12078,7.85178,-0.02686,0.00971,-0.00398,0.36572,-0.25237,0.11585,0.79201,-0.56623,-0.20246,-0.07468,-0.34693,0.25942,-0.19954,-0.97411,0.07632],[-2.6894,-0.1208,8.00363,-0.0281,0.01163,-0.00215,0.35895,-0.26235,0.12498,0.79119,-0.58343,-0.15211,-0.0739,-0.34726,0.25317,-0.20272,-0.9765,0.04857],[-2.69355,-0.12076,8.1927,-0.02942,0.01556,-0.00038,0.34056,-0.278,0.13197,0.77555,-0.61005,-0.10657,-0.07469,-0.34905,0.25179,-0.20991,-0.97617,0.03719],[-2.69787,-0.12069,8.41977,-0.03081,0.021,0.00138,0.31081,-0.30273,0.13439,0.74418,-0.64912,-0.06364,-0.07558,-0.35455,0.25377,-0.21933,-0.97431,0.03811],[-2.70241,-0.12058,8.66511,-0.03226,0.02715,0.00318,0.27504,-0.33641,0.12813,0.70019,-0.69736,-0.02914,-0.07492,-0.36506,0.2556,-0.22878,-0.97207,0.04302],[-2.70728,-0.12049,8.89198,-0.03375,0.03308,0.00507,0.24053,-0.37406,0.11233,0.65168,-0.74601,-0.01002,-0.07232,-0.37912,0.25443,-0.23709,-0.97012,0.04487],[-2.71255,-0.12043,9.0589,-0.03526,0.03797,0.00707,0.21176,-0.4089,0.09154,0.60747,-0.78668,-0.00488,-0.06902,-0.39312,0.25039,-0.24466,-0.96844,0.04202],[-2.71833,-0.12043,9.13464,-0.03677,0.04124,0.00914,0.18889,-0.43661,0.07228,0.57199,-0.81631,-0.00448,-0.06668,-0.40394,0.24582,-0.25256,-0.96665,0.03714],[-2.7247,-0.12052,9.10619,-0.03824,0.04268,0.01122,0.17052,-0.45682,0.05782,0.54674,-0.83529,0.00009,-0.0658,-0.41096,0.24266,-0.26094,-0.96461,0.03302],[-2.73175,-0.12075,8.97839,-0.03964,0.04233,0.01321,0.15565,-0.47104,0.04755,0.53355,-0.8436,0.01242,-0.06569,-0.41517,0.24127,-0.26919,-0.96246,0.03101],[-2.73954,-0.12113,8.76869,-0.04091,0.04042,0.01498,0.14403,-0.48153,0.03824,0.53592,-0.83956,0.03245,-0.06504,-0.41843,0.24105,-0.27617,-0.96054,0.03077],[-2.74806,-0.1217,8.49934,-0.04201,0.0372,0.01644,0.13628,-0.48963,0.02658,0.55747,-0.82035,0.05882,-0.06279,-0.42204,0.24107,-0.28098,-0.95914,0.0319],[-2.7573,-0.12248,8.19171,-0.04289,0.03289,0.01749,0.13436,-0.49517,0.0118,0.59656,-0.7867,0.08741,-0.05861,-0.42642,0.24081,-0.28333,-0.95838,0.03417],[-2.76718,-0.12349,7.86275,-0.0435,0.02771,0.01816,0.1405,-0.49698,-0.00477,0.64419,-0.74526,0.1113,-0.0528,-0.4314,0.24033,-0.2834,-0.9582,0.03789],[-2.7776,-0.12473,7.52571,-0.04378,0.02182,0.01852,0.15763,-0.4933,-0.0202,0.68943,-0.70485,0.12345,-0.04593,-0.4366,0.23988,-0.28165,-0.95844,0.0435],[-2.78841,-0.12617,7.19125,-0.04368,0.01539,0.01871,0.18708,-0.48277,-0.03189,0.72627,-0.67075,0.12092,-0.03866,-0.44162,0.2398,-0.27859,-0.95887,0.05136],[-2.79943,-0.12781,6.86826,-0.04317,0.00858,0.01887,0.22521,-0.46609,-0.04043,0.75459,-0.64342,0.10503,-0.03159,-0.44611,0.24046,-0.27466,-0.95932,0.06162],[-2.81043,-0.1296,6.56488,-0.04222,0.00152,0.0191,0.26334,-0.44658,-0.04996,0.77612,-0.62142,0.07851,-0.0252,-0.44979,0.24218,-0.27024,-0.95959,0.0742],[-2.82116,-0.13149,6.28833,-0.0408,-0.00564,0.01941,0.29131,-0.4288,-0.06599,0.79266,-0.60327,0.04449,-0.01982,-0.45246,0.24521,-0.26607,-0.95951,0.08837],[-2.8314,-0.13345,6.04399,-0.0389,-0.01276,0.01976,0.30375,-0.41589,-0.09105,0.80507,-0.58799,0.0056,-0.01562,-0.454,0.24962,-0.26407,-0.95868,0.10212],[-2.84093,-0.13542,5.83445,-0.03654,-0.01969,0.02011,0.30015,-0.40862,-0.12446,0.81219,-0.57649,-0.03747,-0.0126,-0.45442,0.25516,-0.26658,-0.95668,0.11277],[-2.84961,-0.13735,5.65919,-0.03372,-0.02628,0.02042,0.28459,-0.40563,-0.16242,0.81049,-0.57088,-0.08634,-0.01067,-0.45378,0.26141,-0.27613,-0.9531,0.11745],[-2.85731,-0.13923,5.5151,-0.03049,-0.0324,0.02072,0.2655,-0.40403,-0.19836,0.79687,-0.57316,-0.14258,-0.01123,-0.45235,0.26699,-0.29293,-0.94805,0.11469],[-2.86399,-0.14102,5.39772,-0.02688,-0.03797,0.02107,0.25051,-0.40144,-0.22685,0.76821,-0.58494,-0.20795,-0.01547,-0.45007,0.27031,-0.31324,-0.94251,0.10577],[-2.86967,-0.14273,5.30225,-0.02296,-0.04295,0.02153,0.24276,-0.39718,-0.24615,0.72686,-0.60427,-0.279,-0.02536,-0.44656,0.26937,-0.33152,-0.93781,0.09386],[-2.87442,-0.14437,5.22426,-0.01879,-0.04738,0.02217,0.24089,-0.39204,-0.25796,0.6827,-0.62489,-0.34543,-0.04112,-0.44067,0.26298,-0.34457,-0.93464,0.08175],[-2.87832,-0.14592,5.15964,-0.01447,-0.05129,0.023,0.24194,-0.38713,-0.26497,0.64755,-0.63997,-0.39629,-0.05937,-0.43079,0.25197,-0.35311,-0.93262,0.07047],[-2.88148,-0.14742,5.1043,-0.01008,-0.05478,0.02403,0.24393,-0.38317,-0.26902,0.62687,-0.6468,-0.42791,-0.07485,-0.41603,0.23884,-0.36004,-0.93076,0.05985],[-2.88398,-0.14886,5.05402,-0.00569,-0.0579,0.02527,0.24529,-0.38065,-0.27145,0.61808,-0.64734,-0.44454,-0.0844,-0.39709,0.22602,-0.36832,-0.92798,0.04956],[-2.88598,-0.15026,5.00494,-0.00138,-0.06072,0.02673,0.246,-0.37955,-0.27239,0.61572,-0.64497,-0.45254,-0.0886,-0.37577,0.21468,-0.38053,-0.92329,0.03888],[-2.88762,-0.15164,4.95444,0.00277,-0.06323,0.02839,0.24605,-0.37976,-0.27205,0.61595,-0.64214,-0.45629,-0.08985,-0.3538,0.20489,-0.39757,-0.91609,0.02708],[-2.88901,-0.15299,4.90181,0.00668,-0.06544,0.03019,0.24549,-0.38106,-0.27072,0.61573,-0.64046,-0.45897,-0.08966,-0.33219,0.19666,-0.4194,-0.90608,0.01338],[-2.89024,-0.15432,4.84862,0.0103,-0.0673,0.03204,0.24443,-0.38308,-0.26879,0.61508,-0.63974,-0.46085,-0.08965,-0.31158,0.18959,-0.44512,-0.89333,-0.00249],[-2.89138,-0.15561,4.79787,0.01358,-0.06879,0.03381,0.24305,-0.38541,-0.2667,0.61415,-0.63966,-0.46222,-0.0898,-0.29242,0.18378,-0.47276,-0.87862,-0.0197],[-2.89246,-0.15684,4.75305,0.01649,-0.06991,0.03538,0.24159,-0.38763,-0.26483,0.61309,-0.63989,-0.46331,-0.09005,-0.27552,0.17929,-0.49959,-0.86335,-0.03656],[-2.89349,-0.15799,4.71696,0.019,-0.07067,0.03665,0.24026,-0.38942,-0.26342,0.6121,-0.64015,-0.46425,-0.09031,-0.26187,0.1761,-0.52262,-0.84951,-0.051],[-2.89445,-0.15903,4.69083,0.02113,-0.07115,0.03757,0.23926,-0.39065,-0.26253,0.61134,-0.64034,-0.46499,-0.09053,-0.2522,0.17408,-0.53957,-0.83886,-0.06153]]}`)};function Yi(e3,t2){let n2=J(t2,0,e3.frames.length-1),r2=Math.floor(n2),i2=e3.frames[r2],a2=e3.frames[r2+1];return!a2||e3.cuts.includes(r2+1)?i2:i2.map((e4,t3)=>e4+(a2[t3]-e4)*(n2-r2))}function Xi(e3){let t2=e3.hill.m.prompt===yi[3]?Ji.backcountry:e3.hill.m.prompt===yi[4]?Ji.forest:null;return t2&&e3.time<362/24?Yi(t2,24*e3.time+1e-6):void 0}function Zi(e3,t2,n2,r2){if(e3.guided&&e3.falls===0&&e3.time<362/24){let t3=Xi(e3);if(t3)return{p:t3,k:J((362/24-e3.time)*3.5,0,1)}}if(e3.air&&e3.cause===`kicker pop`)return{p:Yi(Ji.backcountry,89+e3.flight*24),k:.81*J(e3.flight*5,0,1)*J((3.3-e3.flight)*3,0,1)};if(n2<1&&r2>.2)return{p:Yi(Ji.backcountry,293+n2*24),k:.71*r2*J((1-n2)*4,0,1)};if(e3.grinding)return{p:Yi(Ji.backcountry,198+Math.min(44,e3.grindTime*24)),k:.75*J(e3.grindTime*4,0,1)};if(!e3.air&&e3.speed>1&&Math.abs(t2)>.02)return{p:Yi(Ji.forest,39-Math.asin(J(t2,-1,1))*13.3),k:.81*Math.abs(t2)}}var Qi={turn:[[-54.9696,-11.7455,90.7041,110.3155,1.0925,.2288,1.3254,-.3306],[-54.0367,-9.6564,99.4299,116.1603,1.1099,.2447,1.2974,-.306],[-52.4612,-7.7738,111.668,122.2102,1.0855,.2544,1.3004,-.2608],[-50.1016,-5.7036,114.0059,124.3869,1.0589,.2549,1.2795,-.237],[-48.4155,-4.5417,111.8068,125.0601,1.0454,.2546,1.2489,-.2449],[-46.3734,-3.6463,111.1869,125.7282,1.0345,.2696,1.2206,-.2616],[-44.0899,-2.9784,112.8465,126.2871,1.0319,.3043,1.2143,-.2806],[-40.1781,-1.4877,116.2359,127.0032,1.043,.3672,1.2271,-.3011],[-37.1867,-.59,118.7085,128.0594,1.0541,.4088,1.2244,-.3123],[-33.8483,.325,122.3459,129.7934,1.0583,.46,1.2063,-.3313],[-30.4452,1.6818,125.9809,130.6566,1.0531,.5074,1.1835,-.3545],[-28.6732,2.6835,127.2598,129.13,1.053,.5237,1.1629,-.3764],[-25.1055,5.0973,130.195,127.8896,1.0386,.5665,1.144,-.4098],[-23.3745,6.1257,130.6492,126.9473,1.0237,.5787,1.133,-.4005],[-19.8806,8.4658,132.2179,125.2528,1.0064,.5958,1.0963,-.4228],[-16.3968,10.7166,131.9463,124.4154,.9916,.6018,1.0626,-.4393],[-12.7286,13.0429,129.3495,123.7634,.9739,.6151,1.0322,-.4574],[-8.8506,15.3626,125.6633,122.5525,.9494,.645,.9969,-.4774],[-6.9801,16.1059,123.8281,122.2189,.9394,.6507,.9675,-.4758],[-2.6888,18.1877,120.1329,119.833,.9175,.6975,.9384,-.4903],[1.4027,20.4074,116.0935,117.1839,.8979,.7349,.9119,-.503],[4.7068,22.7475,112.7345,114.5216,.8717,.7665,.8822,-.504],[7.4706,25.0573,110.1599,111.8035,.833,.7937,.8431,-.445],[10.2207,27.0916,108.0204,109.123,.7891,.8145,.799,-.3186],[13.0397,28.6916,106.512,106.7404,.7543,.8363,.7633,-.1928],[15.676,29.9573,105.9023,104.9651,.7323,.8619,.7379,-.1269],[17.9445,31.0919,106.1793,104.1125,.7134,.8833,.7114,-.1336],[19.9924,32.1383,106.9901,104.3391,.6979,.9011,.6829,-.1927],[22.4735,33.3211,108.7066,106.0658,.6986,.9228,.6526,-.2709],[23.7158,34.2487,109.2082,106.4511,.7107,.9327,.6302,-.3436],[25.9842,36.6553,105.4673,103.9224,.691,.9528,.585,-.3169],[27.7265,38.8628,98.6388,99.0775,.6791,.9666,.5484,-.0049],[31.2448,41.3568,92.9095,83.2593,.7484,1.0013,.5079,.2314]],landing:[[2.2698,-14.2337,142.4354,136.0221,.0079,.216,-.8995,1.0632],[1.1539,-16.4271,140.2421,123.8399,.1092,.3166,-.915,1.1096],[.0263,-20.5594,132.0637,104.2512,.2976,.475,-.9465,1.1514],[-.5863,-25.8494,120.0924,86.8043,.55,.6633,-.9798,1.1775],[-.6027,-31.1557,107.7309,77.3037,.8223,.8465,-1.0063,1.1649],[-.2927,-35.7294,98.5989,73.8667,1.0847,.994,-1.0248,1.0721],[.3881,-39.4869,96.1791,72.8435,1.2857,1.0926,-1.0348,.8944],[1.3122,-42.466,98.0738,71.8183,1.3826,1.1527,-1.035,.698],[2.0168,-45.1437,97.5443,70.2073,1.4149,1.1936,-1.0259,.5384],[2.3613,-48.3055,93.6497,68.402,1.4454,1.2299,-1.0058,.4171],[2.6693,-51.6795,90.7526,66.3992,1.4607,1.2684,-.971,.3273],[3.1767,-53.9721,90.4467,64.774,1.4294,1.3058,-.9207,.2532],[3.6374,-54.5338,91.7709,66.2542,1.3775,1.3287,-.859,.1731],[3.6764,-53.994,94.6724,74.1064,1.3351,1.3255,-.7916,.0949],[3.2261,-53.113,98.7109,87.3511,1.3059,1.3018,-.7295,.032],[2.5778,-51.8492,102.3113,99.3896,1.2871,1.2716,-.6839,-.0069],[2.153,-50.041,104.738,105.0773,1.2628,1.2367,-.6474,.0118],[2.0751,-48.0361,106.0338,105.4685,1.2253,1.1952,-.6005,.109],[2.1733,-46.1989,105.9282,103.1911,1.1894,1.1539,-.54,.2415],[2.3687,-44.6993,104.968,100.6498,1.1598,1.1162,-.4811,.3061],[2.8631,-43.7234,104.9516,101.3563,1.1337,1.083,-.4432,.1966],[3.8802,-43.1346,106.8968,105.7961,1.1198,1.0559,-.4367,-.054],[4.9601,-42.2747,109.6043,110.4191,1.1056,1.0185,-.4374,-.2605],[2.6088,-40.7098,111.2361,112.7126,1.0214,.9316,-.3844,-.28],[-8.3361,-38.7712,109.8022,115.2744,.8149,.7802,-.2488,-.1087]],air:[[-35.0051,-13.0372,159.6612,134.7703,-.0089,.3787,-.0415,1.0968],[-35.2915,-11.5353,145.2935,133.5596,-.0774,.1502,.1159,1.065],[-35.5847,-9.131,131.5689,116.8157,-.0468,.1467,.2263,.9239],[-35.6716,-3.5638,123.8959,97.3733,.045,.175,.3803,.8294],[-35.0667,.4266,113.4622,88.762,.244,.1931,.5341,.5738],[-35.1678,2.9631,110.6357,85.5516,.1525,.202,.6131,.7763],[-36.1772,6.0091,106.0689,79.7869,.2032,.3449,.6122,.8231],[-36.7939,7.1522,108.8463,77.9378,.1953,.4666,.5618,.8186],[-36.8969,9.4942,106.5519,74.7498,.2216,.59,.5729,.6754],[-38.2417,13.2561,103.3951,70.4293,.2292,.6838,.5791,.4518],[-39.0031,15.338,109.6366,67.4702,.2751,.7417,.5844,.3839],[-39.4356,18.9626,107.3554,75.8343,.7331,.8002,.5617,.0796],[-38.8821,23.3514,105.0742,86.8128,1.0126,.829,.5293,.0146],[-40.229,25.3813,102.793,88.7366,1.1172,.8428,.5191,.0147],[-43.523,27.208,100.5118,93.3661,1.1572,.8537,.5112,.0542],[-44.471,29.7142,98.2306,92.0653,1.2159,.8462,.5041,.157],[-44.4241,31.1391,95.9494,84.6449,1.2571,.8334,.4854,.1861],[-43.806,32.3788,93.6681,77.0386,1.1799,.8208,.4415,.1548],[-45.851,33.0631,91.3869,77.7786,1.1915,.7985,.4223,.2037],[-55.7771,34.8741,89.1057,70.0027,1.3765,.7294,.4077,.2338],[-50.3374,36.4296,86.8245,64.5807,1.2411,.6824,.4252,.2116],[-36.7833,36.8499,84.5433,61.2378,.9519,.6732,.4496,.1788],[-31.704,37.2343,82.2621,57.328,.7944,.6446,.4984,.1154],[-29.802,37.5744,79.9809,61.2913,.8272,.6502,.5855,-.0939],[-28.2036,37.8043,81.5835,65.0846,.5056,.6538,.654,-.6905],[-25.3058,33.8905,84.8964,62.0729,.2858,.6924,.833,-1.0867],[-24.1691,29.8876,96.4222,79.872,.2865,.7163,.9591,-1.2354],[-21.2793,27.2609,100.8451,95.5804,.299,.745,1.0094,-1.3125],[-14.8081,25.3566,112.7461,114.0244,.3278,.8128,.9746,-1.4263],[-7.5395,21.3,128.3586,142.0717,.4793,.8394,.7551,-1.3839],[-2.6233,17.0546,143.3077,152.3977,.603,.8294,.6013,-1.2544],[4.4799,10.2723,154.8419,159.197,.7844,.7833,.3229,-.9805]],take:[[null,null,null,null,null,null,null,null],[11.7345,26.8606,121.6067,125.7248,.9475,.9486,.917,-.5402],[12.697,28.5325,117.1509,124.4833,.914,.9588,.8826,-.5718],[13.9779,30.2375,112.7034,122.5506,.8817,.9788,.8526,-.6059],[15.7123,31.5446,110.5302,120.644,.8524,.9965,.8273,-.6335],[17.8436,32.3572,110.6623,119.3393,.8212,1.0034,.8018,-.645],[20.2039,32.8142,111.4676,118.4256,.7867,1.0029,.7722,-.6422],[22.5039,33.1821,111.2674,117.6127,.7565,.9984,.7343,-.5931],[24.4043,33.755,109.8745,116.9216,.7369,.9935,.6927,-.4254],[25.9034,34.6002,108.5983,115.8784,.7231,.9956,.6609,-.1837],[27.2721,35.5799,108.3591,113.857,.7111,1.0052,.6383,-.0262],[28.5988,36.5306,108.7111,111.2898,.7015,1.0137,.614,.0115],[29.7894,37.3819,108.6765,108.8666,.693,1.0168,.5899,.0135],[30.8583,38.1794,107.3786,106.2339,.6852,1.017,.573,.0193],[32.0221,38.9675,103.9212,103.0106,.6793,1.0169,.5577,.0277],[33.2855,39.7842,98.4741,99.6767,.6746,1.0173,.536,.0456],[34.065,40.648,92.9524,96.3956,.6707,1.0179,.5138,.0768],[33.7576,41.4076,88.9475,92.5223,.6731,1.0184,.5044,.1189],[32.5175,41.9007,86.718,88.2151,.6872,1.0192,.5093,.1683],[30.9965,42.156,86.2535,84.9341,.7072,1.0205,.5184,.2146],[29.7161,42.2181,87.5222,83.6804,.7196,1.0191,.523,.2483],[28.9665,41.9958,89.9809,84.2767,.7192,1.0078,.5207,.2722],[28.6667,41.3041,92.6593,85.8116,.7019,.9858,.5172,.2866],[28.3136,40.1055,95.3603,87.2418,.662,.9636,.5234,.2534],[27.3355,38.7736,98.7815,88.3737,.6202,.9462,.5423,.1225],[25.5716,37.6502,102.9836,89.6346,.6116,.9289,.5652,-.0573],[23.7105,36.5672,106.8382,90.8529,.6257,.9114,.5889,-.1517],[22.3904,35.4039,109.1633,91.2808,.6166,.8966,.617,-.1017],[20.9427,34.3068,110.0283,90.8373,.5857,.8794,.647,.0372],[18.7374,33.154,110.2566,90.2578,.5782,.8591,.6762,.1966],[16.2376,31.8096,110.4452,90.1763,.6005,.84,.7042,.3237],[13.5233,30.435,110.9914,91.0129,.6238,.8126,.7275,.3544],[10.2859,29.0345,112.1229,93.0558,.6495,.7734,.7543,.2448],[6.8683,27.279,114.0181,96.2264,.6998,.7381,.7976,.0029],[3.7635,24.8777,116.549,100.2807,.7723,.7103,.851,-.2707],[.8455,22.0454,119.2437,104.8525,.8418,.6799,.9003,-.4406],[-2.6673,19.2833,122.2982,109.3297,.8915,.6454,.9396,-.4938],[-7.0988,16.6727,126.129,113.4129,.9272,.6018,.967,-.4978],[-11.6963,13.985,129.9158,116.9341,.9596,.5378,.9832,-.4742],[-15.7307,11.2136,132.518,119.3408,.9868,.4688,.9942,-.4233],[-19.1405,8.4266,133.2791,120.7253,1.0042,.4266,1.0136,-.3564],[-22.327,5.4834,131.3374,121.9124,1.0157,.4052,1.049,-.2759],[-25.7872,2.438,127.52,123.6424,1.0248,.3758,1.089,-.1906],[-29.4947,-.2899,124.3234,126.5151,1.0293,.3365,1.1242,-.1245],[-33.0387,-2.2935,121.7656,129.5683,1.0294,.304,1.1655,-.0805],[-36.4274,-3.3675,118.0296,130.5967,1.0271,.2807,1.2227,-.0442],[-39.8721,-3.703,113.4661,129.6522,1.0194,.2568,1.2762,-.0152],[-43.0306,-3.7506,110.1229,128.6503,1.0072,.2303,1.295,.0011],[-45.463,-3.8334,108.7637,128.1908,.9981,.2052,1.2912,.0124],[-47.376,-4.2548,108.7019,127.8369,.9955,.1863,1.3118,.0267],[-49.107,-5.2599,109.4816,127.4826,.9984,.1818,1.3601,.0383],[-50.534,-6.6359,110.6839,127.083,1.0063,.1902,1.3935,.0419],[-51.607,-7.8136,111.32,126.2147,1.0204,.1982,1.392,.0238],[-52.6182,-8.5235,109.8117,124.1191,1.0449,.1991,1.3723,-.0469],[-53.5972,-9.1481,104.5886,120.5464,1.0753,.1975,1.3536,-.1561],[-54.3055,-10.2226,97.3578,116.7497,1.0959,.2012,1.3426,-.2366],[-54.7004,-11.6138,92.4816,114.2425,1.1008,.2115,1.3378,-.2656],[-54.8783,-12.517,91.0117,112.8683,1.0982,.2217,1.3358,-.2793],[-54.9397,-12.4157,90.7522,111.6438,1.0952,.2267,1.3328,-.3033],[-54.9696,-11.7455,90.7041,110.3155,1.0925,.2288,1.3254,-.3306],[-54.967,-11.2868,91.6342,109.3848,1.0891,.2337,1.3116,-.3444],[-54.8764,-11.1871,94.0637,109.5143,1.0882,.2453,1.2933,-.3411],[-54.6574,-10.9858,96.845,110.7781,1.0951,.2611,1.2757,-.3353],[-54.2901,-10.2563,98.8439,112.832,1.1098,.2759,1.2619,-.3446],[-53.768,-9.0903,101.5021,115.571,1.1239,.2881,1.2522,-.3754],[-53.1192,-7.9724,106.7813,118.4348,1.1287,.2997,1.2435,-.4239],[-52.3042,-7.024,113.5244,120.3012,1.1261,.3098,1.2285,-.4747],[-51.1842,-5.9432,117.9238,121.0645,1.1214,.316,1.2011,-.505],[-49.6691,-4.7713,117.3279,121.6909,1.1115,.3197,1.1656,-.5158],[-47.7239,-3.8234,114.1319,122.6377,1.0924,.3275,1.1376,-.5282],[-45.3707,-3.0378,113.6719,123.6196,1.0734,.353,1.1294,-.5498],[-42.7167,-2.1234,116.9294,124.3833,1.0658,.4033,1.1374,-.5736],[-39.9818,-.8814,120.4098,124.8981,1.0692,.459,1.1494,-.5924],[-37.3256,.7751,122.3489,125.3562,1.0789,.5042,1.1592,-.6032],[-34.5013,2.523,123.9509,126.4666,1.0887,.5608,1.1725,-.6095],[-31.2692,4.0174,126.6621,128.9901,1.0895,.6393,1.19,-.6183],[-27.8517,5.657,130.1962,131.7449,1.0767,.7109,1.2016,-.6284],[-24.4239,7.7566,132.87,132.1368,1.0524,.7573,1.1989,-.629],[-20.9617,9.8134,133.7784,130.2522,1.0226,.7816,1.177,-.6103],[-17.4341,11.4482,133.0985,128.5932,.9972,.7864,1.1436,-.5698],[-13.6531,13.0066,130.6134,128.1055,.9789,.7769,1.1117,-.5223],[-9.7266,14.8721,126.181,128.186,.9609,.7614,1.0703,-.4916],[-6.0049,16.7402,121.4107,128.1709,.9392,.7522,1.0106,-.4806],[-2.2639,18.2268,117.7403,127.5037,.9192,.7636,.9518,-.4774],[1.7211,19.7026,114.1367,126.2531,.9079,.7931,.9098,-.4827],[5.4727,21.5315,109.8888,125.0381,.9044,.8245,.8841,-.5121],[8.5681,23.4495,106.2253,124.1908,.9016,.853,.8641,-.5674],[11.1777,25.2368,103.7708,123.3262,.8937,.8771,.8353,-.6193],[13.573,26.9042,102.0227,122.0196,.8783,.8908,.8003,-.6401],[15.7935,28.3487,100.9011,120.4249,.859,.8992,.7723,-.6303],[17.8287,29.4796,100.8132,118.9172,.8408,.9112,.7483,-.6083],[19.6514,30.3743,101.9133,118.0488,.8263,.9267,.7186,-.591],[21.2475,31.1227,103.7235,118.4203,.8176,.9432,.6896,-.582],[22.6987,31.7429,105.5848,119.8745,.8142,.958,.6708,-.5783],[24.0043,32.3354,107.3849,121.2943,.8115,.9663,.6581,-.579],[25.0412,33.0934,109.2531,121.6213,.8048,.9688,.6433,-.5855],[25.7833,34.1715,110.1424,120.5637,.7909,.9711,.6251,-.5975],[26.3967,35.6604,107.951,118.2103,.7704,.9768,.6048,-.5766],[27.1522,37.4058,103.0452,114.6414,.7501,.984,.5809,-.4276],[28.1176,38.952,98.4961,109.7812,.7379,.987,.5544,-.1324],[29.0894,39.9336,96.0591,103.7966,.7361,.9827,.5307,.1563],[29.9884,40.346,95.782,97.1467,.7459,.9739,.5114,.301],[30.7765,40.4514,97.1152,90.3129,.7697,.9683,.4982,.3267],[31.2729,40.509,98.7212,84.6273,.7938,.972,.4944,.3032],[31.4931,40.5577,99.5654,81.5844,.7896,.9822,.4975,.2482],[31.5983,40.4969,99.8282,81.3452,.7523,.992,.503,.1288],[31.6068,40.3045,100.107,83.3049,.7117,.9996,.5111,-.1127],[31.5343,40.0402,100.4805,86.4252,.6921,1.0047,.5213,-.4136],[31.4514,39.7021,100.5073,89.373,.6859,1.0034,.5303,-.6003],[31.2375,39.3314,99.6538,91.3479,.6737,.9917,.5392,-.6421],[30.5632,39.0842,98.1051,92.195,.6512,.9714,.5525,-.6439],[29.3803,38.9131,96.8602,92.3537,.6305,.9499,.5697,-.6474],[28.1908,38.4855,96.4545,92.5681,.6229,.9305,.5853,-.6334],[27.3176,37.6322,96.7524,93.1494,.6303,.9093,.5976,-.6042],[26.2332,36.523,97.9423,93.9301,.6472,.8799,.6069,-.5841],[24.2248,35.2562,100.5895,94.6576,.6627,.8434,.614,-.5784],[21.4109,33.6187,104.8425,95.2219,.6691,.8091,.6284,-.5725],[18.3248,31.4442,109.9832,95.6381,.6628,.7818,.659,-.5567],[14.9858,29.159,114.8008,96.5231,.6451,.7584,.7018,-.5264],[11.441,27.4262,118.7726,99.2059,.6381,.7364,.7437,-.4835],[8.0904,26.0998,122.6687,103.2338,.6662,.7126,.7727,-.4395],[4.8066,24.5165,126.8923,106.2429,.717,.6854,.7864,-.4112],[1.2305,22.6567,130.1658,107.7587,.7613,.6597,.7954,-.4087],[-2.3322,20.9638,131.3188,108.8421,.7892,.642,.8158,-.4258]],holds:JSON.parse(`{"dropin_idle":[[[0.1182,-0.47,-0.0526],[-0.1429,-0.4607,-0.0396]],[[0.1081,-0.4724,-0.0528],[-0.1525,-0.4549,-0.0367]],[[0.097,-0.4748,-0.0527],[-0.1626,-0.449,-0.0328]],[[0.0871,-0.4768,-0.0525],[-0.1711,-0.4433,-0.0275]],[[0.0806,-0.4779,-0.0526],[-0.1762,-0.4392,-0.0222]],[[0.0794,-0.4779,-0.053],[-0.1765,-0.4378,-0.0179]],[[0.0812,-0.4761,-0.0513],[-0.1744,-0.4389,-0.0123]],[[0.0846,-0.4727,-0.0483],[-0.1714,-0.4424,-0.0071]],[[0.0889,-0.4691,-0.0455],[-0.1679,-0.4469,-0.0036]],[[0.0931,-0.4667,-0.0444],[-0.1646,-0.451,-0.0035]],[[0.0987,-0.4662,-0.0459],[-0.1599,-0.4538,-0.0092]],[[0.1065,-0.4673,-0.0487],[-0.1532,-0.4557,-0.0204]],[[0.1138,-0.4689,-0.0514],[-0.1468,-0.4571,-0.0322]],[[0.1173,-0.4701,-0.0526],[-0.1437,-0.4577,-0.0385]],[[0.1233,-0.3952,0.0477],[-0.1545,-0.4545,-0.0341]],[[0.1448,-0.2142,0.2247],[-0.1563,-0.4539,-0.0332]],[[0.1142,-0.0468,0.225],[-0.1593,-0.453,-0.0318]],[[0.0502,0.0577,0.1903],[-0.1598,-0.4528,-0.0316]],[[0.0108,0.1074,0.1701],[-0.1598,-0.4528,-0.0316]],[[0.0147,0.1043,0.1705],[-0.1595,-0.4529,-0.0317]],[[0.0717,0.0299,0.2018],[-0.1576,-0.4535,-0.0328]],[[0.1135,-0.053,0.229],[-0.1531,-0.4548,-0.0352]],[[0.14,-0.1677,0.243],[-0.1465,-0.4568,-0.0384]],[[0.1407,-0.3054,0.1516],[-0.1374,-0.4593,-0.0414]],[[0.1395,-0.4237,0.0072],[-0.1264,-0.4622,-0.0443]],[[0.1472,-0.4532,-0.0395],[-0.1152,-0.4645,-0.0503]],[[0.1543,-0.4583,-0.0583],[-0.1071,-0.4689,-0.0619]],[[0.1508,-0.4599,-0.0585],[-0.1103,-0.4743,-0.0614]],[[0.1412,-0.4632,-0.0563],[-0.1201,-0.4716,-0.0544]],[[0.1292,-0.467,-0.0538],[-0.1322,-0.4666,-0.0459]]],"ride_idle":[[[0.1309,-0.3973,0.0436],[-0.1599,-0.3732,-0.1668]],[[0.1292,-0.3979,0.0431],[-0.1615,-0.3735,-0.1663]],[[0.1273,-0.3985,0.043],[-0.1641,-0.3736,-0.1647]],[[0.1254,-0.3998,0.0435],[-0.1674,-0.3733,-0.1621]],[[0.1238,-0.4022,0.0446],[-0.1708,-0.3731,-0.1592]],[[0.1225,-0.4053,0.046],[-0.1737,-0.3729,-0.1564]],[[0.1216,-0.4086,0.0474],[-0.1759,-0.3729,-0.154]],[[0.1212,-0.4116,0.0487],[-0.1772,-0.3729,-0.1524]],[[0.1213,-0.4139,0.0495],[-0.1774,-0.373,-0.152]],[[0.1217,-0.4153,0.0487],[-0.1764,-0.3726,-0.1541]],[[0.1221,-0.4155,0.0463],[-0.1744,-0.3715,-0.1588]],[[0.1233,-0.4138,0.0427],[-0.1717,-0.3709,-0.1649]],[[0.1252,-0.4107,0.0388],[-0.1683,-0.3714,-0.1715]],[[0.1278,-0.4068,0.035],[-0.1645,-0.3729,-0.1778]],[[0.1308,-0.4024,0.0321],[-0.1609,-0.3751,-0.1828]],[[0.1338,-0.3983,0.0306],[-0.1575,-0.378,-0.1858]],[[0.137,-0.3949,0.0312],[-0.1544,-0.3816,-0.1861]],[[0.1402,-0.3927,0.0339],[-0.1507,-0.3853,-0.1844]],[[0.1428,-0.3915,0.0381],[-0.1468,-0.3882,-0.1815]],[[0.1446,-0.3906,0.0428],[-0.1439,-0.3892,-0.1775]],[[0.1457,-0.3901,0.0475],[-0.142,-0.3886,-0.1732]],[[0.146,-0.3899,0.0516],[-0.1413,-0.3867,-0.1693]],[[0.1455,-0.3902,0.0542],[-0.1418,-0.3837,-0.1665]],[[0.1442,-0.391,0.0549],[-0.1435,-0.38,-0.1654]],[[0.1426,-0.3919,0.0541],[-0.1461,-0.3766,-0.1651]],[[0.1412,-0.3927,0.0527],[-0.149,-0.3746,-0.165]],[[0.1393,-0.3936,0.0507],[-0.1517,-0.3736,-0.1652]],[[0.1372,-0.3946,0.0486],[-0.1542,-0.3731,-0.1657]],[[0.135,-0.3956,0.0465],[-0.1564,-0.3728,-0.1663]],[[0.1328,-0.3965,0.0448],[-0.1583,-0.3728,-0.1667]]],"air_neutral":[[[0.1893,-0.3382,-0.0515],[-0.2571,-0.2279,-0.1973]],[[0.1894,-0.3378,-0.0538],[-0.2577,-0.2249,-0.197]],[[0.1895,-0.3374,-0.0564],[-0.2583,-0.2219,-0.1965]],[[0.1895,-0.3368,-0.0594],[-0.259,-0.219,-0.1959]],[[0.19,-0.3367,-0.0626],[-0.2595,-0.2164,-0.1951]],[[0.191,-0.3373,-0.066],[-0.2601,-0.214,-0.194]],[[0.1924,-0.3385,-0.0693],[-0.261,-0.2116,-0.1923]],[[0.1941,-0.34,-0.0722],[-0.2623,-0.2091,-0.1901]],[[0.1959,-0.3418,-0.0746],[-0.2637,-0.2068,-0.1875]],[[0.1977,-0.3437,-0.0761],[-0.265,-0.2048,-0.1849]],[[0.1992,-0.3454,-0.0761],[-0.2661,-0.2034,-0.1823]],[[0.2002,-0.347,-0.0744],[-0.2668,-0.2026,-0.1801]],[[0.2007,-0.3482,-0.0709],[-0.2669,-0.2026,-0.1784]],[[0.2003,-0.3488,-0.066],[-0.2664,-0.2033,-0.1776]],[[0.1995,-0.349,-0.0603],[-0.2653,-0.2049,-0.1777]],[[0.1982,-0.3487,-0.0542],[-0.2637,-0.2078,-0.1787]],[[0.1966,-0.348,-0.0483],[-0.2619,-0.212,-0.1805]],[[0.1948,-0.3469,-0.0429],[-0.2599,-0.2168,-0.1829]],[[0.1929,-0.3457,-0.0385],[-0.2579,-0.222,-0.1855]],[[0.1913,-0.3443,-0.0357],[-0.2563,-0.2269,-0.1884]],[[0.1899,-0.3429,-0.0345],[-0.2549,-0.2314,-0.1912]],[[0.1889,-0.3417,-0.0346],[-0.254,-0.2353,-0.1937]],[[0.1884,-0.341,-0.0354],[-0.2534,-0.2382,-0.1957]],[[0.1884,-0.3407,-0.0366],[-0.2531,-0.2399,-0.1971]],[[0.1885,-0.3404,-0.0383],[-0.2533,-0.2403,-0.1977]],[[0.1887,-0.3401,-0.0403],[-0.2538,-0.2394,-0.1977]],[[0.1888,-0.3398,-0.0424],[-0.2545,-0.2379,-0.1978]],[[0.189,-0.3394,-0.0447],[-0.2551,-0.2358,-0.1978]],[[0.1891,-0.339,-0.0471],[-0.2558,-0.2334,-0.1977]],[[0.1892,-0.3386,-0.0493],[-0.2565,-0.2307,-0.1976]]],"carve_toe_hold":[[[0.1501,-0.472,-0.0346],[-0.2605,-0.3193,0.0737]],[[0.15,-0.4719,-0.036],[-0.2606,-0.3207,0.073]],[[0.1498,-0.4719,-0.0375],[-0.2606,-0.3217,0.0723]],[[0.1496,-0.472,-0.0393],[-0.2606,-0.3223,0.0717]],[[0.1494,-0.473,-0.0409],[-0.2605,-0.3224,0.0711]],[[0.1493,-0.4745,-0.0424],[-0.2605,-0.3226,0.0705]],[[0.1491,-0.4763,-0.0438],[-0.2605,-0.3228,0.0699]],[[0.149,-0.4785,-0.0449],[-0.2605,-0.3229,0.0694]],[[0.1489,-0.4806,-0.0456],[-0.2604,-0.323,0.0689]],[[0.1489,-0.4826,-0.0461],[-0.2604,-0.3231,0.0685]],[[0.1489,-0.4843,-0.0462],[-0.2604,-0.3231,0.0683]],[[0.149,-0.4854,-0.0456],[-0.2604,-0.3231,0.0683]],[[0.1492,-0.486,-0.0443],[-0.2605,-0.323,0.0686]],[[0.1494,-0.4857,-0.042],[-0.2606,-0.3228,0.0692]],[[0.1497,-0.4848,-0.0393],[-0.2607,-0.3221,0.07]],[[0.15,-0.4835,-0.0362],[-0.2608,-0.3209,0.0711]],[[0.1503,-0.4818,-0.0331],[-0.2608,-0.3193,0.0723]],[[0.1505,-0.4799,-0.0302],[-0.2608,-0.3175,0.0736]],[[0.1507,-0.478,-0.0276],[-0.2608,-0.3156,0.0748]],[[0.1508,-0.4761,-0.0256],[-0.2608,-0.3137,0.0759]],[[0.1509,-0.4745,-0.0244],[-0.2608,-0.312,0.0767]],[[0.1509,-0.4732,-0.0242],[-0.2607,-0.3107,0.0772]],[[0.1508,-0.4726,-0.0247],[-0.2606,-0.3098,0.0775]],[[0.1508,-0.4724,-0.0253],[-0.2604,-0.3095,0.0775]],[[0.1507,-0.4724,-0.0262],[-0.2604,-0.3097,0.0774]],[[0.1507,-0.4723,-0.0273],[-0.2603,-0.3106,0.0771]],[[0.1506,-0.4723,-0.0287],[-0.2603,-0.312,0.0766]],[[0.1505,-0.4722,-0.0301],[-0.2603,-0.3137,0.0759]],[[0.1504,-0.4721,-0.0316],[-0.2604,-0.3156,0.0752]],[[0.1503,-0.4721,-0.0331],[-0.2604,-0.3175,0.0744]]],"carve_heel_hold":[[[0.1611,-0.3788,-0.2112],[-0.2748,-0.1969,-0.2882]],[[0.1604,-0.3781,-0.2137],[-0.2751,-0.1962,-0.2884]],[[0.16,-0.3771,-0.2161],[-0.2755,-0.1951,-0.2888]],[[0.1596,-0.376,-0.2183],[-0.276,-0.1937,-0.2893]],[[0.1593,-0.3748,-0.2207],[-0.2766,-0.192,-0.2903]],[[0.1589,-0.3734,-0.2232],[-0.2776,-0.19,-0.2918]],[[0.1585,-0.3721,-0.2257],[-0.2787,-0.1879,-0.2937]],[[0.1581,-0.3709,-0.228],[-0.28,-0.1858,-0.2959]],[[0.1578,-0.3698,-0.23],[-0.2813,-0.1839,-0.2981]],[[0.1575,-0.3689,-0.2315],[-0.2825,-0.1823,-0.3003]],[[0.1574,-0.3684,-0.2325],[-0.2836,-0.1812,-0.3021]],[[0.1574,-0.3682,-0.2327],[-0.2844,-0.1807,-0.3035]],[[0.1575,-0.3686,-0.232],[-0.2849,-0.1809,-0.3044]],[[0.1578,-0.3697,-0.23],[-0.2847,-0.1821,-0.3046]],[[0.1584,-0.3714,-0.2267],[-0.284,-0.184,-0.3041]],[[0.1592,-0.3734,-0.2222],[-0.2829,-0.1864,-0.3029]],[[0.1603,-0.3756,-0.217],[-0.2814,-0.1891,-0.3012]],[[0.1615,-0.3778,-0.2114],[-0.2797,-0.1919,-0.2991]],[[0.1626,-0.3799,-0.2058],[-0.278,-0.1946,-0.2968]],[[0.1637,-0.3816,-0.2009],[-0.2763,-0.1969,-0.2945]],[[0.1646,-0.3829,-0.1968],[-0.2749,-0.1987,-0.2923]],[[0.1653,-0.3836,-0.194],[-0.2737,-0.1997,-0.2906]],[[0.1657,-0.3838,-0.1928],[-0.2731,-0.2001,-0.2893]],[[0.1659,-0.3836,-0.1927],[-0.2727,-0.2002,-0.2884]],[[0.1658,-0.3833,-0.1936],[-0.2727,-0.2,-0.2881]],[[0.1653,-0.3827,-0.1957],[-0.273,-0.1995,-0.2881]],[[0.1647,-0.382,-0.1984],[-0.2733,-0.199,-0.2881]],[[0.1638,-0.3812,-0.2016],[-0.2737,-0.1985,-0.2882]],[[0.1629,-0.3804,-0.205],[-0.2741,-0.1979,-0.2882]],[[0.1619,-0.3796,-0.2083],[-0.2745,-0.1974,-0.2882]]],"tuck":[[[0.074,-0.3031,0.0964],[-0.0821,-0.3184,0.0336]],[[0.0739,-0.3033,0.0961],[-0.0823,-0.3174,0.033]],[[0.0738,-0.3038,0.0951],[-0.0824,-0.3171,0.0319]],[[0.0737,-0.305,0.0936],[-0.0826,-0.3172,0.0302]],[[0.0736,-0.3069,0.0919],[-0.0829,-0.3173,0.0281]],[[0.0735,-0.309,0.0901],[-0.0831,-0.3174,0.0259]],[[0.0734,-0.3111,0.0886],[-0.0833,-0.3175,0.0241]],[[0.0734,-0.3128,0.0877],[-0.0835,-0.3175,0.0229]],[[0.0734,-0.3139,0.0875],[-0.0835,-0.3175,0.0225]],[[0.0735,-0.3142,0.0881],[-0.0834,-0.3175,0.023]],[[0.0739,-0.3134,0.0895],[-0.0831,-0.3175,0.0245]],[[0.0744,-0.312,0.0914],[-0.0825,-0.3175,0.0267]],[[0.075,-0.3101,0.0936],[-0.0819,-0.3174,0.0292]],[[0.0756,-0.3079,0.0958],[-0.0811,-0.3174,0.032]],[[0.0762,-0.3057,0.0979],[-0.0804,-0.3173,0.0345]],[[0.0767,-0.3036,0.0996],[-0.0798,-0.3172,0.0367]],[[0.0771,-0.3021,0.1007],[-0.0794,-0.3171,0.0382]],[[0.0772,-0.3012,0.101],[-0.0792,-0.3171,0.0387]],[[0.077,-0.301,0.1005],[-0.0793,-0.3171,0.0383]],[[0.0765,-0.3015,0.0994],[-0.0798,-0.3174,0.0371]],[[0.0759,-0.3022,0.098],[-0.0804,-0.3183,0.0357]],[[0.0751,-0.3029,0.0964],[-0.081,-0.3197,0.0342]],[[0.0744,-0.3035,0.095],[-0.0815,-0.3214,0.033]],[[0.0739,-0.3039,0.0941],[-0.0818,-0.323,0.0322]],[[0.0737,-0.304,0.0938],[-0.0819,-0.3242,0.0322]],[[0.0737,-0.3039,0.0942],[-0.0818,-0.3247,0.0327]],[[0.0738,-0.3037,0.0947],[-0.0818,-0.3243,0.0332]],[[0.0739,-0.3035,0.0953],[-0.0818,-0.3232,0.0336]],[[0.0739,-0.3033,0.0958],[-0.0819,-0.3216,0.0338]],[[0.074,-0.3032,0.0962],[-0.082,-0.3199,0.0338]]],"land_absorb_rideout":[[[0.2747,-0.2972,0.0604],[-0.3028,-0.2835,-0.0493]],[[0.2747,-0.2972,0.0604],[-0.3028,-0.2835,-0.0493]],[[0.2716,-0.3028,0.0517],[-0.3017,-0.2858,-0.0576]],[[0.2672,-0.3105,0.0327],[-0.3013,-0.2852,-0.0755]],[[0.2608,-0.3191,0.0047],[-0.3025,-0.279,-0.1003]],[[0.2481,-0.332,-0.0317],[-0.3031,-0.2712,-0.1294]],[[0.2289,-0.3468,-0.0736],[-0.2983,-0.2691,-0.1639]],[[0.2087,-0.3537,-0.1203],[-0.2888,-0.2649,-0.2075]],[[0.1843,-0.3572,-0.165],[-0.2768,-0.2512,-0.2479]],[[0.1565,-0.366,-0.1968],[-0.2547,-0.2468,-0.2784]],[[0.1347,-0.3797,-0.2082],[-0.2296,-0.2575,-0.2939]],[[0.1265,-0.3888,-0.206],[-0.2115,-0.2714,-0.2982]],[[0.1275,-0.3944,-0.1943],[-0.2081,-0.2823,-0.2909]],[[0.1309,-0.4066,-0.1646],[-0.2055,-0.3047,-0.2693]],[[0.1356,-0.4207,-0.116],[-0.2002,-0.3368,-0.2327]],[[0.1393,-0.4294,-0.0574],[-0.1912,-0.3673,-0.1919]],[[0.1417,-0.4297,0.0008],[-0.1801,-0.3919,-0.1537]],[[0.1424,-0.4239,0.048],[-0.169,-0.4094,-0.1255]],[[0.141,-0.4178,0.0748],[-0.1602,-0.4193,-0.1153]],[[0.1379,-0.416,0.0799],[-0.1552,-0.4221,-0.1239]],[[0.1352,-0.4177,0.0717],[-0.154,-0.4196,-0.1404]],[[0.1334,-0.4183,0.0588],[-0.1556,-0.4136,-0.1549]],[[0.1315,-0.4159,0.0453],[-0.1577,-0.4029,-0.1685]],[[0.1298,-0.4113,0.0343],[-0.1593,-0.3904,-0.1789]],[[0.1289,-0.4059,0.0287],[-0.1603,-0.3794,-0.1835]],[[0.1288,-0.4012,0.0293],[-0.1601,-0.3713,-0.1815]],[[0.1292,-0.3989,0.0327],[-0.1596,-0.3696,-0.1777]],[[0.1298,-0.3983,0.037],[-0.159,-0.3717,-0.1738]],[[0.1305,-0.3976,0.0416],[-0.1584,-0.374,-0.1696]],[[0.1308,-0.3974,0.0434],[-0.1581,-0.3748,-0.1679]]],"pop":[[[0.2129,-0.2624,0.0632],[-0.0776,-0.3871,-0.1478]],[[0.2129,-0.2624,0.0632],[-0.0776,-0.3871,-0.1478]],[[0.2129,-0.2624,0.0632],[-0.0776,-0.3871,-0.1478]],[[0.2125,-0.2622,0.0655],[-0.0785,-0.3884,-0.1439]],[[0.2115,-0.2618,0.0701],[-0.0805,-0.3908,-0.1361]],[[0.2106,-0.2613,0.0747],[-0.0825,-0.393,-0.1283]],[[0.2091,-0.2598,0.0835],[-0.0861,-0.397,-0.1128]],[[0.2076,-0.258,0.0922],[-0.0896,-0.4003,-0.0972]],[[0.2066,-0.2556,0.1009],[-0.0925,-0.4032,-0.0812]],[[0.2062,-0.2524,0.1095],[-0.0947,-0.4056,-0.0649]],[[0.2057,-0.2489,0.118],[-0.0969,-0.4074,-0.0486]],[[0.2083,-0.238,0.1278],[-0.098,-0.409,-0.029]],[[0.2109,-0.2267,0.1367],[-0.0991,-0.4097,-0.0094]],[[0.2194,-0.2039,0.1431],[-0.1035,-0.4094,-0.0028]],[[0.2317,-0.1699,0.1444],[-0.1114,-0.4088,-0.0094]],[[0.2412,-0.1363,0.1415],[-0.1192,-0.408,-0.0161]],[[0.2489,-0.1186,0.138],[-0.1317,-0.4099,-0.0495]],[[0.2558,-0.101,0.1335],[-0.1443,-0.4083,-0.0833]],[[0.2586,-0.0944,0.1296],[-0.1528,-0.4046,-0.1085]],[[0.2582,-0.0989,0.1271],[-0.1571,-0.4007,-0.1245]],[[0.2577,-0.1034,0.1245],[-0.1615,-0.3961,-0.1405]],[[0.2571,-0.1091,0.1209],[-0.1643,-0.3903,-0.153]],[[0.2564,-0.1147,0.1172],[-0.167,-0.384,-0.1654]],[[0.2547,-0.1252,0.1139],[-0.1744,-0.3718,-0.1762]],[[0.2518,-0.1407,0.1103],[-0.186,-0.3533,-0.1846]],[[0.2485,-0.1562,0.1054],[-0.1967,-0.3344,-0.1918]],[[0.246,-0.168,0.1033],[-0.2099,-0.3192,-0.186]],[[0.2433,-0.1799,0.1006],[-0.2221,-0.3036,-0.1796]],[[0.2418,-0.1858,0.0989],[-0.2277,-0.2957,-0.1762]],[[0.2418,-0.1858,0.0989],[-0.2277,-0.2957,-0.1762]]],"grab_method":[[[0.0306,-0.3906,0.202],[-0.3263,-0.1575,0.0138]],[[0.0287,-0.3896,0.21],[-0.327,-0.1566,0.018]],[[0.019,-0.3737,0.2667],[-0.3296,-0.1476,0.051]],[[0.0085,-0.3157,0.3619],[-0.3326,-0.1215,0.107]],[[0.0094,-0.2096,0.4439],[-0.3459,-0.0909,0.1564]],[[0.0234,-0.1001,0.4754],[-0.3623,-0.0682,0.2014]],[[0.0355,-0.0397,0.4693],[-0.3803,-0.0663,0.2325]],[[0.0382,-0.0289,0.4637],[-0.3901,-0.0836,0.2386]],[[0.039,-0.0222,0.4616],[-0.3878,-0.0879,0.2387]],[[0.0388,-0.018,0.4615],[-0.3874,-0.0862,0.2349]],[[0.0378,-0.0158,0.463],[-0.3909,-0.0795,0.2278]],[[0.0366,-0.0147,0.4653],[-0.3975,-0.0696,0.2191]],[[0.0355,-0.014,0.4677],[-0.4068,-0.0571,0.2096]],[[0.0348,-0.0127,0.4695],[-0.4183,-0.0424,0.1997]],[[0.0346,-0.0104,0.4701],[-0.4301,-0.0267,0.1896]],[[0.0352,-0.0063,0.4689],[-0.4408,-0.0104,0.1789]],[[0.0365,0.0002,0.4652],[-0.4479,0.0042,0.1683]],[[0.0384,0.0078,0.4602],[-0.452,0.0156,0.1586]],[[0.0405,0.0159,0.4544],[-0.4564,0.0255,0.1483]],[[0.0428,0.0241,0.4481],[-0.4611,0.0338,0.1374]],[[0.045,0.0318,0.4416],[-0.4658,0.0405,0.1263]],[[0.047,0.0384,0.4355],[-0.4703,0.0459,0.1151]],[[0.0485,0.0436,0.4304],[-0.4741,0.0499,0.104]],[[0.0496,0.0471,0.4268],[-0.4766,0.0533,0.0929]],[[0.0501,0.0485,0.4251],[-0.4776,0.0563,0.0819]],[[0.0464,0.022,0.4332],[-0.4767,0.0598,0.0634]],[[0.0338,-0.0468,0.444],[-0.4676,0.0682,0.0436]],[[0.0158,-0.1381,0.4274],[-0.4464,0.0788,0.0383]],[[0.0142,-0.2005,0.3768],[-0.4117,0.0807,0.0625]],[[0.0228,-0.2204,0.3401],[-0.3897,0.0717,0.084]]],"grab_indy":[[[0.2879,-0.1442,-0.2159],[-0.0488,-0.4325,-0.1037]],[[0.288,-0.1422,-0.2172],[-0.0457,-0.4352,-0.1046]],[[0.2881,-0.1298,-0.2252],[-0.0257,-0.451,-0.1121]],[[0.2878,-0.1038,-0.2398],[0.0082,-0.4712,-0.1228]],[[0.2882,-0.0606,-0.2573],[0.0388,-0.4769,-0.1275]],[[0.2871,-0.0172,-0.2695],[0.0517,-0.4641,-0.1276]],[[0.2866,0.0149,-0.2744],[0.052,-0.4494,-0.1261]],[[0.2879,0.0279,-0.2741],[0.0519,-0.4475,-0.1264]],[[0.2877,0.0361,-0.2729],[0.0526,-0.4467,-0.1268]],[[0.2873,0.043,-0.2713],[0.0538,-0.4463,-0.1272]],[[0.2869,0.0492,-0.2695],[0.0554,-0.4461,-0.1277]],[[0.2864,0.0549,-0.2673],[0.0572,-0.4461,-0.1281]],[[0.2858,0.0602,-0.265],[0.0591,-0.4461,-0.1285]],[[0.2852,0.0655,-0.2625],[0.0612,-0.4461,-0.1289]],[[0.2845,0.0708,-0.26],[0.0633,-0.446,-0.1292]],[[0.2837,0.0764,-0.2573],[0.0652,-0.4456,-0.1295]],[[0.283,0.0826,-0.2545],[0.0675,-0.4449,-0.1296]],[[0.2821,0.0894,-0.2513],[0.0702,-0.444,-0.1298]],[[0.2813,0.0971,-0.2474],[0.0733,-0.4432,-0.1299]],[[0.2804,0.1053,-0.2429],[0.0767,-0.4424,-0.1299]],[[0.2795,0.1133,-0.2383],[0.08,-0.4418,-0.1299]],[[0.2787,0.121,-0.2337],[0.083,-0.4413,-0.1299]],[[0.2781,0.1274,-0.2295],[0.0856,-0.4413,-0.1299]],[[0.2777,0.1325,-0.226],[0.0876,-0.4416,-0.1299]],[[0.2776,0.1358,-0.2234],[0.0887,-0.4424,-0.1299]],[[0.2809,0.1311,-0.2217],[0.0898,-0.4524,-0.1303]],[[0.2881,0.1094,-0.2208],[0.0883,-0.4702,-0.1271]],[[0.2945,0.0719,-0.2195],[0.075,-0.4804,-0.1171]],[[0.2951,0.0189,-0.2176],[0.04,-0.4676,-0.1083]],[[0.2927,-0.0153,-0.2151],[0.0123,-0.4502,-0.106]]]}`)},$i=e3=>J(e3,0,1),ea=e3=>$i(e3)**2*(3-2*$i(e3)),Y=(e3,t2,n2)=>e3+(t2-e3)*n2;function ta(e3,t2){let n2=$i(t2)*(e3.length-1),r2=Math.min(e3.length-2,Math.floor(n2));return e3[r2].map((t3,i2)=>Y(t3,e3[r2+1][i2],n2-r2))}var na=class{x=0;v=0;approach(e3,t2,n2){let r2=2*Math.PI*t2,i2=this.x-e3,a2=this.v+r2*i2,o2=Math.exp(-r2*n2);return this.x=e3+(i2+a2*n2)*o2,this.v=(this.v-r2*a2*n2)*o2,this.x}},ra=class{age=0;last=-1;wasAir=false;flight=0;landing=4;force=0;turns=new na;shoulders=new na;wrists=new na;flex=new na;hands=new na;method=new na;indy=new na;release=new na;rail=new na;shift=new na;lastFlight=0;previousS=0;previousLoad=0;popAge=5;idleTime=0;calculate(e3,t2){let n2=J(e3.time-this.last,0,.12),r2=t2?performance.now()/1e3:e3.time;(e3.time<this.last||Math.abs(e3.s-this.previousS)>12||this.last===-1)&&(this.turns=new na,this.wrists=new na,this.shoulders=new na,this.flex=new na,this.method=new na,this.indy=new na,this.rail=new na,this.shift=new na,this.previousLoad=0,this.landing=5,this.popAge=4,this.wasAir=false,this.flight=0,n2=0),this.previousS=e3.s,this.last=e3.time,this.landing+=n2,this.popAge+=n2,e3.air&&(this.wasAir||(this.popAge=0),this.flight=e3.flight||this.flight+n2),!e3.air&&this.wasAir&&(this.landing=0,this.force=$i((this.flight-.055)/.7)*(.52+.48*$i(e3.impact)),this.lastFlight=this.flight,this.flight=0),this.wasAir=e3.air;let i2=e3.hill.m.prompt===yi[3],a2=e3.hill.m.prompt===yi[4],o2=i2&&e3.air&&e3.takeS<56&&e3.cause===`kicker pop`,s2=$i(e3.speed/5.2),c2=Math.cos(e3.switch+e3.spin),l2=J(c2*e3.edge*(1.58+.44*s2),-1,1)*+!e3.air*(.33+.67*s2);this.age===0&&!t2&&(this.turns.x=this.shoulders.x=this.wrists.x=l2),t2?this.age=0:this.age+=n2;let u2=this.turns.approach(l2,5,n2),d2=this.shoulders.approach(l2,4,n2),f2=this.wrists.approach(l2,2.32,n2),p2=J(this.turns.v*.14,-1,1),m2=i2&&!e3.air&&e3.s>40&&e3.s<52?ea((e3.s-40.2)/9.55):0,h2=this.flex.approach(e3.air?0:Math.max(e3.load*(1-m2),.92*e3.tuck,.64*e3.brake),e3.air?3.1:5.5,n2),g2=this.rail.approach(+!!e3.grinding,4.2,n2),_2=ta(Qi.turn,.5+.5*u2),v2=ta(Qi.turn,.5+.5*d2),y2=ta(Qi.turn,.5+.5*f2),b2=+!!e3.air,x2=e3.air?e3.y-e3.hill.height(e3.x,e3.s):0,S2=e3.air?Math.max(.01,-e3.vy-e3.vs*e3.hill.grade):1,C2=e3.air?Math.max(0,(Math.sqrt(S2*S2+19.62*Math.max(0,x2))-S2)/9.81):0,w2=e3.air&&e3.flight>.11&&e3.vy<0?ea((.52-C2)/.45):0,T2=e3.air?ea((e3.flight-.086)/(o2?1.07:.456))*(1-w2):0,E2=e3.air?0:this.force*(1-ea((this.landing-.94)/.42)),D2=ta(Qi.landing,this.landing),O2=b2*ea(e3.flight/.201),ee2=e3.air?O2:E2,te2=this.landing<1.4?Math.sin(Math.min(Math.PI,this.landing*5.3))*Math.exp(-this.landing*3.1):0,k2=this.shift.approach(Math.sin(e3.time*2.9)*.28*s2+p2*.8-.42*e3.brake,3.2,n2),ne2=o2?ea(e3.flight/.26)*(1-ea((e3.flight-.24)/1.1)):e3.air&&e3.cause.includes(`pop`)?ea(e3.flight/.19)*(1-ea((e3.flight-.21)/.81))*(1-w2):0,A2=e3.air&&C2>.367,j2=this.method.approach(A2&&e3.grab===`method`?1:0,3.15,n2),re2=this.indy.approach(A2&&e3.grab===`indy`?1:0,3.15,n2),ie2=j2+re2,ae2=(u2*.525+.115*e3.brake)*(1-ee2)+.78*j2-.13*re2,oe2=ta(Qi.air,$i(this.flight/(o2?3.33:2))),M2=e4=>(e4[2]+e4[3])*.5,N2=Y(J(M2(_2),89,136)+3*p2*p2,75,h2);N2+=1.72*Math.sin(r2*3.1)+.9*Math.sin(r2*5.6);let P2=_2[0]*bi-u2*.525,F2=v2[1]*bi-u2*.525+.102+.08*Math.max(0,-d2),I2=ea((e3.speed-9.8)/2.3)*(a2?ea((e3.s-44)/11):1),L2=I2*$i(-u2);F2+=.28*L2+.11*I2*$i(d2),P2+=.195*L2,N2+=I2*(14*$i(-u2)+6*$i(u2));let se2=.62-.09*d2+.1*p2+.04*Math.cos(r2*2.41),ce2=.036*k2+.02*d2-.058*h2-.017*e3.brake,R2=.055+.095*u2+.025*k2;if(P2=Y(P2,-.37,h2),F2=Y(F2,.76,h2),m2>0&&(N2=Y(N2,137,m2),R2=Y(R2,.39,m2),P2=Y(P2,-.15,m2)),t2&&(ce2=.022*Math.sin(r2*1.7),N2=141+4*Math.sin(r2*1.7),P2=-.135,F2=.095+.02*Math.sin(r2*2.1),se2=.12,R2=-.025),e3.air?(N2=Y(N2,Y(143,J(M2(oe2)-8,71,98),T2),O2),P2=Y(P2,-.125-.52*T2+.184*w2,O2),F2=Y(F2,.115+.97*T2+.17*w2,O2),se2=Y(se2,.76+.03*T2+.17*Math.sin(e3.spin+.15),O2),R2=Y(R2,-.048-.364*T2,O2),ce2=Y(ce2,-.077*ne2,O2),R2-=ne2*.03,o2&&(R2=Y(.37,-.69*c2,T2)*(1-w2)+.045*w2,se2=(.47+.57*T2)*c2,P2=Y(Y(-.132,-.71,T2),.055,w2),F2=Y(.075+.88*T2,.49,w2),se2=Y(se2,.42*c2,w2),R2=Y(R2,.052*c2,w2),N2=Y(137-J(e3.flight*18,0,20),J(M2(oe2)-11,69,88),T2)+24*w2)):E2>0&&(N2=Y(N2,J(M2(D2),76,145),E2),F2=Y(F2,.16+Math.abs(D2[1])*bi*1.36,E2),P2=Y(P2,.057-.005*ea(this.landing/.215)-.035*ea((this.landing-.53)/.45),E2),ce2+=te2*.066*E2,se2=Y(se2,.42,E2)),e3.fall>0){let t3=Math.sin(Math.PI*e3.fall/1.12);N2=Y(N2,54,t3),F2=Y(F2,1.1,t3),R2-=.68*t3}if(g2>0&&(N2=Y(N2,111+Math.sin(r2*6.2)*5,g2),se2=Y(se2,.32,g2),F2=Y(F2,.29,g2),P2=Y(P2,-.095,g2),R2+=.22*g2,ce2+=.064*Math.sin(r2*4.47)*g2),e3.air&&!o2&&w2>0&&(se2=Y(se2,.42,w2),F2=Y(F2,.49,w2),R2=Y(R2,.052,w2)),o2||(se2*=c2,R2*=c2),i2&&!e3.air&&e3.guided&&e3.s<54&&e3.time<3.6){let e4=ea((r2-1.2)/.65)*(1-ea((r2-2.12)/.64)),t3=ea((r2-1.9)/.62)*(1-ea((r2-2.88)/.62));N2=Y(N2,137,e4*.79),N2=Y(N2,83,t3),F2=Y(F2,.76,t3),R2-=.23*t3,P2=Y(P2,.053,e4*.62)}let le2=t2?void 0:Zi(e3,f2,this.landing,this.force);return{dt:n2,time:r2,nose:ne2,big:o2,arms:le2,facing:c2,idle:t2,steer:u2,hand:f2,handTrack:y2,contact:E2,landingTrack:D2,load:h2,opening:se2,rail:g2,roll:ae2,side:ce2,lean:R2,hipAngle:P2,torso:F2,knee:N2,reach:w2,float:T2,air:b2,lift:O2,indy:re2,method:j2,g:ie2,impact:te2*E2,balance:k2,counter:p2}}};function ia(e3){let t2=e3.clone(),n2=t2.getAttribute(`position`),r2=Array.from(t2.index.array);t2.setIndex(r2.filter((e4,t3)=>r2[Math.floor(t3/3)*3]<n2.count-112));let i2=new Float32Array(n2.count*2),a2=[[1.47,393],[1.49,378],[1.519,353],[1.5265,343],[1.536,333],[1.548,321],[1.559,311],[1.578,293],[1.6025,269],[1.625,244],[1.668,192],[1.72,155]];for(let e4=0;e4<n2.count;e4++){let t3=n2.getX(e4),r3=n2.getY(e4),o3=n2.getZ(e4),s3=Math.abs(t3),c3=(e5,t4,n3,i3)=>Math.exp(-(((s3-e5)/n3)**2+((r3-t4)/i3)**2));o3>.012&&(o3+=.0027*c3(.042,1.577,.023,.014)+.0015*c3(.013,1.553,.008,.006)+.0012*c3(.007,1.519,.019,.006)-.002*c3(0,1.492,.036,.016),t3*=1+.195*c3(.013,1.554,.012,.008)-.041*c3(.047,1.5,.036,.024),s3>.06&&o3<.048&&(o3-=.002*c3(.068,1.613,.012,.032)),n2.setXYZ(e4,t3,r3,o3));let l2=Math.max(1,a2.findIndex(([e5])=>r3<=e5)),[u2,d2]=a2[l2-1],[f2,p2]=a2[l2];i2[2*e4]=(1912+t3*(1222-95*c3(.012,1.552,.024,.018)))/2720,i2[2*e4+1]=1-(d2+(p2-d2)*x.clamp((r3-u2)/(f2-u2),0,1))/1520}t2.setAttribute(`uv`,new Ge(i2,2)),t2.computeVertexNormals();let o2=t2.getAttribute(`normal`),s2=Array.from({length:n2.count},(e4,t3)=>[n2.getX(t3),n2.getY(t3),n2.getZ(t3)].map(e5=>Math.round(e5*1e5)).join()),c2=new Map;return s2.forEach((e4,t3)=>{let n3=c2.get(e4)||new B;c2.set(e4,n3.add(new B().fromBufferAttribute(o2,t3)))}),s2.forEach((e4,t3)=>{let n3=c2.get(e4).normalize();o2.setXYZ(t3,n3.x,n3.y,n3.z)}),t2}function aa(){let e3=new Te({map:Ui,roughness:.61});return e3.customProgramCacheKey=()=>`head-skin-v3`,e3.onBeforeCompile=e4=>{e4.vertexShader=`varying vec3 skinPoint;
`+e4.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 skinPoint=position;`),e4.fragmentShader=`varying vec3 skinPoint;
`+e4.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 p=skinPoint;
      float ax=abs(p.x);
      float front=smoothstep(.034,.074,p.z);
      float cheek=exp(-pow(length((vec2(ax,p.y)-vec2(.042,1.568))/vec2(.032,.025)),2.))*front;
      float socket=exp(-pow(length((vec2(ax,p.y)-vec2(.032,1.603))/vec2(.024,.012)),2.))*front;
      float mouth=(1.-smoothstep(.018,.029,ax))*(1.-smoothstep(.009,.016,abs(p.y-1.526)))*front;
      float nose=(1.-smoothstep(.014,.021,ax))*(1.-smoothstep(.004,.011,abs(p.y-1.551)))*front;
      float edge=(1.-smoothstep(.045,.06,ax))*smoothstep(1.49,1.51,p.y)*(1.-smoothstep(1.639,1.66,p.y))*front;
      vec3 tex=texture2D(map,vMapUv).rgb;
      vec3 base=textureLod(map,vMapUv,4.1).rgb;
      vec3 pigment=vec3(.181,.072,.043)*(1.+.2*cheek-.32*socket);
      pigment*=.78+.22*smoothstep(1.457,1.51,p.y);
      pigment*=1.-.28*smoothstep(1.641,1.69,p.y);
      vec3 detail=clamp((tex+.008)/(base+.008),.14,1.65);
      float brow=(1.-smoothstep(.004,.013,abs(p.y-1.624)))*smoothstep(.007,.018,ax);
      float lashes=(1.-smoothstep(.003,.009,abs(p.y-1.605)))*smoothstep(.012,.019,ax)*(1.-smoothstep(.042,.049,ax));
      float depth=max(max(nose,brow),max(lashes,mouth));
      pigment*=mix(vec3(1.),detail,edge*(.51+.44*depth));
      pigment*=mix(vec3(1.),vec3(.92,.66,.84),mouth);
      float crease=(1.-smoothstep(.0001,.0018,abs(p.y-1.5265+.001*sin(ax*133.))))*(1.-smoothstep(.018,.026,ax));
      pigment*=1.-.68*mouth*crease;
      float lidX=(ax-.031)/.015;
      float lidY=p.y-1.6025-.001*lidX;
      float lidOut=1.-smoothstep(.78,1.12,abs(lidX));
      float margin=abs(lidY-.0042*(1.-lidX*lidX));
      pigment*=1.-.74*(1.-smoothstep(.0006,.0022,margin))*lidOut*front;
      pigment*=1.-.33*(1.-smoothstep(.0002,.0015,abs(margin-.0044)))*step(.003,lidY)*lidOut*front;
      float arch=1.622+.002*sin((ax-.022)*104.)-.004*smoothstep(.041,.056,ax);
      float hair=smoothstep(.009,.018,ax)*(1.-smoothstep(.041,.057,ax))*(1.-smoothstep(.001,.0046,abs(p.y-arch)));
      pigment*=1.-hair*.65*front;
      diffuseColor.rgb*=pigment;
    `)},e3}function oa(e3){for(let t2 of[-1,1]){let n2=new Te({roughness:.32});n2.customProgramCacheKey=()=>`cornea`,n2.onBeforeCompile=e4=>{e4.vertexShader=`varying vec3 globe;
`+e4.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
globe=position;`),e4.fragmentShader=`varying vec3 globe;
`+e4.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 xy=globe.xy-vec2(0.,.00104);
        float r=length(xy);
        vec3 iris=mix(vec3(.064,.026,.012),vec3(.006,.002,.001),smoothstep(.0046,.0058,r));
        iris*=.83+.17*sin(atan(xy.y,xy.x)*40.);
        iris*=.15+.85*smoothstep(.0023,.0033,r);
        vec3 white=vec3(.38,.292,.24);
        diffuseColor.rgb*=mix(iris,white,smoothstep(.0064,.0069,r))*(1.-.55*smoothstep(.0003,.004,xy.y));
        diffuseColor.rgb+=vec3(.46)*(1.-smoothstep(.00028,.00092,distance(xy,vec2(-.002,.0015))));
      `)};let r2=new R(new De(.0128,30,22),n2);r2.name=t2>0?`Left eye`:`Right eye`,r2.position.set(.031*t2,.0775,.065),e3.add(r2);let i2=new Te({color:3612699,roughness:.77}),a2=[];for(let e4=0;e4<=16;e4++){let n3=e4/8-1,r3=.014*n3,i3=.00345*(1-n3*n3)+.001*n3,o3=.065+Math.sqrt(Math.max(4e-5,.0136**2-r3*r3-i3*i3));a2.push(new B(t2*(.031+r3),.0775+i3,o3))}e3.add(new R(new ke(new xe(a2),26,81e-5,6,false),i2));let o2=new De(1,25,26),s2=o2.getAttribute(`position`);for(let e4=0;e4<s2.count;e4++){let n3=s2.getX(e4),r3=s2.getY(e4),i3=s2.getZ(e4),a3=.006*Math.exp(-(r3*r3*3+i3*i3*3))*Math.max(0,n3*t2);s2.setXYZ(e4,n3*.0095-t2*a3,r3*.027,i3*.015-.006*r3)}o2.computeVertexNormals();let c2=new R(o2,new Te({color:7882805,roughness:.72}));c2.position.set(t2*.076,.056,-.002),c2.rotation.y=-.26*t2,e3.add(c2)}}var sa=.115,ca=.018,la=.012,ua=.03,da=.134,fa=[{side:`Left`,sign:1,degrees:15},{side:`Right`,sign:-1,degrees:-12}],pa=B,ma=await new Je().loadAsync(`/game-library/freeride/athlete.glb`);ma.scene.updateMatrixWorld(true);var ha=ma.scene.getObjectByName(`jacket`).skeleton.bones,ga=ha.map(e3=>e3.getWorldPosition(new pa)),_a=e3=>ga[ha.findIndex(t2=>t2.name===e3)],va=_a(`LeftUpLeg`).distanceTo(_a(`LeftLeg`)),ya=_a(`LeftLeg`).distanceTo(_a(`LeftFoot`)),ba=_a(`LeftArm`).distanceTo(_a(`LeftForeArm`)),xa=_a(`LeftForeArm`).distanceTo(_a(`LeftHand`)),Sa=qi(),Ca=ia(ma.scene.getObjectByName(`head`).geometry);function wa(e3=1127831){let t2=new d;t2.name=`Rider`;let n2={},r2=ha.map((e4,t3)=>{let r3=new pe;return r3.name=e4.name,r3.position.copy(ga[t3]),n2[r3.name]=r3,r3});for(let[e4,n3]of r2.entries()){let i3=ha.indexOf(ha[e4].parent);i3>=0?(n3.position.sub(ga[i3]),r2[i3].add(n3)):t2.add(n3)}t2.updateMatrixWorld(true);let i2=new Ze(r2),a2={};for(let n3 of[`trousers`,`boots`,`jacket`,`gloves`,`head`,`body`]){let r3=ma.scene.getObjectByName(n3),o3=new Se(n3===`head`?Ca:r3.geometry,n3===`head`?aa():Ki(n3,e3));o3.name=n3,o3.morphTargetDictionary=r3.morphTargetDictionary,r3.morphTargetInfluences&&(o3.morphTargetInfluences=r3.morphTargetInfluences.slice());let s3=o3.morphTargetDictionary;s3?.build_slim!==void 0&&(o3.morphTargetInfluences[s3.build_slim]=.5),o3.frustumCulled=false,o3.castShadow=true,o3.receiveShadow=false,o3.bind(i2,new y),a2[n3]=o3,t2.add(o3)}let o2=n2.Head,s2=n2.neck;oa(o2);let c2=Sa.clone();c2.material=Sa.material.clone(),o2.add(c2);let l2=new R(new $e(.072,.104,.084,36),new Te({color:1322625,roughness:.82}));l2.position.set(0,-.016,-.005),s2.add(l2);let u2=new R(new je(.072,.012,10,40),l2.material);u2.rotation.x=Math.PI/2,u2.position.set(0,.041,0),s2.add(u2);let f2=fa.map(({side:e4,sign:t3,degrees:r3})=>{let i3=t4=>n2[e4+t4],a3=e4[0],o3=e5=>n2[e5+`_`+a3];return{hip:i3(`UpLeg`),knee:i3(`Leg`),foot:i3(`Foot`),shoulder:i3(`Shoulder`),arm:i3(`Arm`),elbow:i3(`ForeArm`),hand:i3(`Hand`),sign:t3,degrees:r3,k:a3,thighRoll:o3(`tw_thigh`),kneeCap:o3(`hlp_knee`),armRoll:o3(`tw_upperarm`),elbowCap:o3(`hlp_elbow`),cuff:o3(`tw_forearm`),fingers:o3(`mit_fingers`),tips:o3(`mit_tips`),thumb:o3(`mit_thumb`),hem:o3(`hem_frontq`),sideHem:o3(`hem_side`)}});return{group:t2,parts:a2,mesh:a2.jacket,skeleton:i2,hips:n2.Hips,spine:n2.Spine02,chest:n2.Spine01,upperChest:n2.Spine,head:o2,neck:s2,limbs:f2,joints:n2}}var X=(e3=0,t2=0,n2=0)=>new B(e3,t2,n2),Ta=()=>new Ce,Ea=X(1),Da=X(0,0,1),Oa=(e3,t2,n2)=>e3+(t2-e3)*n2,ka=(e3=0,t2=0,n2=0)=>Ta().setFromEuler(new l(e3,t2,n2,`ZXY`)),Aa=(e3,t2)=>Ta().setFromUnitVectors(e3.clone().normalize(),t2.clone().normalize()),ja=(e3,t2,n2)=>e3.quaternion.copy(n2).invert().multiply(t2),Ma=(e3,t2,n2)=>t2.clone().applyQuaternion(n2).add(e3),Na=e3=>J(e3,0,1);function Pa(e3,t2,n2,r2,i2){let a2=t2.clone().sub(e3),o2=a2.length();a2.normalize();let s2=(o2*o2+r2*r2-i2*i2)/(2*o2),c2=Math.sqrt(Math.max(0,r2*r2-s2*s2)),l2=n2.clone().addScaledVector(a2,-n2.dot(a2)).normalize();return e3.clone().addScaledVector(a2,s2).addScaledVector(l2,c2)}function Fa(e3,t2,n2){let r2=Qi.holds[e3],i2=t2%1*r2.length,a2=Math.floor(i2);return X().fromArray(r2[a2][n2]).lerp(X().fromArray(r2[(a2+1)%r2.length][n2]),i2-a2)}function Ia(e3){return X(e3?-.055:.125,ca*.6,e3?da:-da)}var La=class{rig;bindings;anchors;palm;lastWrist=[X(),X()];reachError=0;legError=0;constructor(e3){this.rig=wa(e3),this.bindings=this.rig.limbs.map(({sign:e4,degrees:t2})=>{let n2=new R(new Ve(.141,la,.297),new Te({color:2303799,roughness:.5}));return n2.name=e4>0?`FrontBinding`:`RearBinding`,n2.position.set(e4*.275,ca+la/2,0),n2.rotation.y=t2*bi,n2.castShadow=n2.receiveShadow=true,n2}),this.anchors=this.bindings.map(e4=>e4.position.clone().add(X(0,la/2+sa,-.061).applyQuaternion(e4.quaternion))),this.palm=this.rig.limbs.map(e4=>e4.fingers.position.clone().multiplyScalar(.93))}pose(e3,t2){let{hips:n2,spine:r2,chest:i2,upperChest:a2,neck:o2,head:s2,limbs:c2,joints:l2,parts:u2}=this.rig,{method:d2,indy:f2,g:p2,steer:m2,load:h2,rail:g2,hand:_2,contact:v2,landingTrack:y2}=e3,b2=1-p2,x2=e3.time,S2=Math.sqrt(Math.max(.06,va*va+ya*ya-2*va*ya*Math.cos(bi*e3.knee)-.183**2)),C2=b2*e3.torso-.24*d2+1.05*f2,w2=e3.opening*b2+.23*d2+.07*f2,T2=e3.lean*b2-1.1*d2+.43*f2,E2=Ta().slerp(t2,(e3.idle?.96:.89)*b2),D2=C2*.32;n2.quaternion.copy(Ta().slerp(t2,.18*b2)).multiply(ka(D2,w2*.265,T2*.11));let O2=ka(C2*.54,w2*.5,T2*.41).premultiply(Ta().slerp(E2,.47)),ee2=ka(C2*.83,w2*.77,T2*.77).premultiply(Ta().slerp(E2,.76)),te2=ka(C2,w2,T2).premultiply(E2);ja(r2,O2,n2.quaternion),ja(i2,ee2,O2),ja(a2,te2,ee2);let k2=e3.idle?.032*Math.sin(x2*.86):(1.17-.15*m2+.09*e3.counter)*e3.facing,ne2=ka(e3.idle?.023:.1+h2*.15+.365*e3.float+.36*e3.contact+.18*e3.reach,Oa(k2,.74,p2),T2*.15).premultiply(E2),A2=te2.clone().slerp(ne2,.48);ja(o2,A2,te2),ja(s2,ne2,A2);let j2=X(e3.side,S2*Math.cos(e3.hipAngle),S2*Math.sin(e3.hipAngle));j2.applyQuaternion(Ta().slerp(t2,.19)).add(X(0,ua+sa,-.059)),n2.position.copy(j2).sub(X(0,-.068,0).applyQuaternion(n2.quaternion)),n2.position.multiplyScalar(b2).add(X(-.038*d2-.042*f2,.432*d2+.417*f2,-.279*d2-.218*f2));let re2=c2.map(e4=>e4.hip.position.clone().applyQuaternion(n2.quaternion)),ie2=r2.position.clone().applyQuaternion(n2.quaternion).add(i2.position.clone().applyQuaternion(O2)).add(a2.position.clone().applyQuaternion(ee2));for(let[t3,r3]of c2.entries()){let i3=t3===0?f2:d2;r3.shoulder.rotation.set(0,-r3.sign*(.12*h2+.15*e3.impact+.07*p2),r3.sign*(.085*g2+.1*i3-.045));let a3=re2[t3],o3=this.anchors[t3],s3=n2.position.clone().add(a3).sub(o3),c3=Math.sqrt(Math.max(0,(ya+va-.0025)**2-s3.x*s3.x-s3.z*s3.z));s3.y>c3&&(n2.position.y-=s3.y-c3)}let ae2=c2.map(e4=>e4.arm.position.clone().applyQuaternion(e4.shoulder.quaternion).add(e4.shoulder.position).applyQuaternion(te2).add(ie2));for(let[e4,t3]of[d2,f2].entries()){if(t3<.47)continue;let r3=n2.position.clone().add(ae2[e4]).sub(Ia(e4===1)),i3=ba+xa+this.palm[e4].length()-.031,a3=r3.y-Math.sqrt(Math.max(.03,i3*i3-r3.x*r3.x-r3.z*r3.z));a3>0&&(n2.position.y-=a3*Na((t3-.47)/.44))}this.reachError=this.legError=0;let oe2=0;for(let[t3,r3]of c2.entries()){let{hip:i3,knee:a3,foot:o3,arm:s3,elbow:c3,hand:l3,sign:y3}=r3,b3=re2[t3].add(n2.position),S3=this.bindings[t3].quaternion,C3=this.anchors[t3],w3=Da.clone().applyQuaternion(S3);w3.x+=y3*(.05+.3*p2+.11*h2+.1*e3.float+.05*g2),w3.x-=.075*m2;let T3=Pa(b3,C3,w3,va,ya),O3=Aa(a3.position,T3.clone().sub(b3)),ee3=Aa(o3.position,C3.clone().sub(T3));ja(i3,O3,n2.quaternion),ja(a3,ee3,O3),ja(o3,S3,ee3),this.legError=Math.max(this.legError,Math.abs(T3.distanceTo(C3)-ya)),r3.kneeCap.quaternion.identity().slerp(a3.quaternion,.5);let k3=Math.max(0,Math.atan2(T3.z-b3.z,b3.y-T3.y)),ne3=a3.quaternion.angleTo(Ta());r3.kneeCap.position.copy(a3.position).add(X(0,0,.021*Na(ne3/2.45))),r3.thighRoll.quaternion.identity().slerp(i3.quaternion.clone().invert(),.075);let A3=ae2[t3].add(n2.position),j3=t3===0?d2:f2,ie3=t3===0?f2:d2,M2=j3>.98,N2=M2?1:j3,P2=Fa(e3.idle?`dropin_idle`:`ride_idle`,x2*.47,t3);if(e3.idle)P2.lerp(X(y3*.197,-.462,.119+y3*.042),.79);else{let n3=Fa(_2>0?`carve_toe_hold`:`carve_heel_hold`,x2*.74,t3);P2.lerp(n3,Math.abs(_2));let r4=e3.handTrack[4+t3],i4=X(y3*(.215+.095*Math.abs(_2)+(y3>0?.072:0)+.069*e3.balance*y3),-.405*r4,.114+_2*(t3===0?-.11:.09)+y3*.11+Math.sin(x2*3.4+t3)*.033);if(P2.lerp(i4,.82),t3===1){let t4=Na(_2),n4=Na(-_2),r5=X(-.187-.188*n4,-.328-.077*t4+.294*n4,.255+.059*t4+.041*n4);r5.applyAxisAngle(Ea,-e3.roll*(1-e3.lift)),P2.lerp(r5,.9)}else P2.lerp(X(.29,-.396-.078*Na(-_2),.038+.065*_2),.65);P2.lerp(Fa(`tuck`,x2*.74,t3),h2*.79),P2.lerp(X(y3*.47,-.048+y3*Math.sin(x2*4.8)*.164,.135+.058*y3*Math.cos(x2*4.57)),g2);let a4=Fa(`air_neutral`,x2*.72,t3);a4.lerp(X(y3*.38,-.11+.09*y3,.24),.5);let o4=X(y3*.259,.027+.022*y3,-y3*.431*e3.facing+.04);if(v2>0){let n4=Na((e3.landingTrack[4+t3]-.06)/1.25);o4.lerp(X(y3*.216,-.465,.16-.105*y3*e3.facing),n4)}if(a4.lerp(o4,e3.reach),P2.lerp(a4,e3.lift),P2.lerp(X(y3*.16+.312,.124+y3*.052,.251),e3.nose*(1-p2)),P2.lerp(o4,v2),P2.lerp(X(y3*.19,-.294,.33),e3.float*(1-p2)*.86),P2.applyQuaternion(E2),e3.float>0){let t4=X(y3*.16+.12*e3.facing,.475+y3*.064,.31+y3*.025).sub(A3);P2.lerp(t4,e3.float*(1-p2)*.81)}P2.lerp(X(y3*.472,.185+y3*.075,.12),ie3)}let F2=e3.arms,I2=F2?F2.k*(1-p2)*(1-e3.load*(F2.k>.96?0:.66)):0;F2&&P2.lerp(X().fromArray(F2.p,6+t3*6),I2);let L2=Ia(t3===1),se2=L2.clone().sub(A3).normalize(),ce2=L2.clone().addScaledVector(se2,-this.palm[t3].length());P2.lerp(ce2.sub(A3),N2).clampLength(.122,ba+xa-.008);let R2=A3.clone().add(P2),le2=this.lastWrist[t3];if(!M2&&!e3.idle&&e3.dt>0&&le2.lengthSq()){let t4=R2.clone().sub(le2).multiplyScalar(1-Math.exp(-e3.dt*(23+69*N2)));R2.copy(le2).add(t4.clampLength(0,(3.92+3*N2)*e3.dt)),P2.copy(R2).sub(A3).clampLength(.122,ba+xa-.008),R2.copy(A3).add(P2)}le2.copy(R2);let ue2=X(y3*.53,-.83,-.76).applyQuaternion(E2).lerp(X(y3,.03,t3===0?-.94:.61),N2);F2&&ue2.normalize().lerp(X().fromArray(F2.p,9+t3*6),I2*.71);let de2=Pa(A3,R2,ue2,ba,xa),z2=te2.clone().multiply(r3.shoulder.quaternion),fe2=Aa(c3.position.clone().applyQuaternion(z2),de2.clone().sub(A3)).multiply(z2),pe2=Aa(l3.position.clone().applyQuaternion(fe2),R2.clone().sub(de2)).multiply(fe2);ja(s3,fe2,z2),ja(c3,pe2,fe2);let me2=this.palm[t3],he2=Aa(me2.clone().applyQuaternion(pe2),se2).multiply(pe2),ge2=Aa(me2.clone().applyQuaternion(pe2),P2.clone().normalize().add(X(0,-.46,.02))).multiply(pe2),_e2=pe2.clone().slerp(ge2,.85).slerp(he2,N2);ja(l3,_e2,pe2),M2&&(this.reachError=Math.max(this.reachError,Ma(R2,me2,_e2).distanceTo(L2))),r3.elbowCap.quaternion.identity().slerp(c3.quaternion,.51),r3.elbowCap.position.copy(c3.position).add(X(0,0,-.014*Na(c3.quaternion.angleTo(Ta())/2.3))),r3.armRoll.quaternion.identity().slerp(s3.quaternion.clone().invert(),.13),r3.cuff.quaternion.identity().slerp(l3.quaternion,.24),r3.fingers.rotation.x=.09+.32*N2,r3.tips.rotation.x=.11+.48*N2,r3.thumb.rotation.z=-y3*.13*N2;let ve2=Na((k3+D2-.71)/1.32);oe2+=ve2*.5,r3.hem.rotation.x=-.28*ve2,r3.sideHem.rotation.z=y3*.12*ve2;let ye2={hip_flex:ve2,knee_bend:Na((ne3-1)/1.43),shoulder_raise:Na((de2.y-A3.y+.14)/.35),elbow_bend:Na((c3.quaternion.angleTo(Ta())-1)/1.45)};for(let e4 of[u2.jacket,u2.trousers])for(let[t4,n3]of Object.entries(ye2)){let i4=e4.morphTargetDictionary?.[`cor_`+t4+`_`+r3.k];i4!==void 0&&(e4.morphTargetInfluences[i4]=n3)}}l2.hem_front.rotation.x=-oe2*.25,l2.collar.quaternion.identity().slerp(o2.quaternion,.38),l2.hood.rotation.x=.027*Math.sin(x2*8.7)+.14*e3.impact}},Ra=`modulepreload`,za=function(e3){return`/`+e3},Ba={},Va={},Ha=function(e3){return e3.pathname.endsWith(`.css`)},Ua=function(e3,t2,n2){if(t2 in e3)return e3[t2];let r2=n2();if(!r2){e3[t2]=void 0;return}let i2=r2.then(()=>{e3[t2]=void 0},n3=>{throw delete e3[t2],n3});return e3[t2]=i2,i2},Wa=function(e3,t2,n2){let r2=Promise.resolve();if(t2&&t2.length>0){let o2=function(e5){return Promise.all(e5.map(e6=>Promise.resolve(e6).then(e7=>({status:`fulfilled`,value:e7}),e7=>({status:`rejected`,reason:e7}))))},s2=function(e5){return import.meta.resolve?new URL(import.meta.resolve(e5)):new URL(e5,import.meta.url)};let e4,i3=document.querySelector(`meta[property=csp-nonce]`),a2=i3?.nonce||i3?.getAttribute(`nonce`);r2=o2(t2.map(t3=>{t3=za(t3,n2);let r3=s2(t3),i4=Ha(r3);return Ua(Ba,r3.href,()=>{if(e4===void 0){e4={all:new Set,styles:new Set};let t5=document.getElementsByTagName(`link`);for(let n4=t5.length-1;n4>=0;n4--){let r4=t5[n4];e4.all.add(r4.href),r4.rel===`stylesheet`&&e4.styles.add(r4.href)}}let t4=i4?e4.styles:e4.all,n3=i4?Va[r3.href]:void 0;if(!n3&&t4.has(r3.href))return;let o3=document.createElement(`link`);if(o3.rel=i4?`stylesheet`:Ra,i4||(o3.as=`script`),o3.crossOrigin=``,o3.href=r3.href,a2&&o3.setAttribute(`nonce`,a2),n3&&delete Va[r3.href],n3?.isConnected?n3.replaceWith(o3):document.head.appendChild(o3),i4)return new Promise((e5,t5)=>{let n4=i5=>{o3.removeEventListener(`load`,n4),o3.removeEventListener(`error`,n4),i5.type===`error`?(Va[r3.href]=o3,t5(Error(`Unable to preload CSS for ${r3}`))):e5(i5)};o3.addEventListener(`load`,n4),o3.addEventListener(`error`,n4)})})}).filter(e5=>e5!==void 0))}function i2(e4){let t3=new Event(`vite:preloadError`,{cancelable:true});if(t3.payload=e4,window.dispatchEvent(t3),!t3.defaultPrevented)throw e4}return r2.then(t3=>{for(let e4 of t3||[])e4.status===`rejected`&&i2(e4.reason);return e3().catch(i2)})},Ga=B,Ka=(e3=0,t2=0,n2=0)=>new Ga(e3,t2,n2);function qa(e3,t2,n2){let r2=document.createElement(`canvas`);r2.width=e3,r2.height=t2,n2(r2.getContext(`2d`));let i2=new Xe(r2);return i2.colorSpace=me,i2.anisotropy=4,i2}function Ja(e3,t2,n2,r2,i2,a2,o2,s2,c2=.03){let l2=new R(new De(1,22,14),new Te({color:t2,roughness:.59-c2*.6,metalness:c2}));return l2.scale.set(a2,o2,s2),l2.position.set(n2,r2,i2),l2.castShadow=true,e3.add(l2),l2}function Ya(){let e3=[],t2=[],n2=[];for(let r3=0;r3<=36;r3++){let i2=(r3/36-.5)*1.66,a2=Math.abs(i2),o2=a2<.65?da+Math.max(0,a2-.36)*.059:.151*Math.sqrt(Math.max(.001,1-((a2-.65)/.18)**2)),s2=ca+.11*(Math.max(0,a2-.584)/.246)**2;for(let[n3,r4]of[[o2,s2],[-o2,s2],[-o2,s2-.015],[o2,s2-.015]]){e3.push(i2,r4,n3);let o3=37*Math.sqrt(Math.max(.006,1-(Math.max(0,a2-.66)/.17)**2)),s3=692-i2*399,c2=515+.052*(s3-345),l2=n3>0?o3:s3>470&&s3<590?-12:-o3;t2.push(...Wi(c2+l2,s3))}if(r3<36)for(let e4=0;e4<4;e4++){let t3=4*r3+e4,i3=4*r3+(e4+1)%4;n2.push(t3,t3+4,i3,i3,t3+4,i3+4)}}let r2=new ve;return r2.setAttribute(`position`,new Ie(e3,3)),r2.setAttribute(`uv`,new Ie(t2,2)),r2.setIndex(n2),r2.computeVertexNormals(),new R(r2,new Te({map:Ui,side:2,roughness:.73,emissive:263430}))}var Xa=Ka(0,1),Za=class{root=new d;frame=new d;board=Ya();rider;lastError=0;maxError=0;handError=null;posture=new ra;heldGrab=``;custom;links=[];constructor(e3=1127831,t2=false){this.rider=new La(e3);let{group:n2}=this.rider.rig;this.root.add(this.frame),this.board.name=`Rigid deck`,this.board.castShadow=true,this.frame.add(this.board,n2),this.board.add(...this.rider.bindings);for(let e4 of this.rider.bindings){let t3=new R(new Ve(.136,.134,.018),new Te({color:2368551}));t3.position.set(0,.08,-.139),t3.rotation.x=-.24,e4.add(t3);for(let t4 of[0,1])Ja(e4,2500656,0,.048+t4*.041,.08-t4*.066,.08,.026,.034).rotation.x=.3}t2&&this.root.traverse(e4=>{e4 instanceof R&&(e4.material.transparent=true,e4.material.opacity=.47,e4.material.depthWrite=false,e4.castShadow=false)})}async useGLB(e3){let{GLTFLoader:t2}=await Wa(async()=>{let{GLTFLoader:e4}=await import("./GLTFLoader-Ljqv40U_.js");return{GLTFLoader:e4}},__vite__mapDeps([0,1])),n2=(await new t2().loadAsync(e3)).scene,r2=this.rider.rig.mesh.skeleton.bones.map(e4=>{let t3=n2.getObjectByName(e4.name);if(!(t3 instanceof pe))throw Error(`Missing `+e4.name);return{from:e4,to:t3}});this.custom&&this.frame.remove(this.custom),this.custom=n2,this.links=r2,this.frame.add(n2),this.rider.rig.group.visible=false}update(e3,t2=false){let{frame:n2,board:r2,rider:i2}=this,a2=this.posture.calculate(e3,t2),o2=t2?1.39:e3.yaw-e3.spin-e3.switch,s2=new Ce().setFromAxisAngle(Xa,Math.PI/2-o2),c2=e3.pitch,u2=e3.bank,d2=new Ce().setFromAxisAngle(Xa,Math.PI/2-e3.yaw),f2=d2.clone().multiply(new Ce().setFromEuler(new l(-u2,0,c2,`ZYX`))).multiply(d2.clone().invert().multiply(s2)),p2=f2.clone(),m2=p2.clone().invert().multiply(s2),h2=a2.roll;if(e3.air){let t3=new Ce().setFromEuler(new l(0,-.18*a2.method,.17*a2.method-.09*a2.indy));f2.slerp(s2,.88*a2.float),f2.multiply(t3);let n3=a2.big?-.302*a2.float*Math.abs(Math.sin(e3.spin)):0;f2.multiply(new Ce().setFromAxisAngle(Ka(0,0,1),a2.nose*(a2.big?.48:.59)*a2.facing+n3)),m2.copy(f2).invert().multiply(s2)}f2.multiply(new Ce().setFromAxisAngle(Ka(1),h2)),n2.quaternion.copy(f2),i2.pose(a2,m2),this.heldGrab=a2.method>.98?`method`:a2.indy>.98?`indy`:``;let g2=0;if(!e3.air){let e4=Ka(0,1,0).applyQuaternion(p2);g2=(da*Math.abs(Ka(0,0,1).applyQuaternion(f2).dot(e4))-.003)/Math.max(.4,e4.y)}this.root.position.set(e3.x,e3.y+g2+.191*a2.nose+.14*a2.method+.08*a2.indy+.096*a2.float,-e3.s);for(let{from:e4,to:t3}of this.links)t3.position.copy(e4.position),t3.quaternion.copy(e4.quaternion);this.root.updateMatrixWorld(true);for(let[e4,t3]of i2.rig.limbs.entries()){let n3=t3.foot.getWorldPosition(Ka()),a3=r2.localToWorld(i2.anchors[e4].clone());this.lastError=n3.distanceTo(a3)*1e3,this.maxError=Math.max(this.maxError,this.lastError)}if(this.handError=null,this.heldGrab){let e4=this.heldGrab===`indy`,t3=+!!e4,n3=i2.rig.limbs[t3].hand.localToWorld(i2.palm[t3].clone());this.handError=n3.distanceTo(r2.localToWorld(Ia(e4)))*1e3}}},Qa=H;function $a(e3,t2){let n2=t2.weather===`storm`,r2=t2.time===`night`,i2=t2.time===`dusk`,a2=t2.shape===`dunes`,[o2,s2,c2,l2,u2,d2,f2]=(n2?[`#365472`,`#7088a3`,`#c8d9e7`,`#edf4ff`,`#a3bace`,`#63819e`,`#e7f1f9`]:r2?[`#090e2c`,`#18285d`,`#617899`,`#c9f9ff`,`#59658e`,`#27345c`,`#9cbcf3`]:i2?[`#344969`,`#7995b3`,`#ffd7ab`,`#fffbed`,`#c7b7ad`,`#424d63`,`#fff1d7`]:a2||t2.time===`sunrise`?[`#3c8cab`,`#8ed6da`,`#ffddac`,`#fffada`,`#f4d4bc`,`#957d8a`,`#fff2dc`]:[`#084ea5`,`#47aaf3`,`#caeeff`,`#ffffff`,`#bbd9ec`,`#56799e`,`#faf9ff`]).map(e4=>new Qa(e4));e3.fog=new Pe(u2,n2?12:8,n2?122:152),e3.background=c2;let p2=new R(new De(2900,50,32),new ye({side:1,depthWrite:false,uniforms:{high:{value:o2},mid:{value:s2},low:{value:c2},sun:{value:l2},storm:{value:+!!n2},night:{value:+!!r2}},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;uniform vec3 high,mid,low,sun;uniform float storm,night;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.531,82.42)))*15671.35);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    void main(){
      vec3 ray=normalize(d);
      float y=ray.y;
      vec3 col=mix(low,mid,smoothstep(-.065,.214,y));
      col=mix(col,high,smoothstep(.12,.49,y));
      vec2 st=ray.xz/(max(y,0.)+.12)*vec2(2.1,3.6);
      float mist=noise(st)*.44+noise(st*2.1)*.25+noise(st*4.5)*.16+noise(st*9.)*.08+noise(st*18.)*.043+noise(st*36.)*.027;
      float cloud=smoothstep(.397,.721,mist)*smoothstep(-.012,.087,y);
      vec3 tint=mix(mix(low,mid,.34),mix(high,mid,.62),smoothstep(.492,.749,mist));
      col=mix(col,tint,cloud*.77);
      float ds=distance(ray,normalize(vec3(.145,.061,-1.)));
      col=mix(col,sun,min(1.,(.59*exp(-4.*ds)+.71*exp(-ds*19.))*(1.-storm)));
      col=mix(col,sun,(1.-smoothstep(.012,.014,ds))*(1.-storm));
      col+=vec3(1.,.61,.28)*(.65*exp(-ds*27.)+.14*exp(-ds*4.))*(1.-storm);
      if(night>.5)col+=smoothstep(.998,.9999,hash(floor(ray.xy*530.)))*smoothstep(.06,.35,y)*.62;
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`}));p2.renderOrder=-100,e3.add(p2);let m2=Ci(t2.seed+897+Math.round(t2.phase*1741));for(let t3=0;t3<3;t3++){let n3=new ve,r3=[],i3=[],o3=m2()*Math.PI*2,s3=[665,1190,1820][t3];for(let e4=0;e4<=508;e4++){let n4=e4/508*2*Math.PI,c4=1-Math.abs(Math.sin(6*n4+o3))**.72,l3=1-Math.abs(Math.sin(18*n4-o3*.91))**.72,u3=.019*Math.sin(n4*44+o3)+.015*Math.sin(88*n4)+.008*m2(),d3=(.045+.146*c4+.063*l3+u3)*(a2?.65:1),f3=(1-Math.abs(Math.cos(n4)))**1.2,p3=s3*(1+.065*Math.sin(n4*5+o3)+.019*Math.sin(n4*29));for(let a3=0;a3<=20;a3++){let c5=a3/20,l4=1-c5,u4=n4+l4*.03*Math.sin(23*n4+c5*5+o3),h3=p3*(.23+.77*c5)+l4*m2()*s3*.038,g3=h3*Math.sin(u4),_3=-(h3+550)*Math.cos(u4)-510,v3=-450+t3*111+f3*260+s3*(d3*(1-.58*l4)-l4*.59-l4*l4*.315+Math.sin(48*u4-l4*5)*.009+m2()*.008);if(r3.push(g3,v3,_3),e4&&a3){let t4=e4*21+a3;i3.push(t4,t4-20-1,t4-1,t4-1,t4-20-1,t4-20-2)}}}n3.setAttribute(`position`,new Ie(r3,3)),n3.setIndex(i3),n3.computeVertexNormals();let c3=new ye({side:2,uniforms:{light:{value:f2},rock:{value:d2},mist:{value:u2},level:{value:t3}},vertexShader:`varying vec3 pt,n;void main(){pt=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 pt,n;uniform vec3 light,rock,mist;uniform float level;
        float h(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
        float f(vec2 uv){vec2 i=floor(uv),t=fract(uv);t=t*t*(3.-2.*t);
          return mix(mix(h(i),h(i+vec2(1.,0.)),t.x),mix(h(i+vec2(0.,1.)),h(i+1.),t.x),t.y);}
        void main(){
          vec3 N=normalize(n)*sign(n.y);
          vec2 uv=vec2(pt.x+pt.z*.18-pt.y*.35,pt.y*.52+pt.z*.44)*.045;
          float noise=f(uv)*.42+f(uv*2.24)*.28+f(uv*5.2)*.2+f(uv*10.)*.1;
          float snow=smoothstep(.42,.70,N.y+(noise-.5)*.96);
          float k=clamp(dot(N,normalize(vec3(-.72,.34,-.66)))*.87+.23,0.,1.);
          vec3 base=mix(rock*.68,rock*1.44,snow);
          vec3 col=mix(base,light,k*(.15+snow*.85))*(.78+noise*.38);
          float dist=length(pt-cameraPosition);
          float fog=clamp(.07+level*.135+smoothstep(300.,1700.,dist)*.22+.62*smoothstep(0.,460.,cameraPosition.y-pt.y),0.,.98);
          col=mix(col,mist,fog);
          vec3 dir=normalize(pt-cameraPosition);
          col+=vec3(1.,.654,.314)*.44*exp(-length(dir-normalize(vec3(.145,.061,-1.)))*6.);
          gl_FragColor=vec4(col,1.);
          #include <colorspace_fragment>
        }`});e3.add(new R(n3,c3))}let h2=new ae(16772576,r2?.21:.48);h2.position.set(20,9,40),e3.add(h2);let g2=new S(r2?8895487:i2?12111340:12968191,i2?11906220:10331326,r2?1.38:n2?1.74:1.64),_2=new ae(r2?10735359:i2?16767656:n2?15727359:16773077,r2?1.15:n2?1.24:2.82);_2.castShadow=true,_2.shadow.mapSize.set(2048,2048),Object.assign(_2.shadow.camera,{left:-29,right:29,top:29,bottom:-29,near:1,far:182}),_2.shadow.normalBias=.032,_2.shadow.bias=-14e-5,_2.shadow.radius=2.7,e3.add(g2,_2,_2.target);let v2=n2?4500:t2.weather===`flurries`?1150:0,y2=new ve,b2=new Float32Array(v2*3);for(let e4=0;e4<b2.length;e4++)b2[e4]=(m2()-.5)*42;y2.setAttribute(`position`,new Ge(b2,3));let x2=new Qe(y2,new ye({uniforms:{time:{value:0},wind:{value:n2?5:.62}},vertexShader:`uniform float time; uniform float wind;varying float alpha;
      void main(){vec3 p=position+vec3(time*wind,-time*(2.+.36*wind),time*.24);
        p=mod(p-cameraPosition+21.,42.)-21.;
        vec4 cam=viewMatrix*vec4(cameraPosition+p,1.);
        gl_Position=projectionMatrix*cam;
        gl_PointSize=clamp((1.+wind*.12)*26./max(1.,-cam.z),1.,7.);
        alpha=smoothstep(0.,2.,-cam.z)*(1.-smoothstep(11.,21.,-cam.z))*.72;
      }`,fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(1.,1.,1.,alpha*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));}`,transparent:true,depthWrite:false}));return v2&&e3.add(x2),x2.frustumCulled=false,(e4,t3)=>{p2.position.copy(e4.position);let n3=_2.target.position.copy(e4.position);n3.z-=13,n3.y-=8,_2.position.copy(n3).add(new B(13,20,-70)),x2.material.uniforms.time.value=t3}}var eo=(e3,t2,n2)=>[e3,t2,n2],to=class{p=[];uv=[];c=[];idx=[];quad(e3,t2,n2,r2,i2,a2=[0,0,1,1]){let o2=this.p.length/3;this.p.push(...e3,...t2,...n2,...r2),this.idx.push(o2,o2+1,o2+2,o2+1,o2+3,o2+2);let s2=new H(i2).toArray();this.c.push(...s2,...s2,...s2,...s2),this.uv.push(a2[0],a2[1],a2[2],a2[1],a2[0],a2[3],a2[2],a2[3])}box(e3,t2,n2,r2,i2,a2,o2){let s2=(o3,s3,c2)=>eo(e3+o3*r2/2,t2+s3*i2/2,n2+c2*a2/2);for(let e4 of[-1,1])this.quad(s2(-e4,-1,e4),s2(e4,-1,e4),s2(-e4,1,e4),s2(e4,1,e4),o2),this.quad(s2(e4,-1,e4),s2(e4,-1,-e4),s2(e4,1,e4),s2(e4,1,-e4),o2),this.quad(s2(-1,e4,e4),s2(1,e4,e4),s2(-1,e4,-e4),s2(1,e4,-e4),o2)}geometry(){let e3=new ve;return e3.setAttribute(`position`,new Ie(this.p,3)),e3.setIndex(this.idx),e3.setAttribute(`color`,new Ie(this.c,3)),e3.setAttribute(`uv`,new Ie(this.uv,2)),e3.computeVertexNormals(),e3}add(e3,t2,n2=true){if(!this.p.length)return;let r2=new R(this.geometry(),t2);r2.receiveShadow=true,r2.castShadow=n2,e3.add(r2)}};function no(e3=false){let t2=new to,n2=Ci(250412),r2=e3?8:17,i2=e3?5:9;for(let a3=0;a3<r2;a3++){let o3=(a3+.22)/r2,s2=.291+o3*.714,c2=a3*2.542;for(let r3=0;r3<i2;r3++){let a4=c2+r3/i2*6.283+(n2()-.5)*.38,l2=(1-o3)*(.237+n2()*.053)+.016,u2=s2+n2()*.029,d2=.35+.18*n2(),f2=o3>.84?3:Math.floor(n2()*3),p2=(t3,n3)=>{let r4=l2*t3,i3=l2*(e3?.55:.392)*n3*(.62+Math.min(t3*1.5,.38));return[r4*Math.cos(a4)-i3*Math.sin(a4),u2-r4*d2*(.76+t3*.37)+Math.abs(i3)*.095,r4*Math.sin(a4)+i3*Math.cos(a4)]},m2=1-f2/4-2e-4,h2=m2-.2496,g2=n2()>.5?16448255:14805493,_2=e3?1:2;for(let e4=0;e4<_2;e4++){let n3=e4/_2,r4=(e4+1)/_2;t2.quad(p2(n3,1),p2(r4,1),p2(n3,-1),p2(r4,-1),g2,[n3,m2,r4,h2])}}}let a2=t2.geometry(),o2=a2.attributes.normal;for(let e4=0;e4<o2.count;e4++){let t3=a2.attributes.position.getY(e4);o2.setXYZ(e4,o2.getX(e4)*.4,.65+t3*.35,o2.getZ(e4)*.44)}return a2}var ro=e3=>{let t2=new ze().load(e3);return t2.anisotropy=4,t2.colorSpace=me,t2},io=new Map;function ao(e3){let n2=io.get(e3);if(n2){let e4=new Xe(n2);return e4.anisotropy=4,e4.colorSpace=me,e4.wrapS=e4.wrapT=t,e4}let r2=Ci(81),i2=qa(512,512,t2=>{if(t2.fillStyle=e3===`wood`?`#925438`:e3===`snow`?`#f8faff`:`#666575`,t2.fillRect(0,0,512,512),e3===`wood`)for(let e4=0;e4<512;e4+=32)t2.fillStyle=`#2e1a24`,t2.fillRect(0,e4,512,4),t2.fillStyle=`#d58c55`,t2.fillRect(0,e4+4,512,2);let n3=t2.getImageData(0,0,512,512),i3=n3.data,a2=e3===`wood`,o2=e3===`snow`;for(let e4=0;e4<42e3;e4++){let e5=r2()*(o2?.054:.22),t3=r2()>.48,n4=r2()*512|0,s2=r2()*512|0,c2=a2?r2()*45:o2?1+r2()*3:r2()*14;for(let r3=n4;r3<Math.min(512,n4+c2);r3++){let n5=(s2*512+r3)*4;for(let r4=0;r4<3;r4++)i3[n5+r4]+=(t3?255-i3[n5+r4]:(r4===0||r4===1?83:115)-i3[n5+r4])*e5}}t2.putImageData(n3,0,0),io.set(e3,t2.canvas)});return i2.wrapS=i2.wrapT=t,i2}function oo(e3,t2=false){let n2=qa(1024,192,n3=>{n3.fillStyle=t2?`#1a1c36`:`#d4ff29`,n3.fillRect(0,0,1024,192),n3.fillStyle=t2?`#d4ff29`:`#141929`,n3.textAlign=`center`,n3.font=`italic 1000 141px Arial`,n3.fillText(e3,512,149,720);for(let e4 of[0,900])for(let t3=0;t3<3;t3++)for(let r2=0;r2<5;r2++)(t3+r2)%2==0&&n3.fillRect(e4+t3*42,r2*40,42,40)});return new se({map:n2,side:2})}var so=13171749,co=1581635,lo=class{scene=new Ke;hill;lights;chunks=[];trees=no();farTrees=no(true);needles=new e({map:ro(`/game-library/freeride/spruce.webp`),alphaTest:.29,vertexColors:true,side:2});trunk=new $e(.003,.023,1,8).translate(0,.439,0);trunkMaterial=new e({color:4075560});solid=new e({vertexColors:true,side:2});bark=new e({vertexColors:true,map:ao(`wood`),side:2});stone=new e({vertexColors:true,map:ao(`rock`),side:2});snow=new e({vertexColors:true,map:ao(`snow`),side:2});start=oo(`DROP IN`);finish=oo(`FINISH`,true);jump=oo(`AIR   ↗`);additions=[];clock=0;built=0;stream=0;materialSource=`Procedural`;constructor(e3){this.hill=e3,this.lights=$a(this.scene,e3.m);let n2=this.stone.map,r2=n2.image;if(!r2.dataset.detail){let e4=new Image;e4.onload=()=>{if(r2.dataset.detail)return;let t2=r2.getContext(`2d`);t2.globalAlpha=.94,t2.drawImage(e4,0,0,512,512),t2.globalAlpha=1,r2.dataset.detail=`yes`,n2.needsUpdate=true},e4.src=`/game-library/freeride/granite.webp`}let i2=ro(`/game-library/freeride/bark.jpg`);i2.wrapT=i2.wrapS=t,this.trunkMaterial.map=i2,this.trunkMaterial.color.setHex(9930627);let a2=ro(`/game-library/freeride/snow-grain.webp`);a2.colorSpace=``,a2.wrapS=a2.wrapT=t,this.snow.normalMap=a2,this.snow.normalScale.set(.095,.095),this.needles.emissive.setHex(1908774),this.needles.onBeforeCompile=e4=>{e4.vertexShader=`varying float eyeDist;
`+e4.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
eyeDist=length(mvPosition.xyz);`),e4.fragmentShader=`varying float eyeDist;
`+e4.fragmentShader,e4.fragmentShader=e4.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float l=dot(diffuseColor.rgb,vec3(.25,.55,.2));
        if(eyeDist<3.7&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(1.86,3.7,eyeDist))discard;
        diffuseColor.rgb=mix(vec3(.014,.026,.016),vec3(.93,.96,1.),smoothstep(.048,.44,l));
      `)},this.snow.onBeforeCompile=e4=>{e4.vertexShader=`varying vec3 world;
`+e4.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
world=position;`),e4.fragmentShader=`varying vec3 world;
`+e4.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        float drifts=sin(world.z*.51+world.x*.92+sin(world.z*.26)+sin(world.x*.45)*2.)*.5+.5;
        float fine=sin(world.x*16.+sin(world.z*.26)*2.+sin(world.x*.63))*.5+.5;
        diffuseColor.rgb *= 1.-.038*drifts-.009*fine*(1.-smoothstep(5.,23.,distance(cameraPosition,world)));
      `)},this.more(70)}more(e3){let t2=this.hill.limits;for(;this.built<e3&&this.built<t2;){let e4=this.built===0?-80:this.built,n2=Math.min(this.built+96,t2),r2=new d;this.scene.add(r2);let i2=this.hill.features.filter(t3=>t3.s>=e4&&t3.s<n2);this.terrain(r2,e4,n2);let a2=this.objects(r2,i2);this.chunks.push({s:e4,end:n2,group:r2,trees:a2}),this.built=n2}}terrain(e3,t2,n2){let r2=this.hill,i2=[],a2=[],o2=[],s2=[],c2=new H;for(let e4=t2;e4<=n2;e4+=2)for(let t3=-96;t3<=96;t3+=2){let l3=i2.length/3,u3=r2.base(t3,e4);i2.push(t3,u3,-e4),a2.push(t3*.29,e4*.29);let d2=Math.sin(t3*.16+e4*.09+r2.m.phase)*.5+.5;c2.setHex(r2.m.shape===`dunes`?16773085:16251135).multiplyScalar(.91+.08*d2),o2.push(...c2.toArray()),t3<96&&e4<n2&&s2.push(l3,l3+1,l3+97,l3+1,l3+97+1,l3+97)}let l2=new ve;l2.setAttribute(`position`,new Ie(i2,3)),l2.setAttribute(`uv`,new Ie(a2,2)),l2.setAttribute(`color`,new Ie(o2,3)),l2.setIndex(s2),l2.computeVertexNormals();let u2=new R(l2,this.snow);u2.receiveShadow=true,e3.add(u2)}objects(e3,t2){let n2=this.hill,r2=t2.filter(e4=>e4.kind===`tree`),i2=[];if(r2.length){let t3=new A(this.trees,this.needles,r2.length),a3=new A(this.trunk,this.trunkMaterial,r2.length),o3=new he;r2.forEach((e4,r3)=>{o3.position.set(e4.x,n2.base(e4.x,e4.s)-.06,-e4.s),o3.rotation.y=r3*1.38,o3.scale.set(.94*e4.h,e4.h,.94*e4.h),o3.updateMatrix(),t3.setMatrixAt(r3,o3.matrix),a3.setMatrixAt(r3,o3.matrix),t3.setColorAt(r3,new H().setScalar(.75+.24*Math.abs(Math.sin(e4.id*42))))}),a3.castShadow=a3.receiveShadow=true,t3.castShadow=t3.receiveShadow=true,e3.add(t3,a3),i2.push(t3)}let a2=new to,o2=new to,s2=new to,c2=new to,l2=new to;for(let r3 of t2){let D2=function(e4,t4,a3=0){let o3=E2+t4*d2/w2,s3=T2+e4*u2/C2+(r3.skew||0)*(o3-i3);if(y2){let n3=e4/C2*2-1,r4=t4/w2*2-1;s3-=.142*u2*n3*r4*r4,o3-=.142*d2*r4*n3*n3}return[s3,n2.surface(r3,s3,o3)+a3+(_2||v2||y2?0:.012),-o3]},O2=function(e4,t4){let i4=D2(e4,t4);return i4[1]=_2?i4[1]-(g2?.72:.19):n2.base(i4[0],-i4[2])-.25,(y2||p2===`drop`)&&(i4[0]+=(i4[0]-r3.x)*.165+.18*Math.sin(e4*6+t4),i4[2]+=(i4[2]+r3.s)*.066+.12*Math.cos(t4*8+e4)),i4};let{x:t3,s:i3,w:u2,l:d2,h:f2,kind:p2}=r3,m2=-i3,h2=n2.base(t3,i3);if(p2===`tree`)continue;if(p2===`sign`){a2.box(t3,h2+1.16,m2,.16,2.48,.16,co),l2.quad([t3-1.5,h2+2.13,m2],[t3+1.5,h2+2.13,m2],[t3-1.5,h2+3,m2],[t3+1.5,h2+3,m2],16777215);continue}if(p2===`gate`||p2===`flag`){let r4=p2===`flag`,o3=new to;for(let e4 of[-1,1]){let n3=t3+e4*u2/2;a2.box(n3,h2+f2/2-.27,m2,.22,f2+1.25,.22,co),a2.box(n3,h2+.79,m2,.57,2.46,.56,r4?so:16733223),a2.box(n3,h2+1.7,m2,.6,.17,.59,co),a2.box(n3,h2+f2+.32,m2,.27,.3,.27,so);for(let t4=0;t4<5;t4++){let i4=n3+e4*t4*.34,o4=i4+e4*.34,s4=h2+f2+.3-t4*.058,c3=s4-.055;a2.quad([i4,s4-.93+t4*.1,m2+.2*Math.sin(t4)],[o4,c3-.83+t4*.1,m2+.2*Math.sin(t4+1)],[i4,s4,m2+.2*Math.sin(t4)],[o4,c3,m2+.2*Math.sin(t4+1)],r4?16730389:so)}}let s3=r4?2:1.14;if(o3.quad([t3-u2/2,h2+f2-s3,m2],[t3+u2/2,h2+f2-s3,m2],[t3-u2/2,h2+f2,m2],[t3+u2/2,h2+f2,m2],16777215),o3.add(e3,r4?this.finish:this.start),r4)for(let e4=-10;e4<10;e4++)for(let r5=0;r5<2;r5++){let o4=(e5,r6)=>[t3+e5,n2.base(t3+e5,i3+r6)+.033,m2-r6];a2.quad(o4(e4,r5),o4(e4+1,r5),o4(e4,r5+1),o4(e4+1,r5+1),(e4+r5)%2==0?co:16777215)}continue}let g2=p2===`log`,_2=p2===`rail`||p2===`box`||g2,v2=p2===`cabin`,y2=p2===`rock`;if(g2){let e4=(e5,a3)=>{let o3=a3/16*Math.PI*2,s3=i3-d2/2+d2*e5/16,c3=t3+(r3.skew||0)*(s3-i3),l3=u2*.52*(.97+.025*Math.sin(a3*6.86+e5));return[c3+Math.sin(o3)*l3,n2.surface(r3,c3,s3)-.44+Math.cos(o3)*l3,-s3]};for(let t4=0;t4<16;t4++)for(let n3=0;n3<16;n3++){let r4=n3<3||n3>=13;(r4?o2:s2).quad(e4(t4,n3),e4(t4+1,n3),e4(t4,n3+1),e4(t4+1,n3+1),r4?16775935:7366519,[t4*.3,n3/8,(t4+1)*.3,(n3+1)/8])}for(let t4 of[0,16])for(let n3=0;n3<16;n3++){let r4=e4(t4,0);r4[1]-=.44,s2.quad(r4,e4(t4,n3),r4,e4(t4,n3+1),11180152)}continue}let b2=n2.m.shape!==`park`&&r3.id<1e5,x2=g2?o2:_2?a2:o2,S2=v2||g2?s2:y2||p2===`drop`?c2:a2,C2=_2?1:v2?2:y2?10:Math.ceil(u2/.72),w2=y2?6:v2?1:_2?8:Math.ceil(d2/.65),T2=t3-u2/2,E2=i3-d2/2;if(p2===`drop`&&i3<150&&n2.m.prompt.includes(`backcountry`)){let e4=(e5,t4)=>{let n3=D2(e5,w2),r4=O2(e5,w2),i4=Math.sin(e5*19.3+t4*3.1)+.4*Math.cos(e5*3.12-t4*4);return n3[0]+=t4*.095*i4,n3[1]+=(r4[1]-n3[1])*t4,n3[2]-=(.11+.07*i4)*Math.sin(t4*Math.PI)+.24*t4,n3};for(let t4=0;t4<C2;t4++)for(let n3=0;n3<5;n3++){let r4=n3/5,i4=(n3+1)/5,a3=n3===0?16185855:new H().setScalar(.62+.28*Math.sin(t4*7+n3*.68)).getHex();(n3===0?o2:c2).quad(e4(t4,r4),e4(t4+1,r4),e4(t4,i4),e4(t4+1,i4),a3,[t4*.21,r4,(t4+1)*.21,i4])}}for(let e4=0;e4<C2;e4++){for(let t4=0;t4<w2;t4++){let n3=g2?16054527:_2?15223841:p2===`pipe`&&(e4===0||e4===C2-1)?2530275:16777215;x2.quad(D2(e4,t4),D2(e4+1,t4),D2(e4,t4+1),D2(e4+1,t4+1),n3,[e4*.32,t4*.32,(e4+1)*.32,(t4+1)*.32])}for(let n3 of[0,w2])if(S2.quad(O2(e4,n3),O2(e4+1,n3),D2(e4,n3),D2(e4+1,n3),v2||y2||g2?16776954:_2?co:11385803,[e4*.31,0,(e4+1)*.31,1]),v2)for(let e5 of[-3.4,-1.6,1.6,3.4])a2.box(t3+e5,h2+1.93+(n3===0?1:-1),m2+(n3===0?5:-5),1.26,1.46,.18,co),a2.box(t3+e5,h2+1.93+(n3===0?1:-1),m2+(n3===0?5:-5),1.04,1.24,.2,16758080);b2||p2!==`kicker`&&p2!==`drop`||a2.quad(D2(e4,w2-1,.038),D2(e4+1,w2-1,.038),D2(e4,w2,.038),D2(e4+1,w2,.038),e4%2==0?1137900:4108015)}for(let e4 of[0,C2])for(let n3=0;n3<w2;n3++){if(S2.quad(O2(e4,n3),O2(e4,n3+1),D2(e4,n3),D2(e4,n3+1),v2||y2||g2?16776954:_2?co:11652328,[n3*.29,0,(n3+1)*.29,1]),_2&&!g2&&n3%2==1){let r4=D2(e4,n3);a2.box(t3,r4[1]-.56,r4[2],.16,1.04,.17,co)}if(!b2&&p2===`kicker`&&n3%3!=0){let t4=e4===0?1:C2-1;a2.quad(D2(e4,n3,.027),D2(t4,n3,.027),D2(e4,n3+1,.027),D2(t4,n3+1,.027),3712729)}}v2&&a2.box(t3-2.6,h2+4.75,m2+2,.9,3,1.18,3549490)}return a2.add(e3,this.solid),s2.add(e3,this.bark),c2.add(e3,this.stone),o2.add(e3,this.snow),l2.add(e3,this.jump),i2}added(e3){let t2=new d;this.objects(t2,e3),this.scene.add(t2),this.additions.push({obj:t2,at:this.clock})}animate(e3,t2,n2){this.clock+=n2,this.lights(e3,this.clock),this.stream=Math.min(1,this.stream+n2/2.05),this.more(96+this.stream*(this.hill.limits-96));for(let e4 of this.chunks){let n3=e4.s-t2;e4.group.visible=n3<242&&e4.end>t2-222&&e4.s<96+this.stream*(this.hill.limits-96);for(let r2 of e4.trees)r2.geometry=n3>38||e4.end<t2-16?this.farTrees:this.trees,r2.castShadow=n3<52&&e4.end>t2-40;e4.group.position.y=e4.s<=0?0:-24*(1-J((96+this.stream*(this.hill.limits-96)-e4.s)/68,0,1))**2}for(let e4 of this.additions)e4.obj.position.y=-8*(1-J((this.clock-e4.at)/.42,0,1))**2}async materials(e3){try{let{prompt:n2,seed:r2}=this.hill.m,i2=await fetch(`/materials`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({prompt:n2,seed:r2}),signal:AbortSignal.timeout(27e3)});if(i2.status!==200)return;let a2=await createImageBitmap(await i2.blob()),o2=a2.width/2,s2=(e4,t2,n3=1)=>qa(512,512,r3=>{r3.fillStyle=`white`,r3.fillRect(0,0,512,512),r3.globalAlpha=n3,r3.drawImage(a2,e4*o2,t2*o2,o2,o2,0,0,512,512)}),c2=s2(0,0,.28);c2.wrapS=c2.wrapT=t,this.snow.map?.dispose(),this.snow.map=c2;let l2=(e4,t2)=>{let n3=e4.onBeforeCompile.bind(e4),r3=e4.customProgramCacheKey();e4.customProgramCacheKey=()=>r3+`_atlas`,e4.onBeforeCompile=(e5,r4)=>{n3(e5,r4),e5.uniforms.detail={value:t2},e5.fragmentShader=`uniform sampler2D detail;
`+e5.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 diffuseColor.rgb*=texture2D(detail,fract(vMapUv*7.)).rgb;`)},e4.needsUpdate=true};l2(e3.board.material,s2(1,0,.24)),l2(e3.rider.rig.mesh.material,s2(0,1,.095)),this.jump.map.image.getContext(`2d`).drawImage(a2,o2,o2,o2,o2,0,0,180,192),this.jump.map.needsUpdate=true,a2.close(),this.materialSource=`fal · FLUX`}catch{}}dispose(){this.scene.traverse(e3=>{e3 instanceof R||e3 instanceof Qe?(e3.geometry.dispose(),e3.material.map!==Ui&&e3.material.map?.dispose(),e3.material.normalMap?.dispose(),e3.material.dispose(),e3 instanceof A&&e3.dispose(),e3 instanceof Se&&e3.skeleton.dispose()):e3 instanceof ae&&e3.shadow.dispose()}),this.trees.dispose(),this.farTrees.dispose()}},uo=B,fo=class{camera=new qe(55,innerWidth/innerHeight,.043,4400);mode=`chase`;orbit=0;zoom=1;elevation=0;pan=0;pitch=.34;boom=new uo;initialized=false;constructor(e3){e3.onpointerdown=t2=>e3.setPointerCapture(t2.pointerId),e3.onpointermove=t2=>{e3.hasPointerCapture(t2.pointerId)&&(this.orbit-=t2.movementX*.007,this.elevation=J(this.elevation+t2.movementY*.006,-.56,1.04))},e3.onwheel=e4=>this.zoom=J(this.zoom+e4.deltaY*.001,.5,3.6),e3.ondblclick=()=>this.reset()}reset(){this.mode=`chase`,this.orbit=this.pan=this.elevation=0,this.zoom=1,this.initialized=false}update(e3,t2,n2,r2){let i2=this.camera,a2=e3.hill,o2=e3.x,s2=e3.y,c2=-e3.s,l2=innerWidth/innerHeight,u2=new uo(o2,s2+.83,c2);this.pan+=(e3.yaw*.71-this.pan)*(1-Math.exp(-r2*4.15)),this.pitch+=(-e3.pitch-this.pitch)*(1-Math.exp(-r2*3)),i2.clearViewOffset(),i2.aspect=l2,t2.root.visible=true;let d2=this.mode===`film`,f2=this.orbit;if(n2)i2.fov=l2>1.07?42:67,i2.position.set(-.68,1.76,3.5),i2.position.applyAxisAngle(new uo(0,1,0),f2),i2.position.y+=this.elevation,i2.lookAt(0,1.018,0),i2.setViewOffset(innerWidth,innerHeight,-innerWidth*(l2>1.07?.204:0),innerHeight*(l2>1.07?-.012:.215),innerWidth,innerHeight);else if(this.mode===`eyes`){t2.root.visible=false,i2.fov=81;let n3=t2.rider.rig.head.getWorldPosition(new uo);i2.position.copy(n3),i2.position.y=Math.max(e3.y+1.05,n3.y+.13);let r3=f2+e3.yaw-e3.spin;i2.lookAt(i2.position.x+Math.sin(r3),i2.position.y-this.pitch-.08+this.elevation,i2.position.z-Math.cos(r3))}else if(this.mode===`detail`&&e3.grab){i2.fov=37;let n3=e3.grab===`indy`;i2.position.copy(t2.frame.localToWorld(new uo(n3?-.4:.4,.64,n3?1.76:-1.76))),i2.lookAt(t2.frame.localToWorld(new uo(0,.36,0)))}else{let n3=this.mode===`end`,p2=J((e3.y-a2.height(o2,e3.s))*.35,0,1),m2=this.pan+f2+.28+.21*Math.sin(.5*e3.time)-e3.edge*.36,h2=(4.46+Math.min(1,e3.speed*.05)*.32+p2*.91)*this.zoom,g2=1.25+Math.min(.51,e3.speed*.03),_2=.128,v2=0;i2.fov=J(49+e3.speed*.44,49,63);let y2=d2?Xi(e3):void 0;if(y2){let[e4,n4,r3]=y2;m2=e4+f2,h2=r3*this.zoom,i2.fov=45,_2=y2[5],v2=-y2[4],u2.copy(t2.root.position),u2.y+=.76,l2<1.5&&(i2.fov+=Math.min(26,(1.5-l2)*26),v2*=.68)}else if(d2){let n4=a2.m.treeDensity>1300,r3=e3.s,o3;if(n4){let n5=(e3.time+1.94)%25;o3=n5<9?.115+.085*Math.sin(e3.time*.73):n5<19?-2.83+.12*Math.sin(e3.time*.94):-.76*Math.cos(e3.time*.44),h2=((n5<9?3.56:3.29)+Math.sin(e3.time*.62)*.22)*this.zoom,n5>=9&&n5<19&&(h2=(4.61-1.29*x.smoothstep(n5,9,11.9)+.21*Math.sin(1.23*n5))*this.zoom,o3+=.13*t2.posture.wrists.x),v2=(n5<9?.15:-.103)*t2.posture.wrists.x-.01}else{let t3=r3%220;o3=t3<28?1.78-.94*Math.cos(t3/25):t3<70?1.38-.92*(t3-28)/42:t3<119?2.66-(t3-70)*.031:t3<176?2.76:1.32*Math.sin(e3.time*.42),h2=(t3>123&&t3<177?7.46:4.14+.48*Math.sin(e3.time)+p2*.91)*this.zoom}if(m2=(n4?.22:.54)*this.pan+f2+(n4?o3:-o3),g2=(n4?o3<-2?1.27:.81:1.12)+.14*Math.cos(.95*e3.time)-p2*.74,_2=n4?-.014:.022,u2.y=s2+.8-.19*p2,i2.fov=46.6+p2*6.5,!n4&&a2.m.prompt.includes(`backcountry`)){if(r3<62){let e4=x.smoothstep(r3,31,48),t3=x.smoothstep(r3,49.6,54);m2=-1.03+.63*e4-3.72*t3+f2,h2=(3.53-.11*e4+1.27*t3)*this.zoom,g2=.93+.05*Math.cos(r3*.22)-.51*p2,u2.y=s2+.73-.12*p2,_2=.015,i2.fov=44.6}else if(r3<114){let e4=x.smoothstep(r3,62,95);m2=2.16-.44*e4+f2,h2=(4.62-1.18*e4)*this.zoom,g2=1.38-1.14*e4,u2.y=s2+.76}else if(r3>=133&&r3<209){let e4=x.smoothstep(r3,137,153);m2=-1.34-1.5*e4+f2,h2=(5.1+.14*e4-2.08*x.smoothstep(r3,164,190))*this.zoom,g2=1.06+.59*e4+.97*x.smoothstep(r3,164,177)-.94*x.smoothstep(r3,182,199),r3>190&&(h2+=this.zoom*2.73*x.smoothstep(r3,190,204)),_2=.008,u2.y=s2+.75-.1*p2}}}n3&&(m2=Math.PI-.2,h2=6.45,i2.fov=41,g2=1.26-p2*1.4,_2=.056);let b2=J(Math.atan(a2.grade)+this.elevation,-.56,1.22),S2=h2*Math.cos(b2)*Math.cos(m2),C2=new uo(-Math.sin(m2)*h2*Math.cos(b2),g2+Math.sin(b2)*h2*Math.cos(m2)-p2*.92,S2);if(y2){let e4=J(y2[1]+this.elevation,-1.22,1.22);C2.set(-Math.sin(m2)*h2*Math.cos(e4),u2.y-s2+Math.sin(e4)*h2,Math.cos(m2)*h2*Math.cos(e4)),this.boom.copy(C2)}else!this.initialized||this.boom.distanceTo(C2)>5.3?this.boom.copy(C2):this.boom.lerp(C2,1-Math.exp(-r2*(d2?9:7)));this.initialized=true,i2.position.copy(this.boom).add(new uo(o2,s2,c2));let w2=1;for(let e4=1;e4<=12;e4++){let t3=e4/12,n4=u2.clone().lerp(i2.position,t3),r3=a2.height(n4.x,-n4.z)+.26;if(n4.y<r3&&(i2.position.y+=(r3-n4.y)/t3),!(e4<4))for(let e5 of a2.near(-n4.z)){if(e5.kind!==`tree`||Math.abs(e5.s+n4.z)>1.55||Math.abs(e5.x-n4.x)>1.55)continue;let r4=n4.y-a2.base(e5.x,e5.s);if(r4>e5.h)continue;let i3=r4>e5.h*.16?1.32:.48;Math.hypot(e5.s+n4.z,e5.x-n4.x)<i3&&(w2=Math.min(w2,Math.max(.44,t3-.15)))}}w2<1&&i2.position.lerp(u2,1-w2),i2.lookAt(u2),y2&&i2.rotateZ(y2[3]),i2.setViewOffset(innerWidth,innerHeight,innerWidth*v2,-innerHeight*_2,innerWidth,innerHeight)}i2.position.y=Math.max(i2.position.y,a2.height(i2.position.x,-i2.position.z)+.26),i2.updateProjectionMatrix()}},po=class{count=1200;xyz=new Float32Array(this.count*3).fill(-3e3);vel=new Float32Array(this.count*3);life=new Float32Array(this.count);ttl=new Float32Array(this.count);alpha=new Float32Array(this.count);size=new Float32Array(this.count);cursor=0;tick=0;points;trail=new ve;path=new Float32Array(4320);prev;offset=0;constructor(e3){let t2=new ve;t2.setAttribute(`position`,new Ge(this.xyz,3)),t2.setAttribute(`a`,new Ge(this.alpha,1)),t2.setAttribute(`size`,new Ge(this.size,1));let n2=Ci(539),r2=qa(128,128,e4=>{for(let t3=0;t3<280;t3++){let t4=n2()*6.283,r3=n2()**.66*49,i3=64+r3*Math.cos(t4),a3=64+r3*Math.sin(t4),o2=n2()*16+4,s2=e4.createRadialGradient(i3,a3,0,i3,a3,o2);s2.addColorStop(0,`rgba(255,255,255,`+.36*(1-r3/49)+`)`),s2.addColorStop(1,`rgba(255,255,255,0)`),e4.fillStyle=s2,e4.fillRect(i3-o2,a3-o2,o2*2,o2*2)}});this.points=new Qe(t2,new ye({transparent:true,depthWrite:false,uniforms:{mist:{value:r2}},vertexShader:`attribute float a,size; varying float o,grain;void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
        o=a*smoothstep(.55,1.7,-p.z);grain=step(size,14.);
        gl_PointSize=clamp(size/max(1.,-p.z),1.,268.);
      }`,fragmentShader:`uniform sampler2D mist;varying float o,grain;
        void main(){
          float d=distance(gl_PointCoord,vec2(.5));
          float p=mix(texture2D(mist,gl_PointCoord).a,1.-smoothstep(.11,.46,d),grain);
          gl_FragColor=vec4(.824,.86,.929,o*p);
        }`})),this.points.frustumCulled=false,this.points.renderOrder=3,e3.add(this.points),this.trail.setAttribute(`position`,new Ge(this.path,3));let i2=[];for(let e4=0;e4<720;e4++)i2.push(0,0,1,0);this.trail.setAttribute(`uv`,new Ie(i2,2));let a2=new R(this.trail,new ye({transparent:true,side:2,depthWrite:false,vertexShader:`varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float u;void main(){
       float s=abs(u-.5);
       gl_FragColor=vec4(mix(vec3(.34,.42,.56),vec3(.97,.96,1.),smoothstep(.2,.35,s)),(1.-smoothstep(.32,.5,s))*.19);
      }`}));a2.frustumCulled=false,e3.add(a2)}update(e3,t2){let n2=Math.max(e3.spray,e3.impact,e3.air?0:Math.min(.45,e3.speed*.014)),r2=Math.sign(e3.edge)||1,i2=Math.sin(e3.yaw),a2=Math.cos(e3.yaw),o2=e3.x-.645*i2,s2=-e3.s+.645*a2;for(let c3=0;c3<Math.floor(t2*(e3.air||e3.grinding?0:n2*1240));c3++){let t3=this.cursor++%this.count,c4=t3*3;this.xyz[c4]=o2+Math.random()*.22-.11,this.xyz[c4+1]=e3.y+.084-e3.pitch*.66,this.xyz[c4+2]=s2;let l3=Math.random()>.31;this.vel[c4]=(Math.random()-.5)*1.16-(e3.impact>.27?Math.random()*2-1:r2)*n2*(1.3+Math.random()*3)+i2*e3.speed*.37,this.vel[c4+1]=Math.random()*(1.2+n2*3.7),this.vel[c4+2]=Math.random()*1.4-.7-e3.speed*a2*.31,this.life[t3]=this.ttl[t3]=.32+Math.random()*.55,this.size[t3]=l3?(186+Math.random()*240)*(.55+.6*n2):4+Math.random()*8}for(let e4=0;e4<this.count;e4++){let n3=e4*3;if(this.life[e4]-=t2,this.life[e4]<=0){this.alpha[e4]=0;continue}let r3=this.size[e4]>14;this.alpha[e4]=this.life[e4]/this.ttl[e4]*(r3?.117:.76),r3&&(this.size[e4]+=t2*618),this.vel[n3+1]-=(r3?7.2:9.81)*t2;for(let e5=0;e5<3;e5++)this.xyz[n3+e5]+=this.vel[n3+e5]*t2}let c2=this.points.geometry.attributes;if(c2.position.needsUpdate=c2.a.needsUpdate=c2.size.needsUpdate=true,e3.air||e3.grinding){this.prev=void 0;return}let l2=new B(o2,e3.y,s2);if(this.prev&&this.prev.distanceTo(l2)<.13)return;let u2=this.offset,d2=this.prev,f2=.127+n2*.057;for(let t3=0;t3<2;t3++){let n3=2*t3-1,r3=o2+n3*a2*f2,c3=s2+n3*i2*f2;this.path.set([r3,e3.hill.height(r3,-c3)+.024,c3],u2*6+t3*3)}let p2=u2*2,m2=this.trail.index?.array||new Uint16Array(4320);d2&&u2>0&&d2.distanceTo(l2)<1.4?m2.set([p2-2,p2-1,p2,p2-1,p2+1,p2],u2*6):m2.fill(0,u2*6,u2*6+6),u2<719&&m2.fill(0,u2*6+6,u2*6+12),this.trail.index||this.trail.setIndex(new Ge(m2,1)),this.trail.index.needsUpdate=true,this.trail.attributes.position.needsUpdate=true,this.offset=(u2+1)%720,this.prev=l2}};function mo(e3){let{x:t2,s:n2,y:r2,yaw:i2,pitch:a2,bank:o2,spin:s2,speed:c2,edge:l2,load:u2,tuck:d2,air:f2,fall:p2,impact:m2,grab:h2,time:g2,flight:_2,vs:v2,vy:y2,grinding:b2,brake:x2}=e3;return{x:t2,s:n2,y:r2,yaw:i2,pitch:a2,bank:o2,spin:s2,speed:c2,edge:l2,load:u2,tuck:d2,air:f2,fall:p2,impact:m2,grab:h2,time:g2,flight:_2,vs:v2,vy:y2,grinding:b2,brake:x2,switch:e3.switch}}var ho=class{socket;code=``;id=0;last=0;peers=new Map;onWelcome=()=>{};addition=()=>{};message=()=>{};connect(e3){this.leave();let t2=this.socket=new WebSocket((location.protocol===`https:`?`wss://`:`ws://`)+location.host+`/ride-room`);t2.onopen=()=>t2.send(JSON.stringify(e3)),t2.onmessage=e4=>{if(this.socket!==t2)return;let n2=JSON.parse(e4.data);switch(n2.type){case`welcome`:this.code=n2.code,this.id=n2.id;for(let e5 of n2.peers)e5.id!==this.id&&this.peers.set(e5.id,`time`in e5?e5:null);this.onWelcome(n2.m);break;case`pose`:this.peers.set(n2.id,n2.pose);break;case`joined`:this.peers.set(n2.id,null),this.message(`Rider `+n2.id+` joined`);break;case`left`:this.peers.delete(n2.id);break;case`add`:this.addition(n2.event);break;case`error`:this.message(n2.error),this.code||this.leave()}},t2.onclose=()=>{t2===this.socket&&(this.message(this.code?`Room closed. Riding solo.`:`Local host unavailable`),this.leave())}}send(e3){this.socket?.send(JSON.stringify({type:`add`,words:e3}))}update(e3){!this.code||!this.socket||this.socket.readyState!==1||performance.now()-this.last<43||(this.last=performance.now(),this.socket.send(JSON.stringify({type:`pose`,pose:mo(e3)})))}leave(){this.socket?.close(),this.socket=void 0,this.peers.clear(),this.code=``,this.id=0}},go={group:`<circle cx="9" cy="8" r="3.4"/><path d="M2 20v-2c0-5 14-5 14 0v2M16 5a3.25 3.25 0 0 1 0 6.5M18.5 14q4 .7 3.5 5"/>`,keyboard:`<rect x="1.4" y="5" width="21" height="14" rx="3"/><path d="M5 9h.2m3.2 0h.2m3.2 0h.2m3.2 0h.2m3.2 0h.2M5 12h.2m3.2 0h.2m3.2 0h.2m3.2 0h.2m3.2 0h.2M8 15h8"/>`,sound:`<path d="M3 9v6h4l5 4V5L7 9zM16 9q3 3 0 6M19 6q6 6 0 12"/>`,mute:`<path d="M3 9v6h4l5 4V5L7 9zM16 9l6 6m0-6-6 6"/>`,shuffle:`<path d="M3 6h3c5 0 6 12 11 12h4m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3"/>`,trees:`<path d="m8 3-5 8h2l-4 7h14l-4-7h2zM8 18v3m6-13 3-5 5 8h-3l4 7h-5m-1 0v3"/>`,peak:`<path d="M1 19 9 5l4 7 3-5 7 12ZM6 11l3 2 3-2"/>`,pipe:`<path d="M2 5c0 18 20 18 20 0m-20 0h4c0 12 12 12 12 0h4M12 19v2"/>`,sun:`<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>`,dice:`<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-12 12 12)"/><path stroke-width="3" d="M7 9h.1M12 12h.1M17 15h.1"/>`,arrow:`<path stroke-width="2.5" d="M3 12h17m-7-7 7 7-7 7"/>`,play:`<path d="M5 3v18l15-9z" fill="currentColor"/>`,code:`<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16"/>`,orbit:`<path d="M7 17a10 5 0 1 1 10 0m-2-3-3 4 4 2M12 4v7"/>`,flag:`<path d="M4 22V4c5-5 11 4 17 0v11c-6 4-11-5-17 0"/><path d="M5 5h4v4H5zm5 4h4v4h-4zm5-2h4v4h-4z" fill="currentColor" stroke="none"/>`,pause:`<path stroke-width="4" d="M8 5v14m8-14v14"/>`},Z=e3=>document.getElementById(e3),_o=e3=>Z(e3),vo=(e3,t2)=>{Z(e3).textContent!==t2&&(Z(e3).textContent=t2)};function yo(e3){return`<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">`+go[e3]+`</svg>`}document.querySelectorAll(`[data-icon]`).forEach(e3=>e3.innerHTML=yo(e3.dataset.icon));var bo=e3=>String(Math.floor(e3/60)).padStart(2,`0`)+`:`+(e3%60).toFixed(2).padStart(5,`0`),xo=0;function So(e3){vo(`notice`,e3),clearTimeout(xo),xo=window.setTimeout(()=>vo(`notice`,``),2400)}var Co=class{enabled=true;ctx;amp;filter;init(){if(!this.enabled)return;if(this.ctx){this.ctx.resume();return}let e3=this.ctx=new AudioContext,t2=e3.createBuffer(1,e3.sampleRate*3,e3.sampleRate),n2=t2.getChannelData(0);for(let e4=0;e4<n2.length;e4++)n2[e4]=Math.random()*2-1;let r2=e3.createBufferSource();r2.buffer=t2,r2.loop=true,this.amp=e3.createGain(),this.amp.gain.value=0,this.filter=e3.createBiquadFilter(),r2.connect(this.filter).connect(this.amp).connect(e3.destination),r2.start()}update(e3,t2,n2){if(!this.ctx||!this.amp||!this.filter)return;let r2=this.ctx.currentTime;this.filter.frequency.setTargetAtTime(n2?295:475+t2*2850+e3*26,r2,.09),this.amp.gain.setTargetAtTime(this.enabled&&e3>0?.007*e3+.15*t2:0,r2,.07)}chime(e3=640){if(!this.ctx||!this.enabled)return;let t2=this.ctx.currentTime,n2=this.ctx.createOscillator(),r2=this.ctx.createGain();n2.frequency.value=e3,n2.connect(r2).connect(this.ctx.destination),r2.gain.value=.052,r2.gain.exponentialRampToValueAtTime(1e-4,t2+.32),n2.start(),n2.stop(t2+.36)}},wo=Z(`game`),To=wo.getContext(`webgl2`,{antialias:true,alpha:false,powerPreference:`high-performance`});if(!To)throw vo(`loading`,`WebGL2 is required. Enable hardware acceleration and reload.`),Error(`WebGL2 unavailable`);var Eo=new vi({canvas:wo,context:To,antialias:true});Eo.shadowMap.enabled=true,Eo.shadowMap.type=1;function Do(){Eo.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(225e4/(innerWidth*innerHeight)))),Eo.setSize(innerWidth,innerHeight,false)}Do(),window.addEventListener(`resize`,Do);var Oo=new Hi,ko=new fo(wo),Ao=new ho,jo=new Co,Mo=new Set,No=new Map,Po=_o(`prompt`),Fo=_o(`seed`),Io=_o(`extra`),Lo=new URLSearchParams(location.search);Po.value=Lo.get(`prompt`)||yi[J(Number(Lo.get(`mountain`)??4)||0,0,4)],Fo.value=String(Number(Lo.get(`seed`)||27419)>>>0);var Ro,Q,$,zo,Bo,Vo,Ho,Uo,Wo=`lobby`,Go=false,Ko=``,qo=``,Jo=0,Yo=performance.now(),Xo=0,Zo=0,Qo=0,$o=0,es=0,ts=0,ns=0,rs=0,is=``,as=false,os=0,ss=[];function cs(){let e3=Q.m;qo=Si(JSON.stringify(e3)),vo(`details`,e3.steepness+`°  ·  `+e3.snow+`  ·  `+e3.time),vo(`mode`,Ao.code?`ROOM  `+Ao.code:`SOLO`),document.querySelectorAll(`[data-option]`).forEach(t2=>t2.classList.toggle(`selected`,yi[+t2.dataset.option]===e3.prompt)),Z(`drawer`).hidden||gs(true)}function ls(e3,t2){if(!t2.valid)throw Error(`Unrideable terrain`);Ro&&Ro.dispose(),Q=e3,Uo=t2,Ro=new lo(Q),Bo=new Za,Vo=new Za(1756364,true),Ro.scene.add(Bo.root,Vo.root),Ho=new po(Ro.scene),No.clear(),$=new Ri(Q),zo=new Ri(Q,0),cs()}function us(e3=false){if(clearTimeout(rs),Ao.code)return;let t2=xi(Po.value)||yi[0],n2=Number(Fo.value)>>>0;if(!e3&&Q&&t2===Q.m.prompt&&n2===Q.m.seed)return;let r2=Mi(t2,n2);ls(r2.hill,r2.validation)}function ds(){vo(`words`,Po.value.trim().split(/\s+/).filter(Boolean).length+` / 12`),Fo.style.width=Math.max(Fo.value.length,5)*8.55+6+`px`}function fs(){Po.value.trim().split(/\s+/).length>12&&(Po.value=xi(Po.value),So(`Up to 12 words`)),Fo.value=Fo.value.replace(/\D/g,``),ds(),clearTimeout(rs),rs=window.setTimeout(()=>{Wo===`lobby`&&us()},275)}Z(`more`).onclick=()=>{Z(`presets`).hidden=!Z(`presets`).hidden,vo(`more`,Z(`presets`).hidden?`+3`:`−`)},yi.slice(0,3).includes(Po.value)&&Z(`more`).click(),Po.oninput=Fo.oninput=fs,Fo.onblur=()=>{Fo.value=String(Number(Fo.value)>>>0),ds()},Z(`dice`).onclick=()=>{Fo.value=String(1e4+Math.floor(Math.random()*9e4)),fs(),us()},Z(`shuffle`).onclick=()=>{let e3=[`moonlit frozen pine bowl`,`powder sunrise over cliff drops`,`japanese village with rails in a blizzard`,`soft desert dunes under the stars`,`gentle forest at sunset`,`wide alpine park at noon`];Po.value=e3.filter(e4=>e4!==Po.value)[Math.floor(Math.random()*(e3.includes(Po.value)?5:6))],fs(),us()},document.querySelectorAll(`[data-option]`).forEach(e3=>e3.onclick=()=>{Po.value=yi[+e3.dataset.option],fs(),us()});function ps(e3=``){Ko=e3,Mo.clear(),Z(`shade`).hidden=!e3;for(let t2 of[`controls`,`rooms`,`paused`,`finish`])Z(t2).hidden=t2!==e3;Z(`close`).hidden=e3===`finish`}function ms(e3=false,t2=false){t2||us(),clearTimeout(rs),Mo.clear(),!t2&&Ro.stream>.09&&!Ao.code&&(Ro.stream=0),Wo=`ride`,Go=e3,ps(),Z(`lobby`).hidden=true,Z(`hud`).hidden=false,Z(`crowd`).hidden=true,$=new Ri(Q),zo=new Ri(Q,0),Bo.maxError=0,$.guided=e3,zo.guided=true,Ho.trail.index?.array.fill(0),Ho.prev=void 0,Ho.life.fill(0),!e3&&!Ao.code&&($.x=-1.75,$.y=Q.height($.x,0),$.align()),Jo=os=0,ko.reset(),Lo.get(`film`)===`1`&&(ko.mode=`film`),Yo=Qo=performance.now(),Zo=0,ss.length=0,jo.init(),jo.chime(),Ro.materials(Bo),es||=performance.now(),vo(`guide`,Go?`BOT  /  VALIDATED LINE`:``),vo(`notice`,``)}function hs(){Ao.leave(),Wo=`lobby`,Go=false,ps(),ko.reset(),Z(`hud`).hidden=true,Z(`lobby`).hidden=false,Z(`crowd`).hidden=true,$=new Ri(Q),Jo=0,cs(),us(true)}Z(`entry`).onsubmit=e3=>{e3.preventDefault(),ms()},Z(`bot`).onclick=()=>ms(true),Z(`again`).onclick=()=>ms(Go,true),Z(`change`).onclick=()=>{hs(),Po.focus(),Po.select()},Z(`remix`).onclick=()=>{ms(false,true),_s()},Z(`help`).onclick=()=>ps(`controls`),Z(`tips`).onclick=()=>ps(`controls`),Z(`room`).onclick=()=>ps(`rooms`),Z(`host`).onclick=()=>{us(),Ao.connect({type:`host`,prompt:Q.m.prompt,seed:Q.m.seed})},Z(`join`).onsubmit=e3=>{e3.preventDefault(),Ao.connect({type:`join`,code:_o(`code`).value.toUpperCase()})},Z(`close`).onclick=Z(`back`).onclick=()=>ps(Wo===`ride`&&Ko!==`paused`?`paused`:``),Z(`pause`).onclick=()=>ps(`paused`),Z(`resume`).onclick=()=>ps(),Z(`exit`).onclick=hs,Z(`sound`).onclick=()=>{jo.enabled=!jo.enabled,jo.init(),Z(`sound`).innerHTML=yo(jo.enabled?`sound`:`mute`),jo.chime()};function gs(e3=!!Z(`drawer`).hidden){Z(`drawer`).hidden=!e3,e3&&(Z(`drawer`).querySelector(`pre`).textContent=JSON.stringify(Q.m,null,2))}Z(`dev`).onclick=Z(`json`).onclick=()=>gs(true),Z(`hide`).onclick=()=>gs(false),Z(`download`).onclick=()=>{let e3=document.createElement(`a`);e3.href=URL.createObjectURL(new Blob([JSON.stringify(Q.m,null,2)],{type:`application/json`})),e3.download=`snowfal-`+Q.m.seed+`.json`,e3.click(),setTimeout(()=>URL.revokeObjectURL(e3.href),500)};function _s(){Wo!==`ride`||Ko||(Mo.clear(),Z(`crowd`).hidden=false,Io.value=``,Io.focus())}Z(`crowdbtn`).onclick=_s;function vs(e3){if(!Ro.additions.some(t3=>t3.obj.name===String(e3.seq))&&e3.seq===Q.m.additions.length+1&&(Q.m.additions.push(e3),Q.reindex()),Uo=Q.validate(),!Uo.valid)throw Error(Uo.reason);Ro.added(e3.features),Ro.additions.at(-1).obj.name=String(e3.seq);let t2=Math.round(e3.position.s-$.s),n2=e3.position.x-$.x;So(e3.features[0].kind.toUpperCase()+`   ·   `+Math.abs(t2)+` m `+(t2>0?`ahead`:`behind`)+(Math.abs(n2)>2?`   `+(n2>0?`→`:`←`):``)),cs()}Z(`crowd`).onsubmit=e3=>{e3.preventDefault();try{if(Io.value.trim().split(/\s+/).length<2||Io.value.trim().split(/\s+/).length>4)throw Error(`Use 2 to 4 words`);Ao.code?Ao.send(Io.value):vs(Ni(Q,Io.value,$,[zo])),Io.blur(),Z(`crowd`).hidden=true}catch(e4){So(e4.message)}},Ao.onWelcome=e3=>{let t2=new ji(e3);Po.value=e3.prompt,Fo.value=String(e3.seed),ds(),ls(t2,t2.validate()),ms(false,true),So(`Room `+Ao.code+`  ·  `+(Ao.id===1?`Hosting`:`Joined`))},Ao.addition=vs,Ao.message=So;function ys(e3){Ao.code&&Ao.update($);for(let[e4,t2]of No)Ao.peers.has(e4)||(Ro.scene.remove(t2.actor.root),No.delete(e4));for(let[t2,n2]of Ao.peers){if(!n2)continue;let r2=No.get(t2);r2||(r2={actor:new Za([15942774,2409096,7431935,16762402][t2%4]),r:Object.assign(new Ri(Q),n2)},No.set(t2,r2),Ro.scene.add(r2.actor.root));for(let t3 of[`x`,`s`,`y`,`pitch`,`bank`,`yaw`,`speed`,`spin`,`switch`,`edge`,`tuck`,`load`,`fall`,`impact`,`time`])r2.r[t3]+=(n2[t3]-r2.r[t3])*(1-Math.exp(-e3*22));r2.r.flight=n2.flight,r2.r.vs=n2.vs,r2.r.vy=n2.vy,r2.r.grinding=n2.grinding,r2.r.brake=n2.brake,r2.r.air=n2.air,r2.r.grab=n2.grab,r2.actor.update(r2.r),r2.actor.root.visible=Math.abs(r2.r.s-$.s)<200}}function bs(e3){if(e3===`Escape`){if(ko.mode===`film`&&!Ko&&Z(`crowd`).hidden){ko.reset();return}if(!Z(`drawer`).hidden){gs(false);return}if(!Z(`crowd`).hidden){Z(`crowd`).hidden=true,Io.blur();return}if(Ko===`finish`)return;ps(Ko?``:Wo===`ride`?`paused`:``)}else e3===`KeyM`&&Z(`sound`).click(),e3===`KeyK`&&gs(),Ko||Wo!==`ride`||(e3===`KeyC`&&(ko.mode=ko.mode===`film`?`chase`:`film`,ko.mode!==`film`&&ko.reset()),e3===`KeyF`&&(ko.mode=ko.mode===`eyes`?`chase`:`eyes`),e3===`KeyJ`&&(ko.mode=ko.mode===`end`?`chase`:`end`),e3===`KeyR`&&($.reset(),ko.reset(),Mo.clear()),e3===`KeyT`&&_s())}Z(`film`).onclick=()=>bs(`KeyC`),wo.addEventListener(`click`,()=>{ko.mode===`film`&&ko.reset()}),window.addEventListener(`keydown`,e3=>{e3.target instanceof HTMLInputElement&&e3.code!==`Escape`||e3.repeat||(([`Space`,`ArrowLeft`,`ArrowRight`,`ArrowDown`,`ArrowUp`,`KeyT`].includes(e3.code)||e3.code===`Escape`)&&e3.preventDefault(),e3.code===`Enter`&&Wo===`lobby`&&!Ko?(e3.preventDefault(),ms()):(Mo.add(e3.code),bs(e3.code)))}),window.addEventListener(`keyup`,e3=>Mo.delete(e3.code)),window.addEventListener(`blur`,()=>Mo.clear()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Wo===`ride`&&!Ko&&!as&&!Ao.code&&ps(`paused`)}),document.querySelectorAll(`[data-key]`).forEach(e3=>{e3.onpointerdown=t2=>{e3.setPointerCapture(t2.pointerId),Mo.add(e3.dataset.key)},e3.onlostpointercapture=()=>Mo.delete(e3.dataset.key)});var xs=(...e3)=>e3.some(e4=>Mo.has(e4));function Ss(){return{turn:+xs(`KeyD`,`ArrowRight`)-xs(`KeyA`,`ArrowLeft`),tuck:xs(`KeyW`,`ArrowUp`),brake:xs(`KeyS`,`ArrowDown`),pop:xs(`Space`),grab:xs(`KeyE`),indy:xs(`ShiftLeft`,`ShiftRight`)}}function Cs(){let e3=performance.now();Wo=`finish`,Z(`crowd`).hidden=true,Io.blur();let t2=wo.toDataURL(`image/png`);Z(`frame`).src=t2,Z(`photo`).href=t2,vo(`finlabel`,Go?`Bot  /  validated line`:`Flag reached`),Z(`totals`).innerHTML=[[`Time`,bo($.time)],[`Score`,$.score+` pts`],[`Best trick`,$.best||`—`],[`Falls`,$.falls]].map(([e4,t3])=>`<div><small>`+e4+`</small>`+t3+`</div>`).join(``),ps(`finish`),Z(`hud`).hidden=true,jo.chime(940),requestAnimationFrame(()=>{ns=performance.now()-e3})}function ws(){let e3=Q.m;vo(`time`,bo($.time)),vo(`score`,$.score.toLocaleString(`en-US`)+` PTS`),vo(`flag`,+$.done+`/1`),vo(`method`,`Method `+Math.min(1,$.methods)+`/1`),vo(`spin`,`360° `+Math.min(1,$.spins)+`/1`),Z(`method`).classList.toggle(`checked`,$.methods>0),Z(`spin`).classList.toggle(`checked`,$.spins>0);let t2=$.air?Math.hypot($.vx,$.vs,$.vy):$.speed;vo(`km`,String(Math.round(t2*3.6))),Z(`speed`).querySelector(`.meter div`).style.width=Math.min(100,t2*4)+`%`,Z(`charge`).hidden=$.load<=0,Z(`charge`).firstElementChild.setAttribute(`style`,`width:`+$.load*100+`%`),vo(`roomtag`,Ao.code?Ao.code+`  ·  `+(Ao.peers.size+1)+` RIDERS`:``),Z(`stream`).style.width=(Ro.stream>=1?0:Ro.stream*100)+`%`;let n2=Math.max(0,e3.finish.s-$.s),r2=e3.finish.x-$.x;Z(`marker`).style.left=J(50+Math.atan2(r2,n2+12)*32-ko.pan*30,10,90)+`%`,Z(`marker`).querySelector(`span`).textContent=(Math.abs(r2)>8?r2>0?`→ `:`← `:``)+Math.ceil(Math.hypot(r2,n2))+` m`;let i2=$.air?[$.grab,Math.abs($.spin)>.26?Math.round(Math.abs($.spin)*180/Math.PI)+`°`:``].join(` `).trim():``,a2=i2||($.time<$.until?$.message:``),o2=i2?$.flight.toFixed(2)+` s air`:$.detail;if(is!==a2+o2&&(is=a2+o2,vo(`result`,a2),a2)){let e4=document.createElement(`small`);e4.textContent=o2,Z(`result`).appendChild(e4)}$.landings.length>os&&(jo.chime($.fall?120:495),os=$.landings.length)}function Ts(e3){let t2=Wo===`ride`&&!Ko;if(t2)for(Jo+=e3;Jo+1e-8>=.008333333333333333&&!$.done;)$.step(Go?Vi($):Ss()),!Go&&!Ao.code&&zo.step(Vi(zo)),Jo-=Pi;if(Wo!==`finish`){let n3=ko.mode===`film`&&Wo===`ride`&&!Ko;Z(`hud`).classList.toggle(`clean`,n3),Bo.update($,Wo===`lobby`),Vo.root.visible=!n3&&Wo===`ride`&&!Go&&!Ao.code&&Math.abs($.s-zo.s)<118&&Math.hypot($.x-zo.x,$.s-zo.s)>1.12,Vo.root.visible&&Vo.update(zo),ys(e3),ko.update($,Bo,Wo===`lobby`,e3),Ro.animate(ko.camera,$.s,e3),t2&&Ho.update($,e3),Oo.draw(Eo,Ro.scene,ko.camera,Wo===`lobby`?0:$.speed,Q.m.time===`dusk`||Q.m.time===`sunrise`),Wo===`ride`&&ws(),Xo||(Xo=performance.now(),Z(`loading`).hidden=true,Z(`lobby`).hidden=false),t2&&!ts&&(ts=performance.now()),$.done&&Cs()}jo.update(t2?$.speed:0,t2?$.spray+$.impact:0,$.air);let n2=performance.now(),r2=Eo.info.render;Zo++,n2-Qo>=1e3&&($o=+(1e3*Zo/(n2-Qo)).toFixed(1),t2&&ss.push({time:$.time,fps:$o,calls:r2.calls,triangles:r2.triangles}),Zo=0,Qo=n2),Z(`drawer`).hidden||vo(`stats`,[`Seed `+Q.m.seed+`  ·  FNV-1a `+qo,$o+` fps   `+r2.calls+` calls   `+r2.triangles.toLocaleString(`en-US`)+` triangles`,`WebGL2   `+wo.width+` × `+wo.height,`Line `+(Uo.valid?`valid`:`failed`)+`   `+Uo.samples+` samples`,`Slope `+Uo.minSlope.toFixed(1)+`° to `+Uo.maxSlope.toFixed(1)+`°   `+(Q.m.groomed?`Groomed spine`:`Natural`),`Boot max `+Bo.maxError.toFixed(5)+` mm   Hand `+(Bo.handError===null?`—`:Bo.handError.toFixed(5)+` mm`),`Materials   `+Ro.materialSource,`Build `+Math.round(Ro.stream*100)+`%   Crowd events `+Q.m.additions.length].join(`
`))}ds(),us(),Eo.setAnimationLoop(e3=>{let t2=J((e3-Yo)/1e3,0,.2);Yo=e3,as||Ts(t2)}),Lo.has(`qa`)&&Object.assign(window,{game:{get state(){return{r:$,bot:zo,h:Q,hero:Bo,w:Ro,camera:ko,renderer:Eo,validation:Uo,ready:Xo,firstDrop:es,firstVisible:ts,finishLatency:ns,fps:$o,hist:ss,room:Ao,digest:qo,mode:Wo,watch:Go}},lock(){as=true},step(e3){as=true,Ts(e3)},advance(e3){as=true;for(let t2=0;t2<e3;t2++)Ts(1/30)},release(){Yo=performance.now(),as=false},pose(e3){ko.mode=e3,Ts(0)}}});
