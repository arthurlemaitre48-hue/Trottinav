/* TrottiNav 3D scooter
   A small low-poly e-scooter drawn inside the map (MapLibre custom layer, plain WebGL).
   Real size is 1.08 m. Zoomed out it is enlarged so it stays readable, zoomed in it shrinks
   back to a real scooter standing on the street. */
(function(){
'use strict';
var EARTH=40075016.686,LEN=1.08,TARGET_PX=40,EMAX=22,D2R=Math.PI/180;

/* ---------- small vector helpers ---------- */
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function norm(a){var l=Math.sqrt(dot(a,a))||1;return [a[0]/l,a[1]/l,a[2]/l]}
function hex(h){return [parseInt(h.substr(1,2),16)/255,parseInt(h.substr(3,2),16)/255,parseInt(h.substr(5,2),16)/255]}
function mul(a,b){var r=new Float64Array(16);for(var c=0;c<4;c++)for(var i=0;i<4;i++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+i]*b[c*4+k];r[c*4+i]=s}return r}
function smooth(a,b,x){var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}

/* ---------- mesh builder: x right, y forward, z up, metres ---------- */
function Mesh(){this.d=[]}
Mesh.prototype.vert=function(p,n,c,m){this.d.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],m[0],m[1])};
Mesh.prototype.tri=function(a,b,c,na,nb,nc,col,m){this.vert(a,na,col,m);this.vert(b,nb,col,m);this.vert(c,nc,col,m)};
Mesh.prototype.flat=function(a,b,c,inside,col,m){
  var n=norm(cross(sub(b,a),sub(c,a))),cen=[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3,(a[2]+b[2]+c[2])/3];
  if(dot(n,sub(cen,inside))<0)n=[-n[0],-n[1],-n[2]];
  this.tri(a,b,c,n,n,n,col,m)};
