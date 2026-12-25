# Сцената на „Лято“ за сайта: копие на lyato-video/scene.py + вертикален кадър (TALL=1) и по-дълги кадри за живото продължение.
# blender -b -P scene.py -- hero <вкус> <кадри: 0,10,20 или 0-71> <samples> <ширина> <изход>
#                           -- can|close|fruit <вкус> - <samples> <ширина> <изход>
import bpy, bmesh, sys, os, math, random
import numpy as np
from mathutils import Vector, Matrix, noise
ROOT=os.path.expanduser('~/Desktop/CODING/lyato-video')  # етикетите са там
A=sys.argv[sys.argv.index('--')+1:]
MODE,FL,FR,SPP,WID,OUT=A[0],A[1],A[2],int(A[3]),int(A[4]),A[5]
FPS=30; NF=72
ORDER=['vishna','kaisiya','grozde']
PAL={'vishna':dict(edge='#C00435',mid='#FF7E9B',water='#E00B40',deep='#7A0222'),
     'kaisiya':dict(edge='#F27405',mid='#FFD07A',water='#F0700C',deep='#A83A02'),
     'grozde':dict(edge='#5BA312',mid='#DDF58C',water='#5DA81C',deep='#1F5207')}
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
mix=lambda a,b,t: tuple(x+(y-x)*t for x,y in zip(a,b))
clamp=lambda x,a=0.,b=1.: max(a,min(b,x))
def smooth(a,b,x): t=clamp((x-a)/(b-a)); return t*t*(3-2*t)
def eout(t,p=4): return 1-(1-clamp(t))**p
def back(t,s=1.4): t=clamp(t)-1; return 1+t*t*((s+1)*t+s)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def link(o,c=None): (c or sc.collection).objects.link(o); return o
def mesh(name,v,f,mat=None,sm=True):
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(map(float,p)) for p in v],[],[tuple(map(int,q)) for q in f]); m.update()
    if sm: m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(name,m)
    if mat: m.materials.append(mat)
    return o
