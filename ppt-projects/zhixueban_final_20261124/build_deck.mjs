import fs from "node:fs/promises";
import path from "node:path";

const root = "D:/education-agent/ppt-projects/zhixueban_final_20261124";
const slidesDir = path.join(root, "authoring-svg-flat");
const W = 960;
const H = 540;
const C = {
  navy: "#112F70",
  blue: "#4F81BD",
  cyan: "#4BACC6",
  green: "#9BBB59",
  orange: "#F79646",
  red: "#C0504D",
  purple: "#8064A2",
  ink: "#1F2D3D",
  muted: "#5C6B7A",
  line: "#D9E3EF",
  pale: "#F4F8FC",
  white: "#FFFFFF",
};

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function text(x, y, value, size = 16, fill = C.ink, weight = "normal", anchor = "start") {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${esc(value)}</text>`;
}

function lines(x, y, values, size = 16, fill = C.muted, leading = 25, weight = "normal", anchor = "start") {
  return values.map((value, index) => text(x, y + index * leading, value, size, fill, weight, anchor)).join("");
}

function group(id, bounds, content) {
  return `<g id="${id}" data-pptx-bounds="${bounds}">${content}</g>`;
}

function rect(x, y, w, h, fill, rx = 0, stroke = "none", strokeWidth = 1) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
}

function circle(cx, cy, r, fill, stroke = "none", strokeWidth = 1) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
}

function arrow(x1, y1, x2, y2, color = C.blue) {
  const head = 9;
  return `<line x1="${x1}" y1="${y1}" x2="${x2 - head}" y2="${y2}" stroke="${color}" stroke-width="2"/>` +
    `<polygon points="${x2},${y2} ${x2 - head},${y2 - 5} ${x2 - head},${y2 + 5}" fill="${color}"/>`;
}

function frame(title, section, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="微软雅黑, Microsoft YaHei, sans-serif" data-pptx-page-role="content">` +
    `<rect id="background" data-pptx-role="background" x="0" y="0" width="${W}" height="${H}" fill="${C.white}"/>` +
    `<rect id="top-band" data-pptx-role="decoration" x="0" y="0" width="${W}" height="76" fill="${C.white}"/>` +
    `<rect id="accent-left" data-pptx-role="decoration" x="0" y="20" width="10" height="38" fill="${C.navy}"/>` +
    `<rect id="accent-middle" data-pptx-role="decoration" x="13" y="20" width="7" height="38" fill="${C.blue}"/>` +
    `<rect id="header-line" data-pptx-role="decoration" x="0" y="75" width="${W}" height="2" fill="${C.line}"/>` +
    group("header", "28 12 900 55", text(34, 47, title, 25, C.navy, "bold") + text(928, 43, section, 13, C.blue, "bold", "end")) +
    `<rect id="footer-rule" data-pptx-role="decoration" x="30" y="510" width="900" height="1" fill="${C.line}"/>` +
    group("footer", "30 514 900 18", text(30, 528, "知学伴｜机器学习课程学习诊断与个性化干预智能体", 11, C.muted) + text(930, 528, "智慧教育智能体参赛作品", 11, C.muted, "normal", "end")) +
    body + `</svg>`;
}

function labelBox(id, x, y, w, h, index, title, detail, color = C.blue) {
  return group(id, `${x} ${y} ${w} ${h}`,
    rect(x, y, w, h, C.white, 8, C.line, 1) +
    circle(x + 31, y + 31, 18, color) + text(x + 31, y + 37, index, 15, C.white, "bold", "middle") +
    text(x + 62, y + 30, title, 17, C.ink, "bold") +
    lines(x + 62, y + 54, detail, 13, C.muted, 19));
}

function metric(id, x, y, w, value, label, color) {
  return group(id, `${x} ${y} ${w} 112`,
    rect(x, y, w, 112, C.white, 8, C.line, 1) +
    text(x + 28, y + 55, value, 31, color, "bold") +
    text(x + 28, y + 84, label, 14, C.ink, "bold") +
    `<path d="M ${x} ${y} H ${x + 7} V ${y + 112} H ${x} Z" fill="${color}"/>`);
}

