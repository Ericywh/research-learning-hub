(function(M){
"use strict";const {C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,fmt}=M.U;
M.add({id:"mle",sec:"19.1",title:"极大似然：哪个参数最能解释已经观察到的数据？",steps:[
{title:"十次试验，成功七次",caption:"十次独立同分布的Bernoulli试验，观察到七次成功和三次失败。固定这组数据，改变未知成功概率p，比较它们对数据的解释能力。",formula:"L(p) ∝ p⁷(1−p)³",v:[.2]},
{title:"沿似然曲线比较参数",caption:"从p=0.2移到0.5，观察到七次成功的似然明显上升。为了便于计算，使用对数似然；取对数不会改变最大值对应的参数。",formula:"ℓ(p)=7ln(p)+3ln(1−p)",v:[.5]},
{title:"找到最高点",caption:"p=0.7时对数似然达到最大。导数为7/p−3/(1−p)，令其为零得到0.7。这里只是在比较参数下数据的似然，而非计算参数本身的概率。",formula:"p̂=7/10=0.7",v:[.7]}],
takeaway:"似然函数固定观测数据、改变参数。最大似然的统计性质还依赖模型设定与正则条件。",
draw(v){let z=v[0],f=p=>7*Math.log(p)+3*Math.log(1-p),p=plot({x:43,y:31,w:387,h:245,xmin:0,xmax:1,ymin:-24,ymax:0,xTicks:[0,.2,.4,.6,.8,1],yTicks:[-24,-18,-12,-6,0],xLabel:"成功概率 p",yLabel:"对数似然"}),s=p.s+p.curve(f,.045,.98,C.blue)+p.pt(.7,f(.7),5,C.teal)+p.pt(z,f(z),6,C.amber)+p.seg(z,-24,z,f(z),C.amber,1.7,"4 3")+p.label(.54,-4.1,"最大点 p=0.7",C.teal,12);return s+badge(445,40,177,"候选 p",fmt(z,2),C.purple)+badge(445,122,177,"对数似然",fmt(f(z),3),C.amber)+badge(445,204,177,"最大似然 p̂","0.7",C.teal)}
});
M.add({id:"gmm",sec:"19.3",title:"GMM：两个样本矩无法同时为零，怎么办？",steps:[
{title:"两个理论条件的样本对应",caption:"设一个未知参数b，样本矩为g₁(b)=1−b和g₂(b)=5−2b。第一条希望b=1，第二条希望b=2.5，样本中没有共同的零点。",formula:"g₁=0 ⇒ b=1；g₂=0 ⇒ b=2.5",v:[1,1]},
{title:"让两种偏离共同最小",caption:"给两个矩同样权重，最小化(1−b)²+(5−2b)²，导数为10b−22，所以得到b=2.2。它使加总平方距离最小，但两个矩并未同时归零。",formula:"W=I，b̂=2.2",v:[1,2.2]},
{title:"改变权重，最优折中随之改变",caption:"若第一条矩的权重提高为4，目标变成4(1−b)²+(5−2b)²，最优值变成1.75。实际GMM的权重选择取决于矩条件的精度和相关性。",formula:"W=diag(4,1)，b̂=1.75",v:[4,1.75]}],
takeaway:"GMM最小化加权样本矩距离。在总体层面，有效矩和识别条件才决定真参数是否为正确目标。",
draw(v,k){let w=v[0],b=v[1],p=plot({x:39,y:31,w:383,h:244,xmin:0,xmax:3.3,ymin:-2.5,ymax:5.5,xTicks:[0,1,2,3],yTicks:[-2,0,2,4],xLabel:"参数 b",yLabel:"样本矩"}),s=p.s+p.curve(x=>1-x,0,3.3,C.blue)+p.curve(x=>5-2*x,0,3.3,C.purple)+p.label(.15,.98,"g₁",C.blue,13)+p.label(.15,4.95,"g₂",C.purple,13)+p.pt(1,0,5,C.blue)+p.pt(2.5,0,5,C.purple)+p.seg(b,-2.5,b,5.5,C.teal,2,"5 4")+p.pt(b,1-b,5,C.amber)+p.pt(b,5-2*b,5,C.amber);return s+badge(438,40,184,"第一矩权重",fmt(w,2),C.blue)+badge(438,122,184,"候选 b",fmt(b,3),C.purple)+badge(438,204,184,"加权目标值",fmt(w*(1-b)**2+(5-2*b)**2,3),C.teal)}
});
M.add({id:"counterfactual",sec:"20.1",title:"潜在结果：为什么观察到的差异不是因果效应？",steps:[
{title:"现实只能看到一个状态",caption:"两家假想企业，A购买保险，观察到投资7；B没有购买，观察到投资3。直接比较两者，差值为4。但这不是同一家企业在两种状态下的比较。",formula:"观测组间差：7−3=4",v:[0]},
{title:"想象无法同时观察的结果",caption:"为教学构造潜在结果：A不买时本来会投资4；B购买时本来会投资4。浅灰色框表示现实中未观测到的反事实。实际数据并不会自动提供这些数字。",formula:"A: Y(0)=4,Y(1)=7；B: Y(0)=3,Y(1)=4",v:[1]},
{title:"真正的因果效应",caption:"A的个体处理效应为3，B为1。在这个完全假想的小总体中，ATE=(3+1)/2=2，而观察差异为4。识别假设的任务就是为缺失反事实提供可论证的替代信息。",formula:"ATE=2，不等于观察差异4",v:[2]}],
takeaway:"同一单位在两种干预状态下的结果之差是因果定义；实际估计需要随机化、可忽略性、平行趋势等相应识别设计。",
draw(v,k){let s=panel(18,18,604,284,"两个单位 · 两种潜在状态");s+=txt(221,69,"未购买 Y(0)",C.blue,15,"middle",700)+txt(417,69,"购买 Y(1)",C.purple,15,"middle",700)+txt(563,69,"效应",C.teal,14,"middle",700);let a=[[4,7],[3,4]];for(let j=0;j<2;j++){let y=89+j*79;s+=txt(59,y+35,"企业"+(j?"B":"A"),C.ink,15);for(let i=0;i<2;i++){let observed=(j===0&&i===1)||(j===1&&i===0),x=141+i*196;s+=rect(x,y,160,61,observed?"#e5efff":"#f7f9fc",observed?"#cbdcf7":"#c6d1e3",9)+txt(x+80,y+26,observed||k>=1?String(a[j][i]):"?",observed?C.blue:C.sub,22,"middle",750)+txt(x+80,y+47,observed?"已观测":"反事实（未观测）",observed?C.blue:C.sub,11,"middle")}s+=txt(563,y+35,k===2?String(a[j][1]-a[j][0]):"—",C.teal,23,"middle",750)}if(k===2)s+=rect(158,258,324,32,"#e2f5ed","none",8)+txt(320,280,"ATE = (3+1)/2 = 2",C.teal,17,"middle",750);else s+=txt(320,280,"假想教学总体；灰色信息不能从观测数据直接读出",C.sub,12,"middle");return s}
});
M.add({id:"ipw",sec:"20.3",title:"逆概率加权：如何让处理组和对照组更可比？",steps:[
{title:"总体原有两种人群",caption:"假设总体有100人，低风险与高风险各50人；两组处理概率分别0.2和0.8。按期望人数，低风险处理10人、高风险处理40人。",formula:"e(L)=0.2，e(H)=0.8",v:[0]},
{title:"原始处理组与对照组不平衡",caption:"处理组由10位低风险、40位高风险组成；对照组则由40位低风险、10位高风险组成。直接比较会把风险结构差异混入处理效应。",formula:"处理组 20%/80%；对照组 80%/20%",v:[1]},
{title:"用逆概率权重重建构成",caption:"处理组低风险权重5、高风险权重1.25；对照组则反过来。四个加权人数均为50，形成两个组别构成相同的伪总体。这里使用理论期望人数说明机制。",formula:"D/e(X) 与 (1−D)/(1−e(X))",v:[2]}],
takeaway:"IPW依赖有效的倾向得分、相应识别条件与重叠。极小处理概率会造成巨大权重和不稳定估计。",
draw(v,k){let t=Math.max(0,v[0]-1),s=panel(18,18,604,284,"按风险分组的期望人数 / 加权人数");const colors=[C.blue,C.purple];for(let j=0;j<2;j++){let y=91+j*91,ns=j?[40,10]:[10,40],weighted=ns.map(a=>a+(50-a)*t);s+=txt(36,y+29,j?"对照组":"处理组",C.ink,15,"start",700);let scale=4.35,xx=122;for(let i=0;i<2;i++){let val=weighted[i],w=val*scale;s+=rect(xx,y,w,44,colors[i],"none",5,.86)+txt(xx+w/2,y+28,fmt(val,1),"#fff",15,"middle",750);xx+=w+4;}if(k===2)s+=txt(126,y+65,"加权后：低风险50、高风险50",C.teal,12)}s+=dot(155,280,5,C.blue)+txt(166,284,"低风险",C.sub,12)+dot(281,280,5,C.purple)+txt(292,284,"高风险",C.sub,12)+txt(590,284,k===2?"两组都恢复50/50":"原始组别构成不同",C.sub,12,"end");return s}
});
M.add({id:"did",sec:"20.4",title:"DID：用对照组的变化构造缺失的反事实",steps:[
{title:"先看四个真实观测均值",caption:"处理组政策前为6、政策后为9；对照组政策前为4、政策后为5。直接比较处理组前后差为3，但其中可能有不依赖政策的共同变化。",formula:"处理组变化 9−6=3",v:[0,1]},
{title:"借用对照组的趋势",caption:"对照组增加1。在平行趋势假设下，若没有政策，处理组本来也会从6增加到7。于是处理后真实观测9与反事实7的差为2。",formula:"DID=(9−6)−(5−4)=2",v:[1,1]},
{title:"假设失效时的偏误",caption:"现在假想没有政策时处理组本来会增长2，而不是1，则真正反事实是8，处理效应仅1。DID仍计算2，多估1。观测数据本身无法直接显示处理组未受处理时的真实趋势。",formula:"真实效应=9−8=1；DID偏误=1",v:[2,2]}],
takeaway:"平行趋势要求未受处理潜在结果的平均变化相同，并不要求处理前水平相同；它是识别假设。",
draw(v,k){let trend=v[1],p=plot({x:42,y:30,w:391,h:240,xmin:-.15,xmax:1.25,ymin:3,ymax:10,xTicks:[],yTicks:[4,5,6,7,8,9,10]}),s=p.s+p.path([[0,4],[1,5]],C.blue,3)+p.path([[0,6],[1,9]],C.purple,3)+p.pt(0,4,5,C.blue)+p.pt(1,5,5,C.blue)+p.pt(0,6,5,C.purple)+p.pt(1,9,5,C.purple)+p.label(.11,4.08,"对照组",C.blue,13)+p.label(.1,6.33,"处理组",C.purple,13)+txt(p.X(0),288,"政策前",C.sub,12,"middle")+txt(p.X(1),288,"政策后",C.sub,12,"middle");if(k>=1)s+=p.seg(0,6,1,6+trend,C.amber,2.8,"6 4")+p.pt(1,6+trend,5,C.amber)+p.arr(1.07,6+trend,1.07,9,C.teal)+p.label(.45,6+.45*trend-.35,"反事实",C.amber,12);return s+badge(448,40,174,"DID 估计","2",C.blue)+badge(448,122,174,"假想反事实",k?fmt(6+trend,2):"未知",C.amber)+badge(448,204,174,"对应处理效应",k?fmt(3-trend,2):"未知",C.teal)}
});
})(window.EconMotion);