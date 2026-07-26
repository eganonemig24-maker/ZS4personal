# 个人作品集内容与创意动效实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**目标：** 将现有蓝图风格个人网站升级为以机加工工艺工程师为主身份、以制造数字化为差异化能力的高端动态作品集，并正确展示 6 个项目、7 张真实截图和制造现场经历。

**架构：** 内容数据继续集中在 `src/data.js`，React 组件负责语义结构，`src/motion.js` 集中管理 GSAP/ScrollTrigger 配置与生命周期，`src/index.css` 负责最终布局和无动画状态。动效只改变临时呈现状态，页面在 JavaScript 或动画初始化失败时仍保持可读。

**技术栈：** React 19.2、Vite 8.1、GSAP 3.15.0、ScrollTrigger、Vitest 4.1、Testing Library React 16.3、jsdom 29.1、CSS。

## 全局约束

- 第一职业身份固定为“机加工工艺工程师”，制造数字化、MES 和系统开发是差异化能力。
- 公开显示“新华智驱科技股份有限公司”。
- 删除“独立完成 6 个系统”的表述，改为“独立开发 3 个核心制造管理系统，并参与多项 MES 与制造数字化项目”。
- `zsone` 与 `ZS8` 状态为“测试完善中”，其余 4 个数字化项目为“已投入正常使用”。
- 只修改 `D:\ZS4\portfolio`；外部六个业务项目目录保持只读。
- 开场约 3 秒，每次完整刷新播放，可由点击、滚轮、触摸或键盘立即跳过。
- 不使用弹跳缓动、滚动劫持、固定横向项目区、平滑滚动库、WebGL 或额外持续动画。
- 减弱动效模式下内容立即可见并关闭开场、视差和大幅位移。
- 未获得明确授权，不执行 `git commit`、`git push` 或部署。

---

### Task 1：建立测试入口并重构职业内容数据

**文件：**
- 修改：`package.json`
- 修改：`package-lock.json`
- 修改：`src/data.js`
- 新建：`src/data.test.js`

**接口：**
- 产出：`PROFILE`、`STATS`、`EXPERIENCE`、`MANUFACTURING_PRACTICE`、`PROJECTS`、`CAPABILITIES`、`SKILL_GROUPS`、`NAV_LINKS`。
- `PROJECTS[].media` 为 `{ src: string, alt: string, kind: "desktop" | "mobile" }[]`。
- `PROJECTS[].role` 与 `PROJECTS[].status` 供项目卡片直接渲染。

- [ ] **步骤 1：安装测试与动画依赖**

运行：

```powershell
npm install gsap@3.15.0
npm install --save-dev vitest@4.1.10 jsdom@29.1.1 @testing-library/react@16.3.2
```

在 `package.json` 的 `scripts` 中增加：

```json
"test": "vitest run"
```

- [ ] **步骤 2：先写职业内容失败测试**

创建 `src/data.test.js`：

```js
import { describe, expect, it } from "vitest";
import {
  PROFILE,
  EXPERIENCE,
  MANUFACTURING_PRACTICE,
  PROJECTS,
  CAPABILITIES,
  SKILL_GROUPS,
} from "./data";

describe("portfolio content contract", () => {
  it("keeps machining process engineering as the primary identity", () => {
    expect(PROFILE.primaryRole).toBe("机加工工艺工程师");
    expect(PROFILE.company).toBe("新华智驱科技股份有限公司");
    expect(PROFILE.summary).toContain("独立开发 3 个核心制造管理系统");
    expect(PROFILE.summary).not.toContain("独立完成 6 个");
  });

  it("contains the two work-experience tracks and manufacturing case", () => {
    expect(EXPERIENCE).toHaveLength(2);
    expect(EXPERIENCE.map((item) => item.id)).toEqual(["process", "mes"]);
    expect(MANUFACTURING_PRACTICE.scope).toContain("两件机壳");
    expect(MANUFACTURING_PRACTICE.scope).toContain("两个泵盖");
  });

  it("maps six projects to seven real screenshots and accurate stages", () => {
    expect(PROJECTS).toHaveLength(6);
    expect(PROJECTS.flatMap((project) => project.media)).toHaveLength(7);
    expect(PROJECTS.filter((project) => project.status === "测试完善中").map((project) => project.code)).toEqual(["ZSONE", "ZS8"]);
    expect(PROJECTS.filter((project) => project.role.includes("独立") || project.role.includes("自主"))).toHaveLength(3);
  });

  it("keeps concise capability and skill groups", () => {
    expect(CAPABILITIES).toHaveLength(6);
    expect(SKILL_GROUPS.map((group) => group.id)).toEqual(["process", "mes", "delivery", "ai"]);
  });
});
```

