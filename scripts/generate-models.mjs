import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { writeFileSync, mkdirSync } from "fs";

// GLTFExporter expects browser APIs; polyfill FileReader for Node (Blob is global).
class FileReaderPolyfill {
  constructor() {
    this._cbs = [];
  }
  addEventListener(type, cb) {
    if (type === "loadend") this._cbs.push(cb);
  }
  _done() {
    if (typeof this.onloadend === "function") this.onloadend();
    this._cbs.forEach((cb) => cb());
  }
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      this._done();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = "data:application/octet-stream;base64," + Buffer.from(buf).toString("base64");
      this._done();
    });
  }
}
globalThis.FileReader = globalThis.FileReader || FileReaderPolyfill;

// ── SUPERCAR ──────────────────────────────────────────────
function buildSupercar() {
  const group = new THREE.Group();
  group.name = "supercar";

  const bodyMat = new THREE.MeshStandardMaterial({ name: "body_paint", color: new THREE.Color("#1a237e"), metalness: 0.9, roughness: 0.1 });
  const glassMat = new THREE.MeshStandardMaterial({ name: "glass", color: new THREE.Color("#88ccff"), metalness: 0, roughness: 0, transparent: true, opacity: 0.3 });
  const tireMat = new THREE.MeshStandardMaterial({ name: "tire", color: new THREE.Color("#111111"), metalness: 0, roughness: 0.9 });
  const rimMat = new THREE.MeshStandardMaterial({ name: "rim", color: new THREE.Color("#aaaaaa"), metalness: 1.0, roughness: 0.1 });
  const lightMat = new THREE.MeshStandardMaterial({ name: "headlight", color: new THREE.Color("#ffffff"), emissive: new THREE.Color("#ffffaa"), emissiveIntensity: 3.0 });

  const add = (geo, mat, name, pos, rotZ = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.name = name;
    m.position.set(...pos);
    if (rotZ) m.rotation.z = rotZ;
    group.add(m);
    return m;
  };

  add(new THREE.BoxGeometry(0.9, 0.18, 1.6), bodyMat, "body_nose", [-1.55, 0.18, 0], 0.15);
  add(new THREE.BoxGeometry(1.1, 0.22, 1.72), bodyMat, "hood", [-0.8, 0.35, 0], -0.12);
  add(new THREE.BoxGeometry(3.8, 0.28, 1.82), bodyMat, "body_main", [0.1, 0.22, 0]);
  add(new THREE.BoxGeometry(1.4, 0.38, 1.42), bodyMat, "body_cabin", [0.15, 0.58, 0]);
  add(new THREE.BoxGeometry(0.9, 0.38, 1.92), bodyMat, "body_rear", [1.3, 0.38, 0]);
  add(new THREE.BoxGeometry(0.55, 0.14, 1.72), bodyMat, "diffuser", [1.85, 0.14, 0], -0.25);
  add(new THREE.BoxGeometry(0.08, 0.22, 1.62), bodyMat, "rear_wing", [1.82, 0.72, 0]);
  add(new THREE.BoxGeometry(0.55, 0.06, 1.72), bodyMat, "rear_wing_blade", [1.6, 0.84, 0]);
  add(new THREE.BoxGeometry(0.72, 0.32, 1.38), glassMat, "glass_windscreen", [0.58, 0.66, 0], -0.42);
  add(new THREE.BoxGeometry(0.55, 0.26, 1.3), glassMat, "glass_rear", [-0.38, 0.68, 0], 0.38);
  [-0.71, 0.71].forEach((z, i) => add(new THREE.BoxGeometry(1.2, 0.28, 0.04), glassMat, `glass_side_${i}`, [0.12, 0.62, z]));
  [-0.62, 0.62].forEach((z, i) => {
    add(new THREE.BoxGeometry(0.22, 0.06, 0.28), lightMat, `headlight_${i}`, [-1.88, 0.28, z]);
    add(new THREE.BoxGeometry(0.04, 0.04, 0.55), lightMat, `drl_${i}`, [-1.78, 0.32, z]);
  });
  const tlMat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#ff0000"), emissive: new THREE.Color("#ff2200"), emissiveIntensity: 2.0 });
  [-0.72, 0.72].forEach((z, i) => add(new THREE.BoxGeometry(0.06, 0.1, 0.38), tlMat, `taillight_${i}`, [1.92, 0.32, z]));

  const wheelPositions = [
    [-1.3, -0.02, -0.96, "fl"], [-1.3, -0.02, 0.96, "fr"],
    [1.3, -0.02, -0.96, "rl"], [1.3, -0.02, 0.96, "rr"],
  ];
  wheelPositions.forEach(([x, y, z, name]) => {
    const wGroup = new THREE.Group();
    wGroup.name = `wheel_${name}`;
    wGroup.position.set(x, y, z);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.14, 16, 32), tireMat);
    tire.name = `tire_${name}`;
    tire.rotation.x = Math.PI / 2;
    wGroup.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 32), rimMat);
    rim.name = `rim_${name}`;
    rim.rotation.x = Math.PI / 2;
    wGroup.add(rim);
    for (let s = 0; s < 5; s++) {
      const angle = (s / 5) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.04), rimMat);
      spoke.position.set(Math.cos(angle) * 0.14, 0, Math.sin(angle) * 0.14);
      spoke.rotation.z = angle;
      spoke.name = `spoke_${name}_${s}`;
      wGroup.add(spoke);
    }
    const calMat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#C9A84C"), metalness: 0.8, roughness: 0.2 });
    const cal = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.22), calMat);
    cal.name = `caliper_${name}`;
    cal.position.set(0, 0.14, 0);
    wGroup.add(cal);
    group.add(wGroup);
  });

  [-0.92, 0.92].forEach((z, i) => add(new THREE.BoxGeometry(2.8, 0.1, 0.08), bodyMat, `skirt_${i}`, [0.1, 0.08, z]));
  return group;
}

