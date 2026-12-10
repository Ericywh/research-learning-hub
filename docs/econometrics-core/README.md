# 计量经济学的核心数学与统计基础

**在线课程：** https://ericywh.github.io/research-learning-hub/econometrics-core/

在原有研究学习中心内建立的独立基础专题。包含20章正文（74个小节均提供直白理解、具体例子与关键辨析）、18幅双栏SVG图表、13张知识表、10项可离线运行的交互实验、20组自检与参考解答及9组公开视频入口。课程以第一轮约40小时为参考，重点理解定义、核心定理、推导、条件和应用，进阶计量方法为导论。

- `index.html`：课程主页与学习进度
- `ch01.html`—`ch20.html`：章节正文
- `guide.html`：导读
- `appendix-a.html`—`appendix-c.html`：公式、计算实验及视频
- `labs.html`：全部交互实验；`?lab=e1`等查询参数用于章节内嵌
- `source.md`：可编辑的完整讲义来源，含74处直白解释
- `intuition-notes.json`：与网页和讲义一一对应的直觉解释、数值例子及本章目标
- `figures/`：由教学模型与模拟数据绘制的SVG图示
- `course.css` 与 `course.js`：本课程的独立样式和本地学习记录

正文采用统一的学术阅读版式，章节顶部可切换“完整正文”和“直觉速读”；模式仅在当前浏览器标签页保存，不改变原有学习进度。直接访问 `ch01.html?mode=intuition` 可进入速读模式。静态讲义无需服务端；公式由 MathJax 3.2.2 渲染，需能访问 jsDelivr CDN。实验在浏览器本机运行，不向外传输用户数据。GitHub Pages 依托现有仓库 `main:/docs` 部署。所有图表中的数据均为教学构造或模拟。外部视频仅链接原发布者。