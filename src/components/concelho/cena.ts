import {
  BasicShadowMap,
  BoxGeometry,
  BufferGeometry,
  Color,
  CurvePath,
  DirectionalLight,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  InstancedBufferAttribute,
  InstancedMesh,
  LineCurve3,
  Material,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import dados from "./concelho.json";
import { materialBlocos, materialSombra, RAIO_BASE } from "./materiais";

/** Etapas da história: 0 logótipo, 1 concelho, 2 refeitórios, 3 transportes, 4 AEC, 5 Carta Educativa. */
export const ETAPAS = 6;

/** Cor da página atrás da cena; a neblina ao longe desfaz-se nela. */
export const FUNDO = "#e6eeeb";

type Plano = { olho: [number, number, number]; alvo: [number, number, number] };

const PLANOS: Plano[] = [
  { olho: [-5, 6.2, 23], alvo: [0, 4.7, 0] },
  { olho: [-19.4, 23.6, 45], alvo: [1.3, 0, 0.3] },
  { olho: [-11.4, 5, 5.6], alvo: [-6.4, 0.35, -2.9] },
  { olho: [4.5, 12, 19.5], alvo: [-0.4, 0, -0.4] },
  { olho: [1.2, 4.4, 9.4], alvo: [-3.4, 0.35, 2.7] },
  { olho: [0, 48, 10], alvo: [0, 0, 0] },
];

const FOCO: Record<number, string[]> = {
  2: ["refeitorio", "escola"],
  3: ["escola"],
  4: ["aec"],
  5: ["escola"],
};
const COM_JANELAS = new Set(["refeitorio", "escola", "aec"]);

/** Recuo da câmara por etapa em ecrãs altos. */
const RECUO = [1.75, 2.22, 1.6, 1.8, 1.5, 2.3];
/** Desvio lateral do alvo por etapa em ecrãs altos, para centrar o motivo. */
const DESVIO = [0, -0.6, -0.9, 0, 0, 0];

const PALIDO = new Color("#f3f8f5");
const CORES_ZONA = ["#73baa8", "#c3e0d7", "#24a58c"];

const limitar = (v: number) => Math.min(1, Math.max(0, v));
const mistura = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (v: number) => {
  const t = limitar(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
/** Sai depressa e assenta devagar, sem ressalto. */
const pousar = (v: number) => 1 - Math.pow(1 - limitar(v), 4);

/** Ecrãs onde o texto fica ao lado da maqueta. Igual à variante `lado` em globals.css. */
export const AO_LADO = "(min-width: 1024px), (min-width: 640px) and (max-height: 500px)";

/** Quanto cada etapa cede ao espaço disponível: 1 mostra a maqueta inteira, 0 é um plano próximo. */
const INTEIRA = [0.6, 1, 0, 0.25, 0, 1];

export type Cena = {
  /** `etapa` é contínua, de 0 a ETAPAS - 1; `px`/`py` são o ponteiro, de -1 a 1. */
  desenhar: (etapa: number, segundos: number, px?: number, py?: number) => void;
  redimensionar: (largura: number, altura: number, qualidade?: number) => void;
  preparar: () => Promise<unknown>;
  destruir: () => void;
};

/**
 * Há aparelhos que não comparam profundidades e devolvem tudo à sombra. Desenha
 * um plano iluminado sem nada à frente: se sair escuro, as sombras não servem.
 */
function sombrasFiaveis(renderer: WebGLRenderer) {
  const cena = new Scene();
  const sol = new DirectionalLight("#ffffff", 1);
  sol.position.set(0, 0, 5);
  sol.castShadow = true;
  sol.shadow.mapSize.setScalar(16);
  const plano = new Mesh(new PlaneGeometry(4, 4), new ShadowMaterial({ opacity: 1 }));
  plano.receiveShadow = true;
  cena.add(sol, plano);
  const camara = new PerspectiveCamera(30, 1, 0.1, 10);
  camara.position.z = 3;
  const alvo = new WebGLRenderTarget(4, 4);
  const pixel = new Uint8Array(4);
  renderer.shadowMap.needsUpdate = true;
  renderer.setRenderTarget(alvo);
  renderer.setClearColor("#000000", 0);
  renderer.clear();
  renderer.render(cena, camara);
  renderer.readRenderTargetPixels(alvo, 2, 2, 1, 1, pixel);
  renderer.setRenderTarget(null);
  alvo.dispose();
  plano.geometry.dispose();
  plano.material.dispose();
  sol.dispose();
  return pixel[3] < 128;
}

export function criarCena(canvas: HTMLCanvasElement): Cena {
  const movel = matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  // As sombras só se recalculam quando alguma peça se mexe.
  renderer.shadowMap.autoUpdate = false;
  if (!sombrasFiaveis(renderer)) renderer.shadowMap.type = BasicShadowMap;

  const cena = new Scene();
  const neblina = new Fog(FUNDO, 10, 100);
  cena.fog = neblina;
  const camara = new PerspectiveCamera(30, 1, 0.5, 160);

  // Luz de estúdio: ambiente claro e um "sol" largo. Vários focos muito
  // próximos somam-se numa penumbra que abre com a distância, como num softbox.
  const pmrem = new PMREMGenerator(renderer);
  const sala = new RoomEnvironment();
  const ambiente = pmrem.fromScene(sala, 0.04);
  sala.dispose();
  pmrem.dispose();
  cena.environment = ambiente.texture;
  cena.environmentIntensity = 0.26;
  cena.add(new HemisphereLight("#ffffff", "#8fb8a8", 0.95));

  const FOCOS = movel ? 2 : 5;
  for (let i = 0; i < FOCOS; i++) {
    const a = (i / FOCOS) * Math.PI * 2;
    const abertura = movel ? 0.45 : 0.85;
    const sol = new DirectionalLight("#fff3e2", 2.9 / FOCOS);
    sol.position.set(-15 + Math.cos(a) * abertura, 15 + Math.sin(a) * abertura, 8 - Math.cos(a) * abertura);
    sol.castShadow = true;
    sol.shadow.mapSize.setScalar(movel ? 1024 : 2048);
    sol.shadow.camera.left = -17;
    sol.shadow.camera.right = 17;
    sol.shadow.camera.top = 13;
    sol.shadow.camera.bottom = -13;
    sol.shadow.camera.near = 4;
    sol.shadow.camera.far = 44;
    sol.shadow.normalBias = 0.045;
    sol.shadow.bias = -0.0004;
    sol.shadow.radius = 2.5;
    cena.add(sol);
  }

  const descartaveis: { dispose: () => void }[] = [ambiente];
  const guardar = <T extends BufferGeometry | Material>(x: T) => {
    descartaveis.push(x);
    return x;
  };

  // Peças: cubos do mosaico que passam a edifícios
  const pecas = dados.pecas;
  const geoBloco = guardar(new RoundedBoxGeometry(1, 1, 1, movel ? 2 : 3, RAIO_BASE));
  const tamanhos = new InstancedBufferAttribute(new Float32Array(pecas.length * 3), 3);
  const obra = new InstancedBufferAttribute(new Float32Array(pecas.length * 2), 2);
  tamanhos.setUsage(DynamicDrawUsage);
  obra.setUsage(DynamicDrawUsage);
  geoBloco.setAttribute("aTam", tamanhos);
  geoBloco.setAttribute("aObra", obra);
  const malha = new InstancedMesh(geoBloco, guardar(materialBlocos()), pecas.length);
  malha.instanceMatrix.setUsage(DynamicDrawUsage);
  malha.customDepthMaterial = guardar(materialSombra());
  malha.castShadow = true;
  malha.receiveShadow = true;
  malha.frustumCulled = false;
  cena.add(malha);
  const coresLogo = pecas.map((p) => new Color(p.lc));
  const coresCidade = pecas.map((p) => new Color(p.c));

  // A construção avança em onda, da câmara municipal para fora.
  const [bx, bz] = dados.base;
  const alcance = Math.hypot(bx, bz) / 2;
  const ordem = pecas.map((p) => limitar((Math.hypot(p.p[0], p.p[2]) / alcance) * 0.8 + p.d * 0.2));

  // Base da maqueta e quarteirões
  const [qx, qz] = dados.quarteirao;
  const base = new Group();
  const ruas = new Mesh(
    guardar(new BoxGeometry(bx, 0.1, bz)),
    guardar(new MeshStandardMaterial({ color: "#bfd3ca", roughness: 0.9 }))
  );
  ruas.position.y = -0.05;
  ruas.receiveShadow = true;
  const plinto = new Mesh(
    guardar(new RoundedBoxGeometry(bx + 0.24, 0.64, bz + 0.24, 3, 0.04)),
    guardar(new MeshStandardMaterial({ color: "#0b3b2e", roughness: 0.42 }))
  );
  plinto.position.y = -0.4;
  plinto.receiveShadow = true;
  plinto.castShadow = true;
  base.add(ruas, plinto);

  const corQuarteirao = new Color("#eaf1ed");
  const matZonas = CORES_ZONA.map(() =>
    guardar(new MeshStandardMaterial({ color: corQuarteirao, roughness: 0.9 }))
  );
  const geoQuarteirao = guardar(new RoundedBoxGeometry(qx - 0.55, 0.09, qz - 0.55, 2, 0.02));
  for (const zona of dados.zonas) {
    const q = new Mesh(geoQuarteirao, matZonas[zona.e]);
    q.position.set(zona.p[0], 0, zona.p[1]);
    q.receiveShadow = true;
    base.add(q);
  }
  cena.add(base);
  const corZona = CORES_ZONA.map((c) => new Color(c));

  // Mesa: só recebe a sombra, para a maqueta não flutuar
  const matMesa = guardar(new ShadowMaterial({ color: "#1d4a3c", opacity: 0, fog: false }));
  const mesa = new Mesh(guardar(new PlaneGeometry(160, 160)), matMesa);
  mesa.rotation.x = -Math.PI / 2;
  mesa.position.y = -0.725;
  mesa.receiveShadow = true;
  cena.add(mesa);

  // Rota do transporte escolar: fita desenhada ao longo das ruas
  const pontos = dados.rota.map(([x, z]) => new Vector3(x, 0.012, z));
  const caminho = new CurvePath<Vector3>();
  for (let i = 1; i < pontos.length; i++) caminho.add(new LineCurve3(pontos[i - 1], pontos[i]));
  const PASSOS = 900;
  const vertices: number[] = [];
  const indices: number[] = [];
  const lado = new Vector3();
  for (let i = 0; i <= PASSOS; i++) {
    const u = i / PASSOS;
    const p = caminho.getPointAt(u);
    const t = caminho.getTangentAt(u);
    lado.set(-t.z, 0, t.x).multiplyScalar(0.065);
    vertices.push(p.x + lado.x, p.y, p.z + lado.z, p.x - lado.x, p.y, p.z - lado.z);
    if (i < PASSOS) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const geoRota = guardar(new BufferGeometry());
  geoRota.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geoRota.setIndex(indices);
  const matRota = guardar(new MeshBasicMaterial({ color: "#00a37b", side: 2, transparent: true }));
  const rota = new Mesh(geoRota, matRota);
  cena.add(rota);

  const geoVeiculo = guardar(new RoundedBoxGeometry(0.62, 0.26, 0.24, 3, 0.05));
  const matVeiculo = guardar(new MeshStandardMaterial({ color: "#0b3b2e", roughness: 0.3 }));
  const veiculos = [0, 1, 2].map(() => {
    const v = new Mesh(geoVeiculo, matVeiculo);
    v.castShadow = true;
    cena.add(v);
    return v;
  });

  const matriz = new Matrix4();
  const rotacao = new Quaternion();
  const vertical = new Vector3(0, 1, 0);
  const um = new Vector3(1, 1, 1);
  const pos = new Vector3();
  const cor = new Color();
  const alvo = new Vector3();
  const alvoB = new Vector3();
  const dirA = new Vector3();
  const dirB = new Vector3();
  const direita = new Vector3();
  const tmp = new Vector3();
  const tmpB = new Vector3();
  let retrato = false;
  let montada = false;
  let aperto = 1;
  let sombras = 2; // quadros ainda por recalcular

  function colocar(i: number, montagem: number, cubo: number, s: number) {
    const p = pecas[i];
    const atraso = ordem[i] * 0.42;
    const local = (montagem - atraso) / 0.58;
    const voo = suave(local / 0.72); // do logótipo até ao terreno
    const altura = pousar((local - 0.6) / 0.4); // só depois o edifício sobe
    const onda = Math.sin(s * 0.7 + p.l[0] * 0.5 + p.l[1] * 0.35) * 0.09 * (1 - voo);

    const laje = 0.1;
    const alt = mistura(mistura(cubo, laje, voo), p.s[1], altura);
    const chao = p.p[1] - p.s[1] / 2;
    pos.set(
      mistura(p.l[0], p.p[0], voo),
      mistura(p.l[1], chao + alt / 2, voo) + Math.sin(voo * Math.PI) * (1.1 + ordem[i] * 1.3),
      p.l[2] * (1 - voo) + onda + p.p[2] * voo
    );
    tamanhos.setXYZ(
      i,
      mistura(cubo, p.s[0], voo),
      alt,
      mistura(dados.cubo * 2.4, p.s[2], voo)
    );
    obra.setXY(i, voo * voo, COM_JANELAS.has(p.g) ? 1 : 0);
    rotacao.setFromAxisAngle(vertical, Math.sin(voo * Math.PI) * 0.35);
    malha.setMatrixAt(i, matriz.compose(pos, rotacao, um));
    return voo;
  }

  function desenharPecas(etapa: number, s: number) {
    const montagem = limitar(etapa / 0.92);
    const cubo = dados.cubo * 0.988;
    // Depois de montada só as cores mudam.
    const parada = montada && montagem === 1;

    for (let i = 0; i < pecas.length; i++) {
      const p = pecas[i];
      let voo = 1;
      if (!parada) voo = colocar(i, montagem, cubo, s);

      cor.copy(coresLogo[i]).lerp(coresCidade[i], suave((voo - 0.45) / 0.55));
      for (let e = 2; e < ETAPAS; e++) {
        if (FOCO[e].includes(p.g)) continue;
        const peso = suave(1 - Math.abs(etapa - e) * 1.25);
        if (peso > 0) cor.lerp(PALIDO, peso * 0.9);
      }
      malha.setColorAt(i, cor);
    }
    if (!parada) {
      sombras = 2;
      tamanhos.needsUpdate = true;
      obra.needsUpdate = true;
      malha.instanceMatrix.needsUpdate = true;
    }
    montada = montagem === 1;
    if (malha.instanceColor) malha.instanceColor.needsUpdate = true;
  }

  function desenhar(etapa: number, s: number, px = 0, py = 0) {
    desenharPecas(etapa, s);

    const chegada = pousar((etapa - 0.06) / 0.5);
    base.position.y = (1 - chegada) * -7;
    base.visible = etapa > 0.06;
    matMesa.opacity = 0.2 * suave((etapa - 0.3) / 0.35);
    mesa.visible = matMesa.opacity > 0.002;

    const zonas = suave((etapa - 4.3) / 0.6);
    matZonas.forEach((m, i) => m.color.copy(corQuarteirao).lerp(corZona[i], zonas));

    const linha = suave((etapa - 2.15) / 0.95);
    matRota.opacity = 1 - suave((etapa - 3.35) / 0.45);
    rota.visible = linha > 0.002 && matRota.opacity > 0.002;
    geoRota.setDrawRange(0, Math.floor(PASSOS * linha) * 6);
    veiculos.forEach((v, i) => {
      const u = (s * 0.014 + i / 3) % 1;
      // crescem e encolhem nas pontas, sem aparecer de repente
      const tam =
        suave((linha - u) / 0.06) * matRota.opacity * suave(u / 0.03) * suave((1 - u) / 0.03);
      v.visible = tam > 0.01;
      if (!v.visible) return;
      sombras = 2;
      v.scale.setScalar(tam);
      caminho.getPointAt(u, v.position);
      v.position.y = 0.02 + 0.13 * tam;
      // vira a esquina ao longo do próprio comprimento
      caminho.getPointAt(Math.max(0, u - 0.004), tmp);
      caminho.getPointAt(Math.min(1, u + 0.004), tmpB).sub(tmp);
      v.rotation.y = -Math.atan2(tmpB.z, tmpB.x);
    });

    // Câmara: direção, distância e alvo à parte. A distância é geométrica, para
    // o zoom ter sempre a mesma velocidade aparente.
    const de = Math.min(ETAPAS - 2, Math.floor(etapa));
    const para = de + 1;
    const k = suave((etapa - de - 0.04) / 0.92);
    alvo.fromArray(PLANOS[de].alvo);
    alvoB.fromArray(PLANOS[para].alvo);
    dirA.fromArray(PLANOS[de].olho).sub(alvo);
    dirB.fromArray(PLANOS[para].olho).sub(alvoB);
    const recuo = (e: number) => (retrato ? RECUO[e] : 1 + (aperto - 1) * INTEIRA[e]);
    const dA = dirA.length() * recuo(de);
    const dB = dirB.length() * recuo(para);
    // subida ligeira a meio do caminho: a câmara levanta voo e volta a pousar
    const dist = dA * Math.pow(dB / dA, k) * (1 + (de > 0 ? 0.1 : 0) * Math.sin(k * Math.PI));
    dirA.normalize().lerp(dirB.normalize(), k).normalize();
    alvo.lerp(alvoB, k);
    if (retrato) alvo.x += mistura(DESVIO[de], DESVIO[para], k);

    direita.crossVectors(vertical, dirA).normalize();
    dirA
      .addScaledVector(direita, Math.sin(s * 0.18) * 0.012 + px * 0.028)
      .addScaledVector(vertical, Math.cos(s * 0.14) * 0.006 - py * 0.016)
      .normalize();
    camara.position.copy(alvo).addScaledVector(dirA, dist);
    camara.lookAt(alvo);
    neblina.near = dist * 1.02;
    neblina.far = dist * (dist < 16 ? 3.4 : 2.6);
    renderer.shadowMap.needsUpdate = sombras > 0;
    sombras = Math.max(0, sombras - 1);
    renderer.render(cena, camara);
  }

  function redimensionar(largura: number, altura: number, qualidade = 1) {
    renderer.setPixelRatio(Math.max(0.75, Math.min(window.devicePixelRatio, movel ? 1.75 : 2) * qualidade));
    renderer.setSize(largura, altura, false);
    camara.aspect = largura / altura;
    retrato = largura / altura < 0.95;
    aperto = 1;
    if (matchMedia(AO_LADO).matches) {
      // Centra a maqueta no espaço que o texto deixa livre e recua se for pouco.
      const texto = Math.max(32, (largura - 1280) / 2 + 32) + (largura >= 1024 ? 432 : 304);
      camara.setViewOffset(largura, altura, -(texto / 2 + largura * 0.012), 0, largura, altura);
      aperto = Math.max(1, ((0.594 * largura) / (largura - texto)) * (1.78 / camara.aspect));
    } else {
      camara.setViewOffset(largura, altura, 0, altura * 0.15, largura, altura);
    }
    camara.updateProjectionMatrix();
  }

  return {
    desenhar,
    redimensionar,
    preparar: () => renderer.compileAsync(cena, camara),
    destruir() {
      descartaveis.forEach((d) => d.dispose());
      malha.dispose();
      renderer.dispose();
    },
  };
}
