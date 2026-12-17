"""L06 'Learn ABC with Affan' shot table in EDIT time.
Narration plays unchanged until CUT, then the ABC song section, then the closing lines shifted by SHIFT."""
S='/tmp/claude-0/s/942581964365/scratchpad'
CUT=289.70; OFF=273.04; BEAT=60/110.4; BAR=4*BEAT
V1=OFF+17.26; B1=OFF+25.96; V2=OFF+43.35; B2=OFF+52.04; CH=OFF+60.74; CHE=OFF+69.50
SHIFT=round(CHE+0.34-289.92,2)        # closing 'Waaah!' starts 0.34 s after the chorus
OUTRO=3.13
def P(src):
    if src.startswith('ls'): return f'{S}/L06/ls/l{src[2:]}.mp4'
    if ':' in src:
        ep,c=src.split(':'); return (f'{S}/clips/{c}.mp4' if ep=='L1' else f'{S}/L0{ep[1]}/clips/{c}.mp4')
    return f'{S}/L06/clips/{src}.mp4'
# letter -> (source, hero-moment start) for the quick-cut recaps
HERO={'A':('c101',2.0),'B':('c102',4.5),'C':('L3:c19',1.5),'D':('c104',1.0),'E':('c105',0.3),'F':('L1:c35',2.0),'G':('c107',3.4),
      'H':('c108',2.4),'I':('c109',2.0),'J':('c110',2.0),'K':('c111',3.8),'L':('L3:c38',1.5),'M':('L5:c17',1.0),'N':('L2:c1',1.0),
      'O':('c115',1.5),'P':('c116',3.0),'Q':('L1:c12',1.5),'R':('c118',2.0),'S':('L4:c38',2.0),'T':('L2:c25',1.0),'U':('c121',1.5),
      'V':('c122',3.0),'W':('c123',3.0),'X':('c124',1.5),'Y':('c125',3.0),'Z':('c126',1.0)}
R=[]
def add(name,a,b,src,ws=None,we=None): R.append(dict(n=name,a=round(a,3),b=round(b,3),src=src,ws=ws,we=we))
def quick(tag,letters,bounds):
    for L,a,b in zip(letters,bounds[:-1],bounds[1:]): add(f'{tag}{L}',a,b,HERO[L][0],HERO[L][1])
