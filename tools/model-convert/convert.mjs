// Convert a Fusion GLB or OBJ/MTL export into a compact, web-ready GLB.
//
//   npm install
//   node convert.mjs path/to/MODEL.glb ../../products/<slug>/<slug>.glb
//   node convert.mjs path/to/MODEL.obj ../../products/<slug>/<slug>.glb
//
// What it does:
//   - GLB input (preferred): already in metres with correct colours; only optimized
//   - OBJ input: converted from millimetres to metres, and MTL sRGB colours to
//     linear glTF colours (otherwise colours look washed out)
//   - gives steel, aluminium and gold-pin materials a metallic finish
//   - centres the model, merges meshes and quantizes vertices to shrink the file
//   - avoids Draco/meshopt compression, which would make the viewer download a
//     decoder from Google's servers
import obj2gltf from 'obj2gltf';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { center, dedup, flatten, join, prune, quantize, weld } from '@gltf-transform/functions';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('Usage: node convert.mjs <input.obj> <output.glb>');
  process.exit(1);
}

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const fromObj = /\.obj$/i.test(input);
const doc = fromObj
  ? await io.readBinary(new Uint8Array(await obj2gltf(input, { binary: true })))
  : await io.read(input);
const root = doc.getRoot();

if (fromObj) {
  // OBJ from Fusion is in millimetres; glTF uses metres.
  const scene = root.getDefaultScene() || root.listScenes()[0];
  const wrapper = doc.createNode('model').setScale([0.001, 0.001, 0.001]);
  for (const n of scene.listChildren()) { scene.removeChild(n); wrapper.addChild(n); }
  scene.addChild(wrapper);
}

const lin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
for (const m of root.listMaterials()) {
  const name = m.getName();
  const metal = /Steel|Alumin|Opaque\(219,188,126\)|Opaque\(188,188,188\)/.test(name);
  if (fromObj) {
    const c = m.getBaseColorFactor();
    m.setBaseColorFactor([lin(c[0]), lin(c[1]), lin(c[2]), c[3]]);
  }
  m.setMetallicFactor(metal ? 0.9 : 0.0).setRoughnessFactor(metal ? 0.35 : 0.6);
}

await doc.transform(center({ pivot: 'below' }), dedup(), flatten(), join(), weld(), prune(), quantize());
await io.write(output, doc);
console.log(`Wrote ${output}`);