function card(id, x, y, w, h, tag, title, detail, color = C.blue) {
  return group(id, `${x} ${y} ${w} ${h}`,
    rect(x, y, w, h, C.white, 8, C.line, 1) +
    rect(x, y, w, 7, color, 7) +
    text(x + 22, y + 38, tag, 12, color, "bold") +
    text(x + 22, y + 67, title, 18, C.ink, "bold") +
    lines(x + 22, y + 94, detail, 13, C.muted, 19));
}

const slides = {};

slides[1] = `<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="微软雅黑, Microsoft YaHei, sans-serif" data-pptx-page-role="cover">` +
  `<rect id="background" data-pptx-role="background" x="0" y="0" width="${W}" height="${H}" fill="${C.navy}"/>` +
  `<polygon id="cover-plane-1" data-pptx-role="decoration" points="0,430 320,540 0,540" fill="${C.blue}"/>` +
  `<polygon id="cover-plane-2" data-pptx-role="decoration" points="720,0 960,0 960,265" fill="${C.cyan}"/>` +
  `<polygon id="cover-plane-3" data-pptx-role="decoration" points="787,0 960,0 960,174" fill="${C.blue}"/>` +
  group("cover-kicker", "116 118 500 35", text(118, 143, "智慧教育智能体参赛作品", 18, "#D9E9FA", "bold")) +
  group("cover-title", "112 166 660 126", text(116, 213, "知学伴", 47, C.white, "bold") + text(116, 268, "机器学习课程学习诊断与个性化干预智能体", 28, C.white, "bold")) +
  group("cover-rule", "116 305 520 4", rect(116, 309, 500, 3, C.cyan)) +
  group("cover-meta", "116 342 500 72", lines(116, 367, ["面向高校机器学习课程", "诊断、练习、反馈与教师干预闭环"], 17, "#D9E9FA", 29)) +
  group("cover-footer", "116 464 670 24", text(116, 484, "第三届全球数智教育创新大赛｜赛组四｜2026", 14, C.white) + text(780, 484, "EDU AGENT", 13, "#D9E9FA", "bold", "end")) +
  `</svg>`;

slides[2] = frame("作品信息与参赛类别", "01 / 作品概览",
  group("intro", "46 112 360 320", text(52, 132, "项目定位", 14, C.blue, "bold") + text(52, 174, "让机器学习课程的学习困难", 27, C.ink, "bold") + text(52, 211, "可诊断、可干预、可追踪", 27, C.ink, "bold") + lines(52, 260, ["以学习证据连接学生、教师与课程资源", "以结构化结果支持分层教学决策"], 15, C.muted, 28) + `<path d="M 52 346 H 342 V 400 H 52 Z" fill="${C.pale}"/>` + text(70, 379, "本地全栈 Web 原型", 17, C.navy, "bold")) +
  labelBox("info-name", 456, 112, 430, 75, "01", "作品名称", ["知学伴"], C.navy) +
  labelBox("info-track", 456, 205, 430, 75, "02", "参赛类别", ["第三届全球数智教育创新大赛｜赛组四"], C.blue) +
  labelBox("info-course", 456, 298, 430, 75, "03", "服务场景", ["高校人工智能、计算机相关专业机器学习课程"], C.cyan) +
  labelBox("info-form", 456, 391, 430, 75, "04", "交付形态", ["课程学习诊断与个性化干预智能体"], C.green));

slides[3] = frame("应用说明目录", "02 / 结构总览",
  group("agenda-line", "72 165 816 132", `<line x1="126" y1="228" x2="834" y2="228" stroke="${C.line}" stroke-width="3"/>` +
    [
      ["01", "课程场景", C.navy], ["02", "应用设计", C.blue], ["03", "系统能力", C.cyan], ["04", "测试与提交", C.green],
    ].map(([n, titleValue, color], i) => {
      const x = 126 + i * 236;
      return circle(x, 228, 30, color) + text(x, 235, n, 15, C.white, "bold", "middle") + text(x, 286, titleValue, 17, C.ink, "bold", "middle");
    }).join("")) +
  group("agenda-note", "180 355 600 55", rect(180, 355, 600, 54, C.pale, 7) + text(480, 388, "以“学习诊断驱动教学干预”为主线展开", 17, C.navy, "bold", "middle")));

