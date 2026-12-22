// Measure the vertical span of the actual guide at each longitudinal station.
// Its two halves are mirrored. In lamp-local coordinates an outward step in
// X and a rearward step in Z both advance along a single guide.
import {Float32BufferAttribute} from 'three';

export function installGuideSection(material, mesh) {
  const geometry = mesh.geometry;
  const position = geometry.attributes.position;
  const index = geometry.index;
  const station = Array.from({length: position.count}, (_, i) =>
    Math.abs(position.getX(i)) - position.getZ(i));
  const edges = [];
  for (let f = 0; f < index.count; f += 3) {
    for (let corner = 0; corner < 3; corner++) {
      const a = index.getX(f + corner);
      const b = index.getX(f + (corner + 1) % 3);
      if (position.getX(a) < 0 || position.getX(b) < 0 || station[a] >= station[b]) continue;
      edges.push({lo: station[a], hi: station[b], y: position.getY(a),
        slope: (position.getY(b) - position.getY(a)) / (station[b] - station[a])});
    }
  }
  const section = station.map((s, i) => {
    let low = Infinity, high = -Infinity;
    for (const edge of edges) {
      if (s < edge.lo - .001 || s > edge.hi + .001) continue;
      const y = edge.y + (s - edge.lo) * edge.slope;
      low = Math.min(low, y);
      high = Math.max(high, y);
    }
    return high - low > .001 ? Math.max(-1, Math.min(1, 2 * (position.getY(i) - low) / (high - low) - 1)) : 0;
  });
  geometry.setAttribute('guideSection', new Float32BufferAttribute(section, 1));
  const previous = material.onBeforeCompile, previousKey = material.customProgramCacheKey();
  material.onBeforeCompile = function(shader, renderer) {
    previous.call(this, shader, renderer);
    shader.vertexShader = 'attribute float guideSection; varying float vGuideSection;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvGuideSection=guideSection;');
    shader.fragmentShader = 'varying float vGuideSection;\n' + shader.fragmentShader;
    const anchor = 'totalEmissiveRadiance*=v09GuideExitTransmission(';
    if (!shader.fragmentShader.includes(anchor)) throw Error('Missing LED exit interface');
    // Chord through a diffusing core with an elliptical cross section.
    // The molded surface retains its separate, view-dependent Fresnel lobe.
    shader.fragmentShader = shader.fragmentShader.replace(anchor, `
      float guideChord=sqrt(max(0.,1.-vGuideSection*vGuideSection));
      float extraction=(1.-exp(-1.6*guideChord))/(1.-exp(-1.6));
      totalEmissiveRadiance*=mix(.18,1.,extraction);
      ` + anchor);
  };
  material.customProgramCacheKey = () => previousKey + '|measured-guide-section-v10';
}
