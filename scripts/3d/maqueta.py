"""Maqueta do concelho em Blender, a partir do mesmo concelho.json da cena ao vivo.

Blender -b --factory-startup --python-exit-code 1 --python scripts/3d/maqueta.py -- \
    <topo|topo-movel|filme> <pasta> [--quadros 1,120] [--anim ini fim] [--escala 50] [--amostras 32]
"""
import bpy, bmesh, json, math, os, sys
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:]
modo, pasta = args[0], args[1]
def opt(n, k=1, d=None):
    if n not in args: return d
    i = args.index(n); return args[i + 1] if k == 1 else args[i + 1:i + 1 + k]

aqui = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(aqui, "../../src/components/concelho/concelho.json")))
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]

def mat(nome, cor, rug=.7, luz=0):
    m = bpy.data.materials.new(nome)
    if m.node_tree is None: m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*lin(cor), 1)
    b.inputs["Roughness"].default_value = rug
    return m

cache = {}
def m_cor(c):
    if c not in cache: cache[c] = mat("M_" + c[1:], c, .72)
    return cache[c]

# three.js (x, y para cima, z) -> Blender (x, -z, y)
def conv(p): return Vector((p[0], -p[2], p[1]))

def bloco(nome, centro, tam, m, bisel=.018, platibanda=0):
    me = bpy.data.meshes.new(nome); bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(tam[0], tam[2], tam[1]), verts=bm.verts)
    if platibanda:
        bm.faces.ensure_lookup_table()
        topo = max(bm.faces, key=lambda f: f.calc_center_median().z)
        r = bmesh.ops.inset_individual(bm, faces=[topo], thickness=.045)
        bmesh.ops.translate(bm, vec=(0, 0, -platibanda), verts=topo.verts)
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(nome, me); S.collection.objects.link(o)
    o.location = conv(centro); me.materials.append(m)
    b = o.modifiers.new("Bisel", "BEVEL"); b.width = bisel; b.segments = 2; b.limit_method = "ANGLE"
    return o

for i, p in enumerate(D["pecas"]):
    g, s = p["g"], p["s"]
    bloco(f"SM_{g}_{i}", p["p"], s, m_cor(p["c"]), .012 if g == "arvore" else .02,
          .05 if g != "arvore" and min(s[0], s[2]) > .3 and s[1] > .2 else 0)

bx, bz = D["base"]; qx, qz = D["quarteirao"]
bloco("SM_ruas", (0, -.05, 0), (bx, .1, bz), mat("M_ruas", "#b9cdc4", .85), .01)
bloco("SM_plinto", (0, -.42, 0), (bx + .24, .64, bz + .24), mat("M_plinto", "#0b3b2e", .45), .03)
mqs = [mat(f"M_quarteirao{i}", "#e6eeea", .85) for i in range(3)]
for z in D["zonas"]:
    mq = mqs[z["e"]]
    bloco("SM_q", (z["p"][0], .01, z["p"][1]), (qx - .55, .07, qz - .55), mq, .012)

# janelas gravadas nos edifícios verdes e nas torres: ranhuras escuras finas
mj = mat("M_janela", "#33564a", .35)
for i, p in enumerate(D["pecas"]):
    if p["g"] not in ("escola", "aec", "refeitorio") or p["s"][1] < .4: continue
    x, y, z = p["p"]; sx, sy, sz = p["s"]
    n = max(3, int(sx / .2))
    for k in range(n):
        wx = x - sx / 2 + (k + .5) * sx / n
        for a in ([.32, .7] if sy > .8 else [.5]):
            bloco("SM_jan", (wx, y - sy / 2 + sy * a, z + sz / 2), (sx / n * .52, sy * .17, .02), mj, .003)

