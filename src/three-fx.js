import * as THREE from "three";

const VISOR_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const VISOR_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uCharge;
  uniform float uFire;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

    // Metallic brushed titanium frame around the edges
    float edgeY = abs(vUv.y - 0.5) * 2.0;
    float edgeX = abs(vUv.x - 0.5) * 2.0;
    float isFrame = smoothstep(0.56, 0.72, edgeY) + smoothstep(0.84, 0.94, edgeX);
    isFrame = clamp(isFrame, 0.0, 1.0);

    // Sleek ruby quartz slit glow
    float slitBand = exp(-pow((vUv.y - 0.5) * 4.5, 2.0));
    float scan = 0.85 + 0.15 * sin(vUv.x * 36.0 - uTime * 18.0);
    float energy = (0.35 + uCharge * 1.4 + uFire * 2.6) * slitBand * scan;

    vec3 ruby = vec3(1.0, 0.08, 0.16);
    vec3 coreWhite = vec3(1.0, 0.92, 0.90);
    vec3 slitColor = mix(ruby * 1.15, coreWhite, smoothstep(0.6, 2.2, energy));

    vec3 frameBase = vec3(0.16, 0.18, 0.22) + vec3(0.55, 0.62, 0.75) * fresnel * 0.9;
    vec3 rimGlow = ruby * (uCharge * 0.6 + uFire * 1.1) * fresnel;

    vec3 col = mix(slitColor * (0.65 + energy), frameBase + rimGlow, isFrame);
    float alpha = mix(0.86 + uFire * 0.14, 0.98, isFrame);
    gl_FragColor = vec4(col, alpha);
  }
`;

const BEAM_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // vUv.x runs 0 (visor origin) -> 1 (beam tip)
    // vUv.y runs 0 -> 1 across beam width
    float distY = abs(vUv.y - 0.5) * 2.0;

    float n1 = noise(vec2(vUv.x * 16.0 - uTime * 28.0, vUv.y * 10.0));
    float n2 = noise(vec2(vUv.x * 32.0 - uTime * 44.0, (vUv.y - 0.5) * 20.0));
    float wave = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.14;

    float core = exp(-pow((distY + wave * 0.4) * 5.6, 2.0));
    float inner = exp(-pow((distY + wave) * 2.4, 2.0));
    float outer = exp(-pow(distY * 1.25, 2.0));

    // Smooth fade right at origin edge and far tip
    float alongFade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));
    float pulse = 0.88 + 0.18 * sin(uTime * 60.0 + vUv.x * 20.0);

    vec3 crimson = vec3(1.0, 0.04, 0.10);
    vec3 ruby = vec3(1.0, 0.24, 0.28);
    vec3 whiteHot = vec3(1.0, 0.96, 0.94);

    vec3 col = crimson * outer * 1.2 + ruby * inner * 1.45 + whiteHot * core * 2.1;
    col *= alongFade * pulse * uIntensity;

    float alpha = clamp((outer * 0.72 + inner * 0.75 + core) * alongFade * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`;

const PORTAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Renders BOTH the procedural cosmic sanctum backdrop inside the portal AND the glowing fiery mandala ring!
const PORTAL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpen;       // 0..1 portal expansion factor
  uniform float uRingGlow;   // 0..1 overall ring intensity
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  vec3 destinationBackdrop(vec2 p, float t) {
    // Stylized mystic desert-cosmos sanctum horizon with glowing nebula sky
    float y = p.y * 0.5 + 0.5;
    vec3 zenith = vec3(0.04, 0.06, 0.19);
    vec3 midSky = vec3(0.18, 0.10, 0.34);
    vec3 horizon = vec3(0.95, 0.42, 0.16);

    vec3 sky = mix(horizon, midSky, smoothstep(0.28, 0.62, y));
    sky = mix(sky, zenith, smoothstep(0.55, 0.96, y));

    // Swirling nebula clouds
    float n = fbm(p * 2.4 + vec2(t * 0.06, -t * 0.04));
    sky += vec3(0.45, 0.18, 0.68) * smoothstep(0.45, 0.85, n) * smoothstep(0.25, 0.75, y) * 0.65;

    // Distant radiant star/sun near horizon
    float sunDist = length(p - vec2(0.0, -0.05));
    sky += vec3(1.0, 0.72, 0.36) * exp(-sunDist * 4.2) * 0.85;
    sky += vec3(1.0, 0.95, 0.82) * exp(-sunDist * 14.0) * 0.9;

    // Twinkling stars in upper sky
    vec2 grid = floor((p + 1.0) * 42.0);
    float sr = hash(grid);
    if (sr > 0.94 && y > 0.42) {
      vec2 gv = fract((p + 1.0) * 42.0) - 0.5;
      float star = exp(-length(gv) * 14.0);
      float twinkle = 0.55 + 0.45 * sin(t * 5.0 + sr * 90.0);
      sky += vec3(0.95, 0.92, 1.0) * star * twinkle;
    }

    // Layered silhouetted ridges at bottom
    float ridge1 = -0.26 + 0.08 * sin(p.x * 4.5 + 0.7) + 0.04 * sin(p.x * 11.0);
    float ridge2 = -0.34 + 0.07 * sin(p.x * 3.1 - 1.2) + 0.03 * cos(p.x * 8.5);
    if (p.y < ridge1) {
      sky = mix(vec3(0.14, 0.07, 0.14), vec3(0.28, 0.12, 0.10), smoothstep(ridge1 - 0.2, ridge1, p.y));
    }
    if (p.y < ridge2) {
      sky = vec3(0.05, 0.03, 0.07);
    }

    // Warm golden atmospheric bounce along inner rim
    float rimWarmth = smoothstep(0.45, 0.95, length(p));
    sky += vec3(1.0, 0.48, 0.10) * rimWarmth * 0.48;
    return sky;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0; // -1..1
    float r = length(p);
    float ang = atan(p.y, p.x);

    // Outer fiery radius shrinks cleanly with uOpen
    float portalR = mix(0.05, 0.78, uOpen);
    float rel = r - portalR;

    // Animated flame distortion along circumference
    float flameN = fbm(vec2(ang * 3.5 + uTime * 2.8, r * 8.0 - uTime * 4.0));
    float flameN2 = fbm(vec2(ang * 7.0 - uTime * 4.2, r * 12.0 + uTime * 3.0));
    float wobble = (flameN * 0.65 + flameN2 * 0.35 - 0.5) * 0.075;

    float ringDist = abs(rel + wobble);

    // Glowing fiery ring + white-hot core + outer ember haze
    float ringCore = exp(-pow(ringDist * 38.0, 2.0));
    float ringFire = exp(-pow(ringDist * 14.0, 2.0)) * (0.7 + 0.6 * flameN);
    float ringHalo = exp(-pow(ringDist * 6.0, 2.0));

    // Eldritch spinning segmented runes inside the ring band
    float seg = sin(ang * 12.0 - uTime * 3.5) * 0.5 + 0.5;
    float runeTick = smoothstep(0.42, 0.58, sin(ang * 24.0 + uTime * 2.2));
    float innerRune = exp(-pow((r - (portalR - 0.055)) * 68.0, 2.0)) * (0.4 + 0.6 * seg) * uOpen;
    float outerRune = exp(-pow((r - (portalR + 0.04)) * 55.0, 2.0)) * runeTick * uOpen;

    // Swirling spark streaks whipping around perimeter
    float streaks = pow(max(0.0, sin(ang * 9.0 - uTime * 8.0 + flameN * 4.0)), 6.0) * ringHalo;

    vec3 deepOrange = vec3(1.0, 0.25, 0.02);
    vec3 gold = vec3(1.0, 0.68, 0.14);
    vec3 whiteCore = vec3(1.0, 0.96, 0.80);

    vec3 ringCol = deepOrange * ringHalo * 1.15
                 + gold * ringFire * 1.5
                 + whiteCore * ringCore * 2.2
                 + gold * (innerRune + outerRune) * 0.9
                 + whiteCore * streaks * 1.1;
    ringCol *= uRingGlow;

    // Interior destination backdrop masked smoothly inside portalR
    float insideMask = 1.0 - smoothstep(portalR - 0.04, portalR + 0.015, r + wobble * 0.45);
    insideMask *= smoothstep(0.08, 0.35, uOpen);
    vec3 bg = destinationBackdrop(p / max(portalR, 0.12), uTime);

    vec3 col = bg * insideMask + ringCol;
    float ringAlpha = clamp((ringHalo * 0.65 + ringFire * 0.88 + ringCore + innerRune * 0.6 + outerRune * 0.5) * uRingGlow, 0.0, 1.0);
    float alpha = max(insideMask * 0.97, ringAlpha);

    gl_FragColor = vec4(col, alpha);
  }
