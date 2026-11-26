/**
 * Page content as plain HTML strings (no React).
 *
 * Used twice, so the two always match:
 * - by the app, to show each page's "how to", questions and links to other tools;
 * - by the build, to put the whole page's text into its HTML file, so search engines
 *   that don't run JavaScript still see the content. React replaces it when it starts.
 *
 * Class names here are real Tailwind classes (this file is under src/, so Tailwind sees
 * them) and mirror the React markup to keep the swap from static to live seamless.
 */

import { HOME_SEO, SITE_NAME, TOOL_SEO, type PageSeo } from "./seo";
import { HOME_GUIDE, guideForPath, type PageGuide } from "./guides";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pad = (n: number) => String(n).padStart(2, "0");

/** Heading block (label + h2) used by every section. */
const heading = (label: string, title: string) =>
  `<p class="label-mono">${esc(label)}</p><h2 class="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">${esc(title)}</h2>`;

/**
 * A section: narrow (one column, under a tool's upload box) or wide (heading on the
 * left, content on the right, like the home page's "How it works").
 */
function section(label: string, title: string, body: string, wide: boolean) {
  if (wide) {
    return `<section class="border-t border-border"><div class="container grid gap-6 py-10 lg:grid-cols-12 lg:py-12"><div class="lg:col-span-3">${heading(label, title)}</div><div class="lg:col-span-9">${body}</div></div></section>`;
  }
  return `<section class="border-t border-border"><div class="container max-w-3xl py-12">${heading(label, title)}<div class="mt-6">${body}</div></div></section>`;
}

