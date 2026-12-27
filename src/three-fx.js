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

// Video-matched visor: #15151C housing, #A7A3A6 silver trim, #8E071B->#EE102D->#FF546C lens, #FFF1F5 upper reflection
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
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);

    float dy = abs(vUv.y - 0.5) * 2.0;
    float dx = abs(vUv.x - 0.5) * 2.0;
    float roundedCorner = pow(dx, 6.0) + pow(dy, 3.0);

    float isHousing = smoothstep(0.66, 0.80, dy) + smoothstep(0.86, 0.96, dx);
    isHousing = clamp(isHousing, 0.0, 1.0);

    float isSilverTrim = exp(-pow((dy - 0.65) * 18.0, 2.0)) * (1.0 - smoothstep(0.86, 0.95, dx));

    // Glossy crimson lens with charging bright red-orange core
    float slit = exp(-pow((vUv.y - 0.5) * 3.8, 2.0));
    float scan = 0.88 + 0.12 * sin(vUv.x * 28.0 - uTime * 22.0);
    float energy = (0.28 + uCharge * 1.15 + uFire * 2.35) * slit * scan;

    vec3 darkLens = vec3(0.557, 0.027, 0.106);     // #8E071B
    vec3 activeLens = vec3(0.933, 0.063, 0.176);   // #EE102D
    vec3 chargedHi = vec3(1.0, 0.329, 0.424);      // #FF546C
    vec3 whiteHot = vec3(1.0, 0.945, 0.961);       // #FFF1F5

    vec3 lensCol = mix(darkLens, activeLens, clamp(0.4 + uCharge * 0.6 + uFire * 0.8, 0.0, 1.0));
    lensCol = mix(lensCol, chargedHi, clamp(energy * 0.58, 0.0, 1.0));
    lensCol = mix(lensCol, whiteHot, smoothstep(0.85, 2.1, energy));

    // Crisp upper specular reflection along top edge of glossy ruby glass
    float topSpec = exp(-pow((vUv.y - 0.72) * 26.0, 2.0)) * smoothstep(0.15, 0.45, 1.0 - dx);
    lensCol = mix(lensCol, whiteHot, topSpec * 0.72);

    vec3 housing = vec3(0.082, 0.082, 0.110) + vec3(0.55, 0.56, 0.62) * fresnel * 0.65;
    vec3 trimCol = vec3(0.655, 0.639, 0.651); // #A7A3A6

    vec3 col = mix(lensCol, housing, isHousing);
    col = mix(col, trimCol, isSilverTrim * 0.85);
    col += activeLens * fresnel * (uCharge * 0.5 + uFire * 1.1);

    float alpha = 1.0 - smoothstep(1.08, 1.25, roundedCorner);
    gl_FragColor = vec4(col, alpha * 0.96);
  }
`;

const BEAM_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Video-matched single combined beam: white core -> pale cyan fringe -> pink-magenta -> expanding crimson red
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
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // Expand cone thickness gently with distance (matches video!)
    float spread = mix(0.42, 1.18, pow(vUv.x, 0.72));
    float distY = (abs(vUv.y - 0.5) * 2.0) / spread;

    float n1 = noise(vec2(vUv.x * 18.0 - uTime * 34.0, vUv.y * 12.0));
    float n2 = noise(vec2(vUv.x * 36.0 - uTime * 52.0, (vUv.y - 0.5) * 22.0));
    float wave = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.12;

    float core = exp(-pow((distY + wave * 0.25) * 9.0, 2.0));
    float cyanFringe = exp(-pow((distY + wave * 0.4) * 5.2, 2.0));
    float magentaMid = exp(-pow((distY + wave * 0.7) * 2.9, 2.0));
    float redOuter = exp(-pow(distY * 1.35, 2.0));

    float alongFade = smoothstep(0.0, 0.025, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
    float pulse = 0.90 + 0.16 * sin(uTime * 64.0 + vUv.x * 18.0);

    vec3 crimson = vec3(0.96, 0.04, 0.14);
    vec3 magenta = vec3(1.0, 0.28, 0.56);
    vec3 cyan = vec3(0.76, 0.95, 1.0);
    vec3 whiteHot = vec3(1.0, 0.99, 1.0);

    vec3 col = crimson * redOuter * 1.25
             + magenta * magentaMid * 0.95
             + cyan * cyanFringe * 0.65
             + whiteHot * core * 2.25;
    col *= alongFade * pulse * uIntensity;

    float alpha = clamp((redOuter * 0.78 + magentaMid * 0.65 + core) * alongFade * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`;

