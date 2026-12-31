/* The twelve older jar skins redrawn in pixel art, beside Gilded, Event Horizon and Monolith (draw.js). Rare: a drawn band and two small pieces, still. Epic: a band in its own material, four corner fittings and
   a crest, Golden and Oni move. Legendary: the band, corners and crest are all set pieces, the band itself is alive and so is the inside of the glass.
   Every picture is kept at one pixel a cell and blown up with no smoothing (jrC), so a zoom or a boss never repaints it, only a jar with other cell counts does. Nothing reaches more than 3 cells past the band
   (5 past the frame), and only corner pieces and crests touch the glass, by 3 cells at most. */
const JRC={},jrU={},jrI=h=>jrU[h]||(jrU[h]=((h.length>7?parseInt(h.slice(7),16):255)<<24|parseInt(h.slice(5,7),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0),
 /* the band's box in cells: nx, ny its size, T B S E its depth on the top, bottom, left and right, in(i,j) = is the cell glass */
 jrG=(x,y,w,h,L,Rw,line,bot)=>{const Q=jsQ(w),{X,Y,nx,ny,R}=jsG(x,y,w,h,Q),S=Math.round((L-X)/Q),E=nx-Math.round((Rw-X)/Q),T=Math.round((line-Y)/Q),B=ny-Math.round((bot-Y)/Q);return{Q,X,Y,nx,ny,R,S,E,T,B,in:(i,j)=>i>=S&&i<nx-E&&j>=T&&j<ny-B};},
 /* a kept picture of the band's box and 4 cells round it; fn(p,G) paints it with p(i,j,colour) */
 jrC=(c,id,G,fn)=>{const k=[G.nx,G.ny,G.S,G.E,G.T,G.B].join(),L=JRC[id]||(JRC[id]=[]);let e=L.find(q=>q.k===k);if(!e){const w=G.nx+8,h=G.ny+8,cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d'),im=g.createImageData(w,h),d=new Uint32Array(im.data.buffer);
   fn((i,j,col)=>{i+=4;j+=4;if(i>=0&&j>=0&&i<w&&j<h)d[j*w+i]=col?jrI(col):0;},G);g.putImageData(im,0,0);e={k,cv};L.push(e);if(L.length>3)L.shift();}
  const s=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;const w=e.cv.width,h=e.cv.height,X=G.X-4*G.Q,Y=G.Y-4*G.Q,Q=G.Q;for(const[a,b,m,n]of h>44&&w>30?[[0,0,w,22],[0,h-18,w,18],[0,21,13,h-38],[w-13,21,13,h-38]]:[[0,0,w,h]])c.drawImage(e.cv,a,b,m,n,X+a*Q,Y+b*Q,m*Q,n*Q); /* four strips, not the empty middle, each a cell over the next */c.imageSmoothingEnabled=s;},
 /* walks the band's cells, and x cells outside it: fn(d,s,a,D,i,j) gives the colour. d = cells in from the edge (below 0 outside), s = 0 top 1 right 2 bottom 3 left, a = cells along that side, D = its depth */
 jrB=(p,G,x,fn)=>{const{nx,ny,S,E,T,B}=G,R=G.R+x,W=nx/2,H=ny/2;for(let j=-x;j<ny+x;j++)for(let i=-x;i<nx+x;i++){if(G.in(i,j)){i=nx-E-1;continue;}const qx=Math.abs(i+.5-W)-W-x+R,qy=Math.abs(j+.5-H)-H-x+R;if(qx>0&&qy>0&&Math.hypot(qx,qy)>R)continue;
   const r=nx-1-i,b=ny-1-j,d=Math.min(i,r,j,b),s=d===j?0:d===b?2:d===i?3:1,ed=qx>0&&qy>0&&Math.hypot(qx,qy)>R-1?-x:d,col=fn(ed,s,s===0||s===2?i:j,[T,E,B,S][s],i,j);if(col)p(i,j,col);}},
 /* a sprite of cells with its outline put on (ol). A letter in the palette is a colour; a list of three is a material lit by itself: light on a top or left edge, dark on a bottom or right one, so a mirrored piece keeps its light. fx, fy mirror it */
 jrS=(p,i0,j0,rows,P,ol,fx,fy)=>{const h=rows.length,w=Math.max(...rows.map(r=>r.length)),at=(i,j)=>{if(i<0||j<0||i>=w||j>=h)return'.';const q=rows[fy?h-1-j:j][fx?w-1-i:i];return q===undefined||q===' '?'.':q;};
  for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const q=at(i,j);if(q==='.'){if(ol&&(at(i-1,j)!=='.'||at(i+1,j)!=='.'||at(i,j-1)!=='.'||at(i,j+1)!=='.'))p(i0+i,j0+j,ol);continue;}const m=P[q];p(i0+i,j0+j,Array.isArray(m)?at(i-1,j)!==q&&at(i-1,j)==='.'||at(i,j-1)==='.'?m[0]:at(i+1,j)==='.'||at(i,j+1)==='.'?m[2]:m[1]:m);}},
 /* the same sprite in all four corners, mirrored; o = how far past the band it starts */
 jrF=(p,G,o,rows,P,ol)=>{const h=rows.length,w=rows[0].length;for(const y of[0,1])for(const x of[0,1])jrS(p,x?G.nx+o-w:-o,y?G.ny+o-h:-o,rows,P,ol,x,y);},
 jrX=(G,rows)=>Math.round((G.nx-rows[0].length)/2),
 /* live cells: q(i,j,colour,wide,high) on the band's own cells */
 jrQ=(c,G)=>(i,j,col,w=1,h=1)=>{c.fillStyle=col;c.fillRect(G.X+i*G.Q,G.Y+j*G.Q,w*G.Q,h*G.Q);},
 /* the cell k steps clockwise round the band from the top left, d cells in */
 jrP=(G,k,d=0)=>{const{nx,ny}=G,P=2*(nx+ny);k=((Math.round(k)%P)+P)%P;return k<nx?[k,d]:k<nx+ny?[nx-1-d,k-nx]:k<2*nx+ny?[2*nx+ny-1-k,ny-1-d]:[d,P-1-k];},
 jrStar=(q,i,j,r,col)=>{if(r<1)return q(i,j,col);q(i-r,j,col,2*r+1,1);q(i,j-r,col,1,2*r+1);if(r>1)q(i-1,j-1,col,3,3);},
 /* puts a skin in: lip = the colour against the glass, for the part of a cell the band falls short; K = its band and what stands on it, under the glass; A = pieces over the glass; I = moving parts inside the glass; V = moving parts over everything */
 jrDef=(k,o)=>{JSK[k]=(c,x,y,w,h,L,Rw,line,bot,t)=>{const G=jrG(x,y,w,h,L,Rw,line,bot),T=RMO?1.2:t,f=o.fr?o.fr(T):0;c.fillStyle=o.lip;c.fillRect(L-G.Q,line-G.Q,Rw-L+2*G.Q,bot-line+2*G.Q);jrC(c,k+'k'+f,G,p=>o.K(p,G,f));};
  if(o.I)JSI[k]=(c,L,Rw,line,bot,t)=>{const G=jrG(L-6,line-10,Rw-L+12,bot-line+16,L,Rw,line,bot);c.save();c.beginPath();c.rect(L,line,Rw-L,bot-line);c.clip();o.I(jrQ(c,G),G,RMO?1.2:t,c);c.restore();};
  JSL[k]=(c,x,y,w,h,L,Rw,line,bot,t)=>{const G=jrG(x,y,w,h,L,Rw,line,bot),T=RMO?1.2:t,f=o.fr&&o.Af?o.fr(T):0;if(o.A)jrC(c,k+'a'+f,G,p=>o.A(p,G,f));if(o.V)o.V(jrQ(c,G),G,T,c);};};

/* ---- Rare ---- */
/* Gum Tree: smooth cream bark coming off in patches of salmon, olive and grey, a scribbly moth's trail across the top, the old green lip on the glass. A sprig with a red blossom hangs from the top left, gumnuts sit at the bottom right */
const JR_GL={k:'#17352c',d:'#25594a',g:'#3f8a5e',l:'#7fc47c',w:'#c4e8a0',r:'#e63946',R:'#a3202c',p:'#ff8f8f',y:'#ffd43b',n:'#6e4420',e:'#a9713a',E:'#dca064',N:'#40242c'};
jrDef('gum',{lip:'#3a624e',K(p,G){const pa=[['#c79a86','#dcb7a0'],['#a3a57c','#bfc096'],['#9c9a9c','#bab5b0']];jrB(p,G,0,(d,s,a,D,i,j)=>{if(d===0)return'#4a3840';if(d===D-1)return s===0||s===3?'#3a624e':'#5a9074';const lit=s===0||s===3,q=Math.floor(a/9),o=hsh(s*31+q*7.7),u=a-q*9-Math.floor(o*4),len=4+Math.floor(hsh(q*3.3+s)*4);
   if(s===0&&D>3){const z=a-Math.round(G.nx*(a<G.nx/2?.27:.66)),zz=[2,1,1,2,3,3,2,2,1,2,3,2,1,1,2];if(z>=0&&z<15&&d===zz[z])return'#8f6a5c';if(z>-9&&z<18)return d===1?'#fbf6e6':'#e9dfc8';}
   if(o<.62&&u>=0&&u<len&&!((u===0||u===len-1)&&d!==2)){const c=pa[Math.floor(hsh(q*5.1+s*3)*3)];return d===1?c[1]:c[0];}
   return d===1&&lit?'#fbf6e6':d===D-2&&!lit?'#c2b093':hsh(i*3.1+j*5.7)<.1?'#d3c5aa':'#e9dfc8';});},
 A(p,G){jrS(p,-2,-2,['.y.y.y.y......','.rrrrrrr.gg...','yrrprrprygwlg.','.rprprprgllgdd','..RrRrR.ggd.d.','.gg.nn.ggd.dgd','glgdnnnndd...d','wlgd.dd.ggd...','lgd.gd..dglg..','lg..gl...dlg..','lgd.glg...dgd.','.gd..lg.....d.','.dd..gg.......','..d...d.......'],JR_GL,JR_GL.k);
  jrS(p,G.nx-11,G.ny-10,['...........gd','..........wlg','.........wlgd','........wlgd.','..EEe..dlgd..','.nNNNn.nnd...','.Eeeen.n.EEe.','.Eeeennn.NNNn','..eeen..nEeen','...nn....Eeen','.........eeen','..........nn.'],JR_GL,JR_GL.k);}});
/* Cobblestone: rounded river stones in three greys, bigger ones at the corners, their backs standing a cell proud of the frame, dark mortar between, moss in the joints and a daisy in a crack */
const JR_CO=[['#4d4a60','#77738c','#9c98ae','#c6c2d2'],['#434e62','#67758c','#8b9bb0','#b8c8d6'],['#564a50','#83747a','#a8979a','#d2c4c0']];
jrDef('cobble',{lip:'#2b2536',K(p,G){const M='#2b2536';jrB(p,G,2,(d,s,a,D,i,j)=>{const n=s===0||s===2?G.nx:G.ny;if(a<5||a>=n-5)return d>=0?M:0;let e=5,q=0,w=0;while(1){w=6+Math.floor(hsh(s*17+q*3.7)*4);if(n-5-e-w<6)w=n-5-e;if(a<e+w)break;e+=w;q++;}
   const u=a-e,W=w-1,t=JR_CO[Math.floor(hsh(s*5+q*2.9)*3)],top=-1+(hsh(s*9+q*7.3)<.35?1:0),l=D-2;if(u===W)return d<0?0:M;if(d<top-1)return 0;if(d===top-1)return u>0&&u<W-1?M:0;if(d===D-1)return M;const c0=u===0,c1=u===W-1;if((c0||c1)&&(d===top||(d===l&&l-top>1)))return M; /* one stone a stretch, its corners knocked off */
   const lt=s===0?c0||d===top:s===3?c0||d===top:s===1?c0||(d===l&&0):c0,dk=s===0?c1||d===l:s===3?c1||d===l:s===1?c1||d===top:c1||d===top;if(s===0&&d===top+1&&(u===1||u===2)&&w>7)return u===1?t[3]:t[2];return dk?t[1]:lt?t[3]:hsh(i*4.1+j*9.7)<.08?t[1]:t[2];});
   for(const y of[0,1])for(const x of[0,1]){const t=JR_CO[(x+y*2)%3];jrS(p,x?G.nx-6:-1,y?G.ny-5:-1,['.bbbbb.','bbbbbbb','bbbbbbb','bbbbbbb','bbbbbbb','.bbbbb.'],{b:[t[3],t[2],t[1]]},M,x,y);const X=x?G.nx-6:-1,Y=y?G.ny-5:-1;p(X+2,Y+1,'#e8e4ee');p(X+3,Y+1,t[3]);p(X+2,Y+2,t[3]);p(X+4,Y+3,t[1]);p(X+5,Y+4,t[0]);}},
 A(p,G){const ms={d:'#1d5a38',g:'#4f8f30',l:'#9ccc4a'},m1=['.lgl...','lggdgl.','gd..dgg','......d'],m2=['..ll.','lggdg','gd.gd','d....'];jrS(p,Math.round(G.nx*.22),-1,m1,ms);jrS(p,Math.round(G.nx*.8),-1,m2,ms);jrS(p,0,G.ny-11,['gl','gd','lg','gd','d.'],ms);jrS(p,G.nx-3,G.ny-14,['.l','gd','lg','.d'],ms);
  jrS(p,G.nx-12,-3,['.ww..','wyyw.','wyYw.','.ww..','..g.l','.lgg.','ggd..'],{w:'#ffffff',y:'#ffd43b',Y:'#e09600',...ms},'#2b2536');}});

/* ---- Epic ---- */
/* Pink Ceramic: thick wet glaze over china, painted with roses and dots, a drip line along the top, a gilt-edged china rose on each corner, and a money box slot with a gold coin going in */
const JR_PK=['#6e2044','#b8406a','#e0708f','#ff9db5','#ffc8d6','#fff4f7'];
jrDef('piggy',{lip:'#b8406a',K(p,G){jrB(p,G,0,(d,s,a,D,i,j)=>{const lit=s===0||s===3,n=s===0||s===2?G.nx:G.ny;if(d===0)return JR_PK[0];if(d===D-1)return lit?JR_PK[1]:JR_PK[4];
   const m=(a-Math.round(n/2)+500)%10;if(s===0){if(m===0||m===9||m===1){if(d===2&&m===0)return'#ffd43b';if(m===0||d===2)return'#c22c5e';}if((m===5||m===4)&&(d===2||d===3))return'#ffffff';if(m===3&&d===3)return'#4f9a5a';if(m===7&&d===3)return'#4f9a5a';return d===1?(a%13<8?JR_PK[5]:JR_PK[4]):d===2?JR_PK[3]:JR_PK[2];}
   if((m===0||m===1)&&(D>3?d===1||d===2:d===1))return m===0&&d===1?'#ffffff':'#ffe4ec';if(m===5)return s===2?JR_PK[2]:d===1?'#d8486f':JR_PK[2];if(s===3)return d===1?JR_PK[4]:JR_PK[3];return d===1?JR_PK[1]:JR_PK[2];});},
 A(p,G){const P={r:'#c22c5e',R:'#8e1c48',p:'#ff6f96',l:'#ffb3c8',w:'#ffffff',g:'#4f9a5a',G:'#2f6a48',y:'#ffd43b',Y:'#e09600'};
  for(const y of[0,1])for(const x of[0,1])jrS(p,x?G.nx-7:-2,y?G.ny-7:-2,['...llp...','..lwppr..','llRwprRll','lwwRyRwwp','lpRyyyRpr','.prRYRrr.','.lwpRlwp.','.lppRlpr.','..rr..rr.'],P,JR_PK[0]);
  for(const[x,y]of[[8,3],[G.nx-10,3],[8,G.ny-3],[G.nx-10,G.ny-3]]){p(x,y,P.g);p(x+1,y,P.g);p(x,y-1,'#8fd08a');}
  const r=['.....yyyyy.....','...yywaaaYff...','..ywafffffaYf..','..yafYYwYYfYf..','.lllllllllllll.','lwwkkkkkkkkkppr','lppppppppppppRr','.pprrrrrrrrrRR.'];jrS(p,jrX(G,r),-2,r,{y:'#fff3a0',w:'#ffffff',a:'#ffe066',Y:'#ffc61a',f:'#c98420',l:'#ffe4ec',p:'#ff9db5',r:'#e0708f',R:'#b8406a',k:'#3a1024'},JR_PK[0]);}});
/* Deep Glass: thick navy glass with bright edges, long reflections and trapped air, brass clamps bolted on the corners, a brass porthole in the middle with the sea in it */
const JR_BR={b:['#ffe9a8','#d99a36','#8a4f1a'],k:'#5a2e14',w:'#fff6d0',o:'#a86a20',y:'#f4c25a'};
jrDef('tall',{lip:'#1c3258',K(p,G){jrB(p,G,0,(d,s,a,D,i,j)=>{const lit=s===0||s===3;if(d===0)return'#101a34';if(d===D-1)return lit?'#1c3258':'#6f9fd0';const q=Math.floor(a/17),u=a-q*17-Math.floor(hsh(q*4.7+s)*6),n=4+Math.floor(hsh(q*2.3+s*5)*6);
   if(d===1&&lit)return u>=0&&u<n?'#ffffff':u===n||u===-1?'#bfe2ff':'#7fb0e0';if(d===1)return u>=0&&u<n?'#4f7cb0':'#223c66';
   if(s===0&&d===3)return hsh(a*3.7)<.1?'#5f8cc0':'#2a4672';const v=hsh(i*7.3+j*3.9);if(v<.07)return'#a8d8ff';return u>n&&u<n+3?'#5f8cc0':'#3d5a80';});},
 A(p,G){jrF(p,G,2,['bbbbbbbb','bbbbbbbb','bbwobbbb','bbokbb..','bbbbb...','bbbb....','bbb.....','bbb.....'],JR_BR,JR_BR.k);
  const r=['...bbbbb...','.bbbaaabbb.','.bbaxxxxbb.','bbaxxBBxxbb','bbaxBBBXxbb','bbxxBzzXxbb','.bbxzzzzbb.','.bbbxzxbbb.','...bbbbb...'];jrS(p,jrX(G,r),-2,r,{...JR_BR,a:'#ffffff',x:'#8fd8f4',B:'#4cb0dc',X:'#2f86b8',z:'#2a5a94'},JR_BR.k);},
 I(q,G){const w=G.nx-G.S-G.E,h=G.ny-G.T-G.B;for(let j=0;j<h;j+=2)for(const[o,b]of[[.34,8],[.45,3]]){const x=Math.round(w*o-j*.35),a=Math.max(0,x),e=x+b;if(e>a)q(G.S+a,G.T+j,'#ffffff90',e-a,2);}}}); /* the old skin's two reflections */
/* Velvet: buttoned purple velvet between two gold ropes, a knot on each top corner with a tassel hanging down the side, gold bosses at the foot, an amethyst brooch in the middle */
const JR_GO={b:['#fff0b0','#f4bb4a','#a85a12'],k:'#4a1f14',w:'#fffbe0',y:'#ffd878',o:'#c98420',d:'#8a4410'};
jrDef('wide',{lip:'#a86a20',K(p,G){jrB(p,G,1,(d,s,a,D,i,j)=>{if(d===-1)return'#241040';const lit=s===0||s===3;if(d===0)return['#ffe9a0','#f4bb4a','#c98420','#7a3c12'][(a+(lit?0:1))%4];if(d===D-1)return lit?'#a86a20':'#f4bb4a';
   const m=a%10,V=['#2e1660','#4a2688','#6b3fb0','#9468d8','#c4a0f4'];if(s===0){const f=Math.abs(m-5),fold=(d===1&&f===5)||(d===2&&(f===4))||(d===3&&(f===3));if(m===0&&d===2)return'#ffd878';if((m===0)&&d===3)return V[0];if(fold)return V[1];return d===1?(f<2?V[4]:V[3]):d===2?(f<3?V[3]:V[2]):V[2];}
   if(m===0)return d===1?V[1]:'#ffd878';if(s===2)return m<5?V[2]:V[1];return(d===1)===(s===3)?(m>1&&m<7?V[3]:V[2]):(m>2&&m<8?V[2]:V[1]);});},
 A(p,G){const ta=['..bb.','.bwyb','bwyyo','byyoo','.boo.','.bbo.','byyyo','ydydo','yoyod','yoyod','yoyod','yoyod','y.o.d'];for(const x of[0,1])jrS(p,x?G.nx-3:-2,-2,ta,JR_GO,JR_GO.k,0);
  for(const x of[0,1])jrS(p,x?G.nx-5:-1,G.ny-5,['.bbbb.','bwybbb','bybbob','bbbood','bbboob','.bbbb.'],JR_GO,JR_GO.k);
  const r=['...bbybybb...','.bbyaVVVVybb.','bboaawVVPVobb','bybaVVVVPPbyb','bboVVVPPPQobb','.bboPPPQQobb.','...bbybybb...'];jrS(p,jrX(G,r),-2,r,{...JR_GO,a:'#e8d0ff',V:'#b57cf0',P:'#7f44c8',Q:'#4a2288'},JR_GO.k);}});
/* Steel: brushed plates bolted end to end, bright on the upper left, a gusset with a hex bolt on each corner and a spanner clipped across the top */
const JR_ST=['#232b3c','#4e5a6e','#7f8b9c','#aab6c4','#d4dfe8','#ffffff'];
jrDef('kit',{lip:'#4e5a6e',K(p,G){jrB(p,G,0,(d,s,a,D,i,j)=>{const lit=s===0||s===3,n=s===0||s===2?G.nx:G.ny,o=((n>>1)%22),m=(a-o+440)%22;if(d===0)return JR_ST[0];if(d===D-1)return lit?JR_ST[1]:JR_ST[4];if(m===0)return JR_ST[0];if(m===1)return lit?JR_ST[5]:JR_ST[3];if(m===21)return JR_ST[2];
   if(m===3||m===19){if(D>4?d===2:d===(lit?2:1))return JR_ST[1];if(D>4?d===1:d===(lit?1:2)&&D>3)return JR_ST[5];}if(d===1)return lit?JR_ST[4]:JR_ST[1];const br=hsh(Math.floor(a/(3+hsh(d+s)*4))*3.1+d*7.7+s);return s===0&&d===3?(br<.3?JR_ST[1]:JR_ST[2]):br<.25?JR_ST[2]:br>.85?JR_ST[4]:JR_ST[3];});},
 A(p,G){const P={b:[JR_ST[5],JR_ST[3],JR_ST[1]],h:JR_ST[5],m:JR_ST[2],n:JR_ST[4],d:JR_ST[1],k:JR_ST[0]};jrF(p,G,2,['bbbbbbbbb','bbbbbbbbb','bbbkkbbbb','bbkbbkb..','bbkbbkb..','bbbkkb...','bbbbb....','bbb......','bbb......'],P,JR_ST[0]);for(const y of[0,1])for(const x of[0,1]){const X=x?G.nx-3:1,Y=y?G.ny-3:1;p(X,Y,JR_ST[5]);p(X+1,Y,JR_ST[4]);p(X,Y+1,JR_ST[4]);p(X+1,Y+1,JR_ST[2]);}
  const r=['.rrr..............r.r.','rrrrr............rr.rr','rr...rrrrrrrrrrrrrr.rr','rr...rRRRRRRRRRRRrrrrr','rrrrr............rrrrr','.rrr..............rrr.'];jrS(p,jrX(G,r),-1,r,{r:['#ffb0a0','#e0403c','#8e1c30'],R:'#ff8a70'},'#3a1020');}});
/* Planks: a packing crate, rough boards of different lengths with grain, knots and nails, an iron strap on each corner, a rope handle down each side, and a board with a cherry burnt into it */
const JR_WD=['#36180f','#6a3a1e','#96602e','#bd8344','#dda862','#f4cf90'];
jrDef('bare',{lip:'#36180f',K(p,G){jrB(p,G,1,(d,s,a,D,i,j)=>{const lit=s===0||s===3,n=s===0||s===2?G.nx:G.ny;let e=-1,q=0,w=0;while(1){w=15+Math.floor(hsh(s*13+q*4.3)*12);if(a<e+w||e>n)break;e+=w;q++;}const u=a-e,pr=hsh(s*3+q*9.1)<.5,o=pr?-1:0,tn=Math.floor(hsh(s*7+q*2.7)*3);if(d<o)return 0;if(d===o||d===D-1||u===0)return JR_WD[0];if(d===o+1)return lit?JR_WD[u===1?5:4]:JR_WD[2];
   if((u===2||u===w-2)&&d===o+2)return'#dfe6ee';if((u===2||u===w-2)&&d===o+3&&d<D-1)return'#2c2434';const kn=Math.floor(w*.5+hsh(q+s)*4-2);if(w>18&&Math.abs(u-kn)<2&&d===o+2)return u===kn?JR_WD[0]:JR_WD[1];
   const g=hsh(Math.floor((u+hsh(d*3+q)*9)/6)*5.3+d*8.1+q);return JR_WD[g<.34?1+(tn>0):lit?2+(tn>0||d===o+2):2+(tn>1&&d<D-2)];});},
 A(p,G){const I={b:['#a8b4c8','#5f6a84','#363c54'],w:'#e6eef8',k:'#1c1a2c',d:'#2c2f44'};jrF(p,G,2,['bbbbbbbbbb','bbbbbbbbbb','bbwdbbbwdb','bbddb..dd.','bbbb......','bbbb......','bwdb......','bddb......','bbb.......'],I,I.k);
  const h=['.Ee.','Ene.','en..','E...','e...','E...','n...','E...','e...','E...','n...','E...','En..','.En.','..e.'],hp={E:'#fbe2ac',e:'#d8a860',n:'#8a5a2c'},Y=Math.round(G.ny*.42);for(const x of[0,1])jrS(p,x?G.nx-2:-2,Y,h,hp,'#3a2016',x);
  const r=['wwwwwwwwwwwwwwwww','wdwwwwwwwwwwwwwdw','wwwwwwwwkgggwwwww','wwwwwwwkwkggwwwww','wwwwwhrkwwrrwwwww','wwwwrrrrwhrrrwwww','wdwwrrrRwrrrRwwdw','wwwwwRRwwwRRwwwww'];jrS(p,jrX(G,r),-2,r,{w:[JR_WD[5],JR_WD[4],JR_WD[2]],d:'#4e5a6e',k:'#5a3014',g:'#3f7a34',r:'#c8323e',R:'#84182e',h:'#ff9a8a'},JR_WD[0]);}});
/* Golden: bright bullion laid end to end, a stack of three bars in the middle, a fat coin on each corner. A sheen sweeps the bars and five sparkles go round them */
const JR_AU=['#6a3208','#b8700a','#e8a010','#ffd43b','#ffee8a','#fffdf0'],JR_BAR=['..aaaaaaa..','.aYYYYYYYf.','.aYyyyyYYf.','aYYYYYYYYYf','ffffffffFFf'];
jrDef('gold',{lip:'#6a3208',K(p,G){jrB(p,G,0,(d,s,a,D,i,j)=>{const lit=s===0||s===3,n=s===0||s===2?G.nx:G.ny,L=11,m=(a-(n>>1)+550+5)%L;if(d===0||m===0||d===D-1)return JR_AU[0];const e0=m===1,e1=m===L-1;if(d===1)return lit?JR_AU[e1?3:5]:s===2?JR_AU[e1?1:3]:JR_AU[1];if(e0)return lit||s===2?JR_AU[4]:JR_AU[4];if(e1)return JR_AU[1];if(D>4){if(d===2)return m>2&&m<L-3?JR_AU[2]:JR_AU[3];return JR_AU[2];}return m>3&&m<L-3&&d===2&&s===3?JR_AU[2]:JR_AU[3];});},
 A(p,G){const P={a:JR_AU[5],Y:JR_AU[3],y:JR_AU[4],f:JR_AU[2],F:JR_AU[1],o:JR_AU[1],w:'#ffffff'};
  for(const y of[0,1])for(const x of[0,1])jrS(p,x?G.nx-7:-2,y?G.ny-7:-2,['...aaa...','.aaYYYff.','.aYoooYf.','aYowwyoYF','aYowYYoYF','aYoyYYoYF','.fYoooYF.','.ffYYYFF.','...FFF...'],P,JR_AU[0]);
  const X=Math.round(G.nx/2);jrS(p,X-12,2,['..aaaaaaa..','.aYYYYYYYf.','aYYoooooYYf','ffffffffFFF'],P,JR_AU[0]);jrS(p,X+1,2,['..aaaaaaa..','.aYYYYYYYf.','aYYoooooYYf','ffffffffFFF'],P,JR_AU[0]);jrS(p,X-6,-2,['..aaaaaaaa..','.aYYYYYYYYf.','aYYooooooYYf','ffffffffffFF'],P,JR_AU[0]);},
 V(q,G,T){if(!RMO){const s=((T*60)%(G.nx*2.4))-6;for(let j=1;j<G.ny-1;j++){const x=Math.round(s-j*.45);for(const[k,w]of[[0,3],[5,1]])for(let i=x+k;i<x+k+w;i++)if(i>0&&i<G.nx-1&&!G.in(i,j)&&(i+j>5&&G.nx-i+j>6))q(i,j,'#fffdf0b0');}}
  const P=2*(G.nx+G.ny);for(let k=0;k<5;k++){const[i,j]=jrP(G,T*14+k*P/5,1),r=[0,1,2,1][Math.floor(T*6+k*1.3)%4];jrStar(q,i,j,r,'#ffffff');}}});
/* Oni: red lacquer with waves in relief, black and gold edges, gold temple fittings on the corners, two ivory horns bound in gold. Three blue spirit flames drift round it */
const JR_ON=['#1c080e','#5e0e1c','#8e1a26','#c22e30','#ec5a48'],
 JR_HF=[['....l....','...ll....','...lcl...','..lccl.l.','.lccwcll.','.lcwwwcl.','.lcwwwcl.','..lcwcl..','...lll...'],['.....l...','....ll...','..l.lcl..','..llccl..','.lcccwcl.','.lcwwwcl.','.lcwwwcl.','..lcwcl..','...lll...'],['...l.....','...ll....','..lccl...','.l.lccl..','.llcwccl.','.lcwwwcl.','.lcwwwcl.','..lcwcl..','...lll...'],['....l....','..l.ll...','..llcl...','...lccl..','..lcwccl.','.lcwwwcl.','.lcwwwcl.','..lcwcl..','...lll...']];
jrDef('oni',{lip:'#1c080e',K(p,G){jrB(p,G,1,(d,s,a,D,i,j)=>{if(d===-1)return JR_ON[0];const lit=s===0||s===3;if(d===0)return lit?'#f4bb4a':'#a85a12';if(d===D-1)return JR_ON[0];const e=Math.min(d-1,s===2?0:2),m=(a-(s===0||s===2?G.nx:G.ny)/2+500|0)%10,q=['...LLLL...','.LLrrrrLL.','LrrrDDrrrL'][e][m];return q==='L'?(lit?'#ff9a6a':'#ec5a48'):q==='D'?JR_ON[2]:q==='.'?JR_ON[2]:lit?JR_ON[3]:'#a8222c';});},
 A(p,G){const P={b:['#fff0b0','#f4bb4a','#a85a12'],o:'#8a4410',w:'#fffbe0',r:'#c22e30'};jrF(p,G,2,['bbbbbbbbb','bbbbobbbb','bbwbobwb.','bbborobb.','boorwoob.','bbborob..','bbwbob...','bbbbb....','bb.......'],P,'#3a1410');
  const hn=['ww........','wwi.......','wwwi......','.wwwi.....','.wwwwi....','..wwwwii..','..wwwwwiI.','..gggGGGo.','.ggGGGGGoo'],hp={w:'#fffaf0',i:'#ecd9b4',I:'#b89a70',g:'#ffe9a0',G:'#d99a36',o:'#a85a12'},X=Math.round(G.nx*.17);jrS(p,X,-2,hn,hp,'#2a1010');jrS(p,G.nx-X-10,-2,hn,hp,'#2a1010',1);},
 V(q,G,T){const P=2*(G.nx+G.ny),F={l:'#3a8ee0',c:'#8fdcff',w:'#f4fdff'};for(let s=0;s<3;s++){const[i,j]=jrP(G,Math.floor(T*12)+s*P/3,2),R=JR_HF[(Math.floor(T*8)+s)%4];R.forEach((r,y)=>{for(let x=0;x<9;x++)if(r[x]!=='.')q(i-4+x,j-5+y,F[r[x]]);});}}});

/* ---- Legendary ---- */
/* Melon Rind: a real rind cut through. Dark skin with jagged stripes that creep round it, the white under it, then wet red flesh with seeds that runs on inside the glass. A vine with leaves, a flower and curling
   tendrils lies over the top, a slice is wedged on each bottom corner, juice runs down the glass and two glints run against the stripes */
const JR_ML=['#0e2f1c','#17522a','#2a7a32','#4fa83c','#86d255','#c8f088'],JR_LF={l:'#b8ec6e',g:'#5fb83a',d:'#2f7f34',v:'#dff7a0',s:'#8a9a3a',S:'#c4cc5a',y:'#ffe066',Y:'#ffb51f',o:'#d97a10',w:'#fff8c0'},JR_RD=['mDDDDDmllwwwll','DDDmDDDDllllll','gmDDDDmggggggg'];
jrDef('melon',{lip:'#ff5a72',fr:T=>Math.floor(T*7)%14,K(p,G,f){const{nx,ny}=G,P=2*(nx+ny),N=Math.round(P/14);jrB(p,G,1,(d,s,a,D,i,j)=>{if(d===-1)return JR_ML[0];if(d===D-1)return'#ff5a72';if(d===D-2)return'#f2fbd8';
   const k=s===0?i:s===1?nx+j:s===2?2*nx+ny-1-i:P-1-j,z=k*N*14/P-f,u=((Math.floor(z)+(s===2||s===1?-d:d))%14+14)%14,c=JR_RD[Math.min(d,2)][u];return c==='D'?JR_ML[d===0&&(s===0||s===3)?2:1]:c==='m'?JR_ML[2]:s===0||s===3?JR_ML[c==='w'?5:c==='l'?4:3]:JR_ML[c==='w'?4:3];});},
 I(q,G,T,c){const{nx,ny,S,E,T:t,B}=G,x0=S,x1=nx-E-1,y1=ny-B-1,F='#ff8fa3',H='#ffc2cc',h2='#ffc2cc90',pu=Math.floor(T*2)%2; /* the flesh runs on into the glass, a solid cell and two in checks that breathe; none along the top, where the danger line is */
   jrC(c,'melonf'+pu,G,p=>{for(let j=t;j<=y1;j++){p(x0,j,F);p(x1,j,F);if(j>t&&j<y1){const o=(j+pu)%2;p(x0+(o?1:2),j,o?H:h2);p(x1-(o?1:2),j,o?H:h2);}}for(let i=x0;i<=x1;i++){p(i,y1,F);if(i>x0&&i<x1)p(i,(i+pu)%2?y1-1:y1-2,(i+pu)%2?H:h2);}
    for(let j=t+7,k=0;j<y1-5;j+=11,k++){const a=k%2;for(const[i,y]of[[x0+a,j],[x1-1+a,j+4]]){p(i,y,'#8a4a50');p(i,y+1,'#4a1420');}} /* seeds */
    for(let i=x0+9,k=0;i<x1-8;i+=13,k++){p(i,y1-(k%2),'#8a4a50');p(i+1,y1-(k%2),'#4a1420');}});
   if(!RMO)for(let k=0;k<5;k++){const p=(T*(.07+hsh(k)*.05)+hsh(k*3.9))%1,h=y1-t,sd=k%2,x=sd?x1-1-(k>>1):x0+1+(k>>1),l=p<.12?1:3,y=t+Math.round(p*p*h);if(y+l<y1){q(x,y,'#ff8fa3',1,l);q(x,y+l,'#f0384e');}}},
 A(p,G){const v=['..........S.......S..........','.ll...ll..sS.....Ss..ll...ll.','lgvl.lgvl..s.yyy.s..lvgl.lvgl','lggvlggvl.yyywYyyy..lvgglvggl','.gggvgvgdywYYyYYYYy.gvgvgggd.','vvvvvvvvyyYYooYYYy.vvvvvvvvvv','.gggvggvldyYoooYy.dgvggvgggd.','dggvddggvyYYYoYYYydvggddvggd.','.dd...dd.yYYyyyYYy..dd...dd..'];jrS(p,jrX(G,v),-2,v,JR_LF,'#143a1c');
  const c1=['...lll...lll....','..lggvl.lggvlg..','.lgggvglgggvgglg','lvvggvggvvgvgggd','gggvvvvvvvvvvvvd','.gggggvggggvgggd','..dgggvd.dggvgd.','.s..ddd...ddd...','.S..............','Ss..............','s...............','sS..............','.s..............'];jrS(p,-2,-2,c1,JR_LF,'#143a1c');jrS(p,G.nx-14,-2,c1,JR_LF,'#143a1c',1);
  const sl=['r.........','rr........','rrr.......','rkrh......','rrrrh.....','rrkrrh....','hrrrrrrh..','wwwwwwwww.','GgGgGgGgGg','.DDDDDDDD.'],sp={r:'#f0384e',h:'#ff7a86',k:'#3a101c',w:'#f2fbd8',g:'#86d255',G:'#2a7a32',D:'#17522a'};jrS(p,-2,G.ny-9,sl,sp,JR_ML[0]);jrS(p,G.nx-8,G.ny-9,sl,sp,JR_ML[0],1);},
 V(q,G,T){if(RMO)return;const P=2*(G.nx+G.ny);for(let s=0;s<2;s++)for(let k=0;k<4;k++){const[i,j]=jrP(G,-T*22+s*P/2+k,0);q(i,j,k===1||k===2?'#ffffff':'#eaffd0');}}});
/* Specimen Jar: a frame of green glass pipe full of preserving fluid, bubbles climbing it and graduation marks down the sides. A flask on each corner holds a specimen (a fern, a beetle, a cut fig, a seed pod),
   turning in its fluid, and a pinned butterfly sits on a card in the middle. Fine bubbles rise inside the glass */
const JR_SP=['#0e2e28','#1f5548','#3f8468','#6fb08c','#a8dcb0','#e8ffe4'],JR_FK=['..aaaaa..','.affffFb.','affffffFb','afffffffb','afffffffb','afffffffb','aFffffffb','.bFfffFb.','..bbbbb..'],
 JR_SPC=[[['..g..','.lgl.','g.g.g','.lgl.','..d..'],['...g.','.lgl.','g.g.g','.ldl.','..d..']],[['.ovo.','.cvC.','ocvCo','.cvC.','o...o'],['ovo..','.cvC.','ocvCo','.cvCo','o....']],[['..n..','.prp.','prwrp','.pyp.','..p..'],['.n...','.prp.','prwrp','.pyrp','..p..']],[['...e.','..ene','.enen','eneE.','.eE..'],['..e..','..ene','.ene.','eneE.','eE...']]],
 JR_SPP={g:'#2f7a34',l:'#4fae3c',d:'#1f5548',c:'#3f6ae0',C:'#24368e',v:'#8ff0ff',o:'#171430',n:'#6e4420',p:'#8a2c6a',r:'#ff7a8a',w:'#fff0c0',y:'#ffc04a',e:'#c9803a',E:'#7a4420'};
jrDef('spec',{lip:'#1f5548',K(p,G){jrB(p,G,1,(d,s,a,D,i,j)=>{if(d===-1)return JR_SP[0];const lit=s===0||s===3,n=s===0||s===2?G.nx:G.ny;if(d===D-1)return lit?JR_SP[1]:JR_SP[4];if(d===0){const u=(a+s*5)%19;return lit?(u<9?JR_SP[5]:u<12?JR_SP[4]:JR_SP[3]):JR_SP[2];}
   if((s===1||s===3)&&a>12&&a<n-12){const m=(a-13)%5;if(m===0){const lg=(a-13)%15===0;if(s===3?d<=(lg?2:1):d>=D-(lg?3:2))return'#f6ffe8';}}const w=Math.floor(Math.sin(a*.42+s)*1.2+Math.sin(a*.17)*1.1);return s===0||s===2?(d===2+(w>0?1:0)?JR_SP[4]:JR_SP[3]):0||d===1&&lit?JR_SP[4]:d===D-2&&!lit?JR_SP[2]:JR_SP[3];});},
 A(p,G){for(const y of[0,1])for(const x of[0,1])jrS(p,x?G.nx-7:-2,y?G.ny-7:-2,JR_FK,{a:JR_SP[5],b:JR_SP[2],f:'#c4f0c0',F:'#9cdcae'},JR_SP[0]);
  for(const[x,y]of[[6,2],[G.nx-8,2]])for(let k=0;k<3;k++){p(x+1,y-2+k,'#8a4f1a');p(x,y-2+k,k?'#d99a36':'#ffe9a8');}
  const r=['.BcccccccccccccB.','BcOOcccckccccOOcB','cOoyOccOkOccOyoOc','cOyooOcOkOcOooyOc','cOooyoOOkOOoyooOc','ccOoyyOOkOOyyoOcc','cccOOwOckcOwOOccc','BccccOcckccccccsB','.BssssssssssssB..'];jrS(p,jrX(G,r),-2,r,{B:'#d99a36',c:'#fff6dc',s:'#dcc49a',O:'#1c1430',o:'#ff7a1a',y:'#ffd43b',w:'#ffffff',k:'#3a2a4a'},JR_SP[0]);const X=jrX(G,r);p(X+8,1,'#ff5a72');p(X+8,0,'#ffb0b8');},
 I(q,G,T){if(RMO)return;const h=G.ny-G.B-G.T,w=G.nx-G.S-G.E;for(let k=0;k<9;k++){const p=(T*(.05+hsh(k)*.04)+hsh(k*3.7))%1,i=G.S+3+Math.round(hsh(k*7.1)*(w-8)+Math.sin(T*1.6+k*2)*1.4),j=G.ny-G.B-2-Math.round(p*(h-4));if(k%3)q(i,j,'#6fb08c80');else{q(i,j-1,'#6fb08c90',2,1);q(i-1,j,'#6fb08c90',1,2);q(i,j+2,'#6fb08c90',2,1);q(i+2,j,'#6fb08c90',1,2);q(i,j,'#ffffffc0');}}},
 V(q,G,T){const f=Math.floor(T*2.2);[[0,0],[1,0],[0,1],[1,1]].forEach(([x,y],k)=>{const a=(f+k)%4,sp=JR_SPC[k][a===2?1:0],bo=a===1||a===2?1:0,X=(x?G.nx-7:-2)+2,Y=(y?G.ny-7:-2)+2-(bo&&a===1?1:0);sp.forEach((r,j)=>{for(let i=0;i<5;i++)if(r[i]!=='.')q(X+i,Y+j,JR_SPP[r[i]]);});const g=(x?G.nx-7:-2),u=(y?G.ny-7:-2);q(g+2,u+1,'#ffffff',2,1);q(g+1,u+2,'#ffffff',1,2);});
   const n=G.ny-22;for(let k=0;k<8;k++){const sd=k%2,p=(T*(4+hsh(k)*5)+hsh(k*5.3)*n)%n,i=sd?G.nx-3+(k>>1)%2:1+(k>>1)%2,j=G.ny-11-Math.floor(p);q(i,j,'#ffffff');if(k%4<2)q(i,j+1,'#a8dcb0');}
   const m=G.nx-24;for(let k=0;k<7;k++){const p=(T*(5+hsh(k*2.2)*4)+hsh(k*8.1)*m)%m,i=12+Math.floor(p),c=Math.abs(i-G.nx/2);if(c>10)q(i,1+(k%3>0),'#ffffff');}}});
/* Crystal: cut crystals packed end to end with their points outward, each with a bright face, a ridge and a dark one. A cluster stands on every corner and a crown of three in the middle. The colour runs slowly
   round the frame through the whole rainbow, points flash, and a split beam of light crosses the glass */
const jrH=(h,s,l)=>{h=((h%360)+360)%360;s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};return'#'+f(0)+f(8)+f(4);},
 jrHR=h=>JRHC[h]||(JRHC[h]=['#231a48',jrH(h+30*jrT(h),58,46),jrH(h+14*jrT(h),76,60),jrH(h,86,74),jrH(h-14,95,88),'#ffffff']),JRHC={},jrT=h=>Math.sin((270-h)*Math.PI/180)>0?1:-1, /* shadows lean to violet from either side */
 JR_C1=['..55555..','.5555533.','443333522','443335322','443353322','443533322','445333322','.4411111.','..11111..'],
 JR_C2=['.........5.........','........4532.......','...5....4532....5..','..453..445322..453.','..45320445322045320','.445320445322045322','.445322045320445322','.445322045320445322'];