Mesh.prototype.quad=function(a,b,c,d,inside,col,m){this.flat(a,b,c,inside,col,m);this.flat(a,c,d,inside,col,m)};
/* box with chamfered edges (bevel b) */
Mesh.prototype.box=function(cx,cy,cz,hx,hy,hz,b,col,m){
  var C=[cx,cy,cz],H=[hx,hy,hz],self=this;
  b=Math.min(b,hx*.9,hy*.9,hz*.9);
  function P(s,k){var p=[0,0,0];for(var i=0;i<3;i++)p[i]=C[i]+s[i]*(H[i]-(i===k?0:b));return p}
  var sg=[-1,1],i,j,k,a,bb,s;
  for(i=0;i<3;i++){j=(i+1)%3;k=(i+2)%3;
    for(a=0;a<2;a++){var si=sg[a],q=[];
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(t){s=[0,0,0];s[i]=si;s[j]=t[0];s[k]=t[1];q.push(P(s,i))});
      self.quad(q[0],q[1],q[2],q[3],C,col,m)}}
  for(i=0;i<3;i++)for(j=i+1;j<3;j++){k=3-i-j;
    for(a=0;a<2;a++)for(bb=0;bb<2;bb++){
      var s0=[0,0,0],s1=[0,0,0];s0[i]=s1[i]=sg[a];s0[j]=s1[j]=sg[bb];s0[k]=-1;s1[k]=1;
      self.quad(P(s0,i),P(s0,j),P(s1,j),P(s1,i),C,col,m)}}
  for(a=0;a<8;a++){s=[sg[a&1],sg[(a>>1)&1],sg[(a>>2)&1]];self.flat(P(s,0),P(s,1),P(s,2),C,col,m)}
};
/* round tube from A to B (radius r at A, rB at B) */
Mesh.prototype.tube=function(A,B,r,seg,col,m,rB,caps){
  rB=rB==null?r:rB;
  var ax=norm(sub(B,A)),t=Math.abs(ax[2])<.9?[0,0,1]:[1,0,0],u=norm(cross(ax,t)),w=cross(ax,u),i;
  function d(a){return [u[0]*Math.cos(a)+w[0]*Math.sin(a),u[1]*Math.cos(a)+w[1]*Math.sin(a),u[2]*Math.cos(a)+w[2]*Math.sin(a)]}
  function at(P,r_,n){return [P[0]+n[0]*r_,P[1]+n[1]*r_,P[2]+n[2]*r_]}
  for(i=0;i<seg;i++){
    var n0=d(i/seg*6.2832),n1=d((i+1)/seg*6.2832);
    var a0=at(A,r,n0),a1=at(A,r,n1),b0=at(B,rB,n0),b1=at(B,rB,n1);
    this.tri(a0,b0,b1,n0,n0,n1,col,m);this.tri(a0,b1,a1,n0,n1,n1,col,m);
    if(caps!==false){this.tri(A,a1,a0,[-ax[0],-ax[1],-ax[2]],[-ax[0],-ax[1],-ax[2]],[-ax[0],-ax[1],-ax[2]],col,m);this.tri(B,b0,b1,ax,ax,ax,col,m)}
  }
};
/* solid of revolution around the X axis. prof = [[x,r],...]; crisp keeps hard edges */
Mesh.prototype.lathe=function(c,prof,seg,col,m,crisp){
  var sn=[],i,j,k;
  for(k=0;k<prof.length-1;k++){var dx=prof[k+1][0]-prof[k][0],dr=prof[k+1][1]-prof[k][1],l=Math.sqrt(dx*dx+dr*dr)||1;sn.push([-dr/l,dx/l])}
  function vn(k,e){ // normal at profile vertex k, end e (0 start of segment k, 1 end)
    if(crisp)return sn[k];
    var a=e?sn[k]:(k>0?sn[k-1]:sn[k]),b=e?(k<sn.length-1?sn[k+1]:sn[k]):sn[k],x=a[0]+b[0],y=a[1]+b[1],l=Math.sqrt(x*x+y*y)||1;return [x/l,y/l]}
  for(k=0;k<prof.length-1;k++){
    var n0=vn(k,0),n1=vn(k,1);
    for(i=0;i<seg;i++){
      var a=i/seg*6.2832,b=(i+1)/seg*6.2832,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      function P(p,aa,bb){return [c[0]+p[0],c[1]+p[1]*aa,c[2]+p[1]*bb]}
      function N(n,aa,bb){return [n[0],n[1]*aa,n[1]*bb]}
      var p00=P(prof[k],ca,sa),p01=P(prof[k+1],ca,sa),p10=P(prof[k],cb,sb),p11=P(prof[k+1],cb,sb);
      this.tri(p00,p01,p11,N(n0,ca,sa),N(n1,ca,sa),N(n1,cb,sb),col,m);
      this.tri(p00,p11,p10,N(n0,ca,sa),N(n1,cb,sb),N(n0,cb,sb),col,m)}
  }
};

/* curved mudguard: a ribbon around the X axis from angle a0 to a1 (radians from the top, + = forward) */
Mesh.prototype.arch=function(c,r,hw,a0,a1,seg,col,m){
  for(var i=0;i<seg;i++){
    var p=a0+(a1-a0)*i/seg,q=a0+(a1-a0)*(i+1)/seg,sp=Math.sin(p),cp=Math.cos(p),sq=Math.sin(q),cq=Math.cos(q);
    var A=[c[0]-hw,c[1]+r*sp,c[2]+r*cp],B=[c[0]+hw,c[1]+r*sp,c[2]+r*cp],C=[c[0]+hw,c[1]+r*sq,c[2]+r*cq],D=[c[0]-hw,c[1]+r*sq,c[2]+r*cq],n0=[0,sp,cp],n1=[0,sq,cq];
    this.tri(A,B,C,n0,n0,n1,col,m);this.tri(A,C,D,n0,n1,n1,col,m);
    // thin side lips so it does not look like paper
    var r2=r-.008,A2=[A[0],c[1]+r2*sp,c[2]+r2*cp],D2=[D[0],c[1]+r2*sq,c[2]+r2*cq],B2=[B[0],c[1]+r2*sp,c[2]+r2*cp],C2=[C[0],c[1]+r2*sq,c[2]+r2*cq];
    this.tri(A,D,D2,[-1,0,0],[-1,0,0],[-1,0,0],col,m);this.tri(A,D2,A2,[-1,0,0],[-1,0,0],[-1,0,0],col,m);
    this.tri(B,C,C2,[1,0,0],[1,0,0],[1,0,0],col,m);this.tri(B,C2,B2,[1,0,0],[1,0,0],[1,0,0],col,m)}
};

