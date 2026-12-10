(function(M){
"use strict";const {C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,normal,seedRandom,randomNormal,fmt}=M.U;
M.add({id:"identification",sec:"12.2",title:"识别：即使知道总体信息，也未必能找到唯一参数",steps:[
{title:"第一条总体信息",caption:"假设我们知道两个未知参数的和恰好等于10。所有位于蓝色直线上的点都满足这个条件；即使没有测量误差，也不知道真参数是哪一个。",formula:"b₁+b₂=10",v:[0]},
{title:"第二条独立信息",caption:"再获得一条独立的关系 b₁−b₂=2。它与第一条关系不是重复的，两条直线只有一个交点。",formula:"b₁−b₂=2",v:[1]},
{title:"交点才是唯一目标",caption:"两式相加得到2b₁=12，所以b₁=6，b₂=4。如果新增信息只是第一条关系乘2，就不会增加独立识别信息。",formula:"唯一解：(6,4)",v:[2]}],
takeaway:"总体识别先于样本估计。即便软件返回唯一数值，也需要证明总体信息与识别条件能唯一确定目标。",
draw(v,k){let p=plot({x:20,y:22,w:375,h:275,xmin:0,xmax:10,ymin:0,ymax:10,xTicks:[0,2,4,6,8,10],yTicks:[0,2,4,6,8,10],equal:true}),s=p.s+p.seg(0,10,10,0,C.blue,3)+p.pt(3,7,5,C.blue)+p.pt(8,2,5,C.blue)+p.label(1,9.4,"和 = 10",C.blue,13);if(k>=1)s+=p.seg(2,0,10,8,C.purple,3)+p.label(7.1,7.2,"差 = 2",C.purple,13);if(k===2)s+=p.pt(6,4,7,C.teal)+p.label(6.35,3.6,"(6,4)",C.teal,14);return s+badge(415,40,207,"独立总体关系",k===0?"1 条":"2 条",C.blue)+badge(415,122,207,"未知参数","2 个",C.purple)+badge(415,204,207,"可识别解",k===0?"无限多个":k===1?"唯一交点":"(6,4)",C.teal)}
});
M.add({id:"bias-variance",sec:"13.1",title:"无偏与低方差：打得准、打得集中是两回事",steps:[
{title:"A：中心准确，但很分散",caption:"以真参数0为靶心。示例估计量A服从均值0、方差4的分布：反复抽样的平均估计值正好是真参数，但是单次结果可能相差很远。",formula:"Bias(A)=0，Var(A)=4，MSE=4",v:[0]},
{title:"B：中心偏移，但更集中",caption:"估计量B均值为1、方差为1。它有系统偏差，但随机波动较小。不能只根据无偏性评价估计量的质量。",formula:"Bias(B)=1，Var(B)=1",v:[1]},
{title:"用均方误差综合比较",caption:"A的均方误差为4；B为1²+1=2。这个例子里，有偏但稳定的B具有更小的均方误差。不同估计目标和损失函数会影响评价。",formula:"MSE = Bias² + Var",v:[2]}],
takeaway:"无偏性、精确性和均方误差是不同评价维度。不能把无偏等同于绝对最优。",
draw(v,k){let s=panel(18,18,604,284,"重复抽样靶图（示意） · 靶心表示真值");const rr=seedRandom(1310);for(let j=0;j<2;j++){let cx=166+j*305,cy=154,col=j?C.purple:C.blue;for(let rad of [90,60,30])s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'" fill="none" stroke="#dce5f0" stroke-width="1.2"/>';s+=line(cx-98,cy,cx+98,cy,C.grid)+line(cx,cy-98,cx,cy+98,C.grid)+dot(cx,cy,5,C.amber);if(j===0||k>=1){for(let i=0;i<36;i++){let x=randomNormal(rr)*(j?11:25)+(j?27:0),y=randomNormal(rr)*(j?11:25);s+=dot(cx+x,cy+y,3.6,col,.68)}s+=dot(cx+(j?27:0),cy,6,col,1,"#fff")}s+=txt(cx,265,j?"B：有偏、较集中":"A：无偏、较分散",col,15,"middle",700)}s+=txt(166,287,k===2?"MSE = 4":"真值在中心",C.sub,12,"middle")+txt(471,287,k===2?"MSE = 2":k===1?"中心偏移":"待比较",C.sub,12,"middle");return s}
});
M.add({id:"ci",sec:"14.2",title:"95%置信区间：重复抽样时哪些区间覆盖真值？",steps:[
{title:"第一次抽样",caption:"设总体均值为0，标准差已知为1，独立正态样本量25。每次样本均值的标准误为0.2，用均值±1.96×0.2构造95%置信区间。",formula:"CI = X̄ ± 0.392",v:[1]},
{title:"连续进行重复抽样",caption:"每次重新抽样就会得到不同的区间。蓝绿色区间包含固定的真值0，橙红色区间不包含。它们是随机区间，不是随机真参数。",formula:"每次抽样得到一个新 CI",v:[8]},
{title:"覆盖率是长期程序的性质",caption:"继续查看18个示例区间，覆盖比例由这批样本决定，不一定恰好95%。在本例的已知方差正态条件下，长期理论覆盖率为95%。",formula:"P(随机区间包含 μ)=0.95（约）",v:[18]}],
takeaway:"不能把一个已算出的频率学派95%置信区间直接解释为真参数有95%概率位于其中。",
draw(v){let n=Math.max(1,Math.round(v[0])),rr=seedRandom(1402),means=Array.from({length:18},()=>.2*randomNormal(rr));let p=plot({x:37,y:28,w:402,h:246,xmin:-1.2,xmax:1.2,ymin:0,ymax:19,xTicks:[-1,-.5,0,.5,1],yTicks:[],xLabel:"总体均值",yLabel:"重复抽样"}),s=p.s+p.seg(0,0,0,19,C.amber,2,"5 4");let hit=0;for(let i=0;i<n;i++){let m=means[i],a=m-.392,b=m+.392,ok=a<=0&&b>=0,c=ok?C.teal:C.red;hit+=ok?1:0;s+=p.seg(a,i+1,b,i+1,c,2.2)+p.pt(m,i+1,3,c)}return s+badge(454,42,168,"示例抽样次数",String(n),C.purple)+badge(454,124,168,"覆盖次数",hit+" / "+n,C.teal)+badge(454,206,168,"本次覆盖率",fmt(100*hit/n,1)+"%",C.amber)}
});
M.add({id:"pvalue",sec:"15.1",title:"p值：原假设下，结果有多极端？",steps:[
{title:"先假定原假设成立",caption:"假设某个双侧检验的统计量在零假设下服从标准正态分布。先画出这个假定成立时的分布。",formula:"H₀ 下 Z∼N(0,1)",v:[0]},
{title:"观察到统计量2",caption:"本次样本算得z=2。双侧检验要计算标准正态下绝对值至少为2的概率，也就是左右两个尾部面积之和。",formula:"p=P(|Z|≥2 | H₀)=0.0455",v:[2]},
{title:"更极端的统计量3",caption:"如果观测值为3，两个尾部更小，p约为0.0027。p值越小，结果在所设原假设下越罕见；它不是真假设的后验概率。",formula:"p=P(|Z|≥3 | H₀)≈0.0027",v:[3]}],
takeaway:"p值依赖零假设、检验统计量及参考分布；显著性不是效应大小，更不能自动证明因果。",
draw(v,k){let z=v[0],p=plot({x:40,y:31,w:416,h:245,xmin:-4,xmax:4,ymin:0,ymax:.45,xTicks:[-4,-2,0,2,4],yTicks:[0,.1,.2,.3,.4],xLabel:"零假设统计量 Z"}),s=p.s+p.curve(x=>normal(x),-4,4,C.blue);if(k){for(let [a,b] of [[-4,-z],[z,4]])s+=p.path([[a,0],...seq(a,b,80).map(x=>[x,normal(x)]),[b,0]],C.red,1.2,"#f6b2c3",true,"",.8);s+=p.seg(z,0,z,normal(z),C.red,2,"4 3")+p.seg(-z,0,-z,normal(z),C.red,2,"4 3")}let tail=0;for(let i=0;i<1000;i++){let dx=(8-z)/1000;tail+=normal(z+(i+.5)*dx)*dx}return s+badge(469,49,153,"观察值 |z|",k?fmt(z,2):"尚未观察",C.purple)+badge(469,131,153,"双侧 p 值",k?(2*tail).toFixed(4):"—",C.red)+txt(481,236,"不是 P(H₀ 为真)",C.sub,12)}
});
})(window.EconMotion);