jrDef('crystal',{lip:'#dcecff',Af:1,fr:T=>Math.floor(T*4)%36,K(p,G,f){const{nx,ny}=G,P=2*(nx+ny),h0=f*10;jrB(p,G,3,(d,s,a,D,i,j)=>{const n=s===0||s===2?nx:ny,k=s===0?i:s===1?nx+j:s===2?2*nx+ny-1-i:P-1-j,H=jrHR((h0+Math.round(k/P*12)*15)%360);if(d===D-1)return s===0||s===3?H[1]:H[4];
   let e=0,q=0,w=0;while(1){w=7+Math.floor(hsh(s*19+q*2.9)*5);if(a<e+w||e>n)break;e+=w;q++;}const u=a-e,rg=Math.floor(w*(.35+hsh(q*1.7+s)*.3)),tp=-1-Math.floor(hsh(q*6.1+s*2)*2),ht=Math.min(2,u<=rg?tp+(rg-u):tp+Math.ceil((u-rg)*.8));if(d<ht)return d>0||d===ht-1?H[0]:0;if(u===0)return H[0];
   if(u===rg)return s===0||s===3?H[5]:H[4];const lt=s===0||s===2?u<rg:s===1?u<rg:u<rg;return lt?(d-ht<2?H[4]:H[3]):(d-ht<1?H[3]:u===w-1?H[1]:H[2]);});},
 A(p,G,f){const h0=f*10,P=2*(G.nx+G.ny),C=(x,y,rows,k)=>{const H=jrHR((h0+Math.round(k/P*12)*15)%360);jrS(p,x,y,rows,{0:H[0],1:H[1],2:H[2],3:H[3],4:H[4],5:H[5]},H[0]);};
  const w=JR_C1[0].length,h=JR_C1.length;C(-2,-2,JR_C1,0);C(G.nx+2-w,-2,JR_C1,G.nx);C(G.nx+2-w,G.ny+2-h,JR_C1,G.nx+G.ny);C(-2,G.ny+2-h,JR_C1,2*G.nx+G.ny);C(jrX(G,JR_C2),-2,JR_C2,G.nx/2);},
 I(q,G,T){if(RMO)return;const w=G.nx-G.S-G.E,h=G.ny-G.T-G.B,s=((T*.16)%1.9-.25)*w,B=[['#ffd0e0',0,3],['#fff4b8',3,3],['#c8ffd8',6,3],['#bfe8ff',9,3],['#e0d0ff',12,3],['#ffffff',18,2]];for(let j=0;j<h;j+=2){const x=Math.round(s-j*.35);for(const[c,o,b]of B){const a=Math.max(0,x+o),e=Math.min(w,x+o+b);if(e>a)q(G.S+a,G.T+j,c+'b0',e-a,2);}}},
 V(q,G,T){const P=2*(G.nx+G.ny);for(let k=0;k<9;k++){const a=Math.sin(T*1.7+k*2.4);if(a<=0)continue;const[i,j]=jrP(G,Math.floor(hsh(k+4)*P),hsh(k*3)<.5?-1:1);jrStar(q,i,j,a>.8?2:a>.4?1:0,'#ffffff');}}});
/* wear them */
for(const k of['gum','spec','piggy','tall','wide','kit','bare','gold','melon','crystal','oni','cobble'])COS.jk[k].k=k;
COS.jk.spec.a=1; /* Specimen Jar moves now, so the Skins screen says Animated */