/* ---------- the scooter ---------- */
var BLUE=hex('#1a73e8'),BLUE2=hex('#1558b8'),GRAPH=hex('#2a3038'),BLACK=hex('#14181d'),SILVER=hex('#b9c2cb'),WHITE=hex('#f4f6f8');
var MATTE=[0,.04],PAINT=[0,.5],METAL=[0,.8],GLOW=[1,0];
function buildScooter(){
  var M=new Mesh(),R=.105;
  function wheel(cy){
    var c=[0,cy,R];
    M.lathe(c,[[-.026,.06],[-.0255,.092],[-.019,.1035],[-.01,.105],[.01,.105],[.019,.1035],[.0255,.092],[.026,.06]],22,BLACK,MATTE);
    M.lathe(c,[[-.029,0],[-.029,.068],[.029,.068],[.029,0]],18,SILVER,METAL,true);
    M.lathe(c,[[-.0305,0],[-.0305,.03],[.0305,.03],[.0305,0]],12,GRAPH,METAL,true);
  }
  wheel(.43);wheel(-.4);
  // deck (battery) and grip tape
  M.box(0,.0,.12,.098,.33,.03,.014,BLUE,PAINT);
  M.box(0,-.02,.1515,.076,.27,.0025,.002,GRAPH,MATTE);
  // front stem, fork and base
  M.box(0,.4,.19,.045,.032,.055,.012,BLUE2,PAINT);
  M.tube([0,.405,.17],[0,.345,1.02],.019,14,GRAPH,METAL);
  M.tube([-.038,.43,R],[-.03,.405,.2],.0105,8,GRAPH,METAL);
  M.tube([.038,.43,R],[.03,.405,.2],.0105,8,GRAPH,METAL);
  // fenders
  var D=Math.PI/180;
  M.arch([0,.43,R],R+.02,.036,-30*D,78*D,9,BLUE,PAINT);
  M.arch([0,-.4,R],R+.02,.036,-78*D,32*D,9,BLUE,PAINT);
  // lights
  M.box(0,.439,.255,.028,.012,.015,.004,[1,.96,.82],GLOW);
  M.box(0,-.512,.158,.03,.009,.012,.003,[1,.18,.15],GLOW);
  // handlebar, grips, display, brake lever
  M.tube([-.205,.337,1.03],[.205,.337,1.03],.0125,10,GRAPH,METAL);
  M.tube([-.205,.337,1.03],[-.262,.337,1.03],.0185,10,BLACK,MATTE);
  M.tube([.205,.337,1.03],[.262,.337,1.03],.0185,10,BLACK,MATTE);
  M.tube([-.17,.345,1.045],[-.17,.4,1.05],.007,6,SILVER,METAL);
  M.tube([.17,.345,1.045],[.17,.4,1.05],.007,6,SILVER,METAL);
  M.box(0,.332,1.06,.04,.026,.011,.007,GRAPH,PAINT);
  M.box(0,.3,1.0645,.026,.004,.0042,.001,[.45,.95,.8],GLOW);
  return new Float32Array(M.d);
}