- [ ] **步骤 3：运行测试并确认按预期失败**

运行：

```powershell
npm test -- src/data.test.js
```

预期：测试因 `PROFILE.primaryRole`、`EXPERIENCE`、`MANUFACTURING_PRACTICE`、`PROJECTS[].media` 和 `SKILL_GROUPS` 尚不存在而失败。

- [ ] **步骤 4：以最小实现更新 `src/data.js`**

数据必须包含以下核心值：

```js
export const PROFILE = {
  name: "张升",
  nameEn: "ZHANG SHENG",
  primaryRole: "机加工工艺工程师",
  secondaryRole: "制造数字化实践者",
  company: "新华智驱科技股份有限公司",
  summary: "机械制造相关专业本科，现从事机加工工艺工作。独立开发 3 个核心制造管理系统，并参与多项 MES 与制造数字化项目。",
  direction: "职业方向聚焦 MES、制造信息化、智能工厂及工业软件落地。",
};

export const EXPERIENCE = [
  { id: "process", eyebrow: "PROCESS & SHOP FLOOR", title: "工艺与现场工作", items: ["机加工产品工艺分析与加工流程梳理", "尺寸超差、刀具异常、清洁度与打码质量问题处理", "协同生产、质量、设备与供应商推动改善闭环"] },
  { id: "mes", eyebrow: "MES & DIGITALIZATION", title: "MES 与制造信息化", items: ["生产现场业务流程与系统需求梳理", "设备数据采集、物料信息、基础数据与生产数据核对", "数据看板、终端硬件、系统维护与用户反馈优化"] },
];

export const MANUFACTURING_PRACTICE = {
  code: "CASE / PROCESS-01",
  title: "新热控产品工艺与质量改善",
  scope: "两件机壳及两个泵盖产品",
  issues: ["尺寸超差", "清洁度", "打码质量"],
};
```

`PROJECTS` 按以下顺序输出：ZSAI、zsthree、zsone、ZS7、ZSSIX、ZS8；状态、角色和媒体数量必须与测试一致。

- [ ] **步骤 5：运行数据测试并确认通过**

运行：

```powershell
npm test -- src/data.test.js
```

预期：4 项测试全部通过且无警告。

### Task 2：准备真实项目截图并完成公开信息处理

**文件：**
- 新建：`src/assets/projects/zs7-document-vault.png`
- 新建：`src/assets/projects/zsai-dashboard.png`
- 新建：`src/assets/projects/zsai-mobile.png`
- 新建：`src/assets/projects/zssix-u8-collector.png`
- 新建：`src/assets/projects/zsthree-asset-manager.png`
- 新建：`src/assets/projects/zsone-mes.png`
- 新建：`src/assets/projects/zs8-drawing-ocr.png`
- 修改：`src/data.js`

**接口：**
- 消费：任务一中的 `PROJECTS[].media`。
- 产出：由 Vite 导入的 7 个稳定资源 URL，每张图片有准确中文替代文字。

- [ ] **步骤 1：复制六张无需裁切的截图**

使用 `Copy-Item -LiteralPath` 将第 1、2、4、5、6、7 张图片复制到上述目标文件名。不得覆盖源文件，不得写入外部业务项目目录。

- [ ] **步骤 2：生成脱敏后的 ZSAI 移动端截图**

对第 3 张图执行一次确定性顶部裁切，移除包含 `10.1.10.42:3724` 的浏览器栏，保留下方“废品上报”完整界面。输出必须保存为 `src/assets/projects/zsai-mobile.png`，不能覆盖原图。裁切后视觉检查必须确认 IP 不再出现且页面标题未被截断。

- [ ] **步骤 3：把资源导入 `src/data.js`**

使用静态导入：