def mat(name,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=m.node_tree.nodes['Principled BSDF']
    for n,v in k.items():
        n=n.replace('_',' ')
        if n in b.inputs: b.inputs[n].default_value=v
        else: print('NO INPUT',n)
    return m
def N(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,v in k.items(): setattr(n,a,v)
    return n
def bump(m,scale,strength,dist=.01,detail=3):
    t=m.node_tree; no=N(m,'ShaderNodeTexNoise'); no.inputs['Scale'].default_value=scale; no.inputs['Detail'].default_value=detail
    co=N(m,'ShaderNodeTexCoord'); t.links.new(co.outputs['Object'],no.inputs['Vector'])
    bu=N(m,'ShaderNodeBump'); bu.inputs['Strength'].default_value=strength; bu.inputs['Distance'].default_value=dist
    t.links.new(no.outputs['Fac'] if 'Fac' in no.outputs else no.outputs[0],bu.inputs['Height']); t.links.new(bu.outputs[0],t.nodes['Principled BSDF'].inputs['Normal']); return no
def ramp(m,no,cols,inp='Base Color'):
    t=m.node_tree; r=N(m,'ShaderNodeValToRGB'); e=r.color_ramp.elements
    while len(e)<len(cols): e.new(.5)
    for x,(p,c) in zip(e,cols): x.position=p; x.color=c
    t.links.new(no.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],t.nodes['Principled BSDF'].inputs[inp])

# ---------- кен ----------
def lathe(prof,seg=128,uv=False):
    v=[];f=[]
    for r,z in prof:
        for i in range(seg):
            a=2*math.pi*i/seg; v.append((r*math.sin(a),-r*math.cos(a),z))
    n=len(prof)
    for j in range(n-1):
        for i in range(seg):
            k=(i+1)%seg; f.append((j*seg+i,j*seg+k,(j+1)*seg+k,(j+1)*seg+i))
    return v,f
glass_drop=mat('drop',Base_Color=(1,1,1,1),Roughness=.02,IOR=1.33,Transmission_Weight=1.)
alu=mat('alu',Base_Color=(.86,.87,.89,1),Metallic=1.,Roughness=.22)
def can(fl,seed=1,drops=420):
    root=bpy.data.objects.new('can_'+fl,None); link(root)
    R=.33
    body=[(R*.80,.03),(R*.90,.055),(R*.97,.09),(R,.13)]+[(R,.13+.89*i/12) for i in range(1,13)]+[(R*.985,1.05),(R*.94,1.085),(R*.875,1.115),(R*.835,1.135)]
    v,f=lathe(body); o=mesh('body',v,f)
    uv=o.data.uv_layers.new(name='UV'); z0,z1=.03,1.135
    for p in o.data.polygons:
        for li in p.loop_indices:
            vi=o.data.loops[li].vertex_index; i=vi%128; u=i/128
            if p.index%128==127 and i==0: u=1
            uv.data[li].uv=((u+.5)%1. if not(p.index%128==63 and i==64) else 1.,(v[vi][2]-z0)/(z1-z0))
    m=mat('lbl_'+fl,Metallic=.35,Roughness=.3,Coat_Weight=.7,Coat_Roughness=.08)
    im=N(m,'ShaderNodeTexImage'); im.image=bpy.data.images.load(f'{ROOT}/labels/{fl}.png'); im.extension='EXTEND'
    m.node_tree.links.new(im.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']); o.data.materials.append(m); link(o).parent=root
    top=[(R*.835,1.135),(R*.85,1.15),(R*.865,1.165),(R*.86,1.18),(R*.835,1.182),(R*.815,1.17),(R*.80,1.13),(R*.77,1.12),(R*.74,1.135),(R*.4,1.138),(0.001,1.138)]
    v,f=lathe(top); link(mesh('lid',v,f,alu)).parent=root
    v,f=lathe([(0.001,.06),(R*.5,.05),(R*.68,.015),(R*.74,0),(R*.80,.03)]); link(mesh('bot',v,f,alu)).parent=root
    # езиче
    bpy.ops.mesh.primitive_torus_add(major_radius=.062,minor_radius=.013,location=(0,.03,1.156)); t=bpy.context.object; t.scale=(1,1.25,.6); t.data.materials.append(alu); t.parent=root
    bpy.ops.mesh.primitive_cylinder_add(radius=.03,depth=.02,location=(0,-.045,1.152)); t=bpy.context.object; t.data.materials.append(alu); t.parent=root
    for ob in root.children: 
        for p in ob.data.polygons: p.use_smooth=True
    # капчици конденз
    rnd=random.Random(seed); V=[];F=[]
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1); sv=[x.co.copy() for x in bm.verts]; sf=[[q.index for q in x.verts] for x in bm.faces]; bm.free()
    for _ in range(drops):
        a=rnd.uniform(-1.7,1.7); z=rnd.uniform(.12,1.04); r=.003+.010*rnd.random()**3.2; st=1+rnd.random()*(1.2 if r>.009 else .3)
        n=Vector((math.sin(a),-math.cos(a),0)); t=Vector((math.cos(a),math.sin(a),0)); b=len(V)
        for p in sv: V.append(n*(R+p.z*r*.55)+t*(p.x*r)+Vector((0,0,z+p.y*r*st)))
        F+=[[i+b for i in q] for q in sf]
    d=link(mesh('drops',V,F,glass_drop)); d.parent=root; d.visible_shadow=False
    return root

# ---------- плодове ----------
def uvs(rad=1,fn=None,su=64,sv=40):
    v=[];f=[]
    for j in range(sv+1):
        th=math.pi*j/sv
        for i in range(su):
            ph=2*math.pi*i/su; d=Vector((math.sin(th)*math.cos(ph),math.sin(th)*math.sin(ph),math.cos(th))); p=d*rad
            if fn: p=fn(p,th,ph)
            v.append(p)
    for j in range(sv):
        for i in range(su): k=(i+1)%su; f.append((j*su+i,(j+1)*su+i,(j+1)*su+k,j*su+k))
    return v,f
def tube(pts,r,seg=10):
    v=[];f=[]
    for i,p in enumerate(pts):
        d=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized(); s=d.cross(Vector((0,1,.01))).normalized(); u=d.cross(s); rr=r(i/(len(pts)-1)) if callable(r) else r
        for k in range(seg): a=2*math.pi*k/seg; v.append(p+(s*math.cos(a)+u*math.sin(a))*rr)
    for i in range(len(pts)-1):
        for k in range(seg): q=(k+1)%seg; f.append((i*seg+k,i*seg+q,(i+1)*seg+q,(i+1)*seg+k))
    return v,f
stem=mat('stem',Base_Color=(.16,.26,.04,1),Roughness=.5)
leafm=mat('leaf',Base_Color=(.05,.22,.02,1),Roughness=.32,Coat_Weight=.3,Subsurface_Weight=.15,Subsurface_Radius=(.05,.1,.02),Subsurface_Scale=.1)
wv=bump(leafm,9,.25,.02); ramp(leafm,wv,[(.3,(.03,.15,.012,1)),(.7,(.12,.36,.04,1))])
def leaf(L=.34,W=.15,lobed=False):
    v=[];f=[];nu,nv=28,14
    for i in range(nu+1):
        u=i/nu; w=W*math.sin(math.pi*u**.8)**.9*(1-.25*u)
        if lobed: w=W*1.5*math.sin(math.pi*u**.7)**.7*(1+.28*math.cos(u*15))
        for j in range(nv+1):
            s=j/nv*2-1; vein=.006*math.cos((abs(s)*2.2-u*7)*math.pi*2)*(abs(s)*(1-abs(s))*3)
            v.append((s*w,.22*L*u*u*1.6-.0*abs(s)+.10*abs(s)*w*3+vein-.012*math.exp(-(s*9)**2),u*L))
    for i in range(nu):
        for j in range(nv): a=i*(nv+1)+j; f.append((a,a+1,a+nv+2,a+nv+1))
    o=mesh('leaf',v,f,leafm); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.004; return link(o)
def emp(): return link(bpy.data.objects.new('g',None))
def P(o,p): o.parent=p; return o
def cherries(k=1.):
    g=emp(); m=mat('cherry',Base_Color=(.34,.004,.014,1),Roughness=.07,Coat_Weight=1.,Coat_Roughness=.03,Subsurface_Weight=.25,Subsurface_Radius=(.3,.03,.02),Subsurface_Scale=.05)
    no=bump(m,3,.05); ramp(m,no,[(.3,(.20,.002,.010,1)),(.75,(.55,.008,.02,1))])
    top=Vector((.02,.02,.52))
    for x,z,s,rot in [(-.13,.0,1,.2),(.15,-.05,.94,-.25)]:
        def fn(p,th,ph): 
            d=math.exp(-(th/.42)**2); return Vector((p.x*1.03,p.y*.98,p.z*.95-.055*d+.0*ph))
        v,f=uvs(.15*s,lambda p,th,ph:fn(p,th,ph)*1.); o=P(link(mesh('ch',v,f,m)),g); o.location=(x,0,z); o.rotation_euler=(.1,rot,0)
        a=Vector((x,0,z+.10*s)); pts=[a.lerp(top,t)+Vector((math.sin(t*math.pi)*(.05 if x>0 else -.05),0,0)) for t in np.linspace(0,1,18)]
        v,f=tube(pts,lambda t:.007+.006*max(0,t-.85)/.15); P(link(mesh('st',v,f,stem)),g)
    l=P(leaf(.30,.12),g); l.location=top; l.rotation_euler=(.3,1.15,0)
    g.scale=(k,)*3; return g
skin=mat('ap',Roughness=.42,Subsurface_Weight=.35,Subsurface_Radius=(.4,.15,.03),Subsurface_Scale=.08,Sheen_Weight=.25)
ramp(skin,bump(skin,2.2,.04,detail=5),[(.32,(.95,.42,.05,1)),(.52,(.93,.27,.03,1)),(.74,(.72,.07,.025,1))])
flesh=mat('fl',Roughness=.28,Subsurface_Weight=.4,Subsurface_Radius=(.4,.2,.03),Subsurface_Scale=.06,Coat_Weight=.6,Coat_Roughness=.15)
ramp(flesh,bump(flesh,14,.35,.02),[(.3,(.86,.24,.012,1)),(.7,(.98,.40,.04,1))])
pit=mat('pit',Roughness=.55); ramp(pit,bump(pit,13,.9,.03,5),[(.3,(.13,.045,.012,1)),(.7,(.42,.19,.06,1))])
def groove(p,th,ph,R): 
    d=abs((ph+math.pi)%(2*math.pi)-math.pi); g=math.exp(-(d/.16)**2)*math.sin(th)**.6; t=math.exp(-(th/.4)**2)
    q=p*(1-.10*g); q.z-=t*.16*R; return q
def apricot(k=1.):
    g=emp(); v,f=uvs(.21,lambda p,th,ph:groove(p,th,ph,.21)); o=P(link(mesh('a',v,f,skin)),g); o.rotation_euler=(.35,.2,-1.1)
    l=P(leaf(.32,.15),g); l.location=(0,.0,.16); l.rotation_euler=(.2,.8,0); g.scale=(k,)*3; return g
def half(k=1.,pitted=False):
    g=emp(); R=.22; su,sv=72,20; v=[];f=[]
    for j in range(sv+1):          # кожичката: полусфера назад (+y)
        th=math.pi/2*j/sv
        for i in range(su): ph=2*math.pi*i/su; v.append((R*math.sin(th)*math.cos(ph),R*math.cos(th),R*.96*math.sin(th)*math.sin(ph)))
    for j in range(sv):
        for i in range(su): q=(i+1)%su; f.append((j*su+i,j*su+q,(j+1)*su+q,(j+1)*su+i))
    P(link(mesh('hs',v,f,skin)),g); v=[];f=[]; nr=26
    for j in range(nr+1):          # месото с вдлъбнатина
        r=R*(1-j/nr)
        for i in range(su):
            ph=2*math.pi*i/su; rr=r/R; y=-.012*math.sin(math.pi*min(1,(1-rr)*3))+(.085*(1-(rr/.5)**2) if rr<.5 else 0)
            wob=1+.012*math.sin(ph*9)*rr; v.append((r*math.cos(ph)*wob,y,r*.96*math.sin(ph)*wob))
    for j in range(nr):
        for i in range(su): q=(i+1)%su; f.append((j*su+i,(j+1)*su+i,(j+1)*su+q,j*su+q))
    P(link(mesh('hf',v,f,flesh)),g)
    if not pitted:
        v,f=uvs(1,lambda p,th,ph:Vector((p.x*.075,p.y*.055,p.z*.098))); o=P(link(mesh('pit',v,f,pit)),g); o.location=(0,.015,0)
    g.scale=(k,)*3; return g
grm=mat('grape',Base_Color=(.50,.72,.13,1),Roughness=.12,Transmission_Weight=.35,IOR=1.36,Subsurface_Weight=.5,Subsurface_Radius=(.15,.3,.05),Subsurface_Scale=.08,Coat_Weight=.5,Coat_Roughness=.1)
ramp(grm,bump(grm,5,.03),[(.3,(.33,.55,.06,1)),(.7,(.66,.82,.22,1))])
def grapes(k=1.,seed=3,rows=6):
    g=emp(); rnd=random.Random(seed); v0,f0=uvs(.075,lambda p,th,ph:Vector((p.x,p.y,p.z*1.15)),32,20); base=mesh('gr',v0,f0,grm).data
    z=.0; pts=[]
    for r,n in enumerate([5,7,7,5,4,1][:rows]):
        rad=[.10,.155,.145,.105,.06,0][r]
        for i in range(n): a=2*math.pi*i/n+r*.5; pts.append(Vector((rad*math.cos(a),rad*math.sin(a),.2-r*.105))+Vector([rnd.uniform(-.014,.014) for _ in range(3)]))
    for p in pts: o=P(link(bpy.data.objects.new('gr',base)),g); o.location=p; o.scale=(rnd.uniform(.9,1.08),)*3; o.rotation_euler=(rnd.uniform(-.5,.5),rnd.uniform(-.5,.5),0)
    v,f=tube([Vector((0,0,-.2)),Vector((0,0,.2)),Vector((.01,0,.3)),Vector((.05,0,.38))],.012); P(link(mesh('s',v,f,stem)),g)
    l=P(leaf(.30,.13,True),g); l.location=(.02,-.02,.3); l.rotation_euler=(.2,-1.0,0); g.scale=(k,)*3; return g
def single(k=1.):
    g=emp(); v,f=uvs(.085,lambda p,th,ph:Vector((p.x,p.y,p.z*1.15)),40,24); P(link(mesh('g1',v,f,grm)),g); g.scale=(k,)*3; return g
def lf(k=1.,lob=False): g=emp(); P(leaf(.36,.13,lob),g).location=(0,0,-.18); g.scale=(k,)*3; return g
# (плод, x, z, дълбочина y, наклон, забавяне)
FR_SET={'vishna':lambda:[(cherries(1.25),-.80,.42,.15,.35,0),(cherries(1.02),.80,.46,.25,-.4,.05),(cherries(.72),-.60,.06,-.25,-.5,.1),(lf(.95),-.86,1.05,.2,-.5,.12),(lf(.85),.72,1.08,.2,.7,.09)],
 'kaisiya':lambda:[(half(1.25),-.80,.42,.05,.25,0),(apricot(1.05),.80,.50,.25,-.2,.05),(half(.78,True),.70,.06,-.25,-.6,.1),(apricot(.62),-.52,.03,-.3,.4,.08),(lf(.95),-.80,1.05,.2,-.5,.12),(lf(.85),.72,1.10,.2,.7,.09)],
 'grozde':lambda:[(grapes(1.2),-.80,.44,.1,.35,0),(grapes(1.0,7,5),.80,.52,.25,-.4,.05),(single(1.1),-.52,.03,-.25,.3,.1),(single(.9),.56,.07,-.25,-.3,.08),(single(.8),.95,.02,-.1,.8,.12),(lf(.95),-.74,1.10,.2,-.5,.12),(lf(.85),.70,1.12,.2,.7,.09)]}

# ---------- светлина ----------
def area(loc,rot,sx,sy,e,c=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=c
    o=link(bpy.data.objects.new('a',l)); o.location=loc; o.rotation_euler=rot; o.visible_camera=False; return o
def look(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
for loc,sx,sy,e,t in [((-3.2,-2.6,1.6),.7,3.2,95,(.3,0,.5)),((3.4,-2.2,1.4),.5,3.0,70,(.3,0,.5)),((.3,-4.2,3.6),3,1.2,130,(.3,0,.5)),((-1.6,2.0,2.4),1.5,1.5,120,(.3,0,.6)),((2.3,2.0,2.2),1.5,1.5,120,(.3,0,.6))]:
    look(area(loc,(0,0,0),sx,sy,e),t)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.62
cam=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',cam)); sc.camera=co
r=sc.render; r.engine='CYCLES'; r.resolution_x=WID; r.resolution_y=round(WID*9/16); r.resolution_percentage=100
cy=sc.cycles; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'
cy.max_bounces=14; cy.transmission_bounces=12; cy.transparent_max_bounces=8; cy.glossy_bounces=12; cy.diffuse_bounces=2; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=6
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type!='CPU')
cy.device='GPU'; r.use_persistent_data=False
sc.view_settings.view_transform='Standard'; r.image_settings.file_format='PNG'
def shoot(path): r.filepath=path; bpy.ops.render.render(write_still=True)

if MODE in('can','close','fruit'):
    r.film_transparent=True; r.image_settings.color_mode='RGBA'; cam.type='ORTHO'
    if MODE=='fruit':
        g={'vishna':lambda:cherries(1.),'kaisiya':lambda:half(1.),'grozde':lambda:grapes(1.),'leaf':lambda:lf(1.)}[FL](); g.rotation_euler=(0,.2,0)
        r.resolution_y=WID; cam.ortho_scale=.95; co.location=(0,-6,.12); co.rotation_euler=(math.pi/2,0,0)
    else:
        c=can(FL,drops=420 if MODE=='can' else 900); r.resolution_x=round(WID*.62); r.resolution_y=WID; cam.ortho_scale=1.26; co.location=(0,-6,1.15); look(co,(0,0,.585)); c.rotation_euler=(0,0,.12)
    shoot(OUT); sys.exit()

# ---------- hero ----------
CX=.60; SZ=1.36
pal=PAL[FL]; prev=PAL[ORDER[ORDER.index(FL)-1]]
TALL=os.environ.get('TALL')
cam.lens=70; co.location=(0,-6.6,.42); co.rotation_euler=(math.pi/2,0,0); cam.sensor_width=36
if TALL:   # вертикален кадър за телефон: кенът е в средата и долу, текстът стои над него
    r.resolution_x=WID; r.resolution_y=WID*2; cam.lens=61; co.location=(CX,-6.6,.42); cam.shift_y=.187
# фон: светъл кръг зад кена
bgm=bpy.data.materials.new('bg'); bgm.use_nodes=True; t=bgm.node_tree; t.nodes.clear()
tc=N(bgm,'ShaderNodeTexCoord'); mp=N(bgm,'ShaderNodeMapping'); gr=N(bgm,'ShaderNodeTexGradient',gradient_type='QUADRATIC_SPHERE'); cr=N(bgm,'ShaderNodeValToRGB'); em=N(bgm,'ShaderNodeEmission'); ot=N(bgm,'ShaderNodeOutputMaterial')
mp.inputs['Location'].default_value=(-CX/3.4,-.62/3.4,0); mp.inputs['Scale'].default_value=(1/3.4,1/3.4,1)
for a,b in [(tc.outputs['Object'],mp.inputs[0]),(mp.outputs[0],gr.inputs[0]),(gr.outputs[0],cr.inputs[0]),(cr.outputs[0],em.inputs[0]),(em.outputs[0],ot.inputs[0])]: t.links.new(a,b)
bg=link(mesh('bg',[(-6,-4,0),(6,-4,0),(6,5,0),(-6,5,0)],[(0,1,2,3)],bgm,False)); bg.rotation_euler=(math.pi/2,0,0); bg.location=(0,2.6,0); bg.visible_shadow=False
water=mat('water',Roughness=0.,IOR=1.33,Transmission_Weight=1.)
wb=water.node_tree.nodes['Principled BSDF']
# по-плътен цвят в дълбокото, почти прозрачно в пръските
geo=N(water,'ShaderNodeNewGeometry'); sx=N(water,'ShaderNodeSeparateXYZ'); wr=N(water,'ShaderNodeValToRGB'); mr=N(water,'ShaderNodeMapRange')
water.node_tree.links.new(geo.outputs['Position'],sx.inputs[0]); water.node_tree.links.new(sx.outputs['Z'],mr.inputs[0]); mr.inputs[1].default_value=-1.; mr.inputs[2].default_value=.6
water.node_tree.links.new(mr.outputs[0],wr.inputs[0]); water.node_tree.links.new(wr.outputs[0],wb.inputs['Base Color'])
E=wr.color_ramp.elements; E.new(.5); E.new(.7)
bubm=mat('bub',Base_Color=(1,1,1,1),Roughness=0.,IOR=.75,Transmission_Weight=1.)
dropm=mat('sp',Base_Color=(1,1,1,1),Roughness=0.,IOR=1.33,Transmission_Weight=1.)
def pass_diffuse(m):
    """светлината стига до повърхността под капката, иначе белите букви посивяват"""
    t=m.node_tree; o=next(n for n in t.nodes if n.type=='OUTPUT_MATERIAL'); src=o.inputs[0].links[0].from_socket
    lp=N(m,'ShaderNodeLightPath'); tr=N(m,'ShaderNodeBsdfTransparent'); mx=N(m,'ShaderNodeMixShader')
    t.links.new(lp.outputs['Is Diffuse Ray'],mx.inputs[0]); t.links.new(src,mx.inputs[1]); t.links.new(tr.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0])
def no_black(m,depth):
    """лъч, който се е изгубил във водата, връща нейния цвят вместо черно"""
    t=m.node_tree; o=next(n for n in t.nodes if n.type=='OUTPUT_MATERIAL'); src=o.inputs[0].links[0].from_socket
    lp=N(m,'ShaderNodeLightPath'); gt=N(m,'ShaderNodeMath',operation='GREATER_THAN'); gt.inputs[1].default_value=depth
    em=N(m,'ShaderNodeEmission'); mx=N(m,'ShaderNodeMixShader')
    t.links.new(lp.outputs['Ray Depth'],gt.inputs[0]); t.links.new(gt.outputs[0],mx.inputs[0]); t.links.new(src,mx.inputs[1]); t.links.new(em.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0]); return em
