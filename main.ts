import { readdirSync, readFileSync, writeFileSync } from "fs";
const file = readdirSync("/input")[0];
const buf = readFileSync("/input/" + file);
const lines: Buffer[] = [];
let start = 0;
for (let i = 0; i < buf.length; i++) {
  if (buf[i] === 10) {
    lines.push(buf.subarray(start, i));
    start = i + 1;
  }
}
if (start < buf.length) lines.push(buf.subarray(start));
lines.reverse();
const parts: Buffer[] = [];
for (const line of lines) {
  parts.push(line, Buffer.from("\n"));
}
writeFileSync("/output/" + file.replace(/\.in$/, ".out"), Buffer.concat(parts));