`;

export class ThreeFXRenderer {
  constructor(width = 1280, height = 720) {
    this.width = width;
    this.height = height;

    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
    this.renderer.setClearColor(0x000000, 0);

    this.canvas = this.renderer.domElement;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.05, 50);
    this.camera.position.set(0, 0, 2.2);

    // Lighting for subtle metallic depth on the visor housing
    const amb = new THREE.AmbientLight(0xffffff, 0.7);
    this.scene.add(amb);
    const key = new THREE.DirectionalLight(0xffb0b8, 1.4);
    key.position.set(1.2, 1.4, 2.5);
    this.scene.add(key);

    this._initOpticBlast();
    this._initSorcererPortal();
  }

  _initOpticBlast() {
    this.visorGroup = new THREE.Group();
    this.visorGroup.visible = false;

    // Curved Cyclops-style visor geometry wrapped around the eye bridge
    const visorGeo = new THREE.CylinderGeometry(
      0.42,
      0.42,
      0.16,
      36,
      1,
      true,
      -Math.PI * 0.31,
      Math.PI * 0.62
    );
    // Align cylinder front arc toward +Z
    visorGeo.rotateY(0);

    this.visorUniforms = {
      uTime: { value: 0 },
      uCharge: { value: 0 },
      uFire: { value: 0 },
    };
    const visorMat = new THREE.ShaderMaterial({
      vertexShader: VISOR_VERT,
      fragmentShader: VISOR_FRAG,
      uniforms: this.visorUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: true,
    });
    this.visorMesh = new THREE.Mesh(visorGeo, visorMat);
    // Push visor slightly forward so center sits over eye bridge
    this.visorMesh.position.set(0, 0, -0.26);
    this.visorGroup.add(this.visorMesh);

    // Side temple brackets for tactile 3D silhouette
    const bracketMat = new THREE.MeshStandardMaterial({
      color: 0x3b4252,
      metalness: 0.85,
      roughness: 0.25,
    });
    const bracketGeo = new THREE.BoxGeometry(0.055, 0.145, 0.36);
    const leftBracket = new THREE.Mesh(bracketGeo, bracketMat);
    leftBracket.position.set(-0.34, 0, -0.02);
    const rightBracket = new THREE.Mesh(bracketGeo, bracketMat);
    rightBracket.position.set(0.34, 0, -0.02);
    this.visorGroup.add(leftBracket, rightBracket);

    // Crossed volumetric laser planes extending along +Z (direction head is facing!)
    this.beamUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
    };
    const beamMat = new THREE.ShaderMaterial({
      vertexShader: BEAM_VERT,
      fragmentShader: BEAM_FRAG,
      uniforms: this.beamUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const beamLen = 5.5;
    const beamGeo = new THREE.PlaneGeometry(beamLen, 0.42);
    // Shift so x=0 starts at visor slit and grows toward +Z after rotating Y=-PI/2
    beamGeo.translate(beamLen * 0.5, 0, 0);

    this.beamGroup = new THREE.Group();
    this.beamGroup.position.set(0, 0, 0.16);
    this.beamGroup.rotation.y = -Math.PI / 2;

    const beamH = new THREE.Mesh(beamGeo, beamMat);
    const beamV = new THREE.Mesh(beamGeo, beamMat);
    beamV.rotation.x = Math.PI / 2;
    this.beamGroup.add(beamH, beamV);
    this.visorGroup.add(this.beamGroup);

    this.scene.add(this.visorGroup);
  }

  _initSorcererPortal() {
    this.portalGroup = new THREE.Group();
    this.portalGroup.visible = false;

    this.portalUniforms = {
      uTime: { value: 0 },
      uOpen: { value: 0 },
      uRingGlow: { value: 0 },
    };
    const portalMat = new THREE.ShaderMaterial({
      vertexShader: PORTAL_VERT,
      fragmentShader: PORTAL_FRAG,
      uniforms: this.portalUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const portalGeo = new THREE.PlaneGeometry(2.0, 2.0);
    this.portalMesh = new THREE.Mesh(portalGeo, portalMat);
    this.portalGroup.add(this.portalMesh);

    // 3D Spark particle ring (tangential fiery sparks)
    const count = 180;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.sparkAngles = new Float32Array(count);
    this.sparkSpeeds = new Float32Array(count);
    this.sparkRadialOffset = new Float32Array(count);
    this.sparkZOffset = new Float32Array(count);
    this.sparkPhases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      this.sparkAngles[i] = Math.random() * Math.PI * 2;
      this.sparkSpeeds[i] = 1.6 + Math.random() * 2.8;
      this.sparkRadialOffset[i] = Math.random();
      this.sparkZOffset[i] = (Math.random() - 0.5) * 0.25;
      this.sparkPhases[i] = Math.random();
      const c = new THREE.Color().setHSL(0.06 + Math.random() * 0.08, 1.0, 0.58 + Math.random() * 0.3);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const sparkMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    this.portalGroup.add(this.sparkPoints);

    this.scene.add(this.portalGroup);
  }

  resize(width, height) {
    if (this.width === width && this.height === height) return;
    this.width = width;
    this.height = height;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  /**
   * Converts normalized screen coord [0..1] into world XY at a given z depth.
   */
  screenToWorld(nx, ny, z = 0) {
    const dist = this.camera.position.z - z;
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const halfH = Math.tan(vFov / 2) * dist;
    const halfW = halfH * this.camera.aspect;
    return {
      x: (nx * 2 - 1) * halfW,
      y: (1 - ny * 2) * halfH,
      worldWidth: halfW * 2,
      worldHeight: halfH * 2,
    };
  }

  /**
   * Update Optic Blast visor pose + volumetric beam.
   */
  setOpticBlast({
    visible,
    time,
    charge = 0,
    fire = 0,
    eyeCenter = { x: 0.5, y: 0.42 },
    eyeSpan = 0.12,
    quaternion = null,
    beamScaleY = 1,
  }) {
    this.visorGroup.visible = visible;
    if (!visible) return;

    const p = this.screenToWorld(eyeCenter.x, eyeCenter.y, 0.0);
    this.visorGroup.position.set(p.x, p.y, 0.0);

    // Scale visor naturally from inter-ocular distance
    const scale = Math.max(0.28, (eyeSpan * p.worldWidth) / 0.34);
    this.visorGroup.scale.setScalar(scale);

    if (quaternion) {
      this.visorGroup.quaternion.copy(quaternion);
    } else {
      this.visorGroup.rotation.set(0, 0, 0);
    }

    this.visorUniforms.uTime.value = time;
    this.visorUniforms.uCharge.value = charge;
    this.visorUniforms.uFire.value = fire;

    this.beamGroup.visible = fire > 0.02;
    this.beamGroup.scale.set(1, Math.max(0.15, beamScaleY * (0.45 + fire * 0.95)), 1);
    this.beamUniforms.uTime.value = time;
    this.beamUniforms.uIntensity.value = fire;
  }

  /**
   * Update Sorcerer's Portal shader ring, destination sanctum backdrop, and 3D sparks.
   */
  setSorcererPortal({
    visible,
    time,
    center = { x: 0.5, y: 0.5 },
    radius = 0.3,
    open = 0,
    ringGlow = 0,
    dt = 0.016,
  }) {
    this.portalGroup.visible = visible;
    if (!visible) return;

    const p = this.screenToWorld(center.x, center.y, -0.1);
    this.portalGroup.position.set(p.x, p.y, -0.1);

    // Portal plane covers normalized radius relative to screen height
    const planeSize = Math.max(0.5, radius * p.worldHeight * 2.55);
    this.portalMesh.scale.setScalar(planeSize * 0.5);
    this.sparkPoints.scale.setScalar(planeSize * 0.5);

    this.portalUniforms.uTime.value = time;
    this.portalUniforms.uOpen.value = open;
    this.portalUniforms.uRingGlow.value = ringGlow;

    const portalR = THREE.MathUtils.lerp(0.05, 0.78, open);
    const posAttr = this.sparkPoints.geometry.getAttribute("position");
    const arr = posAttr.array;

    for (let i = 0; i < this.sparkAngles.length; i++) {
      this.sparkAngles[i] -= this.sparkSpeeds[i] * dt;
      const life = (this.sparkPhases[i] + time * 1.4) % 1.0;
      const spray = life * (0.08 + this.sparkRadialOffset[i] * 0.24) * ringGlow;
      const r = portalR + spray;
      const a = this.sparkAngles[i];
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = this.sparkZOffset[i] + life * 0.14;
    }
    posAttr.needsUpdate = true;
    this.sparkPoints.material.opacity = Math.min(1, ringGlow * 1.15);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
    return this.canvas;
  }

  dispose() {
    this.renderer.dispose();
  }
}
