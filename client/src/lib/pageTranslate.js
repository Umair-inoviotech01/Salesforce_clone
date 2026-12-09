import { useEffect } from 'react';
import { useTranslation } from './i18n.js';

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'SVG', 'IFRAME']);
const SEP = '⟦SF⟧';
const CACHE_KEY = 'sf-page-translate-v2';
const MAX_CHUNK = 2800;

const cache = new Map();
const originalText = new WeakMap();
const appliedText = new WeakMap();
const originalAttrs = new WeakMap();
const appliedAttrs = new WeakMap();
const trackedNodes = new Set();
const trackedAttrs = new Set();

let originalTitle = '';

const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];

function loadCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    for (const [key, value] of Object.entries(saved)) {
      if (typeof value === 'string') cache.set(key, value);
    }
  } catch {
    // Ignore a missing or full session cache.
  }
}

function saveCache() {
  try {
    const entries = [...cache.entries()].slice(-800);
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // The page still translates for this visit if storage is full.
  }
}

loadCache();

export function translationTarget(locale) {
  const lower = String(locale || 'en').toLowerCase();
  const [lang, region] = lower.split('-');
  if (!lang || lang === 'en') return null;
  if (lang === 'zh') return region === 'tw' ? 'zh-TW' : 'zh-CN';
  if (lang === 'nb') return 'no';
  return lang;
}

