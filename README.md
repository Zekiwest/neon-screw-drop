# 咔嚓拆光光 · 霓虹拧螺丝 (`neon-screw-drop`)

专为 **抖音小站（Douyin Xiaozhan）** 原生双场景规范（`Feed 独立单击秒玩 + 详情页深度拆解工坊`）打造的 **标准 `9:16` (`720×1280`) 2.5D 霓虹亚克力单摆坠板物理拆卸解压小游戏**。

## 核心亮点

- **真实 2D 刚体单摆与自由坠板物理（`screw-engine.js`）**
  - **多钉锁死**：霓虹亚克力压板剩余 `>= 2` 颗螺丝时稳固锁定，拧除多余螺丝触发微震反馈。
  - **单钉钟摆（Single-Pivot Pendulum）**：当压板仅剩 **最后 1 颗螺丝** 时，立刻围绕该钉轴心在重力矩作用下真实下摆晃动，**实时让出原本被遮挡的下层螺丝**。
  - **零钉坠落（Free-Fall Drop）**：拧下最后一颗螺丝瞬间，压板伴随玻璃声模态碰撞音效旋转坠落，层层剥开全息展示舱。
- **16 关 100% 零死局数学保障 + 8 款 Nano Banana 3D 潮玩手办**
  - 内置 8 款高光 3D 潮玩手办（赛博招财机甲猫、星际宇航卡皮巴拉、幻彩冰晶小青龙、流金暴富潮玩鸭、极光九尾机械狐、国潮霓虹醒狮、星河打碟柴犬、翡翠鎏金功夫熊），横跨 **16 个双层/三层精密机关关卡**。
  - 全部关卡通过有向无环遮挡拓扑（DAG）推导双工具箱颜色队列，**100% 保证纯手法零道具可通关**，同时保留 5 孔缓冲槽与三消封箱策略爽感。
- **抖音小站双场景原生合规（`0 errors, 0 warnings`）**
  - **标准 `9:16`（`720×1280`）同心居中构图**：全息手办舱、多层亚克力板与安全区上下控件严格关于水平中心 `cx = 360` 与垂直中点对称居中，完美适配 `9:16` / `9:19.5` / `9:20` 全面屏手机与 PC 容器。
  - **Feed 流（`scenes/feed.js`）**：纯独立单击拧螺丝 + 唯一底部主按钮（`customDetailEntryButton: true` -> `dy.enterDetail()`），零拖拽、零弹窗、首帧 `dy.deferFeedReady()` 秒开。
  - **详情页工坊（`scenes/detail.js`）**：无缝继承 Feed 实时摆动盘面进度，解锁三大解压道具（**磁吸清空**、**扩孔 +2**、**破板重锤**）与 **4×4 十六关潮玩收藏柜**，支持 `dy.loadArchive` / `dy.saveArchive` 云端存档。

## 本地打包与上传抖音小站

在本地拉取本仓库后，可直接使用抖音小站官方 CLI 校验、预览与打包上传：

```bash
git clone https://github.com/Zekiwest/neon-screw-drop.git
cd neon-screw-drop

# 1. 本地双端模拟预览（Feed / Detail 切换）
douyin-interact-bridge-cli preview .

# 2. 校验并打包双场景 ZIP
douyin-interact-bridge-cli validate .
douyin-interact-bridge-cli pack .
```