```js
import zs7Image from "./assets/projects/zs7-document-vault.png";
import zsaiDashboardImage from "./assets/projects/zsai-dashboard.png";
import zsaiMobileImage from "./assets/projects/zsai-mobile.png";
import zssixImage from "./assets/projects/zssix-u8-collector.png";
import zsthreeImage from "./assets/projects/zsthree-asset-manager.png";
import zsoneImage from "./assets/projects/zsone-mes.png";
import zs8Image from "./assets/projects/zs8-drawing-ocr.png";
```

ZSAI 的 `media` 包含 PC 和移动端两项，其余项目各包含一项。

- [ ] **步骤 4：验证资源合同与构建解析**

运行：

```powershell
npm test -- src/data.test.js
npm run build
```

预期：数据测试通过；Vite 成功解析 7 张图片并生成 `dist`。

### Task 3：用测试驱动完成页面信息架构

**文件：**
- 新建：`src/App.test.jsx`
- 修改：`src/App.jsx`

**接口：**
- 消费：任务一导出的全部内容数据。
- 产出：`Opening`, `SheetHead`, `About`, `Experience`, `ManufacturingPractice`, `Projects`, `Skills`, `Contact` 语义区块。
- DOM 动效钩子：`data-motion="section-title|stagger|project-card|project-media|parallax"`。

- [ ] **步骤 1：先写页面结构失败测试**

创建 `src/App.test.jsx`，并在文件头设置 `// @vitest-environment jsdom`：

```jsx
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("portfolio page", () => {
  it("presents process engineering before digital development", () => {
    render(<App motionEnabled={false} />);
    expect(screen.getByRole("heading", { level: 1, name: "张升" })).toBeTruthy();
    expect(screen.getByText("机加工工艺工程师")).toBeTruthy();
    expect(screen.getByText("新华智驱科技股份有限公司")).toBeTruthy();
  });

  it("renders experience and manufacturing-practice sections", () => {
    render(<App motionEnabled={false} />);
    expect(screen.getByRole("heading", { name: "工作经历" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "新热控产品工艺与质量改善" })).toBeTruthy();
    expect(screen.getByText("两件机壳及两个泵盖产品")).toBeTruthy();
  });

  it("renders six projects with seven accessible screenshots", () => {
    render(<App motionEnabled={false} />);
    const region = screen.getByRole("region", { name: "精选项目" });
    expect(within(region).getAllByRole("article")).toHaveLength(6);
    expect(within(region).getAllByRole("img")).toHaveLength(7);
    expect(within(region).getAllByText("测试完善中")).toHaveLength(2);
  });
});
```

- [ ] **步骤 2：运行测试并确认缺少新模块而失败**

运行：

```powershell
npm test -- src/App.test.jsx
```

预期：测试因 `motionEnabled`、工作经历、制造实践、真实图片和项目状态尚未实现而失败。

- [ ] **步骤 3：重构 `src/App.jsx` 使结构测试通过**

关键结构必须使用：

```jsx
<section className="sheet experience-sheet" id="experience" aria-labelledby="experience-title">
  <SheetHead id="experience-title" no="SHEET 02 / EXPERIENCE" title="工作经历" display="EXPERIENCE" dim="560.0" />
  <div className="experience-grid" data-motion="stagger">...</div>
</section>

<section className="sheet practice-sheet" id="practice" aria-labelledby="practice-title">
  <SheetHead id="practice-title" no="SHEET 03 / PRACTICE" title="制造现场实践" display="MANUFACTURING PRACTICE" dim="680.0" />
  <article className="practice-case">...</article>
</section>

<section className="sheet projects-sheet" id="projects" aria-labelledby="projects-title" aria-label="精选项目">
  ...
</section>
```

项目图片使用原生 `loading="lazy"`、`decoding="async"`、准确 `alt` 和固定比例容器。ZSAI 图片框同时展示 PC 主画面与移动端叠层画面。

- [ ] **步骤 4：运行页面与数据测试**

运行：

```powershell
npm test
```

预期：数据与页面结构测试全部通过。

### Task 4：用测试驱动建立 GSAP 动效配置与生命周期

**文件：**
- 新建：`src/motion.test.js`
- 新建：`src/motion.js`
- 修改：`src/App.jsx`
- 删除：`src/hooks.js`

