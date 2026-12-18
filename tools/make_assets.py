#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic).
Mirrors the real dark UI: fantasy squad cards hero in #facc15, KPI cards, chart bars."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")
ACCENT=tuple(int("#facc15"[i:i+2],16) for i in (1,3,5))
CHART=[('GK', 9.0), ('DEF', 28.5), ('MID', 36.0), ('FWD', 23.0)]
CARDS=[('Budget remaining', '3.5'), ('Budget spent', '96.5%'), ('Captain points (×2)', '24')]
def font(size,bold=False):
    p="/usr/share/fonts/truetype/dejavu/"+("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")
    return ImageFont.truetype(p,size) if os.path.exists(p) else ImageFont.load_default()
def frame(t=1.0):
    W,H=1200,750; img=Image.new("RGB",(W,H),(10,15,20)); d=ImageDraw.Draw(img,"RGBA")
    for y in range(H): d.line([(0,y),(W,y)],fill=(10+int(10*y/H),15+int(12*y/H),20+int(16*y/H)))
    d.ellipse([760,-260,1380,320],fill=ACCENT+(42,)); d.ellipse([-260,470,320,980],fill=ACCENT+(28,))
    d.rounded_rectangle([48,32,760,92],30,fill=(255,255,255,18),outline=(255,255,255,48))
    d.text((76,48),"ARA 1789 · Fantasy League Planner",font=font(26,True),fill=(248,250,252))
    for i,lab in enumerate(["EN","PT","ES"]):
        x=920+i*76; d.rounded_rectangle([x,32,x+64,92],30,fill=ACCENT if i==0 else (255,255,255,22))
        d.text((x+15,50),lab,font=font(20,True),fill=(17,24,39) if i==0 else (226,232,240))
    d.rounded_rectangle([48,118,1152,470],30,fill=(15,23,42,205),outline=ACCENT+(140,),width=2)
    d.text((84,140),"Squad cards",font=font(30,True),fill=(248,250,252))
    mx=max(v for _,v in CHART); n=len(CHART); bw=150; gap=(1000-n*bw)/(n-1) if n>1 else 0
    for i,(lab,v) in enumerate(CHART):
        x=100+i*(bw+gap); h=int(210*(v/mx)*min(1,t*1.4)); y=420-h
        d.rounded_rectangle([x,y,x+bw,420],14,fill=ACCENT+(150+int(90*i/max(1,n-1)),))
        d.text((x+bw/2-d.textlength(lab,font=font(19))/2,432),lab,font=font(19),fill=(203,213,225))
    for i,(lab,val) in enumerate(CARDS):
        x=48+i*376; d.rounded_rectangle([x,500,x+352,660],26,fill=(255,255,255,16),outline=(255,255,255,44))
        d.text((x+28,528),lab.upper()[:34],font=font(17,True),fill=ACCENT)
        shown=val if t>0.25+0.2*i else "—"
        d.text((x+28,566),shown,font=font(52,True),fill=(248,250,252))
    d.text((48,692),"127.0.0.1:17890 · EN / PT / ES · local & private",font=font(20),fill=(148,163,184))
    return img
def main():
    os.makedirs(os.path.join(ROOT,"assets"),exist_ok=True)
    frame(1.0).save(os.path.join(ROOT,"assets","print.png"))
    frames=[frame((i+1)/14) for i in range(14)]
    frames[0].save(os.path.join(ROOT,"assets","demo.gif"),save_all=True,append_images=frames[1:],duration=150,loop=0)
    print("assets ok")
if __name__=="__main__": main()