function shouldTranslate(value) {
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length < 2) return false;
  if (/^[\d\s$€£¥.,%+\-–—/:#|()]+$/.test(text)) return false;
  if (/^https?:\/\//i.test(text) || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)) return false;
  return /\p{L}/u.test(text);
}

function isSkipped(node) {
  const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
  if (!el) return true;
  if (el.closest('[data-no-translate],[translate="no"]')) return true;
  let current = el;
  while (current) {
    if (SKIP_TAGS.has(current.tagName)) return true;
    if (current.isContentEditable) return true;
    current = current.parentElement;
  }
  return false;
}

function textSource(node) {
  const current = node.nodeValue || '';
  const applied = appliedText.get(node);
  if (applied != null && current === applied) return originalText.get(node) ?? current;
  originalText.set(node, current);
  return current;
}

function attrSource(el, name) {
  const current = el.getAttribute(name);
  if (current == null) return null;
  const applied = appliedAttrs.get(el)?.[name];
  if (applied != null && current === applied) return originalAttrs.get(el)?.[name] ?? current;
  const stored = originalAttrs.get(el) || {};
  stored[name] = current;
  originalAttrs.set(el, stored);
  return current;
}

function collectJobs() {
  const jobs = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (!isSkipped(node)) {
      const source = textSource(node);
      const trimmed = source.trim();
      if (shouldTranslate(trimmed)) {
        jobs.push({ kind: 'text', node, source, trimmed });
        trackedNodes.add(node);
      }
    }
    node = walker.nextNode();
  }

  const elements = document.body.querySelectorAll('[placeholder],[aria-label],[alt],[title]');
  elements.forEach((el) => {
    if (isSkipped(el)) return;
    for (const name of ATTRS) {
      const source = attrSource(el, name);
      if (source == null) continue;
      const trimmed = source.trim();
      if (!shouldTranslate(trimmed)) continue;
      jobs.push({ kind: 'attr', node: el, name, source, trimmed });
      trackedAttrs.add(el);
    }
  });

  return jobs;
}

let appliedTitle = '';

function rememberTitleSource() {
  if (!originalTitle) originalTitle = document.title;
  if (!appliedTitle || document.title !== appliedTitle) originalTitle = document.title;
  return appliedTitle && document.title === appliedTitle ? originalTitle : document.title;
}

async function translateChunk(texts, target) {
  const joined = texts.join(SEP);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(joined)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Translation request failed.');
  const data = await response.json();
  const combined = Array.isArray(data?.[0]) ? data[0].map((part) => part?.[0] || '').join('') : '';
  const parts = combined.split(/⟦SF⟧/).map((part) => part.trim());
  if (parts.length !== texts.length || parts.some((part) => !part)) {
    const singles = [];
    for (const text of texts) {
      const singleUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
      const singleRes = await fetch(singleUrl);
      const singleData = await singleRes.json();
      singles.push(Array.isArray(singleData?.[0]) ? singleData[0].map((part) => part?.[0] || '').join('') : text);
    }
    return singles;
  }
  return parts;
}

async function translateUnique(texts, target) {
  const missing = [...new Set(texts)].filter((text) => !cache.has(`${target}\0${text}`));
  let chunk = [];
  let size = 0;
  const chunks = [];
  for (const text of missing) {
    const next = size + text.length + SEP.length;
    if (chunk.length && (chunk.length >= 8 || next > MAX_CHUNK)) {
      chunks.push(chunk);
      chunk = [];
      size = 0;
    }
    chunk.push(text);
    size += text.length + SEP.length;
  }
  if (chunk.length) chunks.push(chunk);

  for (const group of chunks) {
    const translated = await translateChunk(group, target);
    group.forEach((text, index) => {
      const value = translated[index]?.trim();
      if (value) cache.set(`${target}\0${text}`, value);
    });
    saveCache();
  }
}

function applyTranslation(source, translated) {
  const leading = source.match(/^\s*/)?.[0] || '';
  const trailing = source.match(/\s*$/)?.[0] || '';
  if (source.trim() === source) return translated;
  return `${leading}${translated}${trailing}`;
}

function restoreEnglish() {
  for (const node of trackedNodes) {
    if (!node.isConnected) {
      trackedNodes.delete(node);
      continue;
    }
    const applied = appliedText.get(node);
    const source = originalText.get(node);
    if (applied != null && node.nodeValue === applied && source != null) {
      node.nodeValue = source;
    }
    appliedText.delete(node);
  }
  for (const el of trackedAttrs) {
    if (!el.isConnected) {
      trackedAttrs.delete(el);
      continue;
    }
    const applied = appliedAttrs.get(el) || {};
    const source = originalAttrs.get(el) || {};
    for (const name of ATTRS) {
      if (applied[name] != null && el.getAttribute(name) === applied[name] && source[name] != null) {
        el.setAttribute(name, source[name]);
      }
    }
    appliedAttrs.delete(el);
  }
  if (originalTitle && appliedTitle && document.title === appliedTitle) {
    document.title = originalTitle;
  }
  appliedTitle = '';
}

async function applyTarget(target, isCurrent) {
  const jobs = collectJobs();
  const titleSource = rememberTitleSource();
  if (shouldTranslate(titleSource.trim())) {
    jobs.push({ kind: 'title', source: titleSource, trimmed: titleSource.trim() });
  }
  if (!jobs.length || !isCurrent()) return;

  try {
    await translateUnique(jobs.map((job) => job.trimmed), target);
  } catch {
    return;
  }
  if (!isCurrent()) return;

  for (const job of jobs) {
    const translated = cache.get(`${target}\0${job.trimmed}`);
    if (!translated) continue;
    const next = applyTranslation(job.source, translated);
    if (job.kind === 'text') {
      if (!job.node.isConnected || job.node.nodeValue === next) {
        appliedText.set(job.node, next);
        continue;
      }
      job.node.nodeValue = next;
      appliedText.set(job.node, next);
    } else if (job.kind === 'attr') {
      if (!job.node.isConnected || job.node.getAttribute(job.name) === next) continue;
      job.node.setAttribute(job.name, next);
      const applied = appliedAttrs.get(job.node) || {};
      applied[job.name] = next;
      appliedAttrs.set(job.node, applied);
    } else {
      if (document.title !== next) document.title = next;
      appliedTitle = next;
    }
  }
}

export function watchPageTranslation(target) {
  if (!target) {
    restoreEnglish();
    return () => {};
  }

  let stopped = false;
  let timer = 0;
  let running = false;
  let queued = false;
  const isCurrent = () => !stopped;

  async function sync() {
    if (stopped) return;
    if (!target) {
      restoreEnglish();
      return;
    }
    if (running) {
      queued = true;
      return;
    }
    running = true;
    try {
      await applyTarget(target, isCurrent);
    } finally {
      running = false;
      if (queued && !stopped) {
        queued = false;
        schedule();
      }
    }
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = window.setTimeout(sync, 120);
  }

  const observer = new MutationObserver(() => {
    if (!stopped) schedule();
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });
  schedule();

  return () => {
    stopped = true;
    window.clearTimeout(timer);
    observer.disconnect();
  };
}

export default function PageTranslator() {
  const { locale } = useTranslation();

  useEffect(() => watchPageTranslation(translationTarget(locale)), [locale]);

  return null;
}
