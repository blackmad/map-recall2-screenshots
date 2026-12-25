import re,sys
t=open(sys.argv[1],errors='ignore').read();H={}
for m in re.finditer(r'@([\d.]+) \[GC<(0x\w+)>: START \w+ (\d+)kb',t):H.setdefault(m[2],[]).append((float(m[1]),int(m[3])//1024))
ends={k:v[-1][0] for k,v in H.items()}
ks=list(H);print('first sizes',{k[-8:]:[x[1] for x in H[k][:4]] for k in ks})
print('t    '+' '.join(k[-8:].rjust(9) for k in ks))
for s in range(0,int(max(ends.values()))+3,3):
    print(str(s).ljust(4),' '.join((str(max([x[1] for x in H[k] if s-3<x[0]<=s] or [0])) or '').rjust(9) for k in ks))
