(function(M){
"use strict";const {C,txt,line,rect,dot,poly,arrow,seq,panel,badge,box,plot,fmt}=M.U;
M.add({id:"derivative",sec:"5.1",title:"导数：割线怎样逼近切线",steps:[
{title:"先计算一段变化",caption:"取成本函数 C(q)=q²。在 q=1 与 q=3 之间，平均变化率是(9−1)/(3−1)=4；它描述整段的变化，不是 q=1 处的瞬时变化。",formula:"平均斜率=(C(1+h)−C(1))/h=2+h",v:[2]},
{title:"把变化区间缩短",caption:"把第二个点移到 q=1.5，割线斜率变为2.5。区间越小，平均变化率越能描述 q=1 附近的局部变化。",formula:"h=0.5，平均斜率=2.5",v:[.5]},
{title:"取趋近的极限",caption:"当 h 趋于0，割线趋近切线，斜率趋于2。注意不是令 h=0 后直接相除，而是考察 h 不为0时的极限。",formula:"C′(1)=lim(h→0)(2+h)=2",v:[0]}],
takeaway:"导数是局部变化率。边际效应是局部近似，不应直接解释为任意大变化的总效应。",
draw(v){let h=v[0],p=plot({x:42,y:29,w:362,h:242,xmin:0,xmax:3.25,ymin:0,ymax:10.6,xTicks:[0,1,2,3],yTicks:[0,2,4,6,8,10],xLabel:"产量 q",yLabel:"成本"}),s=p.s+p.curve(x=>x*x,0,3.2,C.blue)+p.seg(.5,1+(2+h)*(-.5),3.1,1+(2+h)*2.1,C.amber,2,"5 3")+p.pt(1,1,6,C.purple)+p.pt(1+h,(1+h)**2,5,C.teal);if(h>.015)s+=p.seg(1,1,1+h,1,C.teal,1.5,"4 3")+p.seg(1+h,1,1+h,(1+h)**2,C.teal,1.5,"4 3");s+=p.label(.68,1.65,"q₀=1",C.purple,12)+badge(422,41,200,"间隔 h",fmt(h,3),C.purple)+badge(422,123,200,h<1e-8?"切线斜率":"割线斜率",fmt(2+h,3),C.amber)+badge(422,205,200,"目标导数","2",C.teal);return s}
});
M.add({id:"gradient",sec:"6.2",title:"梯度如何指出平方误差的下降方向",steps:[
{title:"先选一个参数",caption:"还是用 x=(1,2)、y=(1,3)。先取 b=0.4，此时误差平方和很大。目标函数是一个开口向上的抛物线。",formula:"Q(b)=5b²−14b+10",v:[.4]},
{title:"沿着下坡方向调整",caption:"在 b=1 的位置，导数为−4，说明把 b 略微增加会降低平方误差。梯度在多维模型中承担同样的功能。",formula:"Q′(b)=10b−14",v:[1]},
{title:"梯度为零，且曲率为正",caption:"到达 b=1.4 时，导数为0，且二阶导数恒为10，所以这里是唯一的全局最小点。多参数 OLS 的 Hessian 是 2XᵀX。",formula:"b*=1.4，Q″(b)=10>0",v:[1.4]}],
takeaway:"求导的目的不是形式计算，而是判断如何改变参数才能降低损失，并检查最优解的性质。",
draw(v){let b=v[0],f=x=>5*x*x-14*x+10,g=10*b-14,p=plot({x:43,y:26,w:370,h:252,xmin:0,xmax:2.8,ymin:-.5,ymax:11,xTicks:[0,.7,1.4,2.1,2.8],yTicks:[0,2,4,6,8,10]}),s=p.s+p.curve(f,0,2.8,C.blue)+p.pt(1.4,.2,5,C.teal)+p.pt(b,f(b),6,C.amber)+p.seg(b-.19,f(b)-g*.19,b+.19,f(b)+g*.19,C.amber,2.2,"4 3")+p.label(1.46,1.18,"唯一谷底",C.teal,13);if(Math.abs(g)>.04)s+=p.arr(b,f(b),b+.18*Math.sign(-g),f(b+.18*Math.sign(-g)),C.red,2.4);return s+badge(430,40,192,"参数 b",fmt(b,3),C.purple)+badge(430,122,192,"Q(b)",fmt(f(b),3),C.blue)+badge(430,204,192,"导数 Q′(b)",fmt(g,3),C.amber)}
});
M.add({id:"taylor",sec:"7.1",title:"Taylor 展开：从水平线、切线到二次近似",steps:[
{title:"只知道函数值",caption:"在 x=0 处，eˣ=1。若只知道这个值，可以用水平线 y=1 近似附近函数，但它没有记录函数的变化速度。",formula:"零阶：1",v:[0]},
{title:"加入一阶变化",caption:"在 x=0 处的导数也等于1，加入 x 就得到切线 y=1+x。切线在原点附近更准确，但无法描述曲线的弯曲。",formula:"一阶：1+x",v:[1]},
{title:"继续加入曲率",caption:"在 x=0 处二阶导数也为1，再加入 x²/2。二次近似在原点附近通常更贴近原函数，这就是局部展开能帮助渐近分析的原因。",formula:"二阶：1+x+x²/2；e⁰·⁵≈1.6487",v:[2]}],
takeaway:"Taylor 展开用展开点处的局部导数描述附近的函数，误差还取决于展开距离和余项条件。",
draw(v){let z=v[0],p=plot({x:43,y:26,w:374,h:248,xmin:-1.2,xmax:1.2,ymin:0,ymax:3.5,xTicks:[-1,-.5,0,.5,1],yTicks:[0,1,2,3],xLabel:"x",yLabel:"函数值"}),q=x=>1+Math.min(z,1)*x+Math.max(0,z-1)*x*x/2;let s=p.s+p.curve(Math.exp,-1.2,1.2,C.blue)+p.curve(q,-1,1.2,C.amber,2.5,"5 3")+p.pt(0,1,5,C.teal)+p.seg(.5,q(.5),.5,Math.exp(.5),C.red,2.3)+p.label(.54,1.74,"误差",C.red,12);return s+badge(433,39,189,"真实 e⁰·⁵","1.6487",C.blue)+badge(433,121,189,"当前近似",q(.5).toFixed(4),C.amber)+badge(433,203,189,"绝对误差",Math.abs(Math.exp(.5)-q(.5)).toFixed(4),C.red)}
});
})(window.EconMotion);