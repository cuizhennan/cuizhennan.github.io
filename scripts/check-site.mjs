import { access, readFile } from "node:fs/promises";
import path from "node:path";

const repositoryRoot = path.resolve(import.meta.dirname, "..");
const outputRoot = path.join(repositoryRoot, "dist");
const requiredFiles = [
  "index.html",
  "archives/index.html",
  "github-daily/index.html",
  "github-weekly/index.html",
  "japan-research/index.html",
  "tech-knowledge/index.html",
];

for (const file of requiredFiles) {
  await access(path.join(outputRoot, file));
}

const dailyIndex = await readFile(path.join(outputRoot, "github-daily/index.html"), "utf8");
const reportDates = [...new Set([...dailyIndex.matchAll(/href="\/github-daily\/(\d{4}-\d{2}-\d{2})\/"/g)].map((match) => match[1]))];

if (reportDates.length === 0) {
  throw new Error("日报首页没有任何日报链接");
}

for (const date of reportDates) {
  await access(path.join(outputRoot, "github-daily", date, "index.html"));
}

const latestReport = await readFile(
  path.join(outputRoot, "github-daily", reportDates[0], "index.html"),
  "utf8",
);
for (const marker of ["data-toc-slug", "toc-grouped", 'class="article-archive" href="/github-daily/#daily"', "section-pager"]) {
  if (!latestReport.includes(marker)) throw new Error(`日报详情缺少章节导航标记：${marker}`);
}

const weeklyLinks = [...new Set([...dailyIndex.matchAll(/href="\/github-weekly\/(\d{4}-\d{2}-\d{2})\/"/g)].map((match) => match[1]))];
if (weeklyLinks.length === 0) throw new Error("聚合报告页没有任何周报链接");

for (const date of weeklyLinks) {
  await access(path.join(outputRoot, "github-weekly", date, "index.html"));
}

const latestWeekly = await readFile(
  path.join(outputRoot, "github-weekly", weeklyLinks[0], "index.html"),
  "utf8",
);
for (const marker of ["data-toc-slug", "周报日期", "section-pager"]) {
  if (!latestWeekly.includes(marker)) throw new Error(`周报详情缺少章节导航标记：${marker}`);
}
const reportScripts = await Promise.all(
  [...latestReport.matchAll(/<script\b[^>]*\bsrc="\/(_astro\/[^"?#]+\.js)"/g)]
    .map(([, asset]) => readFile(path.join(outputRoot, asset), "utf8")),
);
const reportWithScripts = [latestReport, ...reportScripts].join("\n");
for (const marker of ["dataset.enhanced", "table-scroll", "code-toolbar", "external-link", "callout-title", "dataset.callout", "daily-section"]) {
  if (!reportWithScripts.includes(marker)) throw new Error(`Markdown 增强脚本缺少标记：${marker}`);
}

const researchArticle = await readFile(
  path.join(outputRoot, "japan-research/kyoto-nara-heritage/index.html"),
  "utf8",
);
for (const marker of ["data-toc-slug", "研究章节", "Chapter 03"]) {
  if (!researchArticle.includes(marker)) throw new Error(`研究详情缺少章节导航标记：${marker}`);
}

const home = await readFile(path.join(outputRoot, "index.html"), "utf8");
for (const marker of ["GitHub 观察", "GitHub Trending 周报", "GitHub Trending 日报"]) {
  if (!home.includes(marker)) throw new Error(`首页缺少内容入口：${marker}`);
}
if (!home.match(/<article class="hero-edition">[\s\S]*?<\/article>/)?.[0].includes(`href="/github-daily/${reportDates[0]}/"`)) {
  throw new Error("首页首屏未链接到最新日报");
}
for (const id of ["daily", "weekly"]) {
  if (!dailyIndex.includes(`href="#${id}"`) || !dailyIndex.includes(`id="${id}"`)) {
    throw new Error(`GitHub 观察页缺少 ${id} 归档入口`);
  }
}
for (const theme of ["editorial", "paper", "ink"]) {
  if (!home.includes(`value="${theme}"`)) throw new Error(`首页缺少 ${theme} 主题选项`);
}

const techIndex = await readFile(path.join(outputRoot, "tech-knowledge/index.html"), "utf8");
const techLinks = [...new Set([...techIndex.matchAll(/href="\/tech-knowledge\/([^"/]+)\/"/g)].map((match) => match[1]))];
if (techLinks.length === 0) throw new Error("技术知识首页没有文章链接");
let mermaidArticleFound = false;
let mathArticleFound = false;
for (const slug of techLinks) {
  const output = path.join(outputRoot, "tech-knowledge", slug, "index.html");
  await access(output);
  const html = await readFile(output, "utf8");
  if (html.includes('data-language="mermaid"') || html.includes("language-mermaid")) {
    mermaidArticleFound = true;
    if (!html.includes("data-mermaid-runtime")) throw new Error(`Mermaid 文章缺少客户端渲染器：${slug}`);
  }
  if (html.includes("katex-display")) mathArticleFound = true;
}
if (!mermaidArticleFound) throw new Error("同步的技术文章中未发现 Mermaid 图表");
if (!mathArticleFound) throw new Error("同步的技术文章中未发现构建后的数学公式");

console.log(`站点检查通过：${requiredFiles.length} 个入口，${reportDates.length} 篇日报，${weeklyLinks.length} 篇周报，${techLinks.length} 篇技术文章，Mermaid、数学公式与章节导航完整`);
