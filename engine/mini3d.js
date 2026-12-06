/* ===== mini3d: a tiny WebGL renderer for cosy low-poly bello games =====
   No dependencies, works offline. Inlined into each game by tools/build.py.
   - Geo: triangle lists with per-vertex colour. Build once, upload with R.mesh().
   - XF:  a matrix stack. t() translate, rx/ry/rz() rotate, s() scale, sh() shear, push()/pop().
   - Lighting: hemisphere ambient + one warm sun + soft rim light + distance fog. */

function m4id(m) { m.fill(0); m[0] = m[5] = m[10] = m[15] = 1; return m; }
function m4() { return m4id(new Float32Array(16)); }
var _T16 = new Float32Array(16);
function m4mul(o, a, b) {
  for (var i = 0; i < 4; i++) {
    var b0 = b[i * 4], b1 = b[i * 4 + 1], b2 = b[i * 4 + 2], b3 = b[i * 4 + 3];
    for (var r = 0; r < 4; r++) _T16[i * 4 + r] = a[r] * b0 + a[4 + r] * b1 + a[8 + r] * b2 + a[12 + r] * b3;
  }
  o.set(_T16); return o;
}
function m4persp(o, fovy, asp, n, f) {
  var t = 1 / Math.tan(fovy / 2); o.fill(0);
  o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o;
}
function m4look(o, e, c, up) {
  var zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = Math.hypot(zx, zy, zz) || 1;
  zx /= l; zy /= l; zz /= l;
  var xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
  l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
  var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  o[0] = xx; o[1] = yx; o[2] = zx; o[3] = 0; o[4] = xy; o[5] = yy; o[6] = zy; o[7] = 0;
  o[8] = xz; o[9] = yz; o[10] = zz; o[11] = 0;
  o[12] = -(xx * e[0] + xy * e[1] + xz * e[2]); o[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
  o[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); o[15] = 1; return o;
}
// inverse-transpose of the upper 3x3 (up to scale), for transforming normals
function nmat(m, o) {
  var a00 = m[0], a01 = m[1], a02 = m[2], a10 = m[4], a11 = m[5], a12 = m[6], a20 = m[8], a21 = m[9], a22 = m[10];
  var c00 = a11 * a22 - a12 * a21, c01 = a12 * a20 - a10 * a22, c02 = a10 * a21 - a11 * a20;
  var c10 = a21 * a02 - a22 * a01, c11 = a22 * a00 - a20 * a02, c12 = a20 * a01 - a21 * a00;
  var c20 = a01 * a12 - a02 * a11, c21 = a02 * a10 - a00 * a12, c22 = a00 * a11 - a01 * a10;
  var s = (a00 * c00 + a01 * c01 + a02 * c02) < 0 ? -1 : 1;
  o[0] = c00 * s; o[1] = c01 * s; o[2] = c02 * s; o[3] = c10 * s; o[4] = c11 * s; o[5] = c12 * s;
  o[6] = c20 * s; o[7] = c21 * s; o[8] = c22 * s; return o;
}
function hex3(h) { return [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255]; }
function mix3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

/* ---------- matrix stack ---------- */
function XF() { this.st = []; for (var k = 0; k < 32; k++) this.st.push(m4()); this.i = 0; this.m = this.st[0]; }
XF.prototype.reset = function () { this.i = 0; this.m = this.st[0]; m4id(this.m); return this; };
XF.prototype.push = function () { this.st[this.i + 1].set(this.m); this.i++; this.m = this.st[this.i]; return this; };
XF.prototype.pop = function () { this.i--; this.m = this.st[this.i]; return this; };
XF.prototype.t = function (x, y, z) {
  var m = this.m;
  m[12] += m[0] * x + m[4] * y + m[8] * z; m[13] += m[1] * x + m[5] * y + m[9] * z;
  m[14] += m[2] * x + m[6] * y + m[10] * z; m[15] += m[3] * x + m[7] * y + m[11] * z; return this;
};
XF.prototype.rx = function (a) {
  if (!a) return this; var m = this.m, c = Math.cos(a), s = Math.sin(a);
  for (var k = 0; k < 4; k++) { var y = m[4 + k], z = m[8 + k]; m[4 + k] = y * c + z * s; m[8 + k] = -y * s + z * c; } return this;
};
XF.prototype.ry = function (a) {
  if (!a) return this; var m = this.m, c = Math.cos(a), s = Math.sin(a);
  for (var k = 0; k < 4; k++) { var x = m[k], z = m[8 + k]; m[k] = x * c - z * s; m[8 + k] = x * s + z * c; } return this;
};
XF.prototype.rz = function (a) {
  if (!a) return this; var m = this.m, c = Math.cos(a), s = Math.sin(a);
  for (var k = 0; k < 4; k++) { var x = m[k], y = m[4 + k]; m[k] = x * c + y * s; m[4 + k] = -x * s + y * c; } return this;
};
// shear along z: x += kx * z, y += ky * z (keeps verticals vertical, e.g. to lay a street on a slope)
XF.prototype.sh = function (kx, ky) {
  var m = this.m; for (var k = 0; k < 4; k++) m[8 + k] += kx * m[k] + ky * m[4 + k]; return this;
};
XF.prototype.s = function (x, y, z) {
  if (y === undefined) { y = x; z = x; }
  var m = this.m; for (var k = 0; k < 4; k++) { m[k] *= x; m[4 + k] *= y; m[8 + k] *= z; } return this;
};

/* ---------- geometry ---------- */
var _NM = new Float32Array(9), W3 = [1, 1, 1];
function Geo() { this.a = []; }
Geo.prototype.v = function (p, n, c) { this.a.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2]); };
// flat triangle; its normal is flipped to point away from `ctr` (works for convex shapes)
Geo.prototype.tri = function (p0, p1, p2, ctr, c) {
  var ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2], vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
  var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1;
  nx /= l; ny /= l; nz /= l;
  if (ctr) {
    var mx = (p0[0] + p1[0] + p2[0]) / 3 - ctr[0], my = (p0[1] + p1[1] + p2[1]) / 3 - ctr[1], mz = (p0[2] + p1[2] + p2[2]) / 3 - ctr[2];
    if (nx * mx + ny * my + nz * mz < 0) { nx = -nx; ny = -ny; nz = -nz; }
  }
  var n = [nx, ny, nz]; c = c || W3; this.v(p0, n, c); this.v(p1, n, c); this.v(p2, n, c);
};
Geo.prototype.quad = function (a, b, c, d, ctr, col) { this.tri(a, b, c, ctr, col); this.tri(a, c, d, ctr, col); };
// append geometry g transformed by matrix m, tinted by colour col
Geo.prototype.add = function (g, m, col) {
  col = col || W3; nmat(m, _NM);
  var A = g.a, out = this.a, n = _NM;
  for (var i = 0; i < A.length; i += 9) {
    var x = A[i], y = A[i + 1], z = A[i + 2], nx = A[i + 3], ny = A[i + 4], nz = A[i + 5];
    var tx = n[0] * nx + n[3] * ny + n[6] * nz, ty = n[1] * nx + n[4] * ny + n[7] * nz, tz = n[2] * nx + n[5] * ny + n[8] * nz;
    var l = Math.hypot(tx, ty, tz) || 1;
    out.push(m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14],
      tx / l, ty / l, tz / l, A[i + 6] * col[0], A[i + 7] * col[1], A[i + 8] * col[2]);
  }
  return this;
};
// unit primitives, centred on the origin
function gBox() {
  var g = new Geo(), h = 0.5, O = [0, 0, 0];
  var P = [[-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h], [-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h]];
  [[0, 1, 2, 3], [4, 5, 6, 7], [0, 4, 7, 3], [1, 5, 6, 2], [3, 2, 6, 7], [0, 1, 5, 4]].forEach(function (f) { g.quad(P[f[0]], P[f[1]], P[f[2]], P[f[3]], O); });
  return g;
}
// cylinder / cone along y, height 1, radii rt (top) and rb (bottom)
function gCyl(rt, rb, seg, smooth) {
  var g = new Geo(), y0 = -0.5, y1 = 0.5, O = [0, 0, 0], TAU = Math.PI * 2;
  for (var i = 0; i < seg; i++) {
    var a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    var b0 = [c0 * rb, y0, s0 * rb], b1 = [c1 * rb, y0, s1 * rb], t0 = [c0 * rt, y1, s0 * rt], t1 = [c1 * rt, y1, s1 * rt];
    if (smooth) {
      var sl = rb - rt, n0 = [c0, sl, s0], n1 = [c1, sl, s1], l0 = Math.hypot(c0, sl, s0), l1 = Math.hypot(c1, sl, s1);
      n0 = [n0[0] / l0, n0[1] / l0, n0[2] / l0]; n1 = [n1[0] / l1, n1[1] / l1, n1[2] / l1];
      g.v(b0, n0, W3); g.v(b1, n1, W3); g.v(t1, n1, W3); g.v(b0, n0, W3); g.v(t1, n1, W3); g.v(t0, n0, W3);
    } else if (rt > 0) g.quad(b0, b1, t1, t0, O); else g.tri(b0, b1, t0, O);
    if (rt > 0) { g.v([0, y1, 0], [0, 1, 0], W3); g.v(t0, [0, 1, 0], W3); g.v(t1, [0, 1, 0], W3); }
    if (rb > 0) { g.v([0, y0, 0], [0, -1, 0], W3); g.v(b1, [0, -1, 0], W3); g.v(b0, [0, -1, 0], W3); }
  }
  return g;
}
function gSphere(ws, hs, smooth) {
  var g = new Geo(), O = [0, 0, 0];
  function p(j, i) { var th = j / hs * Math.PI, ph = i / ws * Math.PI * 2; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; }
  for (var j = 0; j < hs; j++) for (var i = 0; i < ws; i++) {
    var a = p(j, i), b = p(j, i + 1), c = p(j + 1, i + 1), d = p(j + 1, i);
    if (smooth) { g.v(a, a, W3); g.v(b, b, W3); g.v(c, c, W3); g.v(a, a, W3); g.v(c, c, W3); g.v(d, d, W3); }
    else if (j === 0) g.tri(a, c, d, O); else if (j === hs - 1) g.tri(a, b, c, O); else g.quad(a, b, c, d, O);
  }
  return g;
}
function gDisc(seg) {
  var g = new Geo(), up = [0, 1, 0];
  for (var i = 0; i < seg; i++) {
    var a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
    g.v([0, 0, 0], up, W3); g.v([Math.cos(a1), 0, Math.sin(a1)], up, W3); g.v([Math.cos(a0), 0, Math.sin(a0)], up, W3);
  }
  return g;
}
// ring in the xz plane: radius 1, tube radius r
function gTorus(r, seg, ts) {
  var g = new Geo();
  function pt(i, j) {
    var a = i / seg * Math.PI * 2, b = j / ts * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    return [[(1 + r * cb) * ca, r * sb, (1 + r * cb) * sa], [cb * ca, sb, cb * sa]];
  }
  for (var i = 0; i < seg; i++) for (var j = 0; j < ts; j++) {
    var a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
    g.v(a[0], a[1], W3); g.v(b[0], b[1], W3); g.v(c[0], c[1], W3); g.v(a[0], a[1], W3); g.v(c[0], c[1], W3); g.v(d[0], d[1], W3);
  }
  return g;
}