**接口：**
- `getMotionProfile({ reduced: boolean, mobile: boolean })` 返回不可变配置对象。
- `OPENING_SKIP_EVENTS` 为 `pointerdown`, `wheel`, `touchstart`, `keydown`。
- `installPortfolioMotion(root: HTMLElement)` 返回清理函数 `() => void`。

- [ ] **步骤 1：先写动效配置失败测试**

创建 `src/motion.test.js`：

```js
import { describe, expect, it } from "vitest";
import { getMotionProfile, OPENING_SKIP_EVENTS } from "./motion";

describe("motion profile", () => {
  it("disables large motion and parallax for reduced motion", () => {
    expect(getMotionProfile({ reduced: true, mobile: false })).toEqual({
      opening: false,
      titleTravel: 0,
      parallax: 0,
      stagger: 0,
    });
  });

  it("reduces travel and timing on mobile", () => {
    const desktop = getMotionProfile({ reduced: false, mobile: false });
    const mobile = getMotionProfile({ reduced: false, mobile: true });
    expect(mobile.titleTravel).toBeLessThan(desktop.titleTravel);
    expect(mobile.parallax).toBeLessThan(desktop.parallax);
    expect(mobile.stagger).toBeLessThan(desktop.stagger);
  });

  it("supports all approved opening skip inputs", () => {
    expect(OPENING_SKIP_EVENTS).toEqual(["pointerdown", "wheel", "touchstart", "keydown"]);
  });
});
```

- [ ] **步骤 2：运行测试并确认模块缺失而失败**

运行：

```powershell
npm test -- src/motion.test.js
```

预期：测试因 `src/motion.js` 不存在而失败。

- [ ] **步骤 3：实现最小配置并使测试通过**

`getMotionProfile` 的固定返回值：

```js
export const OPENING_SKIP_EVENTS = ["pointerdown", "wheel", "touchstart", "keydown"];

export function getMotionProfile({ reduced, mobile }) {
  if (reduced) return Object.freeze({ opening: false, titleTravel: 0, parallax: 0, stagger: 0 });
  return Object.freeze(mobile
    ? { opening: true, titleTravel: 56, parallax: 4, stagger: 0.09 }
    : { opening: true, titleTravel: 180, parallax: 9, stagger: 0.14 });
}
```

- [ ] **步骤 4：运行动效配置测试并确认通过**

运行：

```powershell
npm test -- src/motion.test.js
```

预期：3 项测试全部通过。

- [ ] **步骤 5：实现 `installPortfolioMotion`**

实现要求：

- 注册 `ScrollTrigger` 一次。
- 通过 `gsap.context(..., root)` 限定选择器作用域。
- 开场时间线依次处理幕布、测量线、职业行、姓名遮罩、英文名、正文、按钮、导航和幕布退出，总时长约 3 秒。
- 开场期间给 `document.documentElement` 添加 `is-opening`；完成、跳过和清理时均移除。
- 四类跳过事件使用 `{ once: true, passive: true }`（键盘事件不设置 passive），跳过时执行 `timeline.progress(1)`。
- 每个 `[data-motion="section-title"]` 创建一次标题大幅进入时间线。
- 每个 `[data-motion="stagger"]` 在标题后对子元素错峰进入。
- 每个 `[data-motion="project-media"]` 执行裁切揭示和图片缩放归位。
- 每个 `[data-motion="parallax"] img` 使用小范围 scrub 视差。
- `document.fonts.ready` 与项目图片加载后调用一次 `ScrollTrigger.refresh()`。
- 清理函数移除事件、恢复滚动、终止时间线并执行 `context.revert()`。

- [ ] **步骤 6：在 `App` 根节点接入动画并移除旧淡入 Hook**

`App` 接受 `motionEnabled = true`。仅在其为真时调用 `installPortfolioMotion(rootRef.current)`，副作用返回该清理函数。删除 `useReveal` 引用并删除不再使用的 `src/hooks.js`。

- [ ] **步骤 7：运行全部自动化测试**

运行：

```powershell
npm test
```

预期：全部测试通过，React 测试无未清理副作用警告。

### Task 5：完成高端编辑式视觉与响应式动效样式

