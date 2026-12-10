(function(M){
"use strict";const {C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,normal,seedRandom,fmt}=M.U;
M.add({id:"conditional-prob",sec:"8.4",title:"条件概率：为什么分母会改变？",steps:[
{title:"所有100个人",caption:"构造100位投保人：40人属于高风险组，其中20人理赔；60人属于低风险组，其中6人理赔。先看全部人。",formula:"P(理赔)=26/100=0.26",v:[0]},
{title:"只保留高风险条件",caption:"如果我们已经知道某人属于高风险组，就不应再把低风险组60人放在分母里。灰掉低风险组，留下40人作为新的参考群体。",formula:"P(高风险)=40/100=0.40",v:[1]},
{title:"在条件内计算比例",caption:"留下的40位高风险者中有20位理赔，所以条件理赔概率是20除以40，等于0.5。条件概率不等于联合概率。",formula:"P(理赔 | 高风险)=20/40=0.50",v:[2]}],
takeaway:"条件概率改变的是参考集合，而不是已发生事件本身。联合、边际、条件概率回答不同问题。",
draw(v,k){let z=v[0],s=panel(18,18,390,283,"投保人 · 每个圆代表1人");for(let i=0;i<100;i++){let x=46+i%10*36,y=72+Math.floor(i/10)*22,high=i<40,claim=i<20||(i>=40&&i<46);s+=dot(x,y,7.5,claim?C.amber:high?C.purple:"#b8cce4",high?1:1-.82*Math.min(1,z),claim?"#fff":"none")}s+=txt(35,293,"橙：理赔   紫：高风险未理赔   蓝：低风险未理赔",C.sub,11);return s+badge(425,40,196,"参考人群",k===0?"100 人":"40 人",C.purple)+badge(425,122,196,"该人群中理赔",k===0?"26 人":"20 人",C.amber)+badge(425,204,196,"相应概率",k===0?"0.26":k===1?"20 ÷ 40":"0.50",C.teal)}
});
M.add({id:"conditional-mean",sec:"9.2",title:"条件期望：知道风险组别后，预测值为什么变了？",steps:[
{title:"不知道组别，只能用总体平均",caption:"四位低风险者的示例赔付为0、400、600、1000元，四位高风险者为1000、1800、2200、3000元。把8人混在一起，平均赔付为1250元。",formula:"E(Y)=1250",v:[0]},
{title:"已经知道属于低风险组",caption:"条件信息让我们只在低风险组内寻找合适的平均预测。四个低风险赔付的平均数是500元，而非全体平均1250元。",formula:"E(Y | 低风险)=500",v:[1]},
{title:"换成高风险条件",caption:"高风险组的平均赔付为2000元。预测依据的条件改变，条件期望就改变。它描述组内平均，不是个人必然赔付的金额。",formula:"E(Y | 高风险)=2000",v:[2]}],
takeaway:"条件期望是给定信息后的总体均值函数；图中8个数用于直观说明，实际研究用总体或估计的条件分布。",
draw(v,k){let a=[0,400,600,1000,1000,1800,2200,3000],p=plot({x:48,y:31,w:384,h:245,xmin:0,xmax:9,ymin:0,ymax:3200,xTicks:[1,2,3,4,5,6,7,8],yTicks:[0,1000,2000,3000],xLabel:"示例个体",yLabel:"赔付（元）"}),s=p.s;for(let i=0;i<8;i++){let op=k===0||k===1&&i<4||k===2&&i>=4?1:.2;s+=p.bar(i+1,a[i],.62,i<4?C.blue:C.purple,0,op);if(a[i]===0)s+=p.pt(i+1,0,3,C.blue,op)}let m=k===0?1250:k===1?500:2000;s+=p.seg(.3,m,8.7,m,C.amber,2.5,"6 4")+p.label(.4,m+120,"平均 "+m,C.amber,12);return s+badge(444,45,179,"给定信息",["未知组别","低风险组","高风险组"][k],C.purple)+badge(444,132,179,"有效个体",k===0?"8 人":"4 人",C.blue)+badge(444,219,179,"均值预测",m+" 元",C.teal)}
});
M.add({id:"iterated",sec:"9.3",title:"迭代期望：先算分组均值，再加权还原总体",steps:[
{title:"先把人群划为两组",caption:"低风险组占80%，平均赔付500元；高风险组占20%，平均赔付2000元。两组规模不同，不能直接把500和2000做简单平均。",formula:"P(L)=0.8，P(H)=0.2",v:[0]},
{title:"每组按占比贡献",caption:"低风险组为总体均值贡献0.8×500=400元，高风险组贡献0.2×2000=400元。贡献相等，并不意味着两组平均赔付相等。",formula:"0.8×500=400；0.2×2000=400",v:[1]},
{title:"合并所有贡献",caption:"两个贡献加起来是800元。这与不分组直接求总体期望相同：先条件化再取期望，不会改变总期望。",formula:"E[E(Y|X)] = 400+400 = 800",v:[2]}],
takeaway:"迭代期望是总体均值的分解法。条件均值与组别概率配合，才能还原总体均值。",
draw(v,k){let s=panel(18,17,604,286,"总体的两部分 · 组别权重");s+=rect(35,64,448,23,"#dce9ff","none",5)+rect(483,64,112,23,"#eee1ff","none",5)+txt(259,80,"低风险 80%",C.blue,13,"middle")+txt(539,80,"高风险 20%",C.purple,13,"middle");s+=box(38,109,244,63,"低风险均值 500元","0.8 的人群权重",C.blue)+box(359,109,244,63,"高风险均值 2000元","0.2 的人群权重",C.purple);if(k>=1)s+=arrow(160,173,160,194,C.blue)+arrow(481,173,481,194,C.purple)+rect(70,197,180,46,"#e5eeff","none",8)+rect(391,197,180,46,"#f0e7ff","none",8)+txt(160,226,"400元",C.blue,22,"middle",750)+txt(481,226,"400元",C.purple,22,"middle",750);if(k===2)s+=arrow(253,221,309,261,C.teal)+arrow(389,221,331,261,C.teal)+rect(220,260,200,35,"#dcf5eb","none",8)+txt(320,283,"总期望 = 800元",C.teal,17,"middle",750);return s}
});
M.add({id:"total-variance",sec:"10.2",title:"全方差：总波动为什么来自两个来源？",steps:[
{title:"先观察组内波动",caption:"两组等比例，每组两个等概率结果。第一组为0.5、1.5，第二组为2.5、3.5。每组内部的均值分别为1和3，条件方差都为0.25。",formula:"E[Var(Y|X)] = 0.25",v:[1]},
{title:"再观察组均值的差异",caption:"把各组的均值1和3拿出来，它们以相同概率出现，总均值为2。仅由组均值不同造成的方差为1。",formula:"Var[E(Y|X)] = 1",v:[2]},
{title:"把两种来源相加",caption:"总体方差等于组内平均方差0.25加上组间均值方差1，合计1.25。组内均值为零的误差仍可能有异方差。",formula:"Var(Y)=0.25+1=1.25",v:[3]}],
takeaway:"全方差公式不是简单加两个标准差，而是把条件方差的期望和条件期望的方差相加。",
draw(v,k){let p=plot({x:37,y:38,w:376,h:234,xmin:0,xmax:4,ymin:0,ymax:2.1,xTicks:[0,1,2,3,4],yTicks:[],xLabel:"Y",equal:false}),s=p.s;let centers=[1,3];for(let i=0;i<2;i++){let y=.7+.62*i,m=centers[i],color=i?C.purple:C.blue;s+=p.seg(m-.5,y,m+.5,y,color,4)+p.pt(m-.5,y,6,color)+p.pt(m+.5,y,6,color)+p.pt(m,y,6,C.teal)+p.label(m-.3,y+.24,"均值 "+m,color,12)}if(k>=1)s+=p.seg(1,1.8,3,1.8,C.amber,3)+p.pt(1,1.8,5,C.amber)+p.pt(3,1.8,5,C.amber)+p.pt(2,1.8,6,C.red)+p.label(1.5,1.97,"组间变化",C.amber,12);return s+badge(430,39,192,"组内方差",k===0?"0.25":"0.25",C.blue)+badge(430,121,192,"组间方差",k===0?"待计算":"1.00",C.amber)+badge(430,203,192,"总体方差",k===2?"1.25":"—",C.teal)}
});
M.add({id:"lln",sec:"11.2",title:"大数定律：看样本平均如何逐渐稳定",steps:[
{title:"前10次抽样",caption:"独立掷公平硬币，用正面比例估计0.5。开始时一两次正反结果就能大幅改变平均值。画出同一条随机样本路径。",formula:"n=10，样本平均仍有明显波动",v:[10]},
{title:"继续到100次",caption:"每次新结果对累计比例的影响变小了。样本均值仍会上下起伏，却通常比最初更稳定。图形只是其中一条路径。",formula:"n=100，E(X)=0.5",v:[100]},
{title:"继续到1000次",caption:"在独立同分布的经典条件下，大数定律使正面比例依概率趋于0.5。对任意固定容忍误差，越界的概率趋于0，不代表每个时点必然更接近真值。",formula:"X̄ₙ →ₚ 0.5",v:[1000]}],
takeaway:"大数定律解释样本矩为什么能代替总体矩。它不能使一个错误设定的总体矩自动变正确。",
draw(v){let nn=Math.max(1,Math.round(v[0])),rr=seedRandom(20261210),cum=0,pts=[];for(let i=1;i<=1000;i++){cum+=rr()<.5?1:0;pts.push([i,cum/i])}let p=plot({x:48,y:37,w:387,h:229,xmin:0,xmax:Math.max(12,nn*1.06),ymin:0,ymax:1,xTicks:[0,Math.round(nn/2),nn],yTicks:[0,.25,.5,.75,1],xLabel:"抽样次数 n",yLabel:"正面比例"}),s=p.s+p.seg(0,.5,Math.max(12,nn*1.06),.5,C.amber,2,"5 4")+p.path(pts.slice(0,nn),C.blue,1.9)+p.pt(nn,pts[nn-1][1],5,C.teal);return s+badge(450,42,172,"样本量",String(nn),C.purple)+badge(450,124,172,"当前比例",pts[nn-1][1].toFixed(3),C.blue)+badge(450,206,172,"总体概率","0.5",C.amber)}
});
M.add({id:"clt",sec:"11.3",title:"中心极限定理：为什么偏态数据的均值趋于正态？",steps:[
{title:"原始变量是偏态的",caption:"令 X 服从均值1、方差1的指数分布。单个观测右偏。图中画的是标准化均值 Zₙ=√n(X̄−1) 的精确密度，n=1时仍明显偏态。",formula:"n=1，Z₁=X−1",v:[1]},
{title:"把多个独立观测取平均",caption:"当 n=5，标准化均值已经不那么偏。这里特意乘√n，是为了在相同尺度上观察抽样误差的形状，而不是把趋于0的波动画成一条线。",formula:"Zₙ=√n(X̄−1)",v:[5]},
{title:"较大的样本量",caption:"n=40时曲线更接近标准正态（虚线）。独立同分布且具有有限正方差时，中心极限定理保证这种极限分布；并不要求单个X正态。",formula:"Zₙ ⇒ N(0,1)",v:[40]}],
takeaway:"大数定律讨论样本均值靠近真值，CLT讨论放大后的误差分布，两者不能混用。",
draw(v){let n=Math.max(1,Math.round(v[0])),p=plot({x:44,y:30,w:408,h:245,xmin:-4,xmax:4.8,ymin:0,ymax:1.1,xTicks:[-4,-2,0,2,4],yTicks:[0,.5,1],xLabel:"标准化均值 Zₙ",yLabel:"概率密度"});const f=z=>{let t=n+z*Math.sqrt(n);if(t<0)return 0;if(n===1)return Math.exp(-t);if(t===0)return 0;let log=-t+(n-1)*Math.log(t);for(let i=2;i<n;i++)log-=Math.log(i);return Math.sqrt(n)*Math.exp(log)};let s=p.s+p.curve(z=>normal(z),-4,4.8,C.amber,2.2,"6 4")+p.curve(f,Math.max(-4,-Math.sqrt(n)+.0001),4.8,C.blue,2.8,"",160);s+=badge(466,54,156,"每次样本量",String(n),C.purple)+rect(467,142,155,117,"#fff","#dce6f2",9)+line(479,165,507,165,C.blue,3)+txt(513,170,"精确密度",C.sub,12)+line(479,199,507,199,C.amber,2,"5 3")+txt(513,204,"正态极限",C.sub,12)+txt(478,240,"两曲线比较",C.sub,12);return s}
});
})(window.EconMotion);