slides[4] = frame("高校机器学习课程应用场景", "03 / 课程场景",
  group("scenario-lead", "52 106 850 52", text(52, 130, "聚焦“概念理解、代码实践、作业反馈”易断裂的学习过程", 20, C.ink, "bold")) +
  card("scenario-before", 52, 181, 252, 208, "课前", "前测与预习", ["学习路径定位", "知识点自测", "薄弱点识别"], C.navy) +
  card("scenario-during", 354, 181, 252, 208, "课中", "问答与练习", ["教材与图谱检索", "分步讲解", "针对性练习"], C.blue) +
  card("scenario-after", 656, 181, 252, 208, "课后", "作业与复盘", ["作业提交", "错因分析", "学习画像更新"], C.cyan) +
  group("scenario-strip", "52 423 856 38", rect(52, 423, 856, 38, C.pale, 6) + text(480, 448, "教师据此查看班级差异，并发布分层干预任务", 16, C.navy, "bold", "middle")));

slides[5] = frame("教学痛点与建设目标", "04 / 应用设计",
  group("pain-title", "52 105 385 34", text(52, 129, "教学痛点", 18, C.red, "bold")) +
  group("goal-title", "540 105 370 34", text(540, 129, "建设目标", 18, C.green, "bold")) +
  labelBox("pain-1", 52, 155, 365, 73, "01", "资源割裂", ["资料、作业与过程记录未形成关联"], C.red) +
  labelBox("pain-2", 52, 246, 365, 73, "02", "反馈滞后", ["学生错误难以在学习当下得到纠正"], C.red) +
  labelBox("pain-3", 52, 337, 365, 73, "03", "差异难见", ["教师难以快速定位班级与个人薄弱点"], C.red) +
  group("bridge", "440 195 76 160", arrow(442, 230, 510, 230, C.blue) + arrow(442, 280, 510, 280, C.blue) + arrow(442, 330, 510, 330, C.blue)) +
  labelBox("goal-1", 540, 155, 365, 73, "01", "诊断可解释", ["输出错因、缺漏点与学习建议"], C.green) +
  labelBox("goal-2", 540, 246, 365, 73, "02", "练习个性化", ["按掌握度生成适配的学习任务"], C.green) +
  labelBox("goal-3", 540, 337, 365, 73, "03", "干预可追踪", ["以学习证据支持教师分层决策"], C.green));

slides[6] = frame("应用对象、使用时机与教学闭环", "05 / 应用设计",
  group("user-teacher", "70 116 235 72", rect(70, 116, 235, 72, C.pale, 7) + text(95, 146, "教师", 18, C.navy, "bold") + text(95, 171, "设计任务、查看学情、发布干预", 13, C.muted)) +
  group("user-student", "655 116 235 72", rect(655, 116, 235, 72, C.pale, 7) + text(680, 146, "学生", 18, C.navy, "bold") + text(680, 171, "前测学习、练习作业、查看反馈", 13, C.muted)) +
  group("cycle", "105 235 750 130", [
    ["前测", "诊断", C.navy], ["学习", "检索", C.blue], ["练习", "作答", C.cyan], ["反馈", "纠错", C.green], ["干预", "追踪", C.purple],
  ].map(([top, bottom, color], i) => {
    const x = 135 + i * 165;
    const unit = circle(x, 285, 43, color) + text(x, 280, top, 16, C.white, "bold", "middle") + text(x, 304, bottom, 12, C.white, "normal", "middle");
    const connector = i < 4 ? arrow(x + 48, 285, x + 112, 285, C.blue) : "";
    return unit + connector;
  }).join("")) +
  group("cycle-note", "190 405 580 45", rect(190, 405, 580, 45, C.pale, 6) + text(480, 434, "课前、课中、课后持续记录学习证据", 16, C.navy, "bold", "middle")));

