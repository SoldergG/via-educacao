import {
  MeshDepthMaterial,
  MeshStandardMaterial,
  RGBADepthPacking,
  type WebGLProgramParametersWithUniforms,
} from "three";

/** Raio dos cantos na geometria unitária (ver `criarBloco` em cena.ts). */
export const RAIO_BASE = 0.2;

/*
  Cada bloco recebe o tamanho por atributo em vez de escala na matriz: assim o
  bisel tem sempre a mesma medida, como numa maqueta cortada à máquina.
*/
const VERTICE_DECL = /* glsl */ `
  attribute vec3 aTam;
  attribute vec2 aObra;
  varying vec3 vLoc;
  varying vec3 vTam;
  varying vec2 vObra;
  varying vec3 vNorLoc;
  varying float vAlt;
  vec3 talhar(vec3 p) {
    float r = min(0.022, min(aTam.x, min(aTam.y, aTam.z)) * 0.3);
    vec3 miolo = clamp(p, -(0.5 - ${RAIO_BASE.toFixed(2)}), 0.5 - ${RAIO_BASE.toFixed(2)});
    vec3 canto = (p - miolo) / ${RAIO_BASE.toFixed(2)};
    return miolo / (0.5 - ${RAIO_BASE.toFixed(2)}) * (aTam * 0.5 - r) + canto * r;
  }
`;

const VERTICE = /* glsl */ `
  vec3 transformed = talhar(position);
  vLoc = transformed;
  vTam = aTam;
  vObra = aObra;
  vNorLoc = normal;
  vAlt = (instanceMatrix * vec4(transformed, 1.0)).y;
`;

const FRAGMENTO_DECL = /* glsl */ `
  varying vec3 vLoc;
  varying vec3 vTam;
  varying vec2 vObra;
  varying vec3 vNorLoc;
  varying float vAlt;
  float gVidro = 0.0;
  // f é a largura de um pixel, medida antes do fract() para não abrir fendas.
  float faixa(float v, float meio, float f) {
    return 1.0 - smoothstep(meio - f, meio + f, abs(v));
  }
`;

/* aObra.x: 0 cubo do logótipo, 1 edifício pronto. aObra.y: 1 se tem janelas. */
const FRAGMENTO_COR = /* glsl */ `
  #include <color_fragment>
  {
    float parede = 1.0 - smoothstep(0.35, 0.65, abs(vNorLoc.y));
    float base = mix(0.7, 1.0, smoothstep(0.0, 0.62, vAlt));
    diffuseColor.rgb *= mix(1.0, base, parede * vObra.x);

    // cobertura rebaixada, com guarda a toda a volta
    vec2 borda = vTam.xz * 0.5 - abs(vLoc.xz);
    float dentro = smoothstep(0.045, 0.045 + fwidth(borda.x) + fwidth(borda.y) + 0.004, min(borda.x, borda.y));
    float grande = smoothstep(0.24, 0.32, min(vTam.x, vTam.z));
    diffuseColor.rgb *= 1.0 - 0.1 * dentro * grande * smoothstep(0.65, 0.9, vNorLoc.y) * vObra.x;

    if (vObra.y > 0.5) {
      bool lateral = abs(vNorLoc.x) > abs(vNorLoc.z);
      float h = lateral ? vLoc.z : vLoc.x;
      float w = (lateral ? vTam.z : vTam.x) - 0.12;
      float n = max(2.0, floor(w / 0.2));
      float pisos = vTam.y > 0.8 ? 2.0 : 1.0;
      float u = (h / w + 0.5) * n;
      float v = ((vLoc.y + vTam.y * 0.5) / vTam.y - 0.12) / 0.76 * pisos;
      float quadro = step(0.0, u) * step(u, n) * step(0.0, v) * step(v, pisos);
      float fu = max(length(vec2(dFdx(u), dFdy(u))), 1e-4) * 0.7;
      float fv = max(length(vec2(dFdx(v), dFdy(v))), 1e-4) * 0.7;
      vec2 cel = vec2(fract(u), fract(v)) - 0.5;
      gVidro = faixa(cel.x, 0.27, fu) * faixa(cel.y, 0.27, fv) * quadro * parede;
      // ao longe as janelas passam a tom médio, sem cintilar
      gVidro = mix(gVidro, 0.29 * quadro * parede, smoothstep(0.35, 0.8, max(fu, fv)));
      gVidro *= smoothstep(0.85, 1.0, vObra.x);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(0.4, 0.2, smoothstep(0.12, 0.2, cel.y)), gVidro);
    }
  }
`;

function preparar(shader: WebGLProgramParametersWithUniforms) {
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", `#include <common>\n${VERTICE_DECL}`)
    .replace("#include <begin_vertex>", VERTICE);
}

export function materialBlocos() {
  const m = new MeshStandardMaterial({ roughness: 0.62 });
  m.onBeforeCompile = (shader) => {
    preparar(shader);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FRAGMENTO_DECL}`)
      .replace("#include <color_fragment>", FRAGMENTO_COR)
      .replace(
        "#include <roughnessmap_fragment>",
        "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.18, gVidro);"
      );
  };
  return m;
}

/** O mesmo recorte para as sombras. */
export function materialSombra() {
  const m = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  m.onBeforeCompile = preparar;
  return m;
}
