import fs from "node:fs/promises";

const file = "D:/education-agent/ppt-projects/zhixueban_20261124/authoring-svg-flat/slide_01.svg";
let svg = await fs.readFile(file, "utf8");
svg = svg.replace(
  'font-size="24" fill="#FFFFFF" data-pptx-text-baseline="metrics-v1">机器学习诊断智能体</text>',
  'font-size="14" fill="#4874CB" data-pptx-text-baseline="metrics-v1">机器学习课程学习诊断与个性化干预智能体</text>',
);
if (!svg.includes("机器学习课程学习诊断与个性化干预智能体")) {
  throw new Error("Cover replacement failed");
}
await fs.writeFile(file, svg, "utf8");
console.log("Restored readable cover subtitle.");
