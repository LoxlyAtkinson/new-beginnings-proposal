import * as THREE from './vendor/three.module.js';

const STAGES = ['Website', 'Visibility', 'Enquiries', 'Bookings'];
const COLOR = { charcoal: 0x1d1a17, stone: 0xe8dfd2, ivory: 0xf4efe6, gold: 0xbc9b5d, bronze: 0x766342 };
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** A local architectural model. All rendering is driven by explicit input or a seek. */
export function initFoundationModel(canvas) {
  let stage = 0;
  let yaw = 0;
  let pitch = 0;
  let width = 1;
  let height = 1;
  let time = 0;
  let ready = false;
  let reason = 'Graphics are unavailable. Website → visibility → enquiries → bookings.';
  let destroyed = false;
  let renderer;
  const resources = new Set();
  const own = resource => { resources.add(resource); return resource; };
  const snapshot = () => ({ ready, reason, stage, stageName: STAGES[stage], rotation: { yaw, pitch }, width, height, time });
  const noop = () => {};
  const fallback = () => ({ ready: false, setStage: noop, rotate: noop, reset: noop, resize: noop, renderAt: noop, getState: snapshot, destroy: noop });

  if (!canvas || typeof canvas.getContext !== 'function') return fallback();
  try {
    // Preflight avoids Three's noisy unsupported-context creation path.
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!context) return fallback();
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  } catch {
    if (renderer) renderer.dispose();
    return fallback();
  }

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3.5, -3.5, 0.1, 60);
  camera.position.set(7.6, 6.3, 9.4);
  camera.lookAt(0, -0.1, 0);
  const parent = new THREE.Group();
  scene.add(parent);
  const architecture = new THREE.Group();
  parent.add(architecture);

  scene.add(new THREE.HemisphereLight(0xfff7e9, 0x514b41, 2.5));
  const key = new THREE.DirectionalLight(0xfff4df, 4.2);
  key.position.set(-4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -6;
  key.shadow.camera.right = key.shadow.camera.top = 6;
  key.shadow.camera.near = 0.1;
  key.shadow.camera.far = 30;
  key.shadow.bias = -0.0007;
  key.shadow.normalBias = 0.025;
  key.shadow.radius = 3;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 1.2);
  fill.position.set(5, 3, -5);
  scene.add(fill);

  const material = (color, extra = {}) => own(new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.04, ...extra }));
  const charcoal = material(COLOR.charcoal);
  const stone = material(COLOR.stone);
  const ivory = material(COLOR.ivory);
  const brass = material(COLOR.gold, { metalness: 0.65, roughness: 0.3 });
  const glass = material(0xc6c0ad, { transparent: true, opacity: 0.3, metalness: 0.15, roughness: 0.25, depthWrite: false, side: THREE.DoubleSide });
  const layers = STAGES.map(() => ({ group: new THREE.Group(), accents: [], surfaces: [], markers: [] }));
  layers.forEach(layer => architecture.add(layer.group));

  function box(group, x, y, z, sx, sy, sz, mat, edge = false) {
    const geometry = own(new THREE.BoxGeometry(sx, sy, sz));
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (edge) {
      const outline = new THREE.LineSegments(own(new THREE.EdgesGeometry(geometry)), own(new THREE.LineBasicMaterial({ color: COLOR.bronze, transparent: true, opacity: 0.45 })));
      mesh.add(outline);
    }
    return mesh;
  }

  function beam(group, from, to, radius, mat) {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const delta = end.clone().sub(start);
    const mesh = new THREE.Mesh(own(new THREE.CylinderGeometry(radius, radius, delta.length(), 12)), mat);
    mesh.position.copy(start.add(end).multiplyScalar(0.5));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  }

  function accent(layer, extra = {}) {
    const mat = material(COLOR.bronze, { metalness: 0.55, roughness: 0.35, emissive: 0x000000, ...extra });
    layer.accents.push(mat);
    return mat;
  }

  function perimeter(layer, y, w, d, thickness = 0.035) {
    const mat = accent(layer);
    box(layer.group, 0, y, d / 2, w, thickness, thickness, mat);
    box(layer.group, 0, y, -d / 2, w, thickness, thickness, mat);
    box(layer.group, w / 2, y, 0, thickness, thickness, d, mat);
    box(layer.group, -w / 2, y, 0, thickness, thickness, d, mat);
  }

  // A grounded plinth, shared by the four parts of the same house.
  box(architecture, 0, -1.88, 0, 5.22, 0.18, 3.92, charcoal, true);
  box(architecture, 0, -1.77, 0, 5.08, 0.045, 3.78, brass);
  const ground = new THREE.Mesh(own(new THREE.PlaneGeometry(30, 30)), own(new THREE.ShadowMaterial({ color: 0x1d1a17, opacity: 0.18 })));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2;
  ground.receiveShadow = true;
  scene.add(ground);

  // 01 / Website: the solid foundation and its deliberate plan/grid.
  const base = layers[0];
  const baseSurface = material(COLOR.stone);
  base.surfaces.push(baseSurface);
  box(base.group, 0, -1.58, 0, 4.95, 0.32, 3.65, baseSurface, true);
  perimeter(base, -1.405, 4.83, 3.53, 0.045);
  const baseAccent = accent(base);
  for (const x of [-1.52, 0, 1.52]) box(base.group, x, -1.41, 0, 0.018, 0.012, 3.45, baseAccent);
  for (const z of [-0.86, 0.86]) box(base.group, 0, -1.41, z, 4.72, 0.012, 0.018, baseAccent);
  // The entry route begins on this foundation, then connects every level.
  box(base.group, 0.6, -1.375, 1.48, 0.6, 0.06, 0.62, ivory);
  box(base.group, 0.6, -1.47, 1.89, 0.78, 0.09, 0.3, stone);
  box(base.group, 0.6, -1.59, 2.11, 0.94, 0.09, 0.24, stone);

  // 02 / Visibility: open framing makes the house legible from outside.
  const visibility = layers[1];
  const visibilityAccent = accent(visibility);
  box(visibility.group, 0, -0.7, 0, 4.63, 0.13, 3.3, ivory, true);
  perimeter(visibility, -0.62, 4.53, 3.2);
  for (const x of [-2.05, 2.05]) {
    for (const z of [-1.36, 1.36]) box(visibility.group, x, -1.065, z, 0.095, 0.69, 0.095, visibilityAccent);
  }
  // A rear window wall and side glazing; the front stays an accessible cutaway.
  box(visibility.group, 0, -1.06, -1.36, 3.99, 0.64, 0.025, glass);
  for (const x of [-1.02, 0, 1.02]) box(visibility.group, x, -1.06, -1.38, 0.032, 0.64, 0.045, visibilityAccent);
  box(visibility.group, -2.05, -1.06, 0, 0.025, 0.64, 2.64, glass);

  // 03 / Enquiries: a clear threshold and connected room for incoming interest.
  const enquiries = layers[2];
  const enquiriesAccent = accent(enquiries);
  box(enquiries.group, 0, 0.36, 0, 4.63, 0.14, 3.3, stone, true);
  perimeter(enquiries, 0.445, 4.53, 3.2);
  for (const x of [-2.05, 2.05]) {
    for (const z of [-1.36, 1.36]) box(enquiries.group, x, -0.14, z, 0.095, 0.92, 0.095, enquiriesAccent);
  }
  box(enquiries.group, 0, -0.15, -1.37, 4.05, 0.9, 0.025, glass);
  for (const x of [-1.02, 0, 1.02]) box(enquiries.group, x, -0.15, -1.38, 0.032, 0.9, 0.045, enquiriesAccent);
  // Deliberate open doorway, with a brass lintel and two jambs.
  for (const x of [0.13, 1.07]) box(enquiries.group, x, -0.17, 1.37, 0.075, 0.9, 0.075, enquiriesAccent);
  box(enquiries.group, 0.6, 0.27, 1.37, 1.02, 0.075, 0.075, enquiriesAccent);
  box(enquiries.group, 0.6, -0.614, 0.65, 0.55, 0.015, 1.33, enquiriesAccent);
  // A quiet interior bench reinforces the architectural model's scale.
  box(enquiries.group, -1.1, -0.4, -0.55, 1.12, 0.13, 0.54, ivory);
  for (const x of [-1.52, -0.68]) box(enquiries.group, x, -0.51, -0.55, 0.07, 0.23, 0.39, charcoal);

  // 04 / Bookings: the roof completes the structure, supported by earlier work.
  const bookings = layers[3];
  const roofSurface = material(COLOR.charcoal, { roughness: 0.55, metalness: 0.13 });
  bookings.surfaces.push(roofSurface);
  const roofAccent = accent(bookings);
  const halfSpan = 2.43;
  const rise = 1.02;
  const eaveY = 0.99;
  const roofAngle = Math.atan2(rise, halfSpan);
  for (const side of [-1, 1]) {
    const panel = box(bookings.group, side * halfSpan / 2, eaveY + rise / 2, 0, Math.hypot(halfSpan, rise), 0.12, 3.65, roofSurface, true);
    panel.rotation.z = -side * roofAngle;
    for (const z of [-1.83, 1.83]) beam(bookings.group, [side * halfSpan, eaveY, z], [0, eaveY + rise, z], 0.026, roofAccent);
    for (const x of [0.65, 1.3, 1.95]) {
      const seamY = eaveY + rise * (1 - x / halfSpan) + 0.065;
      box(bookings.group, side * x, seamY, 0, 0.018, 0.018, 3.57, roofAccent);
    }
  }
  beam(bookings.group, [0, 2.07, -1.87], [0, 2.07, 1.87], 0.035, roofAccent);
  for (const x of [-2.05, 2.05]) {
    for (const z of [-1.36, 1.36]) box(bookings.group, x, 0.72, z, 0.075, 0.57, 0.075, roofAccent);
  }
  // Structural gables make the roof read as part of this house at any rotation.
  for (const z of [-1.36, 1.36]) {
    beam(bookings.group, [-2.05, 0.99, z], [2.05, 0.99, z], 0.027, roofAccent);
    beam(bookings.group, [-2.05, 0.99, z], [0, 1.86, z], 0.027, roofAccent);
    beam(bookings.group, [2.05, 0.99, z], [0, 1.86, z], 0.027, roofAccent);
    beam(bookings.group, [0, 0.99, z], [0, 1.86, z], 0.022, roofAccent);
  }

  // One continuous brass spine joins the four stages; its markers select by form.
  const spineX = 2.66;
  const spineZ = 0.7;
  beam(architecture, [spineX, -1.58, spineZ], [spineX, 1.55, spineZ], 0.018, brass);
  [-1.58, -0.7, 0.36, 1.55].forEach((y, index) => {
    const layer = layers[index];
    const mat = accent(layer);
    beam(layer.group, [2.32, y, spineZ], [spineX, y, spineZ], 0.018, mat);
    const marker = new THREE.Mesh(own(new THREE.SphereGeometry(0.075, 20, 12)), mat);
    marker.position.set(spineX, y, spineZ);
    layer.group.add(marker);
    layer.markers.push(marker);
    // Four small inset strokes identify layer order without relying on colour.
    for (let stroke = 0; stroke <= index; stroke += 1) {
      box(layer.group, 2.35 + stroke * 0.065, y + 0.035, spineZ, 0.024, 0.07, 0.024, mat);
    }
  });

  ready = true;
  reason = '';
  function render() {
    if (!ready || destroyed) return;
    parent.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
  }
  function setStage(index) {
    if (destroyed || !Number.isFinite(Number(index))) return;
    stage = clamp(Math.round(Number(index)), 0, 3);
    layers.forEach((layer, layerIndex) => {
      const selected = layerIndex === stage;
      const established = layerIndex < stage;
      layer.accents.forEach(mat => {
        mat.color.setHex(selected ? COLOR.gold : established ? 0x9b8050 : COLOR.bronze);
        mat.emissive.setHex(selected ? 0x493010 : 0x000000);
        mat.emissiveIntensity = selected ? 0.32 : 0;
      });
      layer.markers.forEach(marker => marker.scale.setScalar(selected ? 1.65 : 0.85));
      layer.surfaces.forEach(mat => {
        mat.color.setHex(layerIndex === 3 ? selected ? 0x594b34 : COLOR.charcoal : selected ? COLOR.ivory : COLOR.stone);
      });
    });
    render();
  }
  function resize(w, h) {
    if (destroyed || !Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return;
    width = Math.max(1, Math.round(w));
    height = Math.max(1, Math.round(h));
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const viewHeight = Math.max(6.2, 7.75 / aspect);
    camera.left = -viewHeight * aspect / 2;
    camera.right = viewHeight * aspect / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.updateProjectionMatrix();
    render();
  }
  function rotate(dx, dy) {
    if (destroyed) return;
    if (Number.isFinite(dx)) yaw = ((yaw + dx) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    if (Number.isFinite(dy)) pitch = clamp(pitch + dy, -0.32, 0.32);
    render();
  }
  function reset() {
    yaw = 0;
    pitch = 0;
    render();
  }
  function renderAt(value) {
    if (Number.isFinite(value)) time = Math.max(0, value);
    // Intentionally static at rest. Seeking never overwrites the user's view/stage.
    render();
  }
  function lost(event) {
    event.preventDefault();
    ready = false;
    reason = 'Graphics were interrupted. Website → visibility → enquiries → bookings.';
  }
  function restored() {
    if (destroyed) return;
    ready = true;
    reason = '';
    render();
  }
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    ready = false;
    reason = 'Model disposed.';
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restored);
    resources.forEach(resource => resource.dispose());
    resources.clear();
    renderer.dispose();
    scene.clear();
  }
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  resize(canvas.clientWidth || canvas.width || 900, canvas.clientHeight || canvas.height || 650);
  setStage(0);
  return { get ready() { return ready; }, setStage, rotate, reset, resize, renderAt, getState: snapshot, destroy };
}