// Video-matched VERTICAL OVAL Sorcerer's Portal opening to an illustrated BRIGHT TROPICAL BEACH with 2 PALM TREES!
const PORTAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTAL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpen;
  uniform float uRingGlow;
  uniform float uFlare;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.04; a *= 0.5; }
    return v;
  }

  // Draws one stylized curved palm tree (segmented brown trunk + serrated green fronds)
  vec3 drawPalm(vec3 col, vec2 p, vec2 basePos, float h, float bend, float scale) {
    // Trunk
    float t = clamp((p.y - basePos.y) / h, 0.0, 1.0);
    float trunkX = basePos.x + bend * (t * t);
    float trunkW = mix(0.055, 0.026, t) * scale;
    if (p.y >= basePos.y && p.y <= basePos.y + h && abs(p.x - trunkX) < trunkW) {
      float seg = smoothstep(0.45, 0.55, sin((p.y - basePos.y) * 58.0));
      vec3 darkBrown = vec3(0.36, 0.20, 0.11);
      vec3 lightBrown = vec3(0.525, 0.314, 0.184); // #86502F
      float shade = 0.5 + 0.5 * ((p.x - trunkX) / max(trunkW, 0.001));
      col = mix(darkBrown, lightBrown, shade * (0.72 + 0.28 * seg));
    }

    // Palm crown fronds
    vec2 crown = vec2(basePos.x + bend, basePos.y + h);
    vec2 cp = (p - crown) / scale;
    float d = length(cp);
    if (d < 0.48) {
      float a = atan(cp.y, cp.x);
      // 7 arching fronds with serrated edge texture
      float fronds = 0.0;
      float angles[7];
      angles[0] = 0.25; angles[1] = 0.95; angles[2] = 1.75;
      angles[3] = 2.55; angles[4] = 3.25; angles[5] = -0.35; angles[6] = -1.15;
      for (int i = 0; i < 7; i++) {
        float da = abs(mod(a - angles[i] + 3.14159, 6.28318) - 3.14159);
        float droop = 0.34 - 0.10 * sin(a * 2.0);
        float serrate = 0.055 * abs(sin(d * 38.0));
        float len = droop + 0.08 * (1.0 - abs(sin(angles[i])));
        float leaf = step(da, 0.24 * (1.0 - d / max(len, 0.01)) + serrate) * step(d, len);
        fronds = max(fronds, leaf);
      }
      if (fronds > 0.5) {
        vec3 leafDark = vec3(0.137, 0.420, 0.141);   // #236B24
        vec3 leafLight = vec3(0.263, 0.553, 0.157);  // #438D28
        float sunSide = smoothstep(-0.2, 0.25, cp.y + 0.25 * noise(cp * 20.0));
        col = mix(leafDark, leafLight, sunSide);
      }
    }
    return col;
  }

  vec3 tropicalBeach(vec2 p, float t) {
    // p roughly in [-1..1] inside vertical oval
    float y = p.y;

    // Pale blue sky (#BDEAFF) brightening to crisp horizon (#E6F7FF)
    vec3 skyTop = vec3(0.741, 0.918, 1.0);
    vec3 horizon = vec3(0.902, 0.969, 1.0);
    vec3 col = mix(horizon, skyTop, smoothstep(-0.02, 0.85, y));

    // Soft sunlit warmth
    float sun = exp(-length(p - vec2(-0.18, 0.42)) * 2.8);
    col += vec3(0.14, 0.14, 0.08) * sun;

    // Ocean band (#16BAC7 turquoise, #0798B5 deep band)
    if (y < -0.02) {
      float wave = 0.008 * sin(p.x * 16.0 + t * 2.2);
      vec3 deepSea = vec3(0.027, 0.596, 0.710);
      vec3 shallowSea = vec3(0.086, 0.729, 0.780);
      col = mix(shallowSea, deepSea, smoothstep(-0.24, -0.04, y + wave));
      // Subtle shimmering water lines
      float glint = smoothstep(0.76, 0.96, sin(p.x * 26.0 + t * 3.0) * cos(p.y * 55.0));
      col += vec3(0.32, 0.42, 0.40) * glint * smoothstep(-0.34, -0.05, y);
    }

    // Golden warm sandy beach (#FFDE91)
    float shore = -0.32 + 0.045 * sin(p.x * 3.2 - 0.6) + 0.015 * sin(p.x * 12.0 + t * 1.6);
    if (y < shore) {
      vec3 sand = vec3(1.0, 0.871, 0.569);
      vec3 sandHi = vec3(1.0, 0.945, 0.78);
      col = mix(sand, sandHi, smoothstep(-0.95, shore, y));
      // White surf foam along shoreline
      float foam = exp(-pow((y - shore) * 28.0, 2.0));
      col = mix(col, vec3(0.96, 0.99, 1.0), foam * 0.78);
    }

    // Small green bush at lower-left
    float bush = length((p - vec2(-0.46, -0.44)) / vec2(0.24, 0.14));
    if (bush < 1.0 + 0.16 * noise(p * 18.0)) {
      col = mix(vec3(0.137, 0.420, 0.141), vec3(0.263, 0.553, 0.157), smoothstep(-0.55, -0.34, p.y));
    }

    // Two distinct palm trees matching the video composition!
    // Left shorter palm
    col = drawPalm(col, p, vec2(-0.42, -0.48), 0.78, 0.14, 0.85);
    // Right taller palm
    col = drawPalm(col, p, vec2(0.30, -0.62), 1.18, -0.14, 1.08);

    // Subtle warm golden rim bounce inside the fiery opening
    float rim = smoothstep(0.62, 1.0, length(p));
    col += vec3(1.0, 0.64, 0.18) * rim * 0.36;
    return col;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    // Vertical oval portal (height:width ~ 1.6:1, matching the video!)
    vec2 oval = vec2(p.x / 0.64, p.y / 0.92);
    float r = length(oval);
    float ang = atan(oval.y, oval.x);

    float portalR = mix(0.06, 0.86, uOpen);

    // Irregular flickering flame perimeter (welding sparks style!)
    float n1 = fbm(vec2(ang * 5.0 + uTime * 3.8, r * 10.0 - uTime * 4.5));
    float n2 = fbm(vec2(ang * 12.0 - uTime * 6.0, r * 16.0 + uTime * 4.0));
    float wobble = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.085;
    float d = abs(r - portalR + wobble);

    float coreEdge = exp(-pow(d * 42.0, 2.0));
    float yellowEdge = exp(-pow(d * 18.0, 2.0)) * (0.65 + 0.65 * n1);
    float orangeHalo = exp(-pow(d * 7.2, 2.0));
    float jaggedSparks = pow(max(0.0, sin(ang * 18.0 - uTime * 12.0 + n2 * 6.0)), 8.0) * orangeHalo;

    vec3 whiteHot = vec3(1.0, 0.988, 0.882);  // #FFFCE1
    vec3 paleGold = vec3(1.0, 0.914, 0.565);  // #FFE990
    vec3 brightGold = vec3(1.0, 0.796, 0.333);// #FFCB55
    vec3 amber = vec3(0.922, 0.573, 0.184);   // #EB922F

    vec3 ringCol = amber * orangeHalo * 1.15
                 + brightGold * yellowEdge * 1.4
                 + whiteHot * coreEdge * 2.25
                 + paleGold * jaggedSparks * 1.3;
    ringCol *= uRingGlow;

    // Bright illustrated tropical beach masked cleanly inside the oval
    float inside = 1.0 - smoothstep(portalR - 0.03, portalR + 0.015, r + wobble * 0.45);
    inside *= smoothstep(0.06, 0.25, uOpen);
    vec3 beach = tropicalBeach(oval / max(portalR, 0.15), uTime);
    // Golden suction flare burst during absorption peak
    beach = mix(beach, whiteHot, uFlare * exp(-length(oval) * 1.8) * 0.92);

    vec3 col = beach * inside + ringCol;
    float ringAlpha = clamp((orangeHalo * 0.6 + yellowEdge * 0.85 + coreEdge) * uRingGlow, 0.0, 1.0);
    gl_FragColor = vec4(col, max(inside * 0.98, ringAlpha));
  }