/* ---------- shaders ---------- */
var VS='attribute vec3 a_pos;attribute vec3 a_nrm;attribute vec3 a_col;attribute vec2 a_m;uniform mat4 u_mvp;uniform mat3 u_rot;varying vec3 v_n;varying vec3 v_c;varying vec2 v_m;void main(){v_n=u_rot*a_nrm;v_c=a_col;v_m=a_m;gl_Position=u_mvp*vec4(a_pos,1.0);}';
var FS='precision mediump float;varying vec3 v_n;varying vec3 v_c;varying vec2 v_m;uniform float u_alpha;void main(){'+
  'vec3 n=normalize(v_n);vec3 L=normalize(vec3(-.45,-.55,.7));'+
  'float sun=max(dot(n,L),0.0);float sky=.5+.5*n.z;'+
  'vec3 amb=mix(vec3(.46,.43,.41),vec3(.66,.72,.82),sky);'+
  'vec3 col=v_c*(amb*.72+vec3(1.0,.97,.9)*sun*.62);'+
  'vec3 H=normalize(L+vec3(0.0,-.45,.9));float sp=pow(max(dot(n,H),0.0),22.0)*v_m.y;'+
  'col+=vec3(sp)*.55;col=mix(col,v_c*1.15,v_m.x);'+
  'gl_FragColor=vec4(col*u_alpha,u_alpha);}';
var DVS='attribute vec2 a_p;uniform mat4 u_mvp;uniform float u_size;varying vec2 v_p;void main(){v_p=a_p;gl_Position=u_mvp*vec4(a_p*u_size,0.03,1.0);}';
var DFS='precision mediump float;varying vec2 v_p;uniform float u_alpha;uniform float u_ring;void main(){'+
  'float d=length(v_p);'+
  'float sh=smoothstep(1.0,.15,length(v_p*vec2(2.3,1.18)))*.34;'+      // soft shadow under the scooter
    'float disc=smoothstep(1.0,.94,d)*u_ring*.13+smoothstep(.05,.0,abs(d-.93))*u_ring*.5;'+
  'vec4 c=vec4(vec3(.10,.45,.91)*disc,disc)+vec4(0.0,0.0,0.0,sh)*(1.0-disc);'+
  'gl_FragColor=c*u_alpha;}';

function program(gl,vs,fs,attrs){
  function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
  var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));
  attrs.forEach(function(a,i){gl.bindAttribLocation(p,i,a)});gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p}

