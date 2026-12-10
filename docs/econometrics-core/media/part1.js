(function(M){
"use strict";const {C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,fmt}=M.U;
M.add({id:"matrix",sec:"1.2",title:"矩阵乘法：从两列数据合成预测值",steps:[
 {title:"先看两列数据",caption:"三名投保人的年龄以十年为单位，收入以万元为单位。把他们按行排列，得到三行两列的设计矩阵。这里只是构造示例。",formula:"X = [[2,3],[3,5],[4,6]]",v:[0]},
 {title:"给第一列乘权重",caption:"若年龄系数取2，每个人的年龄数据分别乘2，得到4、6、8。这只是一列对预测值的贡献。",formula:"2 × (2,3,4)ᵀ = (4,6,8)ᵀ",v:[1]},
 {title:"再加第二列贡献",caption:"收入系数取1，把收入列直接加到年龄贡献上。三名投保人的预测值分别为7、11、14。矩阵乘法就是对每行同时执行同一规则。",formula:"Xβ = 2X₁ + X₂ = (7,11,14)ᵀ",v:[2]}],
 takeaway:"关键：矩阵乘向量既可按行计算每个观测的预测，也可按列理解为向量的线性组合。",
 draw(v,k){let a=v[0],s=panel(18,17,604,286,"一组数据 · 同一套参数");const ages=[2,3,4],inc=[3,5,6];s+=txt(82,77,"年龄 X₁",C.purple,15,"middle")+txt(183,77,"收入 X₂",C.blue,15,"middle")+txt(326,77,"2 × X₁",C.purple,15,"middle")+txt(460,77,"+ 1 × X₂",C.blue,15,"middle")+txt(566,77,"预测 ŷ",C.teal,15,"middle");for(let i=0;i<3;i++){let y=94+i*54;s+=rect(34,y,95,43,"#efeaff","#dfd5f7",7)+rect(135,y,95,43,"#eaf1ff","#d7e3f8",7)+txt(81,y+28,ages[i],C.purple,21,"middle")+txt(182,y+28,inc[i],C.blue,21,"middle");if(a>.01)s+=rect(274,y,105,43,"#efeaff","none",8,Math.min(a,1))+txt(326,y+28,Math.round(2*ages[i]*Math.min(a,1)),C.purple,21,"middle");if(a>1.01)s+=rect(412,y,94,43,"#eaf1ff","none",8)+txt(459,y+28,inc[i],C.blue,21,"middle")+rect(522,y,90,43,"#dff4ee","#c7e9dd",8)+txt(567,y+28,Math.round(ages[i]*2+inc[i]*(a-1)),C.teal,21,"middle",750)}s+=arrow(236,174,267,174,C.purple)+txt(321,274,k===0?"先认识每一列":k===1?"同一权重作用于所有观测":"两列加权相加，得到一个预测向量",C.sub,14,"middle");return s}
});
M.add({id:"rank",sec:"2.2",title:"秩：二维空间如何被压缩成一条线",steps:[
 {title:"两个独立方向",caption:"先让矩阵的两列分别指向水平、竖直方向。单位正方形经过这个矩阵后仍是一个有面积的图形，所以有两个独立方向。",formula:"θ = 90°，rank(A)=2",v:[90]},
 {title:"方向逐渐接近",caption:"让第二列逐渐向第一列靠近，平行四边形越来越扁。只要夹角不是0°或180°，精确的秩仍然是2；但数值计算会越来越敏感。",formula:"面积 = |sin θ| > 0",v:[20]},
 {title:"两个方向完全重合",caption:"当夹角为0°，第二列完全重复第一列。原来的二维方格被压扁在同一条线上，只剩一个独立方向。",formula:"θ = 0°，rank(A)=1",v:[0]}],
 takeaway:"区分完全共线与近似共线：秩是精确的代数性质，条件数反映接近退化时的数值敏感性。",
 draw(v){const deg=v[0],t=deg*Math.PI/180,a=Math.cos(t),b=Math.sin(t),p=plot({x:25,y:35,w:386,h:246,xmin:-.4,xmax:2.4,ymin:-.4,ymax:1.4,xTicks:[0,1,2],yTicks:[0,1],equal:true});let s=p.s+p.path([[0,0],[1,0],[1,1],[0,1],[0,0]],C.axis,1.5,"none",false,"4 4");for(let u=0;u<=1.001;u+=.2){s+=p.seg(u,0,u+a,b,C.blue,1.1,"",.48)+p.seg(u*a,u*b,1+u*a,u*b,C.blue,1.1,"",.48)}s+=p.path([[0,0],[1,0],[1+a,b],[a,b]],C.purple,2.3,"#d5c9ff",true,"",.83)+p.arr(0,0,1,0,C.blue)+p.arr(0,0,a,b,C.teal)+p.label(1.05,-.13,"列1",C.blue,13)+p.label(a+.04,b+.1,"列2",C.teal,13);s+=badge(423,40,198,"两列夹角",fmt(deg,1)+"°",C.purple)+badge(423,122,198,"平行四边形面积",fmt(Math.abs(b),3),C.teal)+badge(423,204,198,"精确秩",Math.abs(b)<1e-8?"1":"2",C.amber);return s}
});
M.add({id:"kernel",sec:"2.3",title:"零空间：参数变了，输出为什么不变？",steps:[
 {title:"只观察两个参数的和",caption:"假设模型只能告诉我们两个未知参数的和等于10。比如第一个取3、第二个取7，就能得到输出10。",formula:"A=(1,1)，b=(3,7)ᵀ",v:[3]},
 {title:"沿不可见方向移动",caption:"把第一个参数增加1，同时让第二个减少1。沿着这条直线移动时，两者的变化完全抵消，观测结果仍是10。",formula:"A(1,−1)ᵀ=0",v:[6]},
 {title:"无限多个输入，同一个输出",caption:"所有位于这条直线上的参数组合都产生10。只知道输出，不能分别恢复两个参数；这就是零空间导致的不可区分性。",formula:"rank(A)+dim N(A)=1+1=2",v:[9]}],
 takeaway:"零空间是使线性映射的输出保持不变的输入变化方向。它与样本参数解的唯一性直接相关。",
 draw(v,k){let x=v[0],y=10-x,p=plot({x:30,y:25,w:347,h:262,xmin:0,xmax:10,ymin:0,ymax:10,xTicks:[0,2,4,6,8,10],yTicks:[0,2,4,6,8,10],equal:true});let s=p.s+p.seg(0,10,10,0,C.purple,3)+p.pt(3,7,5,C.axis)+p.pt(x,y,7,C.teal)+p.label(1,9.45,"b₁+b₂=10",C.purple,13);if(k>0)s+=p.arr(3,7,x,y,C.amber,2.5);s+=badge(405,39,216,"参数 b₁",fmt(x,1),C.blue)+badge(405,121,216,"参数 b₂",fmt(y,1),C.purple)+badge(405,203,216,"观察到的输出",fmt(x+y,1),C.teal);return s}
});
M.add({id:"projection",sec:"3.2",title:"正交投影：从任意近似走向最短距离",steps:[
 {title:"目标不在允许的直线上",caption:"目标向量 y=(1,3)，但模型只允许沿 x=(1,2) 方向产生 bx。随便选择 b=0.4，会留下很长的误差向量。",formula:"e=y−bx",v:[.4]},
 {title:"沿直线寻找更近的位置",caption:"增大 b，近似点沿直线向目标移动。误差平方和下降，这意味着原来的选择还有改进空间。",formula:"Q(b)=‖y−bx‖²",v:[1]},
 {title:"达到垂足",caption:"当 b=1.4 时，近似点为(1.4,2.8)，误差为(−0.4,0.2)。它与 x 的内积为0，平方距离达到最小值0.2。",formula:"xᵀe=−0.4+2×0.2=0",v:[1.4]}],
 takeaway:"最优近似并不需要误差等于零，而是要求误差在所有允许的方向上不再有可消除的成分。",
 draw(v,k){let b=v[0],q=(1-b)**2+(3-2*b)**2,p=plot({x:23,y:22,w:365,h:270,xmin:-.4,xmax:2.3,ymin:-.3,ymax:4.3,xTicks:[0,1,2],yTicks:[0,1,2,3,4],equal:true});let s=p.s+p.seg(0,0,2.15,4.3,C.axis,2)+p.arr(0,0,1,3,C.blue)+p.arr(0,0,b,2*b,C.teal)+p.arr(b,2*b,1,3,C.amber)+p.pt(1,3,5,C.blue)+p.pt(b,2*b,5,C.teal)+p.label(.66,3.35,"y",C.blue,14)+p.label(b+.15,2*b-.14,"bx",C.teal,13)+p.label(1.68,3.75,"span(x)",C.sub,12);s+=badge(407,39,215,"当前系数 b",fmt(b,2),C.teal)+badge(407,121,215,"平方误差 Q(b)",fmt(q,3),C.amber)+badge(407,203,215,"xᵀe",fmt(7-5*b,3),C.blue);return s}
});
M.add({id:"eigen",sec:"4.1",title:"特征向量：变换后仍留在原直线上的方向",steps:[
 {title:"原来的单位圆",caption:"考虑矩阵 A=diag(2,0.5)，即把水平方向放大2倍、竖直方向缩小一半。先观察原单位圆和三个方向。",formula:"A=diag(2,0.5)",v:[0]},
 {title:"不同方向改变得不同",caption:"连续实施这个伸缩变换。斜向向量会改变方向；坐标轴上的向量却始终留在原来的直线上。",formula:"变换 A(t)=diag(1+t,1−0.5t)",v:[.6]},
 {title:"找到特殊方向",caption:"变换完成后，水平轴上的非零向量变为原来的2倍，竖直轴上的变为原来的0.5倍。它们是特征向量，伸缩倍数是特征值。",formula:"Av₁=2v₁，Av₂=0.5v₂",v:[1]}],
 takeaway:"特征向量不是随便一个向量；必须非零且映射后与原向量共线。负特征值对应反向，零值可将方向消掉。",
 draw(v){let t=v[0],a=1+t,b=1-.5*t,p=plot({x:18,y:18,w:391,h:280,xmin:-2.2,xmax:2.2,ymin:-1.5,ymax:1.5,xTicks:[-2,-1,0,1,2],yTicks:[-1,0,1],equal:true});let th=seq(0,Math.PI*2,160),s=p.s+p.path(th.map(z=>[Math.cos(z),Math.sin(z)]),C.axis,1.5,"none",true,"4 4")+p.path(th.map(z=>[a*Math.cos(z),b*Math.sin(z)]),C.purple,2.5,"#e5dfff",true,"",.7)+p.arr(0,0,a,0,C.blue)+p.arr(0,0,0,b,C.teal)+p.arr(0,0,a/Math.sqrt(2),b/Math.sqrt(2),C.amber)+p.seg(0,0,1/Math.sqrt(2),1/Math.sqrt(2),C.amber,1.5,"4 4");return s+badge(425,40,196,"水平方向",fmt(a,2)+" 倍",C.blue)+badge(425,122,196,"竖直方向",fmt(b,2)+" 倍",C.teal)+badge(425,204,196,"斜向向量",t<1e-9?"尚未变换":"方向改变",C.amber)}
});
M.add({id:"curvature",sec:"4.2",title:"正定性：从唯一谷底到平坦方向",steps:[
 {title:"每个方向都受惩罚",caption:"二次型 Q(b₁,b₂)=3b₁²+λb₂²，先令 λ=3。任意非零方向都使 Q 增大，等高线围绕唯一最小点。",formula:"λ=3，正定",v:[3]},
 {title:"有一个方向越来越平",caption:"把 λ 调小但仍为正。沿 b₂ 方向改变同样大小的参数，目标函数增加得更少，等高线在该方向变长。",formula:"λ=0.45，仍正定",v:[.45]},
 {title:"第二方向完全无曲率",caption:"当 λ=0，Q 只取决于 b₁。所有 b₁=0 的点都达到最小值，谷底从一个点变成一条线。",formula:"λ=0，半正定；最小解不唯一",v:[0]}],
 takeaway:"XᵀX 正定意味着所有非零参数方向都有曲率；秩亏会造成至少一个平坦方向。",
 draw(v){let l=v[0],p=plot({x:20,y:20,w:377,h:278,xmin:-2.2,xmax:2.2,ymin:-2.2,ymax:2.2,xTicks:[-2,-1,0,1,2],yTicks:[-2,-1,0,1,2],equal:true});let s=p.s;for(let level of [.5,1.5,3.5,7]){if(l>0){let a=Math.sqrt(level/3),b=Math.sqrt(level/l);let pts=seq(-2.2,2.2,140).filter(y=>Math.abs(y)<=b).map(y=>[a*Math.sqrt(Math.max(0,1-y*y/b/b)),y]);if(pts.length>1){s+=p.path(pts,C.purple,1.9)+p.path(pts.map(([x,y])=>[-x,y]),C.purple,1.9)}}else{let x=Math.sqrt(level/3);s+=p.seg(x,-2.2,x,2.2,C.purple,1.8)+p.seg(-x,-2.2,-x,2.2,C.purple,1.8)}}if(l===0)s+=p.seg(0,-2.2,0,2.2,C.teal,5);else s+=p.pt(0,0,6,C.teal);s+=badge(418,40,203,"第二特征值 λ",fmt(l,2),C.purple)+badge(418,122,203,"Q(0,1)",fmt(l,2),C.amber)+badge(418,204,203,"最小解",l>0?"唯一":"一条直线",C.teal);return s}
});
})(window.EconMotion);