`;

// Video-matched Doctor Doom Forged Steel Mask & Deep Forest Green Hood
const MASK_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const MASK_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uScanProgress; // 0 (top) -> 1 (fully revealed down past chin)
  uniform float uGreenGlow;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    // Top-to-bottom reveal coordinate: 0 at top of forehead, 1 at bottom of chin
    float v = 1.0 - clamp((vLocalPos.y + 0.56) / 1.12, 0.0, 1.0);
    if (v > uScanProgress) discard;

    // Glowing pale green-white horizontal scan bar at the reveal boundary
    float scanLine = exp(-pow((v - uScanProgress) * 28.0, 2.0)) * step(uScanProgress, 0.985);

    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    vec3 L = normalize(vec3(-0.7, 0.6, 1.0)); // Directional highlight from screen-left (matches video!)
    float diff = max(dot(N, L), 0.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 26.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    // Metallic face features mapped symmetrically in local space
    float ax = abs(vLocalPos.x);
    float y = vLocalPos.y;

    // Faceted center vertical ridge down forehead & nose
    float ridge = exp(-pow(ax * 22.0, 2.0)) * smoothstep(-0.22, 0.45, y);

    // Narrow deeply recessed dark eye slits
    float eyeY = y - 0.09;
    float eyeX = ax - 0.145;
    float eyeOpen = smoothstep(0.085, 0.048, length(vec2(eyeX * 0.85, eyeY * 2.4)));

    // Heavy angular metallic brow ridge above eyes
    float brow = exp(-pow((y - 0.175 + ax * 0.12) * 20.0, 2.0)) * smoothstep(0.32, 0.05, ax);

    // Sculpted mouth line & vertical jaw grooves
    float mouthLine = smoothstep(0.022, 0.004, abs(y + 0.23)) * smoothstep(0.16, 0.06, ax);
    float jawGrooves = smoothstep(0.65, 0.95, abs(sin(vLocalPos.x * 58.0))) * step(y, -0.25) * step(-0.46, y) * smoothstep(0.22, 0.05, ax);

    // Forged steel palette from video
    vec3 deep = vec3(0.031, 0.059, 0.055);     // #080F0E
    vec3 darkMetal = vec3(0.149, 0.200, 0.196);// #263332
    vec3 midSteel = vec3(0.396, 0.455, 0.443); // #657471
    vec3 silver = vec3(0.663, 0.710, 0.678);   // #A9B5AD
    vec3 hi = vec3(0.878, 0.925, 0.890);       // #E0ECE3

    vec3 col = mix(darkMetal, midSteel, diff * 0.85 + 0.15);
    col = mix(col, silver, clamp(diff * 0.9 + ridge * 0.45 + brow * 0.3, 0.0, 1.0));
    col += hi * spec * 0.85;
    col = mix(col, deep, clamp(eyeOpen * 0.96 + mouthLine * 0.85 + jawGrooves * 0.55, 0.0, 1.0));

    // Emerald green bounce light from energy spheres & overhead disc
    col += vec3(0.16, 0.96, 0.55) * (fresnel * 0.55 + diff * 0.25) * uGreenGlow;
    col += vec3(0.88, 1.0, 0.92) * scanLine * 2.2;

    gl_FragColor = vec4(col, 0.98);
  }
`;