# Rota e veículos escolares
rota = [Vector((x, -z, .02)) for x, z in D["rota"]]
comp = [0]
for a, b in zip(rota, rota[1:]): comp.append(comp[-1] + (b - a).length)
def em(u):
    d = (u % 1) * comp[-1]
    for i in range(1, len(rota)):
        if d <= comp[i]:
            t = (d - comp[i - 1]) / (comp[i] - comp[i - 1]); v = rota[i] - rota[i - 1]
            return rota[i - 1] + v * t, math.atan2(v.y, v.x)
    return rota[-1], 0
mv = mat("M_veiculo", "#0b3b2e", .35)
veic = [bloco("SM_veic", (0, 0, 0), (.62, .24, .26), mv, .035) for _ in range(3)]

# Mesa e parede: fundo calmo, da cor da página
CENARIO = "#e4ece8"
me = bpy.data.meshes.new("cicl"); bm = bmesh.new()
perfil = [(-60, 0), (22, 0)] + [(22 + 14 * math.sin(a), 14 - 14 * math.cos(a)) for a in [i * math.pi / 32 for i in range(1, 17)]] + [(36, 60)]
vs = [[bm.verts.new((sx, y, z - .74)) for y, z in perfil] for sx in (-90, 90)]
for i in range(len(perfil) - 1): bm.faces.new((vs[0][i], vs[1][i], vs[1][i + 1], vs[0][i + 1]))
for f in bm.faces: f.smooth = True
bm.to_mesh(me); bm.free()
o = bpy.data.objects.new("ST_ciclorama", me); S.collection.objects.link(o); me.materials.append(mat("M_cenario", CENARIO, .9)); o.visible_shadow = False