# --- opening
add('o1',0,4.6,'ls1',0.3,4.9); add('o2',4.6,8.48,'c2'); add('o3',8.48,11.04,'c3',1.4,4.2)
add('o4',11.04,15.72,'ls7',0.05,4.73); add('o5',15.72,18.0,'L5:c68',0.3); add('o6',18.0,22.85,'ls11',0.05,4.9)
# --- A to G
add('A',22.85,28.9,'c101'); add('B',28.9,36.2,'c102'); add('C1',36.2,38.7,'L3:c12'); add('C2',38.7,43.45,'L3:c19')
add('D',43.45,50.95,'c104'); add('E',50.95,58.7,'c105'); add('F',58.7,65.0,'L1:c35'); add('G',65.0,70.68,'c107')
add('ch1',70.68,74.2,'ls10',0.3,3.82); quick('r1','ABCDEFG',[74.2,75.0,75.58,76.14,76.78,77.26,77.66,78.44])
# --- H to N
add('H',78.44,82.95,'c108'); add('I',82.95,89.28,'c109'); add('J',89.28,96.6,'c110'); add('K',96.6,103.05,'c111')
add('L',103.05,108.72,'L3:c38'); add('M1',108.72,111.2,'L5:c23'); add('M2',111.2,114.2,'L5:c17')
add('N1',114.2,116.7,'L2:c2'); add('N2',116.7,119.22,'L2:c1')
add('ch2',119.22,120.6,'L1:c51',7.6); quick('r2','HIJKLMN',[120.6,121.3,121.86,122.42,123.06,123.48,123.96,124.48])
# --- O to U
add('O',124.48,129.68,'c115'); add('P',129.68,135.4,'c116'); add('Q',135.4,140.6,'L1:c12'); add('R',140.6,145.8,'c118')
add('S1',145.8,148.1,'L4:c41'); add('S2',148.1,151.54,'L4:c38'); add('T1',151.54,154.5,'L2:c44',0.0,3.0); add('T2',154.5,157.64,'L2:c25')
add('U',157.64,162.84,'c121')
add('ch3',162.84,164.14,'L4:c9',0.6); quick('r3','OPQRSTU',[164.14,164.76,165.24,165.88,166.44,166.88,167.32,168.12])
# --- V to Z
add('V',168.12,174.36,'c122'); add('W',174.36,182.16,'c123'); add('X',182.16,187.42,'c124'); add('Y',187.42,194.38,'c125'); add('Z',194.38,201.1,'c126',0.0,6.72)
add('wd',201.1,202.35,'L3:c66',0.3); quick('r4','VWXYZ',[202.35,203.08,203.8,204.28,204.84,205.55])
add('all1',205.55,208.2,'ls34',0.3,2.95); add('all2',208.2,211.7,'ls1011',0.05,3.55)
SLOW=[211.7,212.6,213.4,214.04,214.6,215.24,215.8,216.6,217.24,217.8,218.36,219.0,219.56,220.04,220.68,221.24,221.8,222.44,222.92,223.48,224.04,224.84,225.56,226.2,226.68,227.24,227.9]
quick('sl','ABCDEFGHIJKLMNOPQRSTUVWXYZ',SLOW)
add('hoo',227.9,229.7,'L5:c68',0.4)
# --- letter hunt game
add('g1',229.7,232.2,'ls30',0.3,2.8); add('g2',232.2,237.6,'c31'); add('g3',237.6,239.6,'c32',0.0); add('g4',239.6,242.0,'c33'); add('g5',242.0,244.1,'c32',3.0)
# --- quiz
add('qz',244.1,245.05,'L5:c58',0.0); add('q1',245.05,252.9,'L2:c60'); add('q2',252.9,260.9,'L2:c61'); add('q3',260.9,269.5,'L2:c62')
# --- did you know
add('dk',269.5,271.15,'L4:c42',0.3); add('dk1',271.15,277.3,'c40'); add('dk2',277.3,284.5,'c41')
# --- ABC song
add('sg0',284.5,V1,'ls42',0.3); add('sg1',V1,B1,'c43'); add('b1a',B1,B1+BAR,'L5:c68',0.3)
quick('b1','ABCDEFGHIJKLMN',[B1+BAR+2*BEAT*i for i in range(15)])
R[-1]['b']=round(V2,3)
add('sg2',V2,B2,'c44'); add('b2a',B2,B2+BAR,'L3:c66',0.3)
quick('b2','OPQRSTUVWXYZ',[B2+BAR+BEAT*i for i in range(13)])
R[-1]['b']=round(CH,3)
add('sg3',CH,CHE,'c45')
# --- closing (narration shifted by SHIFT)
c=lambda t: t+SHIFT
add('cl1',CHE,c(292.80),'L4:c60',0.3); add('cl2',c(292.80),c(295.65),'ls66',0.3,3.15); add('cl3',c(295.65),c(301.05),'ls48',0.3,5.7); add('cl4',c(301.05),c(303.05),'ls69',0.3,2.3)
END=R[-1]['b']; TOTAL=END+OUTRO
LS={'ls1','ls7','ls11','ls10','ls34','ls1011','ls30','ls42','ls66','ls48','ls69'}
if __name__=='__main__':
    for i,(x,y) in enumerate(zip(R[:-1],R[1:])):
        assert abs(x['b']-y['a'])<1e-6,(x,y)
    print(len(R),'segments; SHIFT',SHIFT,'V1',round(V1,2),'B1',round(B1,2),'V2',round(V2,2),'B2',round(B2,2),'CH',round(CH,2),'CHE',round(CHE,2),'END',round(END,2),'TOTAL',round(TOTAL,2),'frames',round(END*30)+94)
    import os
    miss=sorted({r['src'] for r in R if not os.path.exists(P(r['src']))}); print('missing',miss)
