import zs7Image from "./assets/projects/zs7-document-vault.png";
import zsaiDashboardImage from "./assets/projects/zsai-dashboard.png";
import zsaiTabletImage from "./assets/projects/zsai-mobile.png";
import zssixImage from "./assets/projects/zssix-u8-collector.png";
import zsthreeImage from "./assets/projects/zsthree-asset-manager.png";
import zsoneImage from "./assets/projects/zsone-mes.png";
import zs8Image from "./assets/projects/zs8-drawing-ocr.png";

export const PROFILE = {
  name: "张升",
  nameEn: "ZHANG SHENG",
  primaryRole: "机加工工艺工程师",
  secondaryRole: "制造数字化实践者",
  company: "新华智驱科技股份有限公司",
  summary: "机械制造相关专业本科，现从事机加工工艺工作。独立开发 3 个核心制造管理系统，并参与多项 MES 与制造数字化项目。",
  direction: "职业方向聚焦 MES、制造信息化、智能工厂及工业软件落地。",
  edu: "西安工业大学 · 机械设计制造及其自动化（本科 2025 届）",
  phone: "15667235801",
  email: "zs15997@126.com",
  location: "陕西省咸阳市",
};

export const STATS = [
  { num: "1", sup: "年", label: "制造现场与数字化实践" },
  { num: "3", sup: "套", label: "核心制造管理系统独立开发" },
  { num: "6", sup: "项", label: "制造数字化项目经验" },
  { num: "4", sup: "类", label: "MES、工装、物料与质检场景" },
];

export const EXPERIENCE = [
  {
    id: "process",
    eyebrow: "PROCESS & SHOP FLOOR",
    title: "工艺与现场工作",
    items: [
      "机加工产品工艺分析与加工流程梳理",
      "尺寸超差、刀具异常、清洁度与打码质量问题处理",
      "协同生产、质量、设备与供应商推动改善闭环",
    ],
  },
  {
    id: "mes",
    eyebrow: "MES & DIGITALIZATION",
    title: "MES 与制造信息化",
    items: [
      "生产现场业务流程与系统需求梳理",
      "设备数据采集、物料信息、基础数据与生产数据核对",
      "数据看板、终端硬件、系统维护与用户反馈优化",
    ],
  },
];

export const MANUFACTURING_PRACTICE = {
  code: "CASE / PROCESS-01",
  title: "新热控产品工艺与质量改善",
  scope: "两件机壳及两个泵盖产品",
  stages: [
    {
      id: "problem",
      label: "PROBLEM",
      title: "问题",
      items: ["尺寸超差", "清洁度", "打码质量"],
    },
    {
      id: "variable",
      label: "VARIABLE",
      title: "分析变量",
      items: [
        "刀具磨损与刀补参数",
        "超声波清洗频率/时间/浓度",
        "打码设备/参数/供应商原因",
      ],
    },
    {
      id: "collaboration",
      label: "COLLABORATION",
      title: "改善协同",
      items: ["生产质量验证", "供应商与内部协同", "跟踪改善闭环"],
    },
  ],
};

