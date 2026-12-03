import fs from "node:fs/promises";
import path from "node:path";

const root = "D:/education-agent/ppt-projects/zhixueban_20261124";
const slidesDir = path.join(root, "authoring-svg-flat");

const copySource = path.join(slidesDir, "slide_13.svg");
const metricsSlide = path.join(slidesDir, "slide_15_metrics.svg");
await fs.copyFile(copySource, metricsSlide);

const content = {
  "slide_01.svg": [
    "知学伴",
    "机器学习课程学习诊断与个性化干预智能体",
    "智慧教育智能体参赛作品 | 2026",
  ],
  "slide_02.svg": [
    "作品信息与参赛类别",
    "作品名称：知学伴\n参赛类别：智慧教育智能体\n适用场景：高校机器学习课程\n交付形态：本地全栈 Web 原型",
  ],
  "slide_03.svg": [
    "应用说明目录",
    "01 课程场景",
    "02 应用设计",
    "03 系统能力",
    "04 测试与提交",
  ],
  "slide_04.svg": ["01", "高校机器学习课程应用场景"],
  "slide_05.svg": [
    "教学痛点与建设目标",
    "教学痛点",
    "重复备课与批改",
    "反馈滞后",
    "薄弱点难追踪",
    "资源割裂",
    "资料、作业、记录未联动",
    "建设目标",
    "找准薄弱点",
    "给出可解释错因",
    "生成分层练习",
    "教师掌握班级差异",
    "形成诊断—干预闭环",
  ],
  "slide_06.svg": [
    "应用对象、使用时机与教学闭环",
    "学生",
    "教师",
    "课前",
    "前测与预习",
    "课中",
    "问答与练习",
    "课后",
    "作业与诊断",
    "诊断",
    "学习 · 练习 · 反馈 · 追踪",
  ],
  "slide_07.svg": ["02", "智能体应用说明"],
  "slide_08.svg": [
    "教师、学生、作业与班级四类场景",
    "教师",
    "资料入库 · 图谱生成 · 教学设计",
    "学生",
    "前测诊断 · 课程问答 · 分层练习",
    "作业",
    "提交 · AI 建议分 · 教师确认",
    "班级",
    "学情看板 · 分层干预 · 过程追踪",
  ],
  "slide_09.svg": [
    "智能体工作流与系统架构",
    "学生输入",
    "前测 / 问答 / 作业",
    "教育意图与安全路由",
    "混合检索",
    "课程资料 + 知识图谱",
    "结构化诊断",
    "错因 · 缺漏点 · 建议",
    "学习事件与掌握度",
    "教师学情看板",
    "个性化干预",
  ],
  "slide_10.svg": ["03", "功能与特色"],
  "slide_11.svg": [
    "教师端、学生端核心功能",
    "教师端",
    "课程资料管理",
    "知识图谱生成",
    "作业发布与确认式批改",
    "班级学情看板",
    "学生端",
    "前测与学习诊断",
    "课程资料问答",
    "个性化练习",
    "作业提交与反馈",
  ],
  "slide_12.svg": [
    "课程资料、知识图谱与学习诊断",
    "课程资料",
    "导入",
    "解析",
    "分块",
    "检索",
    "知识图谱",
    "章节",
    "知识点",
    "关系",
    "学习诊断",
    "错因",
    "掌握度",
    "学习路径",
    "411 个节点",
    "754 条关系",
    "基于学习证据更新",
  ],
  "slide_13.svg": [
    "可信控制与工程保障",
    "身份与权限",
    "AI 可控与可解释",
    "资料与任务可靠",
    "HttpOnly Cookie + RBAC",
    "引用校验 + 结构化输出",
    "6MB 分块 + 后台任务",
    "admin / teacher / student",
    "教师确认后成绩生效",
    "可恢复进度与格式校验",
    "审计日志",
    "学习证据链",
    "健康检查与备份",
  ],
  "slide_15.svg": [
    "测试与应用成效",
    "已验证能力",
    "检查入口：npm run check",
    "覆盖：健康检查、登录、越权、上传",
    "知识图谱：411 节点 / 754 关系",
    "部署基线：备份、审计、就绪检查",
    "后续评估",
    "学习诊断命中率",
    "知识点掌握度提升",
    "作业反馈时效",
    "教师备课与批改用时",
    "班级分层干预覆盖率",
  ],
  "slide_15_metrics.svg": [
    "测试数据、预期结果与后续评估指标",
    "数据基础",
    "预期结果",
    "后续指标",
    "8 份课程资料样例",
    "课程资料可检索、知识结构可呈现",
    "学习诊断命中率",
    "411 节点 / 754 关系",
    "回答依据可追溯、教师可复核",
    "知识点掌握度提升",
    "3 类用户角色",
    "干预建议有据可依",
    "教师工时变化",
  ],
  "slide_16.svg": [
    "感谢观看",
    "知学伴 | 机器学习课程学习诊断与个性化干预智能体",
    "应用入口、测试账号、代码附件见提交清单",
  ],
};

function xmlEscape(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function getAttr(attrs, name) {
  return attrs.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1] ?? "0";
}

function buildText(attrs, value) {
  const lines = value.split("\n");
  if (lines.length === 1) return xmlEscape(lines[0]);
  const x = getAttr(attrs, "x");
  const fontSize = Number(getAttr(attrs, "font-size"));
  const dy = Number.isFinite(fontSize) ? Math.round(fontSize * 1.28 * 10) / 10 : 32;
  return lines
    .map((line, index) =>
      index === 0
        ? `<tspan>${xmlEscape(line)}</tspan>`
        : `<tspan x="${x}" dy="${dy}">${xmlEscape(line)}</tspan>`,
    )
    .join("");
}

async function replaceTextFrames(file, values) {
  const filePath = path.join(slidesDir, file);
  const source = await fs.readFile(filePath, "utf8");
  let index = 0;
  const rewritten = source.replace(/<text\\b([^>]*)>[\\s\\S]*?<\\/text>/g, (match, attrs) => {
    if (index >= values.length) return match;
    const result = `<text${attrs}>${buildText(attrs, values[index])}</text>`;
    index += 1;
    return result;
  });
  if (index !== values.length) {
    throw new Error(`${file}: expected ${values.length} text frames, found ${index}`);
  }
  await fs.writeFile(filePath, rewritten, "utf8");
}

for (const [file, values] of Object.entries(content)) {
  await replaceTextFrames(file, values);
}

const pagePlan = {
  schema: "ppt-master.roundtrip-page-plan.v1",
  pages: [
    { source_slide: 1 },
    { source_slide: 2 },
    { source_slide: 3 },
    { source_slide: 4 },
    { source_slide: 5 },
    { source_slide: 6 },
    { source_slide: 7 },
    { source_slide: 8 },
    { source_slide: 9 },
    { source_slide: 10 },
    { source_slide: 11 },
    { source_slide: 12 },
    { source_slide: 13 },
    { source_slide: 15 },
    { source_slide: 13, svg: "slide_15_metrics.svg" },
    { source_slide: 16 },
  ],
};
await fs.writeFile(path.join(root, "page_plan.json"), `${JSON.stringify(pagePlan, null, 2)}\n`, "utf8");
console.log("Updated content and page_plan.json");