// ── F1 CAR ────────────────────────────────────────────────
function buildF1Car() {
  const group = new THREE.Group();
  group.name = "f1car";

  const bodyMat = new THREE.MeshStandardMaterial({ name: "body_paint", color: new THREE.Color("#0a0a0a"), metalness: 0.8, roughness: 0.15 });
  const redMat = new THREE.MeshStandardMaterial({ name: "accent_red", color: new THREE.Color("#E8002D"), metalness: 0.6, roughness: 0.2, emissive: new THREE.Color("#E8002D"), emissiveIntensity: 0.3 });
  const carbonMat = new THREE.MeshStandardMaterial({ name: "carbon", color: new THREE.Color("#1a1a1a"), metalness: 0.3, roughness: 0.6 });
  const tireMat = new THREE.MeshStandardMaterial({ name: "tire", color: new THREE.Color("#222222"), metalness: 0, roughness: 0.95 });
  const rimMat = new THREE.MeshStandardMaterial({ name: "rim", color: new THREE.Color("#888888"), metalness: 1.0, roughness: 0.05 });

  const add = (geo, mat, name, pos, rot = [0, 0, 0]) => {
    const m = new THREE.Mesh(geo, mat);
    m.name = name;
    m.position.set(...pos);
    m.rotation.set(...rot);
    group.add(m);
    return m;
  };

  add(new THREE.BoxGeometry(3.2, 0.32, 0.72), bodyMat, "chassis", [0, 0.22, 0]);

  const nosePts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    nosePts.push(new THREE.Vector2(0.36 * (1 - t) * (1 - t), t * 1.2));
  }
  const noseMesh = new THREE.Mesh(new THREE.LatheGeometry(nosePts, 8), redMat);
  noseMesh.name = "nose_cone";
  noseMesh.rotation.z = -Math.PI / 2;
  noseMesh.rotation.y = Math.PI / 2;
  noseMesh.position.set(-2.4, 0.22, 0);
  noseMesh.scale.set(1, 0.55, 1);
  group.add(noseMesh);

  add(new THREE.BoxGeometry(0.7, 0.38, 0.62), bodyMat, "cockpit", [0.1, 0.46, 0]);

  const haloShape = new THREE.Shape();
  haloShape.absarc(0, 0, 0.42, 0, Math.PI, false);
  const haloHole = new THREE.Path();
  haloHole.absarc(0, 0, 0.34, 0, Math.PI, true);
  haloShape.holes.push(haloHole);
  const halo = new THREE.Mesh(new THREE.ExtrudeGeometry(haloShape, { depth: 0.06, bevelEnabled: false }), carbonMat);
  halo.name = "halo";
  halo.position.set(0.28, 0.48, 0.03);
  halo.rotation.y = Math.PI / 2;
  group.add(halo);

  add(new THREE.BoxGeometry(0.62, 0.44, 0.42), bodyMat, "airbox", [0.62, 0.66, 0]);

  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(0.7, 0);
  finShape.lineTo(0.7, 0.55);
  finShape.lineTo(0, 0.28);
  finShape.closePath();
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.03, bevelEnabled: false }), bodyMat);
  fin.name = "shark_fin";
  fin.position.set(0.68, 0.58, -0.015);
  group.add(fin);

  [-0.46, 0.46].forEach((z, i) => add(new THREE.BoxGeometry(1.55, 0.28, 0.32), bodyMat, `sidepod_${i === 0 ? "l" : "r"}`, [0.42, 0.22, z]));

  add(new THREE.BoxGeometry(0.18, 0.04, 1.82), redMat, "front_wing", [-2.55, 0.06, 0]);
  [-0.91, 0.91].forEach((z, i) => add(new THREE.BoxGeometry(0.28, 0.2, 0.04), redMat, `fw_endplate_${i}`, [-2.48, 0.12, z]));
  add(new THREE.BoxGeometry(0.22, 0.03, 1.62), redMat, "front_wing_flap", [-2.5, 0.11, 0], [0, 0, 0.15]);

  add(new THREE.BoxGeometry(0.06, 0.04, 1.22), redMat, "rear_wing", [1.72, 0.88, 0]);
  [-0.61, 0.61].forEach((z, i) => add(new THREE.BoxGeometry(0.06, 0.52, 0.04), carbonMat, `rw_upright_${i}`, [1.72, 0.64, z]));
  add(new THREE.BoxGeometry(0.06, 0.03, 1.1), redMat, "drs_flap", [1.68, 0.95, 0]);

  add(new THREE.BoxGeometry(3.8, 0.04, 1.52), carbonMat, "floor", [0, 0.05, 0]);
  add(new THREE.BoxGeometry(0.62, 0.18, 1.32), carbonMat, "diffuser", [1.72, 0.14, 0], [0, 0, -0.35]);

  const f1WheelPositions = [
    [-1.62, 0.0, -0.88, "fl"], [-1.62, 0.0, 0.88, "fr"],
    [1.48, 0.0, -0.88, "rl"], [1.48, 0.0, 0.88, "rr"],
  ];
  f1WheelPositions.forEach(([x, y, z, name]) => {
    const wg = new THREE.Group();
    wg.name = `wheel_${name}`;
    wg.position.set(x, y, z);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.15, 16, 32), tireMat);
    tire.name = `tire_${name}`;
    tire.rotation.x = Math.PI / 2;
    wg.add(tire);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.08, 16), rimMat);
    disc.name = `disc_${name}`;
    disc.rotation.x = Math.PI / 2;
    wg.add(disc);
    const duct = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 8, 16, Math.PI * 0.6), carbonMat);
    duct.name = `duct_${name}`;
    duct.rotation.x = Math.PI / 2;
    duct.rotation.z = -0.5;
    wg.add(duct);
    group.add(wg);
  });

  [[-1.62, "f"], [1.48, "r"]].forEach(([x, pos]) => {
    [-1, 1].forEach((side) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.04), carbonMat);
      arm.name = `suspension_${pos}_${side > 0 ? "r" : "l"}`;
      arm.position.set(x, 0.2, side * 0.45);
      arm.rotation.z = side * 0.15;
      group.add(arm);
    });
  });

  return group;
}

// ── EXPORT ────────────────────────────────────────────────
function exportGLB(scene, filename) {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      scene,
      (result) => {
        if (result instanceof ArrayBuffer) {
          writeFileSync(filename, Buffer.from(result));
          console.log("Wrote", filename, Math.round(result.byteLength / 1024) + "KB");
          resolve();
        } else {
          reject(new Error("Expected binary GLB"));
        }
      },
      (err) => reject(err),
      { binary: true, embedImages: true }
    );
  });
}

mkdirSync("public/models", { recursive: true });

const supercarScene = new THREE.Scene();
supercarScene.add(buildSupercar());
await exportGLB(supercarScene, "public/models/supercar_generated.glb");

const f1Scene = new THREE.Scene();
f1Scene.add(buildF1Car());
await exportGLB(f1Scene, "public/models/f1car.glb");

console.log("Done. GLB files written to public/models/");
