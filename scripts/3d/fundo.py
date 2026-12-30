# Clareia a parede do fundo por cima da maqueta (ganho suave, sem recortar contornos)
# e codifica o vídeo e a imagem com a cor identificada como BT.709.
# python3 scripts/3d/fundo.py <pasta com os quadros> <nome> <crf> <largura> <altura>  (precisa de numpy e ffmpeg)
import shutil,subprocess,sys
import numpy as np
F=shutil.which("ffmpeg") or "ffmpeg"
T=np.array([0xdf,0xec,0xdf],np.float32)
pasta,nome,crf,w,h=sys.argv[1],"public/media/"+sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5])
COR="scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709"
RGB=["-f","rawvideo","-pix_fmt","rgb24"]

def media(a,r,eixo):
    b=np.concatenate([np.repeat(a.take([0],eixo),r+1,eixo),a,np.repeat(a.take([-1],eixo),r,eixo)],eixo).cumsum(eixo,dtype=np.float64)
    n=a.shape[eixo]
    return ((b.take(range(2*r+1,2*r+1+n),eixo)-b.take(range(n),eixo))/(2*r+1)).astype(np.float32)

def corrige(a):
    s=a.astype(np.float32)
    linhas=np.arange(h)[:,None]
    # em cada coluna, a parede acaba onde chega à cor do chão ou onde começa um edifício
    fim=(np.abs(s-T).max(2)<=2)
    fim[1:]|=np.abs(np.diff(s,axis=0)).max(2)>6
    fim[:int(h*.36)]=False
    y=np.where(fim.any(0),fim.argmax(0),h-1)
    parede=np.where((linhas<y-3)[...,None],s,T)
    # entre a última linha boa e o chão, continua a cor da parede
    ultima=s[np.clip(y-4,0,h-1),np.arange(w)]
    peso=np.clip((linhas-(y-3))/(h*.1),0,1)[...,None]
    parede=np.where((linhas>=y-3)[...,None],ultima*(1-peso)+T*peso,parede)
    parede=np.minimum(parede,T)
    for _ in range(2): parede=media(media(parede,10,0),10,1)
    return np.clip(s*T/parede+.5,0,255).astype(np.uint8)

ent=subprocess.Popen([F,"-v","error","-framerate","24","-i",f"{pasta}/f_%04d.png",*RGB,"-"],stdout=subprocess.PIPE)
sai=subprocess.Popen([F,"-y","-v","error",*RGB,"-s",f"{w}x{h}","-r","24","-i","-","-vf",COR,"-c:v","libx264","-preset","slow","-crf",crf,"-movflags","+faststart",nome+".mp4"],stdin=subprocess.PIPE)
n=0
while len(b:=ent.stdout.read(w*h*3))==w*h*3:
    q=corrige(np.frombuffer(b,np.uint8).reshape(h,w,3)).tobytes();sai.stdin.write(q);n+=1
    if n==1: subprocess.run([F,"-y","-v","error",*RGB,"-s",f"{w}x{h}","-i","-","-q:v","2",nome+".jpg"],input=q,check=True)
sai.stdin.close();sai.wait();print(nome,n,"quadros")