**文件：**
- 修改：`src/index.css`
- 修改：`src/BlueprintCanvas.jsx`

**接口：**
- 消费：任务三输出的 class 和 `data-motion` 属性。
- 产出：无动画时完整可见、动画初始化后才进入遮罩状态的最终视觉。

- [ ] **步骤 1：建立最终可见的 CSS 基线**

默认状态下所有正文、标题、卡片和图片均可见。只有根节点拥有 `.motion-ready` 时，GSAP 才能设置动画起始状态；删除原 `.reveal` 和 `.reveal.in` 规则，避免 CSS 与 GSAP 同时控制变换。

- [ ] **步骤 2：实现开场视觉层**

增加 `.opening`, `.opening-panel`, `.opening-index`, `.opening-rule`, `.hero-name-mask`, `.hero-name-inner` 等样式。幕布使用现有深色与蓝图网格，不新增紫色渐变、玻璃拟态或霓虹光晕。

- [ ] **步骤 3：实现英文大标题与编辑式模块层级**

`.sheet-display` 使用 `clamp(72px, 13vw, 220px)`、紧凑行高和描边/实色组合。标题允许超出内容网格，但不得造成页面横向滚动。

- [ ] **步骤 4：实现非对称项目网格与真实截图框架**

桌面端 ZSAI 使用双列宽卡，其他卡片按标准和宽卡交替；移动端全部单列。图片框使用准确宽高比、`overflow: hidden` 和克制的技术边框。浅色截图不施加深色滤镜；ZSAI 移动截图以小尺寸叠层显示。

- [ ] **步骤 5：实现工作经历、制造实践与技能层级**

工作经历采用两列技术档案结构，制造实践采用一张宽案例卡，将“问题—分析变量—改善协同”做成可快速扫描的流程。六项核心优势保持简短，不重复项目正文。

- [ ] **步骤 6：优化现有 Canvas 生命周期**

在 `BlueprintCanvas.jsx` 中监听 `visibilitychange` 和 `prefers-reduced-motion`：页面隐藏或减弱动效时停止 RAF，恢复可见后仅启动一个 RAF；卸载时移除全部监听器。

- [ ] **步骤 7：运行静态验证**

运行：

```powershell
npm run lint
npm test
npm run build
git diff --check
```

预期：全部命令退出码为 0，无 lint、测试、构建或空白错误。

### Task 6：浏览器验收与性能复核

**文件：**
- 仅在发现可复现问题时修改对应源码；每个问题先补充失败测试，再修复。

**接口：**
- 验证最终页面，不新增产品功能。

- [ ] **步骤 1：桌面首屏验收**

在 1280×720 或更大视口完整刷新，确认开场约 3 秒、姓名遮罩和压缩归位正常、幕布退出后页面可滚动、控制台无错误。

- [ ] **步骤 2：逐项验证跳过开场**

分别刷新后使用点击、滚轮、触摸模拟和键盘输入跳过，确认每次都立即到最终状态并恢复滚动。

- [ ] **步骤 3：验证滚动动效和项目素材**

从顶部滚动到底部，确认 `PROFILE`、`EXPERIENCE`、`MANUFACTURING PRACTICE`、`SELECTED WORK`、`CAPABILITIES`、`CONTACT` 先于内容进入；6 张卡片包含 7 张正确截图；只有 zsone 和 ZS8 显示“测试完善中”。

- [ ] **步骤 4：移动端验收**

在 390×844 视口检查导航、首屏、所有模块和项目卡片，无横向溢出、文字裁切、图片错位或内容重叠。确认 ZSAI 移动截图不显示内网 IP。

- [ ] **步骤 5：减弱动效和快速滚动验收**

启用 `prefers-reduced-motion: reduce` 后刷新，确认所有内容立即可见、无开场、无图片视差。恢复默认后快速滚动页面，确认没有标题或卡片永久隐藏。

- [ ] **步骤 6：最终回归**

运行：

```powershell
npm run lint
npm test
npm run build
git diff --check
git status --short
```

最终汇报必须分别列出：已修改内容、已通过验证、未验证项、剩余风险；不得把静态检查描述成生产部署验收。

本计划不包含提交步骤。只有用户在当前对话明确授权后，才可以执行 `git add` 或 `git commit`。
