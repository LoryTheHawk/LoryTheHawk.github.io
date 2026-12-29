// Checks that every text the page marks for translation has an Italian version, and vice versa.
// Run with: node check-i18n.js
const fs = require("fs");

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const js = fs.readFileSync(__dirname + "/script.js", "utf8");

const used = new Set([...html.matchAll(/data-(?:i18n|i18n-label|fact)="([^"]+)"/g)].map((m) => m[1]));
const block = (name) => js.slice(js.indexOf(`const ${name} = {`), js.indexOf("};", js.indexOf(`const ${name} = {`)));
const italian = new Set([...block("IT").matchAll(/^\s*"([\w.]+)":/gm)].map((m) => m[1]));
const facts = new Set([...block("EN_FACTS").matchAll(/^\s*"([\w.]+)":/gm)].map((m) => m[1]));

const errors = [
  ...[...used].filter((k) => !italian.has(k)).map((k) => `missing Italian text for "${k}"`),
  ...[...italian].filter((k) => !used.has(k)).map((k) => `Italian text "${k}" is not used in the page`),
  ...[...facts].filter((k) => !italian.has(k)).map((k) => `fun fact "${k}" has no Italian version`),
];

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`i18n ok: ${used.size} keys, all translated`);