def no_deep(m,em):
    t=m.node_tree; o=next(n for n in t.nodes if n.type=='OUTPUT_MATERIAL'); src=o.inputs[0].links[0].from_socket
    lp=N(m,'ShaderNodeLightPath'); g1=N(m,'ShaderNodeMath',operation='GREATER_THAN'); g1.inputs[1].default_value=2.5
    g2=N(m,'ShaderNodeMath',operation='LESS_THAN'); g2.inputs[1].default_value=-.25; mu=N(m,'ShaderNodeMath',operation='MULTIPLY'); mx=N(m,'ShaderNodeMixShader')
    t.links.new(lp.outputs['Ray Depth'],g1.inputs[0]); t.links.new(sx.outputs['Z'],g2.inputs[0]); t.links.new(g1.outputs[0],mu.inputs[0]); t.links.new(g2.outputs[0],mu.inputs[1])
    t.links.new(mu.outputs[0],mx.inputs[0]); t.links.new(src,mx.inputs[1]); t.links.new(em.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0])
lost=[no_black(water,6.5),no_black(dropm,6.5),no_black(bubm,6.5)]
no_deep(water,lost[0]); pass_diffuse(glass_drop); pass_diffuse(dropm)
newc=can(FL,2); oldc=can(ORDER[ORDER.index(FL)-1],5)
for c in(newc,oldc): c.scale=(SZ,)*3
fr=FR_SET[FL]()
rnd=random.Random(11)
LOOP=2.4; W0=2*math.pi/LOOP   # спокойната част се повтаря точно на 2.4 сек (кадри 92-163)
BUB=[]
while len(BUB)<1100:
    m_=rnd.choice((2,3,3,4,5)); b_=(rnd.uniform(-2.4,2.4),rnd.uniform(-.95,.2)); p_=rnd.random(); s_=.004+.026*rnd.random()**4
    BUB+=[(b_[0],b_[1],p_+i/m_,s_,1/(m_*LOOP)) for i in range(m_)]