W = bpy.data.worlds.new("W"); S.world = W
if W.node_tree is None: W.use_nodes = True
bg = next(n for n in W.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (*lin("#dcebe6"), 1); bg.inputs[1].default_value = .74
sd = bpy.data.lights.new("LD_Sol", "SUN"); sd.energy = 3.1; sd.angle = math.radians(2.2); sd.color = (1, .93, .83)
sol = bpy.data.objects.new("LD_Sol", sd); S.collection.objects.link(sol)

cd = bpy.data.cameras.new("CAM"); cam = bpy.data.objects.new("CAM", cd); S.collection.objects.link(cam); S.camera = cam
cd.clip_end = 300; cd.dof.use_dof = True
FPS = 24; S.render.fps = FPS

def olhar(olho, alvo, f):
    e, a = conv(olho), conv(alvo)
    cam.location = e; cam.rotation_euler = (a - e).to_track_quat("-Z", "Y").to_euler()
    cd.dof.focus_distance = (a - e).length
    for d in ("location", "rotation_euler"): cam.keyframe_insert(d, frame=f)
    cd.dof.keyframe_insert("focus_distance", frame=f)
def lerp(a, b, t): return [x + (y - x) * t for x, y in zip(a, b)]
def suave(t): t = min(1, max(0, t)); return t * t * t * (t * (t * 6 - 15) + 10)

if modo.startswith("topo"):
    N = 8 * FPS; S.frame_end = N
    movel = modo == "topo-movel"
    S.render.resolution_x, S.render.resolution_y = (1080, 1200) if movel else (1920, 1080)
    cd.lens = 58 if movel else 62; cd.dof.aperture_fstop = .32
    cd.shift_x = -.04 if movel else -.27; cd.shift_y = .06 if movel else .12
    for f in range(1, N + 2):
        a = 2 * math.pi * (f - 1) / N
        ang = math.radians(-33 + 3.2 * math.sin(a)); r = 43 if movel else 39
        olhar((r * math.sin(ang), 12.4 + .5 * math.cos(a), r * math.cos(ang)), (0, .2, 0), f)
        sol.rotation_euler = (math.radians(56), 0, math.radians(-112 + 6 * math.sin(a))); sol.keyframe_insert("rotation_euler", frame=f)
    voltas = 1 / 3
else:
    # filme e@educa: cinco paragens de 4 s, na ordem dos textos do site
    planos = [((-15, 14, 26), (0, 0, 0)), ((-12, 5.4, 5.2), (-6.3, .3, -2.9)), ((2.5, 7.5, 12.5), (-2, 0, -.6)),
              ((1.2, 4.6, 9.4), (-3.3, .3, 2.7)), ((0, 34, 9), (0, 0, 0))]
    N = 20 * FPS; S.frame_end = N
    S.render.resolution_x, S.render.resolution_y = 1920, 1080
    cd.lens = 50; cd.dof.aperture_fstop = .3
    for f in range(1, N + 1):
        t = (f - 1) / FPS / 4; i = min(4, int(t)); k = suave((t - i - .62) / .38) if i < 4 else 0
        a, b = planos[i], planos[min(4, i + 1)]
        deriva = .35 * math.sin((f - 1) / FPS * .5)
        e = lerp(a[0], b[0], k); e[0] += deriva
        olhar(e, lerp(a[1], b[1], k), f)
    # rota escolar nas ruas e, no plano final, as áreas de cada escola
    mr = mat("M_rota", "#008d6a", .6)
    for a, b in zip(D["rota"], D["rota"][1:]):
        bloco("SM_rota", ((a[0] + b[0]) / 2, .012, (a[1] + b[1]) / 2), (abs(a[0] - b[0]) + .1, .02, abs(a[1] - b[1]) + .1), mr, .004)
    for m, cor in zip(mqs, ("#73baa8", "#c3e0d7", "#24a58c")):
        e = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["Base Color"]
        for f, v in ((int(15.6 * FPS), "#e6eeea"), (17 * FPS, cor)):
            e.default_value = (*lin(v), 1); e.keyframe_insert("default_value", frame=f)
    sol.rotation_euler = (math.radians(54), 0, math.radians(-112)); voltas = 20 * .024
for f in range(1, S.frame_end + 2):
    for i, v in enumerate(veic):
        p, ang = em(i / 3 + voltas * (f - 1) / S.frame_end)
        v.location = p + Vector((0, 0, .13)); v.rotation_euler = (0, 0, ang)
        # Surge e sai aos poucos nas pontas da rota, para o ciclo não ter um salto.
        u = (i / 3 + voltas * (f - 1) / S.frame_end) % 1; k = max(0, min(1, min(u, 1 - u) / .035))
        v.scale = [max(.001, k * k * (3 - 2 * k))] * 3; v.keyframe_insert("scale", frame=f)
        v.keyframe_insert("location", frame=f); v.keyframe_insert("rotation_euler", frame=f)

pr = bpy.context.preferences.addons["cycles"].preferences if "cycles" in bpy.context.preferences.addons else None
if pr is None:
    bpy.ops.preferences.addon_enable(module="cycles"); pr = bpy.context.preferences.addons["cycles"].preferences
pr.compute_device_type = "METAL"; pr.get_devices()
for d in pr.devices: d.use = True
S.render.engine = "CYCLES"; c = S.cycles; c.device = "GPU"
c.samples = int(opt("--amostras", d="48")); c.use_adaptive_sampling = True; c.adaptive_threshold = .03
c.use_denoising = True; c.max_bounces = 5; c.diffuse_bounces = 3; c.glossy_bounces = 2; c.sample_clamp_indirect = 6
S.render.use_persistent_data = True
S.render.resolution_percentage = int(opt("--escala", d="100"))
try: S.view_settings.view_transform = "Khronos PBR Neutral"
except TypeError: pass
S.view_settings.exposure = float(opt("--exp", d="0"))
S.render.image_settings.file_format = "PNG"
os.makedirs(pasta, exist_ok=True)
if "--anim" in args:
    a, b = map(int, opt("--anim", 2)); S.frame_start, S.frame_end = a, b
    S.render.use_overwrite = False
    S.render.filepath = os.path.join(pasta, "f_"); bpy.ops.render.render(animation=True)
else:
    for f in map(int, opt("--quadros", d="1").split(",")):
        S.frame_set(f); S.render.filepath = os.path.join(pasta, f"{modo}_{f:04d}.png"); bpy.ops.render.render(write_still=True)