slides[7] = frame("智能体应用说明", "06 / 智能体能力",
  group("agent-core", "370 175 220 160", circle(480, 255, 80, C.navy) + text(480, 245, "学习诊断", 23, C.white, "bold", "middle") + text(480, 275, "智能体", 23, C.white, "bold", "middle")) +
  card("agent-input", 58, 164, 250, 180, "输入", "学习证据", ["前测作答", "课程问答", "作业内容"], C.blue) +
  card("agent-reason", 652, 164, 250, 180, "推理", "课程上下文", ["课程资料", "知识图谱", "学习记录"], C.cyan) +
  group("agent-output", "235 386 490 64", rect(235, 386, 490, 64, C.pale, 7) + text(480, 414, "输出：错因解释、个性化练习、教师可用学情线索", 16, C.navy, "bold", "middle") + text(480, 438, "全过程保留结构化学习证据", 13, C.muted, "normal", "middle")) +
  group("agent-links", "305 196 350 170", arrow(309, 254, 380, 254, C.blue) + arrow(580, 254, 648, 254, C.cyan) + `<line x1="480" y1="337" x2="480" y2="380" stroke="${C.green}" stroke-width="2"/>` + `<polygon points="480,386 475,377 485,377" fill="${C.green}"/>`));

slides[8] = frame("教师、学生、作业与班级四类场景", "07 / 场景覆盖",
  card("scene-teacher", 52, 118, 395, 142, "教师", "教学资源与任务", ["课程资料入库、图谱生成、教学任务组织"], C.navy) +
  card("scene-student", 513, 118, 395, 142, "学生", "学习诊断与练习", ["前测问答、个性化练习、学习路径反馈"], C.blue) +
  card("scene-homework", 52, 300, 395, 142, "作业", "确认式批改", ["AI 生成建议分与错因，教师确认后生效"], C.cyan) +
  card("scene-class", 513, 300, 395, 142, "班级", "学情分析与干预", ["班级看板、个人画像、分层干预任务"], C.green));

slides[9] = frame("智能体工作流与系统架构", "08 / 系统架构",
  group("arch-input", "48 150 150 225", rect(48, 150, 150, 225, C.pale, 8, C.line, 1) + text(123, 183, "学习入口", 18, C.navy, "bold", "middle") + lines(123, 224, ["前测", "问答", "作业", "学习路径"], 15, C.ink, 32, "normal", "middle")) +
  group("arch-gateway", "253 150 170 225", rect(253, 150, 170, 225, C.white, 8, C.blue, 2) + text(338, 184, "教育意图", 18, C.navy, "bold", "middle") + text(338, 209, "与安全路由", 18, C.navy, "bold", "middle") + rect(280, 242, 116, 40, C.pale, 5) + text(338, 268, "会话与权限", 14, C.ink, "bold", "middle") + rect(280, 302, 116, 40, C.pale, 5) + text(338, 328, "任务编排", 14, C.ink, "bold", "middle")) +
  group("arch-engine", "478 118 200 290", rect(478, 118, 200, 290, C.navy, 8) + text(578, 158, "智能体引擎", 20, C.white, "bold", "middle") + rect(502, 184, 152, 45, "#274B87", 5) + text(578, 212, "混合检索", 15, C.white, "bold", "middle") + rect(502, 245, 152, 45, "#274B87", 5) + text(578, 273, "结构化诊断", 15, C.white, "bold", "middle") + rect(502, 306, 152, 45, "#274B87", 5) + text(578, 334, "引用校验", 15, C.white, "bold", "middle") + text(578, 384, "课程资料｜图谱｜学习证据", 12, "#D9E9FA", "normal", "middle")) +
  group("arch-data", "732 150 180 225", rect(732, 150, 180, 225, C.pale, 8, C.line, 1) + text(822, 184, "学习数据层", 18, C.navy, "bold", "middle") + lines(822, 226, ["学习事件", "掌握度", "诊断结果", "班级学情"], 15, C.ink, 32, "normal", "middle")) +
  group("arch-links", "198 215 535 94", arrow(202, 260, 248, 260, C.blue) + arrow(427, 260, 473, 260, C.blue) + arrow(682, 260, 727, 260, C.blue)));

