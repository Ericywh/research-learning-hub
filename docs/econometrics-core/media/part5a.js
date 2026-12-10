(function(M){
"use strict";const {C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,normal,seedRandom,randomNormal,fmt}=M.U;
M.add({id:"ols-assumption",sec:"16.3",title:"OLS残差为零，为什么仍可能估错结构参数？",steps:[
{title:"假想的结构关系",caption:"设结构模型为 Y=1+2X+u，但构造的数据中真实误差 u=X−3。蓝线表示固定 u 时结构斜率2，橙色箭头表示真实误差带来的变化。",formula:"Y=1+2X+u，u=X−3",v:[0]},
{title:"观测点被系统性推移",caption:"随着 X 增加，u也增加。五个观测点恰好落在 Y=−2+3X 上。OLS只能看到观测点，无法知道哪些变化源于结构关系、哪些源于误差。",formula:"Y=−2+3X（观测关系）",v:[1]},
{title:"拟合完美并不证明外生性",caption:"OLS拟合斜率3、截距−2，所有样本残差都为0，因此 Xᵀe=0。但结构斜率其实是2；真实误差与 X 系统相关，零条件均值不成立。",formula:"结构 β₁=2，OLS β̂₁=3",v:[2]}],
takeaway:"样本残差正交是算法产生的代数性质；结构误差的外生性必须独立论证。",
draw(v,k){let a=v[0],p=plot({x:44,y:26,w:404,h:246,xmin:0,xmax:6,ymin:-3,ymax:17,xTicks:[0,1,2,3,4,5,6],yTicks:[0,4,8,12,16],xLabel:"X",yLabel:"Y"}),s=p.s+p.curve(x=>1+2*x,0,6,C.blue,2.8,"6 4");for(let x=1;x<=5;x++){let y=1+2*x,u=x-3;s+=p.pt(x,y,3,C.axis)+p.seg(x,y,x,y+Math.min(a,1)*u,C.amber,2,"4 3")+p.pt(x,y+Math.min(a,1)*u,5,C.purple)}if(k===2)s+=p.curve(x=>-2+3*x,0,6,C.teal,2.8);return s+badge(461,40,160,"结构斜率","2",C.blue)+badge(461,122,160,"OLS 斜率",k===2?"3":"—",C.teal)+badge(461,204,160,"样本残差",k===2?"全为 0":"待拟合",C.amber)}
});
M.add({id:"ols-consistency",sec:"16.5",title:"样本越大：正确目标与错误目标都可能越来越稳定",steps:[
{title:"两种误差结构",caption:"构造无截距模型 Y=2X+u，其中 X∼N(0,1)。蓝色方案 u 与 X 独立，橙色方案 u=X+独立噪声。两者结构斜率都设为2。",formula:"E(Xu)=0 对比 E(Xu)=1",v:[15]},
{title:"样本量增大",caption:"分别计算两种模型的OLS。估计误差等于样本矩 Xᵀu/n 除以 XᵀX/n。大数定律使分子和分母靠近各自的总体矩，但分子并不一定趋于0。",formula:"β̂−β=(XᵀX/n)⁻¹(Xᵀu/n)",v:[120]},
{title:"偏误不会靠增加样本自动消失",caption:"在独立同分布和矩条件下，蓝线估计趋于2；橙线的分子总体矩为1、分母为1，因此斜率趋于3。曲线是一条固定种子的模拟样本路径。",formula:"plim β̂ = 2 + E(Xu)/E(X²)",v:[800]}],
takeaway:"一致性不是样本量本身带来的；样本矩要收敛到正确的总体条件，目标参数还要能够被识别。",
draw(v){let n=Math.max(3,Math.round(v[0])),rr=seedRandom(165),den=0,num=0,arr=[];for(let i=1;i<=800;i++){let x=randomNormal(rr),e=randomNormal(rr);den+=x*x;num+=x*e;if(i>=3)arr.push([i,2+num/den])}let p=plot({x:45,y:31,w:399,h:242,xmin:0,xmax:Math.max(20,n*1.05),ymin:-.2,ymax:5.2,xTicks:[0,Math.round(n/2),n],yTicks:[0,1,2,3,4,5],xLabel:"n",yLabel:"OLS斜率"}),ps=arr.slice(0,n-2);let s=p.s+p.seg(0,2,Math.max(20,n*1.05),2,C.blue,1.5,"5 4")+p.seg(0,3,Math.max(20,n*1.05),3,C.amber,1.5,"5 4")+p.path(ps,C.blue,1.8)+p.path(ps.map(([a,b])=>[a,b+1]),C.amber,1.8)+p.pt(n,ps.at(-1)[1],5,C.blue)+p.pt(n,ps.at(-1)[1]+1,5,C.amber);return s+badge(459,40,164,"样本量",String(n),C.purple)+badge(459,122,164,"外生方案",ps.at(-1)[1].toFixed(3),C.blue)+badge(459,204,164,"内生方案",(ps.at(-1)[1]+1).toFixed(3),C.amber)}
});
M.add({id:"fwl",sec:"17.1",title:"FWL定理：先剥离控制变量解释的部分，再回归",steps:[
{title:"原始数据混合两种变化",caption:"构造四个观测：X=(1,2,3,4)，组别Z=(0,0,1,1)，Y=1+2X+3Z。不同组有不同基准水平，直接比较X、Y会混入Z的作用。",formula:"Y=1+2X+3Z",v:[0]},
{title:"分别减掉组均值",caption:"含截距和组别虚拟变量的回归等价于减去各自组均值。X的残差是(−0.5,0.5,−0.5,0.5)，Y的残差是(−1,1,−1,1)。",formula:"X̃=M_Z X，Ỹ=M_Z Y（Z含截距）",v:[1]},
{title:"用剩余变化估计斜率",caption:"残差化后的数据点落在 Ỹ=2X̃ 上，故斜率为2，与完整多元回归中的X系数一致。这是FWL的代数结论，不能保证未观测混杂也被消除。",formula:"β̂_X=(X̃ᵀX̃)⁻¹X̃ᵀỸ=2",v:[2]}],
takeaway:"控制变量的线性含义是消除它们张成的空间中的成分，而不是简单删除观测或确保因果。",
draw(v,k){let t=Math.min(v[0],1),x=[1,2,3,4],y=[3,5,10,12],rx=[-.5,.5,-.5,.5],ry=[-1,1,-1,1],p=plot({x:38,y:30,w:382,h:245,xmin:-1.3,xmax:4.7,ymin:-2.2,ymax:13,xTicks:[-1,0,1,2,3,4],yTicks:[0,3,6,9,12],xLabel:"X 或残差化 X",yLabel:"Y 或残差化 Y"}),s=p.s;for(let i=0;i<4;i++){let a=x[i]+t*(rx[i]-x[i]),b=y[i]+t*(ry[i]-y[i]),col=i<2?C.blue:C.purple;s+=p.pt(a,b,6,col,.9)+p.label(a+.13,b+.35,i<2?"A":"B",col,11)}if(k===2)s+=p.seg(-.9,-1.8,.9,1.8,C.teal,3)+p.label(.5,2.65,"斜率 2",C.teal,13);return s+badge(437,40,185,"处理步骤",k===0?"原始数据":k===1?"组内残差":"残差回归",C.purple)+badge(437,122,185,"组别固定差异",k===0?"仍存在":"已剥离",C.blue)+badge(437,204,185,"X 的控制后系数",k===2?"2":"—",C.teal)}
});
M.add({id:"fixed-effects",sec:"17.4",title:"固定效应：从跨企业比较切换为同一企业内部比较",steps:[
{title:"两个企业的基准不同",caption:"示例企业A的投入为1、2、3，结果为8、10、12；企业B的投入为4、5、6，结果为6、8、10。每家企业内部斜率都是2，但基准水平不同。",formula:"Yᵢₜ=αᵢ+2Xᵢₜ",v:[0]},
{title:"每家企业减去自身均值",caption:"A和B分别对投入与结果做组内去均值。两家企业中间时点都变成(0,0)，第一和第三时点则变为(−1,−2)、(1,2)。",formula:"Yᵢₜ−Ȳᵢ = 2(Xᵢₜ−X̄ᵢ)",v:[1]},
{title:"利用组内变化估计共同斜率",caption:"原本分开的两条线现在重合。时间不变的企业特征被差掉，剩下同一企业内部的变化。时间变化的遗漏因素仍需要处理。",formula:"组内斜率=2",v:[2]}],
takeaway:"固定效应消去的是时间不变的个体差异；识别仍依赖严格外生性或研究设计等相应假设。",
draw(v,k){let t=Math.min(v[0],1),p=plot({x:37,y:31,w:391,h:243,xmin:-1.6,xmax:6.8,ymin:-3,ymax:13,xTicks:[-1,0,2,4,6],yTicks:[-2,0,4,8,12],xLabel:"投入 X / 组内投入"}),s=p.s;for(let j=0;j<2;j++){let pts=Array.from({length:3},(_,i)=>{let a=1+3*j+i,b=(j?6:8)+2*i;return [a-t*(2+3*j),b-t*(j?8:10)]}),c=j?C.purple:C.blue;s+=p.path(pts,c,2.5);pts.forEach(([a,b])=>s+=p.pt(a,b,5,c,.8))}if(k===2)s+=p.seg(-1,-2,1,2,C.teal,3.5);return s+badge(443,40,179,"比较对象",k===0?"企业之间":"企业内部",C.purple)+badge(443,122,179,"个体截距差",k===0?"存在":"已差掉",C.blue)+badge(443,204,179,"共同斜率",k===2?"2":"—",C.teal)}
});
M.add({id:"endogeneity",sec:"18.1",title:"遗漏变量为何把别人的作用算到 X 头上？",steps:[
{title:"直接关系只是研究目标",caption:"研究保险购买X对投资Y的结构作用β。例如真实作用设为2。仅关注X→Y会漏掉其他影响投资的因素。",formula:"Y=βX+γU+ε",v:[0]},
{title:"遗漏因素同时影响 X 和 Y",caption:"若风险管理意识U既影响购买保险，也独立影响投资，省略U会使它进入误差。此时X与真实误差系统相关。",formula:"Cov(X,u) ≠ 0",v:[1]},
{title:"OLS混入遗漏因素的影响",caption:"在一元线性回归含截距、相关矩存在等条件下，遗漏变量偏误等于γ乘以Cov(X,U)/Var(X)。若γ=2且该比值为0.5，OLS的总体斜率便为3，而非2。",formula:"2 + 2×0.5 = 3",v:[2]}],
takeaway:"内生性不是解释变量与因变量相关，而是解释变量与结构误差存在系统性关系。稳健标准误不能修复它。",
draw(v,k){let s=panel(18,18,604,284,"因果路径示意");s+=box(39,160,158,68,"保险购买 X","解释变量",C.blue)+box(443,160,158,68,"投资 Y","结果变量",C.teal)+arrow(197,194,441,194,C.teal,3)+txt(320,182,"真实作用 β",C.teal,15,"middle",700);if(k>=1)s+=box(236,54,168,68,"风险意识 U","未观测因素",C.amber)+arrow(260,123,159,159,C.amber,2.8)+arrow(381,123,482,159,C.amber,2.8)+txt(320,144,"遗漏的共同原因",C.amber,13,"middle");if(k===2)s+=rect(181,246,278,39,"#fce9eb","#f0c9d2",7)+txt(320,271,"OLS：把两种作用混在一起",C.red,15,"middle",700);return s}
});
M.add({id:"two-stage",sec:"18.3",title:"两阶段最小二乘：为什么要先预测内生变量？",steps:[
{title:"工具与内生变量的结构",caption:"构造 Z、U 相互独立，均值0、方差1，X=Z+U，Y=2X+U。U同时影响X和Y，使直接OLS的总体斜率为2.5。",formula:"Cov(X,Y)/Var(X)=5/2=2.5",v:[0]},
{title:"第一阶段提取工具所解释的变化",caption:"对X使用工具Z进行总体线性投影，得到 X̂=Z。剩余部分U不进入预测值。这里工具外生且有相关性，由构造条件保证。",formula:"X̂ = Cov(Z,X)/Var(Z) × Z = Z",v:[1]},
{title:"第二阶段用工具变化估计",caption:"用Y对X̂的总体回归斜率为Cov(Z,Y)/Var(Z)=2。等价地，IV比值为Cov(Z,Y)/Cov(Z,X)=2。实际2SLS用样本对应矩，并采用合适的IV推断。",formula:"β_IV = 2/1 = 2",v:[2]}],
takeaway:"第一阶段不能凭空制造有效工具；有效性需要相关性与外生性（及结构排除限制），不能只看第一阶段显著。",
draw(v,k){let s=panel(18,18,604,284,"把解释变量的变化拆成两部分");s+=box(34,58,151,60,"工具 Z","外生变化",C.blue)+box(34,159,151,60,"遗漏 U","内生变化",C.amber)+box(246,103,151,67,"X = Z + U","全部变化",C.purple)+arrow(185,88,246,120,C.blue)+arrow(185,189,246,153,C.amber)+box(454,103,151,67,"结果 Y","2X+U",C.teal)+arrow(397,136,454,136,C.teal)+arrow(185,189,454,160,C.amber,1.8,"5 4");if(k>=1)s+=rect(217,235,211,48,"#e4efff","#cddff9",9)+txt(323,264,"第一阶段 X̂ = Z",C.blue,17,"middle",750)+line(185,88,205,88,C.blue,2.1)+line(205,88,205,259,C.blue,2.1)+arrow(205,259,217,259,C.blue,2.1);if(k===2)s+=arrow(428,259,478,173,C.teal,2.8)+txt(472,246,"第二阶段",C.teal,13)+txt(472,268,"β̂ → 2",C.teal,16);return s}
});
})(window.EconMotion);