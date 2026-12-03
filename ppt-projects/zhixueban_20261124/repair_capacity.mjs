import fs from "node:fs/promises";
import path from "node:path";

const root = "D:/education-agent/ppt-projects/zhixueban_20261124/authoring-svg-flat";
const repairs = {
  "slide_01.svg": [
    ["机器学习课程学习诊断与个性化干预智能体", "机器学习诊断智能体"],
    ["智慧教育智能体参赛作品 | 2026", "教育智能体 | 2026"],
  ],
  "slide_02.svg": [["作品信息与参赛类别", "作品"]],
  "slide_03.svg": [
    ["应用说明目录", "目录"],
    ["01 课程场景", "课程"],
    ["02 应用设计", "应用"],
    ["03 系统能力", "系统"],
    ["04 测试与提交", "提交"],
  ],
  "slide_04.svg": [["高校机器学习课程应用场景", "场景"]],
  "slide_06.svg": [["应用对象、使用时机与教学闭环", "对象与闭环"]],
  "slide_07.svg": [["智能体应用说明", "智能"]],
  "slide_08.svg": [["教师、学生、作业与班级四类场景", "四类应用场景"]],
  "slide_09.svg": [
    ["智能体工作流与系统架构", "工作流与架构"],
    ["教育意图与安全路由", "安全路由"],
    ["课程资料 + 知识图谱", "资料+图谱"],
    ["错因 · 缺漏点 · 建议", "错因+建议"],
  ],
  "slide_10.svg": [["功能与特色", "特色"]],
  "slide_11.svg": [["教师端、学生端核心功能", "双端核心功能"]],
  "slide_12.svg": [["课程资料、知识图谱与学习诊断", "资料、图谱与诊断"]],
  "slide_13.svg": [
    ["HttpOnly Cookie + RBAC", "RBAC 权限"],
    ["教师确认后成绩生效", "教师确认"],
  ],
  "slide_15_metrics.svg": [
    ["测试数据、预期结果与后续评估指标", "数据与评估指标"],
    ["回答依据可追溯、教师可复核", "教师可复核"],
  ],
  "slide_16.svg": [["应用入口、测试账号、代码附件见提交清单", "提交清单见附件"]],
};

for (const [file, pairs] of Object.entries(repairs)) {
  const filePath = path.join(root, file);
  let svg = await fs.readFile(filePath, "utf8");
  for (const [from, to] of pairs) {
    if (!svg.includes(from)) throw new Error(`${file}: missing ${from}`);
    svg = svg.replace(from, to);
  }
  if (["slide_04.svg", "slide_07.svg", "slide_10.svg"].includes(file)) {
    svg = svg.replace(/(<text\b[^>]*font-size=")128("[^>]*>)(场景|智能|特色)(<\/text>)/, "$164$2$3$4");
  }
  await fs.writeFile(filePath, svg, "utf8");
}

console.log("Repaired title capacity.");