slides[10] = frame("功能与特色", "09 / 系统能力",
  group("feature-lead", "52 108 840 46", text(52, 136, "以“教学闭环”组织能力，而非单一对话功能堆叠", 21, C.ink, "bold")) +
  card("feature-1", 52, 182, 200, 205, "01", "课程可依", ["资料入库", "知识图谱", "引用校验"], C.navy) +
  card("feature-2", 276, 182, 200, 205, "02", "诊断可解释", ["错因定位", "缺漏点", "学习建议"], C.blue) +
  card("feature-3", 500, 182, 200, 205, "03", "干预可执行", ["个性化练习", "学习路径", "分层任务"], C.cyan) +
  card("feature-4", 724, 182, 184, 205, "04", "结果可追踪", ["掌握度", "学习事件", "班级学情"], C.green));

slides[11] = frame("教师端、学生端核心功能", "10 / 角色功能",
  group("teacher-panel", "52 125 385 292", rect(52, 125, 385, 292, C.pale, 8) + rect(52, 125, 385, 56, C.navy, 8) + text(76, 160, "教师端", 22, C.white, "bold") +
    lines(84, 221, ["课程资料与知识图谱管理", "班级与学生学习画像", "作业发布与确认式批改", "教学辅助与分层干预"], 16, C.ink, 45)) +
  group("student-panel", "523 125 385 292", rect(523, 125, 385, 292, C.pale, 8) + rect(523, 125, 385, 56, C.blue, 8) + text(547, 160, "学生端", 22, C.white, "bold") +
    lines(555, 221, ["前测与学习诊断", "课程资料与知识点问答", "个性化练习与学习路径", "作业提交与反馈查看"], 16, C.ink, 45)) +
  group("role-bridge", "440 225 80 77", arrow(441, 277, 519, 277, C.cyan) + text(480, 240, "教学闭环", 13, C.cyan, "bold", "middle")));

slides[12] = frame("课程资料、知识图谱与学习诊断特色", "11 / 课程知识",
  group("resource-flow", "52 160 560 160", [
    ["课程资料", "导入", C.navy], ["知识图谱", "组织", C.blue], ["学习诊断", "定位", C.cyan], ["个性化练习", "干预", C.green],
  ].map(([titleValue, sub, color], i) => {
    const x = 52 + i * 143;
    return rect(x, 190, 118, 78, C.white, 8, C.line, 1) + rect(x, 190, 118, 7, color, 7) + text(x + 59, 229, titleValue, 15, C.ink, "bold", "middle") + text(x + 59, 252, sub, 13, color, "bold", "middle") + (i < 3 ? arrow(x + 120, 229, x + 138, 229, C.blue) : "");
  }).join("")) +
  metric("graph-nodes", 676, 144, 205, "12", "学习路径节点已映射", C.navy) +
  metric("graph-links", 676, 282, 205, "18", "前置与关联关系已保留", C.cyan) +
  group("graph-note", "52 362 560 61", rect(52, 362, 560, 61, C.pale, 6) + text(72, 389, "已核验：12/12 个学习路径节点映射", 16, C.navy, "bold") + text(72, 412, "已核验：18/18 条原学习关系保留", 14, C.muted)));

slides[13] = frame("可信控制与工程保障", "12 / 可靠性",
  card("trust-auth", 52, 126, 200, 240, "身份与权限", "后端会话保护", ["HttpOnly Cookie", "RBAC 角色控制", "审计日志"], C.navy) +
  card("trust-ai", 276, 126, 200, 240, "AI 可控", "输出可复核", ["课程引用", "结构化输出", "教师确认成绩"], C.blue) +
  card("trust-task", 500, 126, 200, 240, "任务可靠", "过程可恢复", ["6MB 分块上传", "后台任务", "格式与状态校验"], C.cyan) +
  card("trust-ops", 724, 126, 184, 240, "工程保障", "运行可检查", ["健康检查", "就绪检查", "备份脚本"], C.green) +
  group("trust-caption", "160 412 640 36", text(480, 435, "适配本地演示与小范围内测场景的基础保障", 16, C.muted, "normal", "middle")));