export const PROJECTS = [
  {
    code: "ZSAI",
    dwg: "DWG No. ZS-2026-001",
    name: "工厂废品智能管理系统",
    en: "Scrap Intelligence Platform",
    desc: "废品上报、审核、核算全流程线上化，覆盖 PC 后台与横屏平板端；AI 模块辅助废品归因。",
    tags: ["Spring Boot", "MySQL", "Redis", "Vue 3", "平板端"],
    scene: "废品核算 · AI 归因",
    role: "独立开发",
    status: "已投入正常使用",
    media: [
      {
        src: zsaiDashboardImage,
        alt: "ZSAI 工厂废品智能管理系统 PC 数据看板",
        kind: "desktop",
        label: "PC 数据看板",
        width: 1862,
        height: 905,
      },
      {
        src: zsaiTabletImage,
        alt: "ZSAI 工厂废品智能管理系统横屏平板废品上报",
        kind: "tablet",
        label: "横屏平板上报",
        width: 2360,
        height: 1536,
      },
    ],
  },
  {
    code: "zsthree",
    dwg: "DWG No. ZS-2026-002",
    name: "工装刀具设备管理系统",
    en: "Tooling Lifecycle Manager",
    desc: "刀具、工装与设备全生命周期管理，覆盖台账、出入库、库存流水、维护保养与产品关联。",
    tags: ["Spring Boot", "Vue 3", "MySQL", "MyBatis-Plus", "Docker"],
    scene: "全生命周期 · RBAC 权限",
    role: "独立开发",
    status: "已投入正常使用",
    media: [
      {
        src: zsthreeImage,
        alt: "工装刀具设备管理系统资产管理页面",
        kind: "desktop",
        label: "资产管理页面",
        width: 1846,
        height: 901,
      },
    ],
  },
  {
    code: "ZSONE",
    dwg: "DWG No. ZS-2026-003",
    name: "生产追溯 MES 系统",
    en: "SmartTrace MES",
    desc: "面向机壳与蜗壳产线的扫码追溯、气密检测数据采集与生产现场状态监控。",
    tags: ["Vue 3", "Express", "SQLite", "Socket.IO", "TCP"],
    scene: "生产追溯 · 气密检测",
    role: "参与开发",
    status: "测试完善中",
    media: [
      {
        src: zsoneImage,
        alt: "生产追溯 MES 系统生产现场管理页面",
        kind: "desktop",
        label: "生产现场页面",
        width: 1840,
        height: 897,
      },
    ],
  },
  {
    code: "ZS7",
    dwg: "DWG No. ZS-2026-004",
    name: "图纸文档共享防泄密系统",
    en: "Secure Drawing Vault",
    desc: "图纸与工艺文档集中管理，提供在线预览、版本历史、分级权限与操作审计。",
    tags: ["Flask", "WebDAV", "MySQL", "LibreOffice", "Waitress"],
    scene: "文档权限 · 防泄密",
    role: "参与实施",
    status: "已投入正常使用",
    media: [
      {
        src: zs7Image,
        alt: "图纸文档共享防泄密系统文档库页面",
        kind: "desktop",
        label: "文档库页面",
        width: 1831,
        height: 907,
      },
    ],
  },
  {
    code: "ZSSIX",
    dwg: "DWG No. ZS-2026-005",
    name: "U8 智能物料采集系统",
    en: "U8 Material OCR Collector",
    desc: "纸质单据 OCR 与档案自动比对去重，生成用友 U8 ERP 存货档案，替代手工建档。",
    tags: ["Flask", "OCR", "AI", "Excel COM", "用友 U8"],
    scene: "ERP 建档自动化",
    role: "自主开发",
    status: "已投入正常使用",
    media: [
      {
        src: zssixImage,
        alt: "U8 智能物料采集系统单据识别页面",
        kind: "desktop",
        label: "单据识别页面",
        width: 1801,
        height: 888,
      },
    ],
  },
  {
    code: "ZS8",
    dwg: "DWG No. ZS-2026-006",
    name: "图纸 OCR 全尺寸检测系统",
    en: "Drawing OCR & FAI Report",
    desc: "机械图纸 OCR 识别尺寸与公差，支持人工复核、实测录入和全尺寸检测报告生成。",
    tags: ["FastAPI", "PaddleOCR", "Vue 3", "MySQL", "OpenCV"],
    scene: "FAI / IQC 质检",
    role: "参与开发",
    status: "测试完善中",
    media: [
      {
        src: zs8Image,
        alt: "图纸 OCR 全尺寸检测系统图纸识别页面",
        kind: "desktop",
        label: "图纸识别页面",
        width: 1831,
        height: 902,
      },
    ],
  },
];

export const CAPABILITIES = [
  { no: "CAP-01", title: "机加工工艺", items: ["工艺分析", "加工流程梳理"] },
  { no: "CAP-02", title: "现场质量改善", items: ["异常分析", "协同闭环"] },
  { no: "CAP-03", title: "MES 与制造信息化", items: ["需求梳理", "数据核对"] },
  { no: "CAP-04", title: "制造管理系统", items: ["流程线上化", "权限与台账"] },
  { no: "CAP-05", title: "交付与运维", items: ["现场部署", "用户反馈优化"] },
  { no: "CAP-06", title: "AI 工程化", items: ["OCR 应用", "辅助归因"] },
];

export const SKILL_GROUPS = [
  { id: "process", title: "工艺与现场", skills: ["工艺分析", "质量改善", "生产协同"] },
  { id: "mes", title: "MES 与数据", skills: ["MES", "设备采集", "数据看板"] },
  { id: "delivery", title: "系统交付", skills: ["Vue 3", "Spring Boot", "MySQL"] },
  { id: "ai", title: "AI 应用", skills: ["OCR", "模型协同", "流程自动化"] },
];

export const NAV_LINKS = [
  { href: "#experience", label: "经历" },
  { href: "#practice", label: "实践" },
  { href: "#projects", label: "项目" },
  { href: "#skills", label: "优势" },
];
