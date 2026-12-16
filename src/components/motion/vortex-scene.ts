 import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Euler, PerspectiveCamera,
  Points, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from "three";

const rows = 52;
const columns = 104;
const compactCount = rows * columns;
const fullCount = compactCount * 2;
const tau = Math.PI * 2;
const verticalScale = .8;
const tilt = new Euler(-.48, .17, .24);
const palette = ["#3274f0", "#10cfff", "#a3f6ff", "#817aff"].map((color) => new Color(color));

function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

// Interleave a second set of samples for wide viewports, keeping every filament on mobile.
function samples() {
  const positions = new Float32Array(fullCount * 3);
  for (let i = 0; i < fullCount; i++) {
    const row = Math.floor(i / columns) % rows;
    const column = i % columns;
    const stagger = i < compactCount ? 0 : .5;
    positions[i * 3] = (column + stagger + row * .29) / columns * tau;
    positions[i * 3 + 1] = (row / (rows - 1)) ** 1.26;
    positions[i * 3 + 2] = random(i + 1);
  }
  return positions;
}

function frame(camera: PerspectiveCamera, width: number, height: number) {
  camera.aspect = width / height;
  camera.position.z = Math.max(12.8, 15.8 / camera.aspect);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

function pixelRatio(width: number) {
  return Math.min(window.devicePixelRatio || 1, width < 680 ? 1.25 : 1.5);
}

export function drawStaticVortex(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const data = samples();
  const camera = new PerspectiveCamera(40, 1, .1, 40);
  const point = new Vector3();
  const tints = palette.map((color) => color.getStyle());
  const render = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const ratio = pixelRatio(width);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    frame(camera, width, height);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.globalCompositeOperation = "lighter";
    const count = width < 680 ? compactCount : fullCount;
    for (let i = 0; i < count; i++) {
      const offset = i * 3;
      const angle = data[offset];
      const cross = data[offset + 1];
      const grain = data[offset + 2];
      const twist = angle * 3 + .38;
      const sweep = angle + .95 * cross ** 1.36;
      const radius = 1.46 + cross * (2.08 + 1.15 * Math.cos(twist));
      const depth = cross * 1.44 * Math.sin(twist);
      const edge = Math.exp(-cross * 15);
      const ridge = Math.exp(-Math.abs(cross - .43) * 30);
      const lobe = .5 + .5 * Math.cos(twist - 1.2);
      point.set(Math.cos(sweep) * radius, Math.sin(sweep) * radius * verticalScale, depth).applyEuler(tilt).project(camera);
      const size = (.65 + grain * .78 + edge * .84 + ridge * .32) * (width < 680 ? .85 : 1);
      context.globalAlpha = (.16 + edge * .66 + ridge * .32) * (1 - cross * .72) * (.54 + grain * .46);
      context.fillStyle = tints[edge > .45 ? 2 : lobe > .52 ? 1 : ridge > .52 ? 3 : 0];
      context.fillRect((point.x + 1) * width / 2 - size / 2, (1 - point.y) * height / 2 - size / 2, size, size);
    }
  };
  render();
  const observer = new ResizeObserver(render);
  observer.observe(canvas);
  return () => observer.disconnect();
}

export function animateVortex(canvas: HTMLCanvasElement, onUnavailable: () => void) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
  } catch {
    onUnavailable();
    return;
  }

  const camera = new PerspectiveCamera(40, 1, .1, 40);
  const scene = new Scene();
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(samples(), 3));
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      time: { value: 0 },
      pixelRatio: { value: 1 },
      blue: { value: palette[0] },
      cyan: { value: palette[1] },
      glint: { value: palette[2] },
      violet: { value: palette[3] },
    },
    vertexShader: `
      uniform float time;
      uniform float pixelRatio;
      uniform vec3 blue;
      uniform vec3 cyan;
      uniform vec3 glint;
      uniform vec3 violet;
      varying vec3 tint;
      varying float light;
      void main() {
        float cross = position.y;
        float grain = position.z;
        // Advect the samples along a continuous ribbon and let its folds breathe.
        float angle = position.x - time * (.105 - cross * .025);
        float twist = angle * 3. + .38 + .2 * sin(time * .31);
        float sweep = angle + .95 * pow(cross, 1.36);
        float radius = 1.46 + cross * (2.08 + 1.15 * cos(twist));
        float depth = cross * 1.44 * sin(twist);
        vec3 ribbon = vec3(cos(sweep) * radius, sin(sweep) * radius * ${verticalScale}, depth);
        vec4 view = modelViewMatrix * vec4(ribbon, 1.);
        gl_Position = projectionMatrix * view;

        float edge = exp(-cross * 15.);
        float ridge = exp(-abs(cross - .43) * 30.);
        float lobe = .5 + .5 * cos(twist - 1.2);
        float pulse = .8 + .2 * cos(angle * 5. + time * .85);
        tint = mix(mix(blue, cyan, lobe), violet, ridge * (1. - lobe) * .75);
        tint = mix(tint, glint, edge * (.58 + .42 * lobe));
        light = (.22 + edge * .72 + ridge * .43) * (1. - cross * .72) * pulse * (.54 + grain * .46);
        gl_PointSize = clamp((1.25 + grain + edge * 2.3 + ridge * .75) * (12.8 / -view.z), 1., 5.5) * pixelRatio;
      }
    `,
    fragmentShader: `
      varying vec3 tint;
      varying float light;
      void main() {
        float d = length(gl_PointCoord - .5);
        float core = 1. - smoothstep(.06, .24, d);
        float halo = (1. - smoothstep(.08, .5, d)) * .34;
        gl_FragColor = vec4(tint, (core * .66 + halo) * light);
        #include <colorspace_fragment>
      }
    `,
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false; // The shader maps sample coordinates into space.
  cloud.rotation.copy(tilt);
  scene.add(cloud);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    frame(camera, width, height);
    const ratio = pixelRatio(width);
    geometry.setDrawRange(0, width < 680 ? compactCount : fullCount);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    material.uniforms.pixelRatio.value = ratio;
    renderer.render(scene, camera);
  };
  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  let visible = false;
  let previous = 0;
  const tick = (now: number) => {
    if (previous) material.uniforms.time.value += Math.min((now - previous) / 1000, .05);
    previous = now;
    renderer.render(scene, camera);
  };
  const syncPlayback = () => {
    previous = 0;
    renderer.setAnimationLoop(visible && !document.hidden ? tick : null);
  };
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  });
  intersection.observe(canvas);
  document.addEventListener("visibilitychange", syncPlayback);
  canvas.addEventListener("webglcontextlost", onUnavailable);

  return () => {
    canvas.removeEventListener("webglcontextlost", onUnavailable);
    document.removeEventListener("visibilitychange", syncPlayback);
    renderer.setAnimationLoop(null);
    intersection.disconnect();
    resizeObserver.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