/* ---------- the map layer ---------- */
function create(map,opts){
  opts=opts||{};
  var L={id:'scooter3d',type:'custom',renderingMode:'3d',ok:true,has:false,lng:0,lat:0,head:0,lean:0,alpha:0,fade:-1,px:0,onFade:null};
  var gl=null,pm=null,pd=null,bm=null,bd=null,vm=null,vd=null,nVert=0,ext=null;
  var ST=44; // bytes per vertex: 11 floats
  function setup(){
    var mesh=buildScooter();nVert=mesh.length/11;
    bm=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bm);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);
    bd=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bd);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),gl.STATIC_DRAW);
    pm=program(gl,VS,FS,['a_pos','a_nrm','a_col','a_m']);
    pd=program(gl,DVS,DFS,['a_p']);
    if(gl.createVertexArray){vm=gl.createVertexArray();gl.bindVertexArray(vm);attrM();vd=gl.createVertexArray();gl.bindVertexArray(vd);attrD();gl.bindVertexArray(null)}
  }
  function attrM(){gl.bindBuffer(gl.ARRAY_BUFFER,bm);
    [[0,3,0],[1,3,12],[2,3,24],[3,2,36]].forEach(function(a){gl.enableVertexAttribArray(a[0]);gl.vertexAttribPointer(a[0],a[1],gl.FLOAT,false,ST,a[2])})}
  function attrD(){gl.bindBuffer(gl.ARRAY_BUFFER,bd);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
  L.onAdd=function(m,g){
    try{gl=g;setup()}catch(e){L.ok=false;if(window.console)console.warn('3D scooter off:',e&&e.message);if(L.onFade)L.onFade(0)}
  };
  L.onRemove=function(){};
  /* position, heading (degrees clockwise from north), lean (degrees, + = right) */
  L.set=function(ll,head,lean){
    L.lng=ll[0];L.lat=ll[1];L.head=head||0;L.lean=lean||0;L.has=true;
    if(L.ok&&map&&map.triggerRepaint)map.triggerRepaint()};
  /* the size on screen: real size when zoomed in, bigger when zoomed out */
  L.scale=function(){
    var z=map.getZoom(),mpp=EARTH*Math.cos(L.lat*D2R)/(512*Math.pow(2,z));
    var e=Math.max(1,Math.min(EMAX,TARGET_PX*mpp/LEN));
    L.px=LEN*e/mpp;return e};
  L.render=function(g,matrix){
    if(!L.ok||!L.has||!gl)return;
    try{
      var e=L.scale(),a=smooth(13,25,L.px);
      if(opts.minAlpha!=null)a=Math.max(a,opts.minAlpha);
      L.alpha=a;
      if(Math.abs(a-L.fade)>.02){L.fade=a;if(L.onFade)L.onFade(a)}
      if(a<.01)return;
      var mx=matrix&&matrix.length===16?matrix:(matrix&&(matrix.modelViewProjectionMatrix||(matrix.defaultProjectionData&&matrix.defaultProjectionData.mainMatrix)));
      if(!mx)return;
      var ox=(L.lng+180)/360,sn=Math.sin(L.lat*D2R),oy=.5-Math.log((1+sn)/(1-sn))/(4*Math.PI),
          s=1/EARTH/Math.cos(L.lat*D2R)*e;
      function model(roll){
        var th=L.head*D2R,c=Math.cos(th),si=Math.sin(th),ph=roll*D2R,cp=Math.cos(ph),sp=Math.sin(ph),
            cols=[[cp,0,-sp],[0,1,0],[sp,0,cp]],M=new Float64Array(16),W=[];
        for(var j=0;j<3;j++){var v=cols[j],E=c*v[0]+si*v[1],N=-si*v[0]+c*v[1],U=v[2];
          W.push(E,N,U);M[j*4]=s*E;M[j*4+1]=-s*N;M[j*4+2]=s*U}
        M[12]=ox;M[13]=oy;M[15]=1;return {M:M,W:new Float32Array(W)}}
      var flatM=model(0),bodyM=model(L.lean);
      g.disable(g.CULL_FACE);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
      g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
      // ground: shadow and soft blue disc
      g.useProgram(pd);
      g.uniformMatrix4fv(g.getUniformLocation(pd,'u_mvp'),false,new Float32Array(mul(mx,flatM.M)));
      g.uniform1f(g.getUniformLocation(pd,'u_alpha'),a);
      g.uniform1f(g.getUniformLocation(pd,'u_size'),opts.discSize||.78);
      g.uniform1f(g.getUniformLocation(pd,'u_ring'),opts.ring===false?0:1-smooth(42,72,L.px));
      if(vd)g.bindVertexArray(vd);else attrD();
      g.depthMask(false);g.drawArrays(g.TRIANGLES,0,6);g.depthMask(true);
      // the scooter
      g.useProgram(pm);
      g.uniformMatrix4fv(g.getUniformLocation(pm,'u_mvp'),false,new Float32Array(mul(mx,bodyM.M)));
      g.uniformMatrix3fv(g.getUniformLocation(pm,'u_rot'),false,bodyM.W);
      g.uniform1f(g.getUniformLocation(pm,'u_alpha'),a);
      if(vm)g.bindVertexArray(vm);else attrM();
      g.drawArrays(g.TRIANGLES,0,nVert);
      if(vm||vd)g.bindVertexArray(null);
      else{for(var i=0;i<4;i++)g.disableVertexAttribArray(i)}
    }catch(err){L.ok=false;if(window.console)console.warn('3D scooter off:',err&&err.message);if(L.onFade)L.onFade(0)}
  };
  return L;
}
window.TNScooter={create:create,build:buildScooter};
})();
