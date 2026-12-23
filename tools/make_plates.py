"""Recover clean glass textures from the approved design image (text removed, colours kept).
Usage: python tools/make_plates.py"""
import cv2, numpy as np, pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
raw=np.fromfile(ROOT.parent/"Giza Zoo dashboard, cleaned up.png",np.uint8)
I=cv2.imdecode(raw,1).astype(np.float32); H,W=I.shape[:2]; OUT=ROOT/"assets"
def save(n,a,q=94):
    ok,b=cv2.imencode(pathlib.Path(n).suffix,np.clip(a,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,q]); b.tofile(OUT/n)
def fill(img,known):
    """push-pull: fill unknown pixels from the surrounding known ones, smoothly"""
    k=known.astype(np.float32)
    if min(img.shape[:2])<=2 or k.min()==1: 
        s=k.sum(); m=(img*k[...,None]).sum((0,1))/max(s,1e-6)
        return img*k[...,None]+m*(1-k[...,None])
    h,w=img.shape[:2]; sz=((w+1)//2,(h+1)//2)
    d=cv2.resize(k,sz,interpolation=cv2.INTER_AREA); c=cv2.resize(img*k[...,None],sz,interpolation=cv2.INTER_AREA)
    low=fill(c/np.maximum(d,1e-6)[...,None],(d>1e-3))
    up=cv2.GaussianBlur(cv2.resize(low,(w,h),interpolation=cv2.INTER_CUBIC),(0,0),1.2)
    return img*k[...,None]+up*(1-k[...,None])
def rr(h,w,r,inset):
    m=np.zeros((h,w),np.uint8); a,b=inset,r
    cv2.rectangle(m,(b,a),(w-b-1,h-a-1),1,-1); cv2.rectangle(m,(a,b),(w-a-1,h-b-1),1,-1)
    for x in(b,w-b-1):
        for y in(b,h-b-1): cv2.circle(m,(x,y),b-a,1,-1)
    return m.astype(bool)
def card(n,x0,y0,x1,y1,r,boxes,soft=5):
    c=I[y0:y1,x0:x1].copy(); k=rr(y1-y0,x1-x0,r,5)
    for a,b,p,q in boxes: k[max(b-y0,0):max(q-y0,0),max(a-x0,0):max(p-x0,0)]=False
    save(n,cv2.GaussianBlur(fill(c,k),(0,0),soft))
card("hero.jpg",310,161,1174,580,40,[(338,183,848,556),(852,218,1160,522)])
card("calendar.jpg",1197,161,1616,580,36,[(1214,180,1600,545)])
for n,x in(("kpi1",310),("kpi2",642),("kpi3",973),("kpi4",1306)):
    card(n+".jpg",x,601,x+310,831,38,[(x+16,614,x+78,674),(x+178,618,x+302,672),(x+14,682,x+220,756),(x+14,760,x+300,818)])
for n,x in(("tile1",310),("tile2",751),("tile3",1193)):
    card(n+".jpg",x,852,x+424,916,30,[(x+10,858,x+210,910)])
# main glass panel, cards removed, continued past the bottom crop
P=60; ext=cv2.copyMakeBorder(I,0,P,0,0,cv2.BORDER_REPLICATE)
k=np.zeros((H+P,W),bool); k[14:H-2,287:1622]=True; k[14:60,287:335]=False; k[14:60,1580:]=False; k[14:18]=False
for a,b,p,q in[(300,40,895,138),(1238,70,1626,140),(300,152,1184,592),(1187,152,1626,592)]+[(x-10,592,x+322,842) for x in(310,642,973,1306)]+[(x-10,842,x+436,H) for x in(310,751,1193)]: k[b:q,a:p]=False
save("main.jpg",cv2.GaussianBlur(fill(ext,k),(0,0),6)[10:,282:])
# sidebar
c=I[12:903,0:265].copy(); g=cv2.cvtColor(c.astype(np.uint8),6); d=np.abs(g.astype(int)-cv2.medianBlur(g,75).astype(int))>5
k=cv2.dilate(d.astype(np.uint8),np.ones((13,13)))==0; k&=rr(891,265,40,5)
for a,b,p,q in[(0,80,255,136),(0,165,258,216),(240,30,265,75),(0,770,258,891)]: k[b-12:q-12,a:p]=False
s=cv2.GaussianBlur(fill(c,k),(0,0),7); save("sidebar.jpg",s)
# room behind the glass, continued left / right / down for wider screens
M=700; E=100; R=np.zeros((H+E,W+2*M,3),np.float32); k=np.zeros(R.shape[:2],bool)
def put(x0,y0,x1,y1): R[y0:y1,M+x0:M+x1]=I[y0:y1,x0:x1]; k[y0:y1,M+x0:M+x1]=True
put(0,0,292,8); put(292,0,1630,7); put(267,78,280,H); put(0,910,280,H)
lo=I[935:H,0:280]; fl=np.vstack([I[912:H,0:280]]+[lo[::-1],lo]*3)[:H+E-912]
for i in(-2,-1,0): R[912:912+len(fl),M+i*280:M+(i+1)*280]=fl[:,::-1] if i%2 else fl
for i in(-2,-1,0): k[912:912+len(fl),M+i*280:M+(i+1)*280]=True
B=fill(R,k); soft=cv2.GaussianBlur(B,(0,0),22)
near=np.zeros(k.shape,np.float32); near[78:,M+262:M+284]=1; near[:9,M:M+W]=1; near[925:,M:M+284]=1; near[925:,M-260:M]=np.linspace(0,1,260)**1.5
near=cv2.GaussianBlur(near,(0,0),5)[...,None]; save("room.jpg",B*near+soft*(1-near),90)
save("profile.jpg",cv2.resize(I[847:888,13:53],(160,164),interpolation=cv2.INTER_CUBIC),93)
