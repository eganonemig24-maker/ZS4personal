// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

vi.mock("./motion", () => ({
  installPortfolioMotion: () => () => {},
}));

vi.mock("./BlueprintCanvas", () => ({
  default: () => null,
}));

afterEach(cleanup);

describe("portfolio page", () => {
  it("presents process engineering before digital development", () => {
    render(<App motionEnabled={false} />);

    expect(screen.getByRole("heading", { level: 1, name: "张升" })).toBeTruthy();
    const primaryRole = screen.getByText("机加工工艺工程师");
    const digitalDirection = screen.getByText("职业方向聚焦 MES、制造信息化、智能工厂及工业软件落地。");

    expect(primaryRole).toBeTruthy();
    expect(primaryRole.compareDocumentPosition(digitalDirection) & Node.DOCUMENT_POSITION_FOLLOWING)
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(screen.getByText("新华智驱科技股份有限公司")).toBeTruthy();
  });

  it("renders experience and manufacturing-practice sections", () => {
    render(<App motionEnabled={false} />);

    expect(screen.getByRole("heading", { name: "工作经历" })).toBeTruthy();
    const practiceTitle = screen.getByRole("heading", { name: "新热控产品工艺与质量改善" });
    expect(screen.getByText("两件机壳及两个泵盖产品")).toBeTruthy();
    const practice = practiceTitle.closest("article");
    const stages = within(practice).getAllByRole("heading", { level: 4 });
    expect(stages.map((stage) => stage.textContent)).toEqual(["问题", "分析变量", "改善协同"]);
    expect(within(practice).getByText("尺寸超差")).toBeTruthy();
    expect(within(practice).getByText("刀具磨损与刀补参数")).toBeTruthy();
    expect(within(practice).getByText("生产质量验证")).toBeTruthy();
  });

  it("renders six projects with seven accessible screenshots", () => {
    render(<App motionEnabled={false} />);

    const region = screen.getByRole("region", { name: "精选项目" });
    expect(within(region).getByText("SELECTED WORK")).toBeTruthy();
    expect(within(region).getAllByRole("article")).toHaveLength(6);
    expect(within(region).getAllByRole("img")).toHaveLength(7);
    expect(within(region).getAllByText("测试完善中")).toHaveLength(2);
  });

  it("renders the opening curtain outside the isolated hero stacking context", () => {
    const { container } = render(<App />);
    const curtain = container.querySelector(".opening-curtain");
    const hero = container.querySelector(".hero");

    expect(curtain).toBeTruthy();
    expect(hero).toBeTruthy();
    expect(hero.contains(curtain)).toBe(false);
  });

  it("declares the contact title before its staggered content", () => {
    const { container } = render(<App motionEnabled={false} />);
    const contact = container.querySelector("#contact");
    const title = contact.querySelector('[data-motion="section-title"]');
    const content = contact.querySelector('[data-motion="stagger"]');

    expect(title).toBeTruthy();
    expect(content).toBeTruthy();
    expect(title?.textContent).toContain("SHEET 06 / CONTACT");
    expect(title?.compareDocumentPosition(content) & Node.DOCUMENT_POSITION_FOLLOWING)
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("renders every screenshot at its real dimensions with a visible media label", () => {
    render(<App motionEnabled={false} />);

    const region = screen.getByRole("region", { name: "精选项目" });
    const expectedMedia = [
      ["ZSAI 工厂废品智能管理系统 PC 数据看板", "PC 数据看板", 1862, 905],
      ["ZSAI 工厂废品智能管理系统横屏平板废品上报", "横屏平板上报", 2360, 1536],
      ["工装刀具设备管理系统资产管理页面", "资产管理页面", 1846, 901],
      ["生产追溯 MES 系统生产现场管理页面", "生产现场页面", 1840, 897],
      ["图纸文档共享防泄密系统文档库页面", "文档库页面", 1831, 907],
      ["U8 智能物料采集系统单据识别页面", "单据识别页面", 1801, 888],
      ["图纸 OCR 全尺寸检测系统图纸识别页面", "图纸识别页面", 1831, 902],
    ];

    expectedMedia.forEach(([alt, label, width, height]) => {
      const screenshot = within(region).getByRole("img", { name: alt });
      const mediaFrame = screenshot.closest("figure");

      expect(screenshot.getAttribute("loading")).toBe("lazy");
      expect(screenshot.getAttribute("decoding")).toBe("async");
      expect(screenshot.getAttribute("width")).toBe(String(width));
      expect(screenshot.getAttribute("height")).toBe(String(height));
      expect(mediaFrame.style.aspectRatio).toBe(`${width} / ${height}`);
      expect(within(mediaFrame).getByText(label)).toBeTruthy();
      expect(within(mediaFrame).getByText(`${width} × ${height}`)).toBeTruthy();
    });
  });
});