const stepsHtml = (g: PageGuide) =>
  `<ol class="grid gap-6 sm:grid-cols-3">${g.steps
    .map(
      (s, i) =>
        `<li><span class="font-mono text-xs text-brand">${pad(i + 1)}</span><h3 class="mt-3 font-medium tracking-[-0.015em]">${esc(s.title)}</h3><p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">${esc(s.text)}</p></li>`
    )
    .join("")}</ol>`;

const faqHtml = (g: PageGuide) =>
  `<div class="border-b border-border">${g.faq
    .map(
      (f) =>
        `<div class="border-t border-border py-5"><h3 class="font-medium tracking-[-0.015em]">${esc(f.q)}</h3><p class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(f.a)}</p></div>`
    )
    .join("")}</div>`;

const toolLinksHtml = (exclude: string) =>
  `<ul class="grid gap-x-6 gap-y-4 sm:grid-cols-2">${TOOL_SEO.filter((t) => t.path !== exclude)
    .map(
      (t) =>
        `<li><a href="${t.path}" class="font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-brand">${esc(t.name)}</a><p class="mt-1 text-sm leading-relaxed text-muted-foreground">${esc(t.description)}</p></li>`
    )
    .join("")}</ul>`;

/**
 * The guide under a page: steps, questions and (on tool pages) links to the other tools.
 * Home leaves out the steps and tool links, which it already shows in its own sections.
 */
export function renderGuideHtml(path: string, { wide = false, steps = true, tools = true } = {}) {
  const g = guideForPath(path);
  if (!g) return "";
  return [
    steps ? section("How to", g.howToTitle, stepsHtml(g), wide) : "",
    section("Questions", "Frequently asked questions", faqHtml(g), wide),
    tools ? section("More tools", `More free tools from ${SITE_NAME}`, toolLinksHtml(path), wide) : "",
  ].join("");
}

/* ------------------------------------------------------------------ */
/* Whole-page markup for the build                                     */
/* ------------------------------------------------------------------ */

const NAV = ["/merge", "/split", "/compress", "/watermark"];

const logo = `<svg viewBox="0 0 32 32" aria-hidden="true" class="h-7 w-7"><rect width="32" height="32" rx="7" fill="currentColor"/><path d="M9 7H19L23 11V19H16V25H9Z M13 11V15H17.5V11Z" fill="hsl(var(--background))" fill-rule="evenodd"/><path d="M19 7V11H23Z" fill="hsl(var(--brand))"/></svg>`;

function header(current: string) {
  const nav = NAV.map((p) => {
    const t = TOOL_SEO.find((s) => s.path === p)!;
    const active = p === current ? "border-foreground text-foreground" : "border-transparent text-muted-foreground";
    return `<a href="${p}" class="-mb-px flex items-center border-b-2 ${active}">${esc(t.name.replace(" PDF", ""))}</a>`;
  }).join("");
  return `<header class="sticky top-0 z-40 border-b border-border bg-background"><div class="container flex h-14 items-center gap-8"><a href="/" aria-label="${SITE_NAME} home" class="shrink-0"><span class="flex items-center gap-2.5">${logo}<span class="text-[15px] font-semibold tracking-[-0.02em]">${SITE_NAME}</span></span></a><nav class="hidden h-full items-stretch gap-6 text-sm md:flex">${nav}<a href="/#tools" class="-mb-px flex items-center border-b-2 border-transparent text-muted-foreground">All tools</a></nav><div class="ml-auto flex items-center gap-5"><span class="label-mono hidden items-center gap-2 lg:flex"><span class="h-1.5 w-1.5 rounded-full bg-brand"></span>On-device · Private</span><span class="hidden h-5 w-px bg-border lg:block"></span><span class="h-8 w-8 rounded-md border border-border"></span><a href="/#tools" class="rounded-md border border-border px-3 py-1.5 text-sm font-medium md:hidden">Tools</a></div></div></header>`;
}

/** Stands in for the upload box until the app starts. */
const uploadBox = (text: string, h: string) =>
  `<div class="flex ${h} w-full flex-col items-center justify-center border border-border bg-card"><p class="text-xl font-medium tracking-[-0.02em]">${esc(text)}</p><p class="label-mono mt-5">.pdf · any file size · no uploads</p></div>`;

function toolMain(p: PageSeo) {
  const g = guideForPath(p.path);
  const hero = `<div class="container max-w-3xl py-16 md:py-20"><p class="label-mono">${esc(g?.label ?? "")}</p><h1 class="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">${esc(p.name)}</h1><p class="mt-3 max-w-xl text-lg text-muted-foreground">${esc(p.description)}</p><div class="mt-10">${uploadBox(p.path === "/merge" ? "Drop PDF files here" : "Drop a PDF here", "h-64")}</div></div>`;
  return hero + renderGuideHtml(p.path);
}

function homeMain() {
  const hero = `<section class="border-b border-border"><div class="container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8"><div class="lg:col-span-7"><p class="label-mono">PDF toolkit · Runs in your browser</p><h1 class="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">Edit PDFs without<br />sending them <span class="text-muted-foreground">anywhere.</span></h1><p class="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">Edit text, merge, split, organize, compress and watermark PDFs on your own device. Unlimited edits, any file size, no uploads and no account.</p></div><div class="lg:col-span-5 lg:pt-10">${uploadBox("Drop PDF files here", "min-h-[19rem]")}</div></div></section>`;
  const tools = `<section id="tools" class="scroll-mt-14"><div class="container py-10"><p class="label-mono">Index</p><h2 class="mt-3 text-3xl font-semibold tracking-[-0.03em]">Tools</h2><div class="mt-6">${toolLinksHtml("/")}</div></div></section>`;
  return (
    hero +
    tools +
    section("Process", HOME_GUIDE.howToTitle, stepsHtml(HOME_GUIDE), true) +
    renderGuideHtml("/", { wide: true, steps: false, tools: false })
  );
}

/** The full page (header + content) for the build to put inside #root. */
export function renderPageHtml(p: PageSeo) {
  const main = p.path === HOME_SEO.path ? homeMain() : toolMain(p);
  return `<div class="flex min-h-screen flex-col bg-background">${header(p.path)}<main class="flex-1">${main}</main></div>`;
}