const HOOD_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HOOD_FRAG = /* glsl */ `
  uniform float uScanProgress;
  uniform float uGreenGlow;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    float v = 1.0 - clamp((vLocalPos.y + 0.78) / 1.56, 0.0, 1.0);
    if (v > uScanProgress) discard;
    float scanLine = exp(-pow((v - uScanProgress) * 26.0, 2.0)) * step(uScanProgress, 0.985);

    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    vec3 L = normalize(vec3(-0.6, 0.7, 0.9));
    float diff = max(dot(N, L), 0.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.1);

    // Subtle fabric fold shading
    float fold = 0.5 + 0.5 * sin(vLocalPos.x * 16.0 + vLocalPos.y * 10.0);
    vec3 hoodDark = vec3(0.027, 0.220, 0.180);  // #07382E
    vec3 hoodMid = vec3(0.086, 0.463, 0.357);   // #16765B
    vec3 col = mix(hoodDark, hoodMid, diff * 0.75 + fold * 0.25);
    col += vec3(0.24, 0.95, 0.62) * fresnel * (0.28 + uGreenGlow * 0.75);
    col += vec3(0.88, 1.0, 0.92) * scanLine * 2.0;

    gl_FragColor = vec4(col, 0.97);
  }
`;

const RING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float ang = atan(p.y, p.x);

    float outer = exp(-pow((r - 0.88) * 34.0, 2.0));
    float mid = exp(-pow((r - 0.72) * 44.0, 2.0)) * smoothstep(0.3, 0.7, sin(ang * 16.0 - uTime * 4.5));
    float inner = exp(-pow((r - 0.56) * 40.0, 2.0)) * smoothstep(0.35, 0.65, cos(ang * 12.0 + uTime * 3.8));
    float square = exp(-pow((max(abs(p.x), abs(p.y)) - 0.62) * 28.0, 2.0)) * step(r, 0.92);

    float glow = outer * 1.4 + mid * 1.0 + inner * 0.85 + square * 0.6;
    vec3 gold = vec3(1.0, 0.796, 0.333);
    vec3 cream = vec3(1.0, 0.988, 0.882);
    vec3 col = mix(gold, cream, clamp(outer * 0.75, 0.0, 1.0)) * glow;
    gl_FragColor = vec4(col, clamp(glow * uOpacity, 0.0, 1.0));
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

    const amb = new THREE.AmbientLight(0xffffff, 0.7);
    const key = new THREE.DirectionalLight(0xffe0e4, 1.3);
    key.position.set(-1.4, 1.2, 2.5);
    this.scene.add(amb, key);

    this._initOpticBlast();
    this._initSorcererPortal();
    this._initSteelMask();
    this._initGoldRings();
  }

  _initOpticBlast() {
    this.visorGroup = new THREE.Group();
    this.visorGroup.visible = false;

    const visorGeo = new THREE.CylinderGeometry(
      0.46,
      0.46,
      0.20,
      38,
      1,
      true,
      -Math.PI * 0.33,
      Math.PI * 0.66
    );
    this.visorUniforms = { uTime: { value: 0 }, uCharge: { value: 0 }, uFire: { value: 0 } };
    const visorMat = new THREE.ShaderMaterial({
      vertexShader: VISOR_VERT,
      fragmentShader: VISOR_FRAG,
      uniforms: this.visorUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: true,
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0, -0.28);
    this.visorGroup.add(visorMesh);

    const housingMat = new THREE.MeshStandardMaterial({
      color: 0x15151c,
      metalness: 0.78,
      roughness: 0.28,
    });
    const bracketGeo = new THREE.BoxGeometry(0.055, 0.16, 0.38);
    const lb = new THREE.Mesh(bracketGeo, housingMat);
    lb.position.set(-0.37, 0, -0.02);
    const rb = new THREE.Mesh(bracketGeo, housingMat);
    rb.position.set(0.37, 0, -0.02);
    this.visorGroup.add(lb, rb);

    this.beamUniforms = { uTime: { value: 0 }, uIntensity: { value: 0 } };
    const beamMat = new THREE.ShaderMaterial({
      vertexShader: BEAM_VERT,
      fragmentShader: BEAM_FRAG,
      uniforms: this.beamUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const beamLen = 5.6;
    const beamGeo = new THREE.PlaneGeometry(beamLen, 0.56);
    beamGeo.translate(beamLen * 0.5, 0, 0);

    this.beamGroup = new THREE.Group();
    this.beamGroup.position.set(0, 0, 0.18);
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
      uFlare: { value: 0 },
    };
    const portalMat = new THREE.ShaderMaterial({
      vertexShader: PORTAL_VERT,
      fragmentShader: PORTAL_FRAG,
      uniforms: this.portalUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.portalMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), portalMat);
    this.portalGroup.add(this.portalMesh);

    const count = 170;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.sparkAngles = new Float32Array(count);
    this.sparkSpeeds = new Float32Array(count);
    this.sparkSpread = new Float32Array(count);
    this.sparkPhases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      this.sparkAngles[i] = Math.random() * Math.PI * 2;
      this.sparkSpeeds[i] = 1.6 + Math.random() * 2.8;
      this.sparkSpread[i] = Math.random();
      this.sparkPhases[i] = Math.random();
      const c = new THREE.Color().setHSL(0.08 + Math.random() * 0.06, 1.0, 0.65 + Math.random() * 0.3);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sg.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    this.sparkPoints = new THREE.Points(
      sg,
      new THREE.PointsMaterial({
        size: 0.04,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.portalGroup.add(this.sparkPoints);
    this.scene.add(this.portalGroup);
  }

  _initSteelMask() {
    this.maskGroup = new THREE.Group();
    this.maskGroup.visible = false;

    this.maskUniforms = {
      uTime: { value: 0 },
      uScanProgress: { value: 0 },
      uGreenGlow: { value: 0 },
    };
    this.hoodUniforms = {
      uScanProgress: { value: 0 },
      uGreenGlow: { value: 0 },
    };

    // Sculpted angular forged steel face plate
    const faceGeo = new THREE.SphereGeometry(0.42, 28, 28, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.14, Math.PI * 0.72);
    const pos = faceGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      // Taper lower jaw & sculpt angular cheekbones/nose ridge
      const jaw = y < 0 ? 1.0 - Math.min(0.36, -y * 0.78) : 1.0;
      x *= 0.92 * jaw;
      y *= 1.24;
      const ridgePush = Math.exp(-Math.pow(x * 7.5, 2.0)) * (y > -0.18 && y < 0.35 ? 0.08 : 0.0);
      z = z * 0.78 + ridgePush;
      pos.setXYZ(i, x, y, z);
    }
    faceGeo.computeVertexNormals();

    const faceMat = new THREE.ShaderMaterial({
      vertexShader: MASK_VERT,
      fragmentShader: MASK_FRAG,
      uniforms: this.maskUniforms,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
        faceMesh.position.set(0, -0.02, 0.04);

    // Forest green arched fabric hood surrounding the steel face
    const hoodGeo = new THREE.SphereGeometry(0.58, 30, 26, Math.PI * 0.85, Math.PI * 1.30, 0.02, Math.PI * 0.92);
    const hPos = hoodGeo.attributes.position;
    for (let i = 0; i < hPos.count; i++) {
      let x = hPos.getX(i);
      let y = hPos.getY(i);
      let z = hPos.getZ(i);
      x *= 0.96;
      y *= 1.28;
      // Point slightly at crown like Doctor Doom hood
      if (y > 0.3) y += 0.14 * Math.exp(-x * x * 12.0);
      hPos.setXYZ(i, x, y, z * 0.92);
    }
    hoodGeo.computeVertexNormals();

    const hoodMat = new THREE.ShaderMaterial({
      vertexShader: HOOD_VERT,
      fragmentShader: HOOD_FRAG,
      uniforms: this.hoodUniforms,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const hoodMesh = new THREE.Mesh(hoodGeo, hoodMat);
        hoodMesh.position.set(0, 0.04, -0.08);

    this.maskGroup.add(hoodMesh, faceMesh);
    this.scene.add(this.maskGroup);
  }

  _initGoldRings() {
    this.goldGroup = new THREE.Group();
    this.goldGroup.visible = false;
    this.goldUniforms = { uTime: { value: 0 }, uOpacity: { value: 0 } };
    const mat = new THREE.ShaderMaterial({
      vertexShader: RING_VERT,
      fragmentShader: RING_FRAG,
      uniforms: this.goldUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.goldRingMeshes = [0, 1, 2].map(() => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), mat);
      this.goldGroup.add(m);
      return m;
    });
    this.scene.add(this.goldGroup);
  }

  resize(width, height) {
    if (this.width === width && this.height === height) return;
    this.width = width;
    this.height = height;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  screenToWorld(nx, ny, z = 0) {
    const dist = this.camera.position.z - z;
    const halfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2) * dist;
    const halfW = halfH * this.camera.aspect;
    return {
      x: (nx * 2 - 1) * halfW,
      y: (1 - ny * 2) * halfH,
      worldWidth: halfW * 2,
      worldHeight: halfH * 2,
    };
  }

  hideAll() {
    this.visorGroup.visible = false;
    this.portalGroup.visible = false;
    this.maskGroup.visible = false;
    this.goldGroup.visible = false;
  }

  setOpticBlast({ visible, time, charge = 0, fire = 0, eyeCenter, eyeSpan, quaternion, beamScaleY = 1 }) {
    this.visorGroup.visible = visible;
    if (!visible) return;
    const p = this.screenToWorld(eyeCenter.x, eyeCenter.y, 0.0);
    this.visorGroup.position.set(p.x, p.y, 0.0);
    this.visorGroup.scale.setScalar(Math.max(0.28, (eyeSpan * p.worldWidth) / 0.34));
    if (quaternion) this.visorGroup.quaternion.copy(quaternion);
    else this.visorGroup.rotation.set(0, 0, 0);

    this.visorUniforms.uTime.value = time;
    this.visorUniforms.uCharge.value = charge;
    this.visorUniforms.uFire.value = fire;
    this.beamGroup.visible = fire > 0.02;
    this.beamGroup.scale.set(1, Math.max(0.18, beamScaleY * (0.5 + fire * 0.95)), 1);
    this.beamUniforms.uTime.value = time;
    this.beamUniforms.uIntensity.value = fire;
  }

  setSorcererPortal({ visible, time, center, radius = 0.44, open = 0, ringGlow = 0, flare = 0, dt = 0.016 }) {
    this.portalGroup.visible = visible;
    if (!visible) return;
    const p = this.screenToWorld(center.x, center.y, -0.1);
    this.portalGroup.position.set(p.x, p.y, -0.1);
    const scale = Math.max(0.45, radius * p.worldHeight * 1.18);
    this.portalMesh.scale.setScalar(scale);
    this.sparkPoints.scale.setScalar(scale);

    this.portalUniforms.uTime.value = time;
    this.portalUniforms.uOpen.value = open;
    this.portalUniforms.uRingGlow.value = ringGlow;
    this.portalUniforms.uFlare.value = flare;

    const rOval = THREE.MathUtils.lerp(0.06, 0.86, open);
    const arr = this.sparkPoints.geometry.attributes.position.array;
    for (let i = 0; i < this.sparkAngles.length; i++) {
      this.sparkAngles[i] -= this.sparkSpeeds[i] * dt;
      const life = (this.sparkPhases[i] + time * 1.7) % 1.0;
      const spray = life * (0.05 + this.sparkSpread[i] * 0.22) * ringGlow;
      const a = this.sparkAngles[i];
      arr[i * 3] = Math.cos(a) * 0.64 * (rOval + spray);
      arr[i * 3 + 1] = Math.sin(a) * 0.92 * (rOval + spray) - life * 0.06;
      arr[i * 3 + 2] = (this.sparkSpread[i] - 0.5) * 0.16;
    }
    this.sparkPoints.geometry.attributes.position.needsUpdate = true;
    this.sparkPoints.material.opacity = Math.min(1, ringGlow * 1.1);
  }

  setSteelMask({ visible, time, center, eyeSpan, quaternion, scanProgress = 1, greenGlow = 0 }) {
    this.maskGroup.visible = visible;
    if (!visible) return;
    const p = this.screenToWorld(center.x, center.y, 0.0);
    this.maskGroup.position.set(p.x, p.y - 0.02, 0.0);
    this.maskGroup.scale.setScalar(Math.max(0.32, (eyeSpan * p.worldWidth) / 0.30));
    if (quaternion) this.maskGroup.quaternion.copy(quaternion);
    else this.maskGroup.rotation.set(0, 0, 0);

    this.maskUniforms.uTime.value = time;
    this.maskUniforms.uScanProgress.value = scanProgress;
    this.maskUniforms.uGreenGlow.value = greenGlow;
    this.hoodUniforms.uScanProgress.value = scanProgress;
    this.hoodUniforms.uGreenGlow.value = greenGlow;
  }

  setGoldRings({ visible, time, center = { x: 0.5, y: 0.52 }, scale = 1, opacity = 0 }) {
    this.goldGroup.visible = visible;
    if (!visible) return;
    const p = this.screenToWorld(center.x, center.y, 0.0);
    this.goldGroup.position.set(p.x, p.y, 0.0);
    this.goldUniforms.uTime.value = time;
    this.goldUniforms.uOpacity.value = opacity;

    this.goldRingMeshes[0].rotation.set(1.18, 0.2, time * 1.4);
    this.goldRingMeshes[0].scale.setScalar(scale * 0.95);
    this.goldRingMeshes[1].rotation.set(0.95, -0.45, -time * 1.9);
    this.goldRingMeshes[1].scale.setScalar(scale * 0.72);
    this.goldRingMeshes[2].rotation.set(1.38, 0.52, time * 2.4);
    this.goldRingMeshes[2].scale.setScalar(scale * 1.15);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
    return this.canvas;
  }

  dispose() {
    this.renderer.dispose();
  }
}
