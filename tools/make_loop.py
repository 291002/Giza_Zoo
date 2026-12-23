"""Build a seamless loop from the original intro: its last frames dissolve into its first.
The loop is repeated inside the file so the browser rarely has to restart it."""
import subprocess, numpy as np, imageio_ffmpeg, pathlib, sys
A=pathlib.Path(__file__).resolve().parents[1]/"assets"; ff=imageio_ffmpeg.get_ffmpeg_exe()
W,H,FPS,K,REP=1040,576,24,20,10
# raw YUV in and out, so the colours are untouched
raw=subprocess.run([ff,"-v","error","-i",str(A/"intro.mp4"),"-f","rawvideo","-pix_fmt","yuv420p","-"],capture_output=True,check=True).stdout
f=np.frombuffer(raw,np.uint8).reshape(-1,W*H*3//2).astype(np.float32); n=len(f)
out=f[:n-K].copy()
for i in range(K):
    t=(i+.5)/K; t=t*t*(3-2*t); out[i]=f[n-K+i]*(1-t)+f[i]*t
b=np.round(out).astype(np.uint8)
subprocess.run([ff,"-v","error","-y","-f","rawvideo","-pix_fmt","yuv420p","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","slow","-crf","20","-pix_fmt","yuv420p","-color_range","tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-movflags","+faststart",str(A/"intro-loop.mp4")],input=b.tobytes()*REP,check=True)
Y=lambda x:x[:W*H]; d=lambda a,b:float(np.abs(Y(a)-Y(b)).mean())
print("frames",n,"loop",len(out),"| jump before",round(d(f[-1],f[0]),2),"after",round(d(out[-1],out[0]),2),"| normal step",round(np.mean([d(f[i],f[i+1]) for i in range(n-1)]),2))
