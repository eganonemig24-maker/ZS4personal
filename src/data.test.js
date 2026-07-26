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
    expect(MANUFACTURING_PRACTICE.stages).toEqual([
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
    ]);
  });

  it("maps six projects to seven real screenshots and accurate stages", () => {
    expect(PROJECTS).toHaveLength(6);
    expect(PROJECTS.flatMap((project) => project.media)).toHaveLength(7);
    expect(PROJECTS.filter((project) => project.status === "测试完善中").map((project) => project.code)).toEqual(["ZSONE", "ZS8"]);
    expect(PROJECTS.filter((project) => project.role.includes("独立") || project.role.includes("自主"))).toHaveLength(3);
    expect(PROJECTS.flatMap((project) => project.media).map(({ alt, kind, width, height }) => ({
      alt,
      kind,
      width,
      height,
    }))).toEqual([
      { alt: "ZSAI 工厂废品智能管理系统 PC 数据看板", kind: "desktop", width: 1862, height: 905 },
      { alt: "ZSAI 工厂废品智能管理系统横屏平板废品上报", kind: "tablet", width: 2360, height: 1536 },
      { alt: "工装刀具设备管理系统资产管理页面", kind: "desktop", width: 1846, height: 901 },
      { alt: "生产追溯 MES 系统生产现场管理页面", kind: "desktop", width: 1840, height: 897 },
      { alt: "图纸文档共享防泄密系统文档库页面", kind: "desktop", width: 1831, height: 907 },
      { alt: "U8 智能物料采集系统单据识别页面", kind: "desktop", width: 1801, height: 888 },
      { alt: "图纸 OCR 全尺寸检测系统图纸识别页面", kind: "desktop", width: 1831, height: 902 },
    ]);
  });

  it("keeps concise capability and skill groups", () => {
    expect(CAPABILITIES).toHaveLength(6);
    expect(SKILL_GROUPS.map((group) => group.id)).toEqual(["process", "mes", "delivery", "ai"]);
  });
});
