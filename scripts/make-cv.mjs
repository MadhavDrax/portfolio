import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outFile = resolve(here, "../public/assets/cv.pdf");

const GREEN = "0.2 0.65 0.32";
const INK = "0.09 0.09 0.09";
const GRAY = "0.42 0.42 0.42";

const blocks = [];

const escapePdf = (value) =>
  value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

const wrap = (text, width = 96) => {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (`${line} ${word}`.trim().length > width) {
      lines.push(line.trim());
      line = word;
    } else {
      line = `${line} ${word}`;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
};

let y = 782;

const text = (font, size, color, value, x = 72) => {
  blocks.push(
    `/${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${escapePdf(value)}) Tj`,
  );
};

const rule = (margin = 72) => {
  blocks.push(`q ${GREEN} rg ${margin} ${y} ${595 - margin * 2} 1.4 re f Q`);
};

const paragraph = (value, size = 9.5, width = 96) => {
  for (const line of wrap(value, width)) {
    text("F1", size, GRAY, line);
    y -= 12.5;
  }
};

const heading = (label) => {
  y -= 10;
  text("F2", 10, GREEN, label.toUpperCase());
  y -= 6;
  rule();
  y -= 16;
};

text("F2", 27, INK, "Madhav Ojha");
y -= 22;
text("F1", 12, GRAY, "Junior Software Developer | Flutter Developer");
y -= 16;
text(
  "F1",
  9,
  GRAY,
  "madhavkeshav123@gmail.com   |   +977 980 000 0000   |   Kathmandu, Nepal",
);
y -= 14;
rule();
y -= 22;

heading("Profile");
paragraph(
  "Software developer with hands-on experience building system applications and firmware for Android TV, AOSP and smart set-top box products. Comfortable across the stack with Flutter, Dart, Java, Spring Boot and cloud deployments on Azure and AWS.",
);
paragraph(
  "I care about clear system design, high-quality source code and intuitive user interfaces, and I enjoy turning product requirements into reliable software.",
);

heading("Skills");
paragraph(
  "Flutter, Dart, Java, Spring Boot, Firebase, MongoDB, MySQL, Azure, AWS, Android, AOSP, Git, GitHub, Figma.",
);

heading("Experience");
y -= 2;
text("F2", 11, INK, "Software Engineer (Onsite) — VNPT Technology");
y -= 14;
text("F1", 9, GRAY, "Aug 2022 - Present   |   Ha Noi, Viet Nam");
y -= 14;
paragraph(
  "Develop and maintain system services and applications for Android TV and AOSP consumer product lines.",
);
paragraph(
  "Integrate and customize firmware features for phone and smart set-top box products.",
);
paragraph(
  "Collaborate with cross-functional teams on feasibility assessment, solution design, development and testing.",
);

heading("Selected Projects");
const projects = [
  [
    "Movie Booking App — Flutter application for booking movie tickets using BLoC, REST API, Firebase Auth and SQLite.",
  ],
  [
    "Fruit Cutting Game — Flutter and Flame game with Clean Architecture, slicing mechanics and a GitHub Actions leaderboard.",
  ],
  [
    "Flutter Gemini Chat — Gemini AI chat bot built with Flutter and Google Gemini integration.",
  ],
  [
    "Tarot Card Fortune Telling — Flutter Web experience combining tarot readings with Gemini AI.",
  ],
];
for (const [line] of projects) {
  paragraph(line);
}

y -= 10;
text("F1", 8, GRAY, "References available upon request.");

const content = `BT\n${blocks.join("\n")}\nET`;

const objects = {
  1: "<< /Type /Catalog /Pages 2 0 R >>",
  2: "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  3: "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  4: "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  5: "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  6: `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
};

let pdf = "%PDF-1.4\n";
const offsets = {};
for (let index = 1; index <= 6; index += 1) {
  offsets[index] = Buffer.byteLength(pdf, "latin1");
  pdf += `${index} 0 obj\n${objects[index]}\nendobj\n`;
}

const xref = Buffer.byteLength(pdf, "latin1");
pdf += "xref\n0 7\n0000000000 65535 f \n";
for (let index = 1; index <= 6; index += 1) {
  pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, Buffer.from(pdf, "latin1"));
console.log(`Wrote ${outFile} (${Buffer.byteLength(pdf, "latin1")} bytes)`);