def ball(n):
    b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=n,radius=1); r_=np.array([x.co[:] for x in b.verts]),np.array([[q.index for q in x.verts] for x in b.faces]); b.free(); return r_
BALL=ball(2),ball(4)   # ситни и едри: едрите са гладки и по контура
def balls(name,P,mt):
    if not len(P): return None
    P=np.array(P); V=[];F=[];k=0
    for big,(IV,IF) in enumerate(BALL):
        Q=P[(P[:,3]>.013)==bool(big)]
        if len(Q): V.append((IV[None]*Q[:,None,3:6]+Q[:,None,:3]).reshape(-1,3)); F.append((IF[None]+(np.arange(len(Q))*len(IV))[:,None,None]).reshape(-1,3)+k); k+=len(V[-1])
    o=link(mesh(name,np.concatenate(V),np.concatenate(F),mt)); o.visible_shadow=False; return o
SEED=ORDER.index(FL)*7+3
fr_r=random.Random(SEED); FING=[(i*2*math.pi/11+fr_r.uniform(-.17,.17),fr_r.uniform(.55,1.),fr_r.uniform(5,9)) for i in range(11)]
FING2=[(fr_r.uniform(0,2*math.pi),fr_r.uniform(.18,.62),fr_r.uniform(7,12)) for _ in range(13)]   # тънки, между големите
def crown(T):
    """корона от течност: T е времето в секунди след удара"""
    L=1.15; t=T/L
    if t<=0.01 or t>=1: return None,[]
    H=1.55*4*t*(1-t)*(1.08-.35*t); R0=.46+.42*eout(t,2); fl=.30+.62*t; nu,nv=2800,64; v=1-(1-np.linspace(0,1,nv)[:,None])**1.7   # по-гъсто към ръба
    def tops(th):
        g=np.zeros(len(th))
        for a,h,k in FING+FING2: d=(th-a+np.pi)%(2*np.pi)-np.pi; g=np.maximum(g,h*np.exp(-(d*k*1.25)**2))
        w=.05*np.sin(3*th+SEED+T*3)+.035*np.sin(7*th-T*4+SEED)+.018*np.sin(17*th+T*5)
        return g,H*(.62+.38*g*(.6+.8*t)+w)
    t0_=np.linspace(0,2*np.pi,20001); l_=np.concatenate([[0],np.cumsum(np.hypot(np.diff(tops(t0_)[1]),1.1*np.diff(t0_)))])
    th=np.interp(np.arange(nu)*l_[-1]/nu,l_,t0_)
    fing,top=tops(th); u=v
    r_=R0+fl*u**1.9*(.75+.35*fing)+.03*np.sin(6*np.pi*u-T*9+2*np.sin(3*th))*u+.02*np.sin(9*th+5*u)*u
    r_=r_+.007*np.sin(23*th+9*u+T*6)*u+.006*np.sin(13*np.pi*u+5*th-T*8)*u     # ситни вълнички
    r_=r_+.22*np.exp(-u*9)                                   # разлива се в повърхността
    z=-.06+u*(top+.06)-.10*fl*u**4
    # заоблен ръб: дебелината следва истинското разстояние до ръба, и по стръмните страни на пръстите
    ds=np.hypot(np.gradient(th),0)*r_[-1]; sl=np.gradient(top)/np.maximum(ds,1e-6); d=(1-u)*(top+.06)/np.sqrt(1+sl*sl)
    tk=.0135*(1-.2*t)+.012*np.exp(-(d/.035)**2); tk=tk*np.sqrt(np.clip(1-(1-np.clip(d/.024,0,1))**2,.004,1))+.03*np.exp(-u*7)
    # дебелината е по истинската нормала: стената не изтънява до нула, когато се наклони
    dr=np.gradient(r_,axis=0); dz=np.gradient(z,axis=0); ln=np.sqrt(dr*dr+dz*dz)+1e-9; nr,nz=dz/ln,-dr/ln
    ks=np.ones(25)/25; sm=lambda A: np.stack([np.convolve(np.concatenate([x[-12:],x,x[:12]]),ks,'valid') for x in A]); nr,nz=sm(nr),sm(nz)
    def ring(rr,zz): return np.stack([rr*np.cos(th),rr*np.sin(th)*.8,zz],-1)
    a=ring(r_+tk*nr,z+tk*nz).reshape(-1,3); b=ring(r_-tk*nr,z-tk*nz).reshape(-1,3); V=np.concatenate([a,b]); F=[]
    n=nu*nv
    I=np.arange(nu); K=(I+1)%nu; J=(np.arange(nv-1)*nu)[:,None]; e=(nv-1)*nu
    q=lambda *c: np.stack(np.broadcast_arrays(*c),-1).reshape(-1,4)
    F=np.concatenate([q(J+I,J+K,J+nu+K,J+nu+I),q(n+J+K,n+J+I,n+J+nu+I,n+J+nu+K),q(e+I,e+K,n+e+K,n+e+I),q(K,I,n+I,n+K)]).tolist()
    beads=[]
    rb=random.Random(SEED+1)
    for a,h,k in FING+FING2:
        i=int(np.searchsorted(th,a%(2*np.pi)))%nu; rr=r_[-1,i]; s=(.014+.026*h)*rb.uniform(.7,1.15)
        beads.append((rr*math.cos(a),rr*math.sin(a)*.8,z[-1,i]+.012,s*rb.uniform(.85,1.05),s,s*rb.uniform(1.05,1.5)))
        for q in range(6):                                    # капки, откъснати от върховете: малко едри, много ситни
            t0=.08+.085*q+rb.uniform(0,.08); dt=T-t0; vz=rb.uniform(2.4,4.1)*max(h,.45); vr=rb.uniform(.6,1.6); s=.005+.030*rb.random()**2.6; aa=a+rb.uniform(-.2,.2); w_=rb.uniform(.8,1.1)
            if dt<=0: continue
            zz=.45+vz*dt-4.6*dt*dt
            if zz<0: continue
            rr=.65+vr*dt; beads.append((rr*math.cos(aa),rr*math.sin(aa)*.8,zz,s*w_,s,s*(1+.4*abs(vz-9.2*dt)/3)))
    return (V,F),beads
