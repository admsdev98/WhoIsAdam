import {
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  ShadowMaterial,
  Shape,
  Vector2,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { layerHeights, layerWeights } from './tower';

export interface LayerLook {
  color: string;
  /** SVG paths drawn on a 24 by 24 grid. */
  logos: string[];
}

const PLATE = { side: 5.6, corner: 0.75, thickness: 0.3, bevel: 0.05 };
const LOGO = { side: 1.22, depth: 0.18, columnGap: 1.75, rowGap: 2.75, grid: 24 };
const VIEW = { yaw: Math.PI / 4, elevation: 0.5, width: 9, height: 11.6, fieldOfView: 20 };
const STANDING_ANGLE = -0.3;
const POINTER_REACH = 0.14;
/** The layers above the lit one turn to glass, so they do not hide its logos. */
const GLASS_OPACITY = 0.14;
const OPENING_PER_SECOND = 1.1;
const MAX_PIXEL_RATIO = 2;
const NEUTRALS = {
  light: { plate: '#ffffff', logo: '#b4b9c9', litLogo: '#171923' },
  dark: { plate: '#3a4054', logo: '#747c96', litLogo: '#ffffff' },
};

function createPlateGeometry(): ExtrudeGeometry {
  const { side, corner, thickness, bevel } = PLATE;
  const half = side / 2;
  const shape = new Shape();
  shape.moveTo(-half + corner, -half);
  shape.lineTo(half - corner, -half);
  shape.quadraticCurveTo(half, -half, half, -half + corner);
  shape.lineTo(half, half - corner);
  shape.quadraticCurveTo(half, half, half - corner, half);
  shape.lineTo(-half + corner, half);
  shape.quadraticCurveTo(-half, half, -half, half - corner);
  shape.lineTo(-half, -half + corner);
  shape.quadraticCurveTo(-half, -half, -half + corner, -half);
  const geometry = new ExtrudeGeometry(shape, {
    depth: thickness,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  });
  return geometry.rotateX(-Math.PI / 2);
}

/** A logo in relief that stands on its base. */
function createLogoGeometry(path: string): ExtrudeGeometry {
  const { paths } = new SVGLoader().parse(`<svg><path d="${path}"/></svg>`);
  const shapes = paths.flatMap((item) => item.toShapes());
  const scale = LOGO.side / LOGO.grid;
  const geometry = new ExtrudeGeometry(shapes, {
    depth: LOGO.depth / scale,
    bevelSize: 0.12,
    bevelThickness: 0.35,
    bevelSegments: 2,
    curveSegments: 8,
  });
  // SVG counts downwards: turning it over keeps the faces looking outwards.
  return geometry
    .rotateX(Math.PI)
    .translate(-LOGO.grid / 2, LOGO.grid, LOGO.depth / scale)
    .scale(scale, scale, scale);
}

/** Rows that face the camera, although the plate is seen from a corner. */
function gridPlace(index: number, total: number): { x: number; z: number } {
  const columns = total > 4 ? 3 : 2;
  const rows = Math.ceil(total / columns);
  const across = ((index % columns) - (columns - 1) / 2) * LOGO.columnGap;
  const towards = (Math.floor(index / columns) - (rows - 1) / 2) * LOGO.rowGap;
  return {
    x: across * Math.cos(VIEW.yaw) - towards * Math.sin(VIEW.yaw),
    z: across * Math.sin(VIEW.yaw) + towards * Math.cos(VIEW.yaw),
  };
}

export function createTowerScene(
  canvas: HTMLCanvasElement,
  looks: LayerLook[],
  getTheme: () => 'light' | 'dark',
  onChoose: (layer: number) => void,
) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const world = new Scene();
  world.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  world.environmentIntensity = 0.55;
  const camera = new PerspectiveCamera(VIEW.fieldOfView, 1, 1, 120);
  const sun = new DirectionalLight('#ffffff', 2.1);
  sun.position.set(-3, 14, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 9, bottom: -9, far: 40 });
  const floor = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -3.9;
  floor.receiveShadow = true;

  const tower = new Group();
  world.add(tower, sun, floor);
  const plateGeometry = createPlateGeometry();
  const layers = looks.map(({ color, logos }) => {
    const plateMaterial = new MeshPhysicalMaterial({
      roughness: 0.38,
      clearcoat: 0.5,
      clearcoatRoughness: 0.3,
      transparent: true,
    });
    const logoMaterial = new MeshStandardMaterial({
      roughness: 0.4,
      metalness: 0.1,
      transparent: true,
    });
    const group = new Group();
    const plate = new Mesh(plateGeometry, plateMaterial);
    plate.castShadow = true;
    plate.receiveShadow = true;
    group.add(plate);
    const marks = logos.map((path, index) => {
      const mark = new Mesh(createLogoGeometry(path), logoMaterial);
      mark.rotation.order = 'YXZ';
      mark.castShadow = true;
      group.add(mark);
      return { mark, place: gridPlace(index, logos.length) };
    });
    tower.add(group);
    return { color: new Color(color), group, plate, plateMaterial, logoMaterial, marks };
  });

  const neutral = { plate: new Color(), logo: new Color(), litLogo: new Color() };
  const pointer = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  let layer = 0;
  let open = 0;
  let frame = 0;
  let previous = 0;

  const paint = () => {
    const colors = NEUTRALS[getTheme()];
    neutral.plate.set(colors.plate);
    neutral.logo.set(colors.logo);
    neutral.litLogo.set(colors.litLogo);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const halfAngle = Math.tan(MathUtils.degToRad(VIEW.fieldOfView / 2));
    const distance = Math.max(VIEW.height, VIEW.width / camera.aspect) / (2 * halfAngle);
    camera.position.set(
      0,
      Math.sin(VIEW.elevation) * distance,
      Math.cos(VIEW.elevation) * distance,
    );
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };

  const draw = (time: number) => {
    const weights = layerWeights(layer, layers.length);
    const heights = layerHeights(weights, MathUtils.smootherstep(open, 0, 1));
    tilt.x += (pointer.x - tilt.x) * 0.04;
    tilt.y += (pointer.y - tilt.y) * 0.04;
    tower.rotation.set(tilt.y * POINTER_REACH * 0.4, VIEW.yaw + tilt.x * POINTER_REACH, 0);

    // Shadows fade out halfway between two layers: there the glass stops casting them.
    sun.shadow.intensity = Math.abs(1 - 2 * (layer % 1));

    layers.forEach(({ color, group, plate, plateMaterial, logoMaterial, marks }, index) => {
      const glass = MathUtils.clamp(layer - index, 0, 1);
      const isSolid = glass < 0.5;
      const opacity = MathUtils.lerp(1, GLASS_OPACITY, glass);
      plate.castShadow = isSolid;
      plateMaterial.opacity = opacity;
      plateMaterial.depthWrite = isSolid;
      logoMaterial.opacity = opacity;
      const lit = weights[index] * open;
      group.position.y = heights[index];
      plateMaterial.color.lerpColors(neutral.plate, color, lit);
      logoMaterial.color.lerpColors(neutral.logo, neutral.litLogo, lit);
      marks.forEach(({ mark, place }, order) => {
        // One after another, so they rise like a wave.
        const stand = MathUtils.smootherstep(lit * 1.5 - order * (0.5 / marks.length), 0, 1);
        const lying = (1 - stand) * (LOGO.side / 2);
        const float = Math.sin(time * 1.1 + order * 0.9) * 0.05 * stand;
        mark.castShadow = isSolid;
        mark.rotation.set(MathUtils.lerp(-Math.PI / 2, STANDING_ANGLE, stand), -VIEW.yaw, 0);
        mark.position.set(
          place.x - Math.sin(VIEW.yaw) * lying,
          PLATE.thickness + PLATE.bevel + stand * 0.14 + float,
          place.z + Math.cos(VIEW.yaw) * lying,
        );
      });
    });
    renderer.render(world, camera);
  };

  const tick = (milliseconds: number) => {
    const seconds = Math.min((milliseconds - previous) / 1000, 0.05);
    previous = milliseconds;
    open = Math.min(open + seconds * OPENING_PER_SECOND, 1);
    draw(milliseconds / 1000);
    frame = requestAnimationFrame(tick);
  };

  const raycaster = new Raycaster();
  const layerUnder = (event: MouseEvent): number => {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * 2 - 1;
    const y = 1 - ((event.clientY - top) / height) * 2;
    raycaster.setFromCamera(new Vector2(x, y), camera);
    const [hit] = raycaster.intersectObjects(layers.map(({ plate }) => plate));
    return hit ? layers.findIndex(({ plate }) => plate === hit.object) : -1;
  };
  canvas.addEventListener('click', (event) => {
    const chosen = layerUnder(event);
    if (chosen >= 0) onChoose(chosen);
  });
  canvas.addEventListener('pointermove', (event) => {
    canvas.style.cursor = layerUnder(event) >= 0 ? 'pointer' : '';
  });
  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  });

  paint();
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    previous = performance.now();
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  }).observe(canvas);

  return {
    paint,
    setLayer(value: number) {
      layer = value;
    },
  };
}