slides[14] = frame("测试与应用成效", "13 / 已验证结果",
  metric("test-36", 52, 135, 248, "36 / 36", "功能验收项通过", C.navy) +
  metric("test-15", 356, 135, 248, "15 / 15", "存储测试通过", C.green) +
  metric("test-6", 660, 135, 248, "6", "AI 教学对话模式已覆盖", C.cyan) +
  group("test-scope", "52 303 856 116", rect(52, 303, 856, 116, C.pale, 8) + text(78, 337, "验收覆盖", 16, C.navy, "bold") +
    lines(78, 370, ["账号与权限、班级、AI 对话、知识图谱、学习路径、作业、分层干预、伦理档案", "隔离 SQLite 数据目录 + 本地 mock OpenAI-compatible 服务，不修改真实业务数据"], 15, C.ink, 27) +
    text(78, 404, "证据来源：2026-11-24 功能验收复测报告", 12, C.muted)));

slides[15] = frame("已验证数据、预期结果与后续评估指标", "14 / 成效评估",
  group("verified-head", "52 112 396 32", text(52, 135, "已验证数据", 18, C.navy, "bold")) +
  metric("verified-a", 52, 158, 180, "36 / 36", "功能验收", C.navy) +
  metric("verified-b", 252, 158, 180, "15 / 15", "存储测试", C.green) +
  group("expected-head", "524 112 384 32", text(524, 135, "后续教学评估", 18, C.blue, "bold")) +
  card("future-a", 524, 158, 184, 112, "指标 01", "诊断命中率", ["以人工标注案例核验"], C.blue) +
  card("future-b", 724, 158, 184, 112, "指标 02", "掌握度变化", ["以前后测与学习事件衡量"], C.cyan) +
  card("future-c", 524, 292, 184, 112, "指标 03", "反馈时效", ["记录作业到反馈的时间"], C.green) +
  card("future-d", 724, 292, 184, 112, "指标 04", "教师工时", ["比较备课与批改耗时"], C.purple) +
  group("metric-note", "52 437 856 37", rect(52, 437, 856, 37, C.pale, 6) + text(480, 461, "说明：右侧为待建立基线后的教学效果评估指标，不作为当前实测结论", 13, C.muted, "normal", "middle")));

slides[16] = frame("应用入口、测试账号与提交清单", "15 / 交付信息",
  card("entry", 52, 132, 258, 250, "应用入口", "本地启动", ["node server.js", "http://127.0.0.1:5107", "默认绑定本机地址"], C.navy) +
  card("accounts", 351, 132, 258, 250, "测试账号", "角色演示", ["教师：20260001 / 123456", "学生：20260002 / 123456", "管理员：20260000 / 123456"], C.blue) +
  card("files", 650, 132, 258, 250, "提交清单", "可核验材料", ["README.md 与部署说明", "功能复测报告", "项目源代码与演示数据"], C.cyan) +
  group("close", "134 418 692 41", rect(134, 418, 692, 41, C.pale, 6) + text(480, 445, "感谢评审｜知学伴：让学习困难更早被看见与回应", 16, C.navy, "bold", "middle")));

for (const [number, content] of Object.entries(slides)) {
  const name = `slide_${String(number).padStart(2, "0")}.svg`;
  await fs.writeFile(path.join(slidesDir, name), content, "utf8");
}

const pagePlan = {
  schema: "ppt-master.roundtrip-page-plan.v1",
  pages: Array.from({ length: 16 }, (_, index) => ({ source_slide: index + 1 })),
};
await fs.writeFile(path.join(root, "page_plan.json"), `${JSON.stringify(pagePlan, null, 2)}\n`, "utf8");
console.log("Wrote 16 redesigned slides and page plan.");