/* ---------- renderer ---------- */
function Mini3D(canvas) {
  var opt = { antialias: true, alpha: false, depth: true, powerPreference: 'high-performance' };
  var gl = canvas.getContext('webgl', opt) || canvas.getContext('experimental-webgl', opt);
  if (!gl) return null;
  var VS = 'attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uVP;uniform mat4 uM;uniform mat3 uNM;' +
    'varying vec3 vN;varying vec3 vW;varying vec3 vC;' +
    'void main(){vec4 w=uM*vec4(aP,1.0);vW=w.xyz;vN=uNM*aN;vC=aC;gl_Position=uVP*w;}';
  var FS = 'precision mediump float;varying vec3 vN;varying vec3 vW;varying vec3 vC;' +
    'uniform vec3 uColor;uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGround;uniform vec3 uFog;uniform vec3 uCam;' +
    'uniform vec2 uFogR;uniform float uAlpha;uniform float uUnlit;' +
    'void main(){vec3 base=vC*uColor;vec3 col=base;' +
    'if(uUnlit<0.5){vec3 n=normalize(vN);float d=dot(n,uSun);float dif=max(d,0.0)*0.8+(d*0.5+0.5)*0.2;' +
    'vec3 hemi=mix(uGround,uSky,n.y*0.5+0.5);vec3 v=normalize(uCam-vW);float rim=pow(1.0-max(dot(n,v),0.0),3.0)*0.22;' +
    'col=base*(hemi+uSunCol*dif)+rim*uSky;}' +
    'float f=clamp((distance(uCam,vW)-uFogR.x)/(uFogR.y-uFogR.x),0.0,1.0);f=f*f*(3.0-2.0*f);' +
    'gl_FragColor=vec4(mix(col,uFog,f),uAlpha);}';
  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  var prog = gl.createProgram();
  try { gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); } catch (e) { return null; }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  var aP = gl.getAttribLocation(prog, 'aP'), aN = gl.getAttribLocation(prog, 'aN'), aC = gl.getAttribLocation(prog, 'aC');
  gl.enableVertexAttribArray(aP); gl.enableVertexAttribArray(aN); gl.enableVertexAttribArray(aC);
  var u = {};
  ['uVP', 'uM', 'uNM', 'uColor', 'uSun', 'uSunCol', 'uSky', 'uGround', 'uFog', 'uCam', 'uFogR', 'uAlpha', 'uUnlit'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
  gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  var P = m4(), V = m4(), VP = m4(), NM = new Float32Array(9), cw = 1, ch = 1, fogN = 30, fogF = 90;
  var bound = null, lastCol = null, lastA = -1, lastU = -1, lastNF = -1;
  var R = {
    gl: gl, xf: new XF(), canvas: canvas,
    mesh: function (g) {
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.a), gl.STATIC_DRAW); bound = null;
      return { buf: buf, n: g.a.length / 9 };
    },
    free: function (m) { if (m) { gl.deleteBuffer(m.buf); if (bound === m) bound = null; } },
    size: function (w, h, dpr) {
      cw = w; ch = h;
      var W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    },
    // o: eye, target, fov (radians), near, far, fog, fogNear, fogFar, sun, sunCol, sky, ground
    frame: function (o) {
      m4persp(P, o.fov, cw / ch, o.near || 0.1, o.far || 240); m4look(V, o.eye, o.target, [0, 1, 0]); m4mul(VP, P, V);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(o.fog[0], o.fog[1], o.fog[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uCam, o.eye);
      var s = o.sun, l = Math.hypot(s[0], s[1], s[2]); gl.uniform3f(u.uSun, s[0] / l, s[1] / l, s[2] / l);
      gl.uniform3fv(u.uSunCol, o.sunCol); gl.uniform3fv(u.uSky, o.sky); gl.uniform3fv(u.uGround, o.ground); gl.uniform3fv(u.uFog, o.fog);
      fogN = o.fogNear; fogF = o.fogFar; gl.uniform2f(u.uFogR, fogN, fogF);
      lastCol = null; lastA = -1; lastU = -1; lastNF = 0; bound = null;
      this.xf.reset();
    },
    draw: function (mesh, col, a, unlit, noFog) {
      if (!mesh) return;
      var m = this.xf.m;
      gl.uniformMatrix4fv(u.uM, false, m); nmat(m, NM); gl.uniformMatrix3fv(u.uNM, false, NM);
      col = col || W3; if (col !== lastCol) { gl.uniform3fv(u.uColor, col); lastCol = col; }
      a = a == null ? 1 : a; if (a !== lastA) { gl.uniform1f(u.uAlpha, a); lastA = a; }
      var ul = unlit ? 1 : 0; if (ul !== lastU) { gl.uniform1f(u.uUnlit, ul); lastU = ul; }
      var nf = noFog ? 1 : 0; if (nf !== lastNF) { gl.uniform2f(u.uFogR, nf ? 1e5 : fogN, nf ? 1e5 + 1 : fogF); lastNF = nf; }
      if (mesh !== bound) {
        gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
        gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 36, 0);
        gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 36, 12);
        gl.vertexAttribPointer(aC, 3, gl.FLOAT, false, 36, 24);
        bound = mesh;
      }
      gl.drawArrays(gl.TRIANGLES, 0, mesh.n);
    },
    blend: function (on) { if (on) gl.enable(gl.BLEND); else gl.disable(gl.BLEND); },
    depthWrite: function (on) { gl.depthMask(on); },
    // world point -> CSS pixels (null if behind the camera)
    project: function (x, y, z) {
      var m = VP, X = m[0] * x + m[4] * y + m[8] * z + m[12], Y = m[1] * x + m[5] * y + m[9] * z + m[13], Wc = m[3] * x + m[7] * y + m[11] * z + m[15];
      if (Wc <= 0.01) return null;
      return { x: (X / Wc * 0.5 + 0.5) * cw, y: (1 - (Y / Wc * 0.5 + 0.5)) * ch };
    }
  };
  return R;
}
// builder: bake many transformed primitives into one mesh with vertex colours
function Builder() { this.g = new Geo(); this.x = new XF(); }
Builder.prototype.put = function (prim, col) { this.g.add(prim, this.x.m, col); return this; };
// box/primitive at position with size and optional rotation (ry, then rx, then rz)
Builder.prototype.at = function (prim, col, tx, ty, tz, sx, sy, sz, ry, rx, rz) {
  this.x.push().t(tx, ty, tz).ry(ry || 0).rx(rx || 0).rz(rz || 0).s(sx, sy, sz); this.put(prim, col); this.x.pop(); return this;
};
