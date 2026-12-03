import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const root = "D:/education-agent/ppt-projects/zhixueban_20261124";
const input = path.join(root, "exports", "zhixueban_20261124_20261124_231924.pptx");
const output = path.join(root, "validation", "rendered_final");
await fs.mkdir(output, { recursive: true });
const presentation = await PresentationFile.importPptx(await FileBlob.load(input));

for (const [index, slide] of presentation.slides.items.entries()) {
  const blob = await presentation.export({ slide, format: "png", scale: 1 });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  await fs.writeFile(path.join(output, `slide-${String(index + 1).padStart(2, "0")}.png`), bytes);
}

console.log(`Rendered ${presentation.slides.items.length} slides to ${output}`);
