# Uniformiza a parede do fundo por cima da maqueta e codifica o vídeo e a imagem.
# python3 scripts/3d/fundo.py <pasta de quadros em render/> <nome> <crf> <largura> <altura>  (precisa de numpy)
import subprocess,sys,numpy as np
S,F,M="render/","ffmpeg","public/media/"
T=np.array([0xdf,0xec,0xdf],np.int16)
d,out,crf,w,h=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5])
i=subprocess.Popen([F,"-v","error","-framerate","24","-i",f"{S}{d}/f_%04d.png","-f","rawvideo","-pix_fmt","rgb24","-"],stdout=-1)
o=subprocess.Popen([F,"-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{w}x{h}","-r","24","-i","-","-vf","scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p","-c:v","libx264","-preset","slow","-crf",crf,"-movflags","+faststart",M+out+".mp4"],stdin=-1)
n=0;pior=0
while len(b:=i.stdout.read(w*h*3))==w*h*3:
    a=np.frombuffer(b,np.uint8).reshape(h,w,3).copy();s=a.astype(np.int16)
    y0=int(h*.36);g=np.abs(np.diff(s,axis=0)).max(2)>6;g[:y0]=False
    fim=np.where(g.any(0),g.argmax(0),h-1);alto=fim.min()/h if n==0 else min(alto,fim.min()/h)
    y=np.arange(h)[:,None];m=(y<=fim-1)&(y<int(h*.75))
    k=np.clip(fim-2,0,h-1);v=np.abs(s[k,np.arange(w)]-T).max(1);pior=max(pior,float(np.percentile(v,99)))
    a[m]=T.astype(np.uint8);n+=1;o.stdin.write(a.tobytes())
    if n==1:subprocess.run([F,"-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{w}x{h}","-i","-","-q:v","2",M+out+".jpg"],input=a.tobytes())
o.stdin.close();o.wait();print(d,n,"contorno mais alto",round(alto,3),"p99 junto ao contorno",pior)