rs=random.Random(SEED+50)
JET=[(s*rs.uniform(.42,.75),rs.uniform(-.3,.3),s*rs.uniform(.15,1.15),rs.uniform(1.1,3.2),rs.uniform(0,.8),.0032+.021*rs.random()**2.8) for s in(-1,1) for _ in range(420)]
def frame(f):
    T=f/FPS; tmp=[]
    # цветовете се преливат, докато короната е най-висока
    k=smooth(.10,.42,T); c={n:mix(lin(prev[n]),lin(pal[n]),k) for n in pal}
    e=cr.color_ramp.elements                                   # точно 3 цвята, винаги по ред
    while len(e)<3: e.new(.5)
    for i,(p_,q_) in enumerate([(0,c['edge']),(.26,mix(c['edge'],c['mid'],.55)),(.62,mix(c['mid'],(1,1,1,1),.12))]): e[i].position=p_; e[i].color=q_
    for e_ in lost: e_.inputs[0].default_value=mix(c['edge'],c['mid'],.62); e_.inputs[1].default_value=.9
    s=c['water']; E[0].position=0; E[0].color=mix(c['deep'],s,.05); E[1].position=.45; E[1].color=mix(s,(1,1,1,1),.12); E[2].position=.63; E[2].color=mix(s,(1,1,1,1),.35); E[3].position=.85; E[3].color=mix(s,(1,1,1,1),.80)
    # старият кен потъва, новият изскача
    d=clamp(T/.30); oldc.location=(CX,0,-.42-1.9*d*d); oldc.rotation_euler=(0,.05,.05+.3*d); hid=T>.34
    for o in [oldc]+list(oldc.children): o.hide_render=hid
    u=clamp((T-.34)/.85); zz=-2.1+(1.68)*back(u,1.25) if u>0 else -2.4; idle=.018*math.sin((T-1.2)*W0)*smooth(1.1,1.5,T)
    newc.location=(CX,0,zz+idle); newc.rotation_euler=(.02,.06+.10*(1-eout(u,3)),.10-1.5*(1-eout(u,3))+.055*math.sin(T*W0-.6)); 
    for o in [newc]+list(newc.children): o.hide_render=T<.3
    for (g,x,z,y,rot,dl) in fr:
        p=clamp((T-.52-dl)/.75); q=back(p,1.7); vis=p>0
        g.location=(CX+x*(.84 if x<0 else .88)*(.35+.65*eout(p,3)),y,-.75+(z+.75)*q+.02*math.sin(T*W0+x*7)*smooth(.8,1,p)); g.rotation_euler=(.08*math.sin(T*W0+x),rot+(1-eout(p,3))*(2.4 if x<0 else -2.4)+.04*math.sin(T*W0+x*3),.2*x)
        for o in [g]+list(g.children_recursive): o.hide_render=not vis
    # водата: плоча с вълни + корона, слети в едно
    nx,ny=200,50; X=np.linspace(-2.9,2.9,nx); Y=np.linspace(-1.0,1.5,ny); gx,gy=np.meshgrid(X,Y); rr=np.sqrt((gx-CX)**2+(gy*1.1)**2)
    amp=.16*math.exp(-T*1.9)*(1-smooth(2.4,3.05,T)); z=amp*np.sin(rr*7.5-T*13)*np.exp(-rr*.35)*np.minimum(1,rr*2)
    z+=.020*np.sin(gx*3.1+T*W0+gy)+.012*np.sin(gx*7.3-T*W0+gy*2.3)+.006*np.sin(gx*15+T*2*W0+gy*5)
    v=np.stack([gx,gy,z],-1).reshape(-1,3); vb=v.copy(); vb[:,2]=-1.45; V=np.concatenate([v,vb]); n=nx*ny; F=[]
    for j in range(ny-1):
        for i in range(nx-1): a=j*nx+i; F+=[(a,a+1,a+nx+1,a+nx),(n+a+1,n+a,n+a+nx,n+a+nx+1)]
    for i in range(nx-1): a=i; F.append((a+1,a,n+a,n+a+1)); a=(ny-1)*nx+i; F.append((a,a+1,n+a+1,n+a))
    for j in range(ny-1): a=j*nx; F.append((a,a+nx,n+a+nx,n+a)); a=j*nx+nx-1; F.append((a+nx,a,n+a,n+a+nx))
    cw,beads=crown(T+.04)
    if cw:
        cv=cw[0]+np.array([CX,.05,0]); F+=[tuple(int(i)+len(V) for i in q) for q in cw[1]]; V=np.concatenate([V,cv])
    cw2,b2=crown((T-.40)/1.9)                                  # малка корона около изскачащия кен
    if cw2 and T>.45:
        cv=cw2[0]*np.array([.92,.92,.30])+np.array([CX,.02,0]); F+=[tuple(int(i)+len(V) for i in q) for q in cw2[1]]; V=np.concatenate([V,cv])
        beads=beads+[(b[0]*.92,b[1]*.92,b[2]*.30,b[3]*.6,b[4]*.6,b[5]*.6) for b in b2]
    o=link(mesh('water',V,F,water)); o.visible_shadow=False; tmp.append(o)
    m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=float(os.environ.get('VOX','.008')); m.use_smooth_shade=True
    m=o.modifiers.new('s','CORRECTIVE_SMOOTH' if False else 'SMOOTH'); m.factor=.5; m.iterations=7
    B=[(CX+b[0],.05+b[1],*b[2:]) for b in beads]
    for n_,(x,y,vx,vz,t0,s) in enumerate(JET):                # дребни пръски край кена, докато изскача; после се разреждат
        h_=(n_*.618)%1.; cut=1.75+1.05*h_
        if n_%9: s*=1-smooth(cut,cut+.22,T)
        if s<.001: continue
        dt=T-.42-t0*.75
        if dt<=0: continue
        if n_%9: dt=dt%(vz/3.1+.02); vz*=1-.35*smooth(1.0,1.8,T)
        else: k_=max(3,round(LOOP/(vz*.65/3.1+.02))); dt=dt%(LOOP/k_); vz=3.1*(LOOP/k_-.02)      # тези остават и се повтарят точно
        zz=vz*dt-3.1*dt*dt
        if zz>0: B.append((CX+x+vx*dt*.6,y,zz,s*(.8+.35*h_),s,s*(1+.3*abs(vz-6.2*dt))))
    if B: tmp.append(balls('spray',B,dropm))
    bb=[]
    for x,y,p,s,sp in BUB: q=(p+T*sp)%1.; bb.append((x+.022*math.sin(q*19+x*40),y,-1.2+q*1.16,s,s,s*.9))
    tmp.append(balls('bub',bb,bubm))
    t1=time.time(); shoot(os.path.join(OUT,f'{FL}_{f:03d}.png')); print(f'  рендер {time.time()-t1:.1f}s',flush=True)
    for o in tmp: me=o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
fs=[]
for p in FR.split(','):
    if '-' in p: a,b=map(int,p.split('-')); fs+=range(a,b+1)
    else: fs.append(int(p))
os.makedirs(OUT,exist_ok=True)
import time
for f in fs:
    if os.path.exists(os.path.join(OUT,f'{FL}_{f:03d}.png')) and os.environ.get('SKIP'): continue
    t0=time.time(); frame(f); print(f'FRAME {FL} {f} {time.time()-t0:.1f}s',flush=True)
