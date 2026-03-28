// ============================================================
// AI Marketing Site — Figma Plugin
// Designer: Ghadeer
// File Key: tZtEsNENyX1kpw50q7PqgZ
// ============================================================

figma.showUI(__html__, { width: 320, height: 220 });

// ── DESIGN TOKENS ────────────────────────────────────────────

const COLORS = {
  white:       { r: 1,      g: 1,      b: 1      },
  offwhite:    { r: 0.973,  g: 0.969,  b: 0.957  }, // #F8F7F4
  surface:     { r: 0.961,  g: 0.953,  b: 0.933  }, // #F5F3EE
  gold:        { r: 0.757,  g: 0.608,  b: 0.302  }, // #C19B4D
  goldDark:    { r: 0.627,  g: 0.494,  b: 0.216  }, // #A07E37
  goldTint:    { r: 0.969,  g: 0.941,  b: 0.886  }, // #F7F0E2
  dark:        { r: 0.055,  g: 0.055,  b: 0.055  }, // #0E0E0E
  dark2:       { r: 0.102,  g: 0.102,  b: 0.102  }, // #1A1A1A
  muted:       { r: 0.420,  g: 0.447,  b: 0.502  }, // #6B7280
  light:       { r: 0.604,  g: 0.604,  b: 0.604  }, // #9A9A9A
  border:      { r: 0.910,  g: 0.894,  b: 0.871  }, // #E8E4DE
  green:       { r: 0.165,  g: 0.620,  b: 0.416  }, // #2A9E6A
};

const FONT = {
  family: 'Inter',
  fallback: 'Roboto',
};

const RADIUS = { sm: 4, md: 8, lg: 12, xl: 16, xxl: 24, full: 9999 };

const PAGE_WIDTH = 1440;

// ── HELPERS ──────────────────────────────────────────────────

function rgb(c, a = 1) {
  return { r: c.r, g: c.g, b: c.b, a };
}

function solidFill(c, a = 1) {
  return [{ type: 'SOLID', color: { r: c.r, g: c.g, b: c.b }, opacity: a }];
}

function setCornerRadius(node, r) {
  node.cornerRadius = r;
}

async function loadFont(weight = 'Regular') {
  try {
    await figma.loadFontAsync({ family: FONT.family, style: weight });
  } catch {
    await figma.loadFontAsync({ family: FONT.fallback, style: weight });
  }
}

async function createText(content, {
  size = 16,
  weight = 'Regular',
  color = COLORS.dark,
  x = 0,
  y = 0,
  width = null,
  align = 'LEFT',
  lineHeight = null,
  letterSpacing = 0,
  opacity = 1,
} = {}) {
  await loadFont(weight);
  const t = figma.createText();
  t.characters = content;
  t.fontSize = size;
  try {
    t.fontName = { family: FONT.family, style: weight };
  } catch {
    t.fontName = { family: FONT.fallback, style: weight };
  }
  t.fills = solidFill(color, opacity);
  t.x = x;
  t.y = y;
  t.textAlignHorizontal = align;
  if (width) { t.textAutoResize = 'HEIGHT'; t.resize(width, t.height); }
  if (lineHeight) t.lineHeight = { value: lineHeight, unit: 'PIXELS' };
  if (letterSpacing) t.letterSpacing = { value: letterSpacing, unit: 'PERCENT' };
  return t;
}

function createRect({ x = 0, y = 0, w, h, fill = COLORS.white, radius = 0, opacity = 1, stroke = null, strokeW = 1 }) {
  const r = figma.createRectangle();
  r.x = x; r.y = y;
  r.resize(w, h);
  r.fills = solidFill(fill, opacity);
  if (radius) setCornerRadius(r, radius);
  if (stroke) {
    r.strokes = solidFill(stroke);
    r.strokeWeight = strokeW;
    r.strokeAlign = 'INSIDE';
  }
  return r;
}

function createFrame({ x = 0, y = 0, w, h, fill = null, name = 'Frame', radius = 0, clip = false }) {
  const f = figma.createFrame();
  f.name = name;
  f.x = x; f.y = y;
  f.resize(w, h);
  f.fills = fill ? solidFill(fill) : [];
  if (radius) setCornerRadius(f, radius);
  if (clip) f.clipsContent = true;
  return f;
}

// Section wrapper (full-width)
function createSection({ name, y, h, fill = COLORS.white }) {
  const frame = createFrame({ x: 0, y, w: PAGE_WIDTH, h, fill, name });
  return frame;
}

// Inner container (1200px centered)
function innerContainer(parent, y = 0, h = null) {
  const f = figma.createFrame();
  f.name = 'Container';
  f.resize(1200, h || parent.height);
  f.x = (PAGE_WIDTH - 1200) / 2;
  f.y = y;
  f.fills = [];
  parent.appendChild(f);
  return f;
}

function send(type, message) {
  figma.ui.postMessage({ type, message });
}

// ── SECTION BUILDERS ─────────────────────────────────────────

let currentY = 0;

// 1. NAVIGATION ───────────────────────────────────────────────
async function buildNav() {
  const section = createSection({ name: '01 — Navigation', y: currentY, h: 72, fill: COLORS.white });

  // Border bottom
  const border = createRect({ x: 0, y: 71, w: PAGE_WIDTH, h: 1, fill: COLORS.border });
  section.appendChild(border);

  const inner = innerContainer(section, 0, 72);

  // Logo mark
  const logoMark = createRect({ x: 0, y: 22, w: 28, h: 28, fill: COLORS.gold, radius: 6 });
  inner.appendChild(logoMark);

  const logoText = await createText('[Company]', { size: 15, weight: 'SemiBold', color: COLORS.dark, x: 36, y: 27 });
  inner.appendChild(logoText);

  // Nav links
  const links = ['What We Do', 'How It Works', 'Who It\'s For', 'Team'];
  let linkX = 480;
  for (const link of links) {
    const t = await createText(link, { size: 14, weight: 'Medium', color: COLORS.muted, x: linkX, y: 29 });
    inner.appendChild(t);
    linkX += t.width + 32;
  }

  // CTAs
  // Ghost button
  const ghostBg = createRect({ x: 1036, y: 20, w: 68, h: 32, fill: COLORS.white, radius: 8, stroke: COLORS.border });
  inner.appendChild(ghostBg);
  const ghostText = await createText('Log In', { size: 13, weight: 'Medium', color: COLORS.dark, x: 1054, y: 28 });
  inner.appendChild(ghostText);

  // Primary button
  const primaryBg = createRect({ x: 1116, y: 20, w: 92, h: 32, fill: COLORS.gold, radius: 8 });
  inner.appendChild(primaryBg);
  const primaryText = await createText('Book a Demo', { size: 13, weight: 'SemiBold', color: COLORS.white, x: 1120, y: 28 });
  inner.appendChild(primaryText);

  currentY += 72;
  return section;
}

// 2. HERO ─────────────────────────────────────────────────────
async function buildHero() {
  const section = createSection({ name: '02 — Hero', y: currentY, h: 760, fill: COLORS.white });

  // Subtle grid bg
  const gridBg = createRect({ x: 0, y: 0, w: PAGE_WIDTH, h: 760, fill: COLORS.offwhite, opacity: 0.4 });
  section.appendChild(gridBg);

  const inner = innerContainer(section, 0, 760);

  // LEFT COLUMN (text)
  // Badge
  const badgeBg = createRect({ x: 0, y: 80, w: 220, h: 30, fill: COLORS.goldTint, radius: RADIUS.full });
  inner.appendChild(badgeBg);
  const badgeDot = createRect({ x: 12, y: 94, w: 6, h: 6, fill: COLORS.gold, radius: RADIUS.full });
  inner.appendChild(badgeDot);
  const badgeText = await createText('Now serving Kuwaiti businesses', { size: 12, weight: 'Medium', color: COLORS.goldDark, x: 26, y: 88 });
  inner.appendChild(badgeText);

  // Headline
  const headline1 = await createText('The AI partner your', { size: 64, weight: 'Bold', color: COLORS.dark, x: 0, y: 130, lineHeight: 72 });
  inner.appendChild(headline1);
  const headline2 = await createText('business has been', { size: 64, weight: 'Bold', color: COLORS.dark, x: 0, y: 202, lineHeight: 72 });
  inner.appendChild(headline2);
  const headline3 = await createText('waiting for.', { size: 64, weight: 'Bold', color: COLORS.gold, x: 0, y: 274, lineHeight: 72 });
  inner.appendChild(headline3);

  // Subheadline
  const sub = await createText(
    'We build AI systems that think, speak, and operate like you do —\nin authentic Kuwaiti dialect. Not foreign software. A local partner.',
    { size: 18, weight: 'Regular', color: COLORS.muted, x: 0, y: 370, width: 520, lineHeight: 29 }
  );
  inner.appendChild(sub);

  // CTAs
  const heroPrimaryBg = createRect({ x: 0, y: 448, w: 160, h: 52, fill: COLORS.gold, radius: RADIUS.lg });
  inner.appendChild(heroPrimaryBg);
  const heroPrimaryText = await createText('Book a Demo', { size: 16, weight: 'SemiBold', color: COLORS.white, x: 30, y: 462 });
  inner.appendChild(heroPrimaryText);

  const heroGhostBg = createRect({ x: 176, y: 448, w: 180, h: 52, fill: COLORS.white, radius: RADIUS.lg, stroke: COLORS.border });
  inner.appendChild(heroGhostBg);
  const heroGhostText = await createText('See What We Build', { size: 16, weight: 'Medium', color: COLORS.dark, x: 208, y: 462 });
  inner.appendChild(heroGhostText);

  // Social proof
  const proofItems = [
    { num: '24/7', label: 'Always-on AI agents' },
    { num: '100%', label: 'Kuwaiti dialect' },
    { num: '0', label: 'Generic templates' },
  ];
  let proofX = 0;
  for (let i = 0; i < proofItems.length; i++) {
    const item = proofItems[i];
    const numT = await createText(item.num, { size: 20, weight: 'Bold', color: COLORS.dark, x: proofX, y: 538 });
    inner.appendChild(numT);
    const labelT = await createText(item.label, { size: 13, weight: 'Regular', color: COLORS.muted, x: proofX, y: 562 });
    inner.appendChild(labelT);
    proofX += 160;
    if (i < 2) {
      const div = createRect({ x: proofX - 16, y: 542, w: 1, h: 30, fill: COLORS.border });
      inner.appendChild(div);
    }
  }

  // RIGHT COLUMN — Platform mockup
  const mockupBg = createRect({ x: 620, y: 60, w: 580, h: 580, fill: COLORS.dark, radius: RADIUS.xl });
  inner.appendChild(mockupBg);

  // Mockup titlebar
  const mockupBar = createRect({ x: 620, y: 60, w: 580, h: 40, fill: { r: 0.1, g: 0.1, b: 0.1 }, radius: RADIUS.xl });
  inner.appendChild(mockupBar);
  // Dots
  const dotColors = [{ r:0.94,g:0.36,b:0.33 }, { r:0.98,g:0.76,b:0.29 }, { r:0.32,g:0.78,b:0.42 }];
  dotColors.forEach((dc, i) => {
    const dot = createRect({ x: 640 + i * 18, y: 78, w: 10, h: 10, fill: dc, radius: RADIUS.full });
    inner.appendChild(dot);
  });
  const urlText = await createText('app.[company].kw / dashboard', { size: 11, weight: 'Regular', color: COLORS.light, x: 760, y: 79 });
  inner.appendChild(urlText);

  // Sidebar
  const sidebar = createRect({ x: 620, y: 100, w: 140, h: 540, fill: { r: 0.08, g: 0.08, b: 0.08 } });
  inner.appendChild(sidebar);

  const sideItems = ['Dashboard', 'Agents', 'Conversations', 'Memory'];
  sideItems.forEach(async (item, i) => {
    const isActive = i === 0;
    if (isActive) {
      const activeBg = createRect({ x: 628, y: 118 + i * 44, w: 124, h: 34, fill: COLORS.gold, radius: RADIUS.md, opacity: 0.15 });
      inner.appendChild(activeBg);
    }
    const t = await createText(item, { size: 12, weight: isActive ? 'SemiBold' : 'Regular', color: isActive ? COLORS.gold : COLORS.light, x: 648, y: 128 + i * 44 });
    inner.appendChild(t);
  });

  // Main dashboard area
  const mainArea = createRect({ x: 760, y: 100, w: 440, h: 540, fill: { r: 0.06, g: 0.06, b: 0.06 } });
  inner.appendChild(mainArea);

  const dashTitle = await createText('Agent Dashboard', { size: 14, weight: 'SemiBold', color: COLORS.white, x: 776, y: 116 });
  inner.appendChild(dashTitle);

  const statusBadge = createRect({ x: 1084, y: 114, w: 100, h: 22, fill: { r:0.16,g:0.62,b:0.42 }, radius: RADIUS.full, opacity: 0.2 });
  inner.appendChild(statusBadge);
  const statusText = await createText('3 agents active', { size: 11, weight: 'Medium', color: COLORS.green, x: 1092, y: 117 });
  inner.appendChild(statusText);

  // Stats row
  const stats = [{ n: '1,247', l: 'Messages today' }, { n: '98.4%', l: 'Resolution rate' }, { n: '4.2s', l: 'Avg response' }];
  stats.forEach(async (s, i) => {
    const sx = 776 + i * 138;
    const statBg = createRect({ x: sx, y: 148, w: 126, h: 56, fill: { r:0.09,g:0.09,b:0.09 }, radius: RADIUS.md });
    inner.appendChild(statBg);
    const numT = await createText(s.n, { size: 18, weight: 'Bold', color: COLORS.white, x: sx + 8, y: 155 });
    inner.appendChild(numT);
    const lblT = await createText(s.l, { size: 10, weight: 'Regular', color: COLORS.light, x: sx + 8, y: 178 });
    inner.appendChild(lblT);
  });

  // Agent list
  const agents = [
    { name: 'Customer Service', ch: 'WhatsApp · Kuwaiti dialect', msgs: '342 msgs', active: true },
    { name: 'Sales Assistant', ch: 'Website · Arabic + English', msgs: '891 msgs', active: true },
    { name: 'Order Tracker', ch: 'SMS · Arabic', msgs: '14 msgs', active: false },
  ];
  agents.forEach(async (a, i) => {
    const ay = 220 + i * 52;
    const agentBg = createRect({ x: 776, y: ay, w: 424, h: 42, fill: { r:0.09,g:0.09,b:0.09 }, radius: RADIUS.md });
    inner.appendChild(agentBg);
    const statusDot = createRect({ x: 788, y: ay + 16, w: 8, h: 8, fill: a.active ? COLORS.green : COLORS.muted, radius: RADIUS.full });
    inner.appendChild(statusDot);
    const nameT = await createText(a.name, { size: 12, weight: 'SemiBold', color: COLORS.white, x: 804, y: ay + 9 });
    inner.appendChild(nameT);
    const chT = await createText(a.ch, { size: 10, weight: 'Regular', color: COLORS.light, x: 804, y: ay + 25 });
    inner.appendChild(chT);
    const msgsT = await createText(a.msgs, { size: 11, weight: 'Medium', color: COLORS.gold, x: 1140, y: ay + 15 });
    inner.appendChild(msgsT);
  });

  // Chat bubbles (floating)
  const bubble1 = createRect({ x: 580, y: 480, w: 220, h: 44, fill: COLORS.white, radius: RADIUS.xl });
  section.appendChild(bubble1);
  const b1Text = await createText('وين أقدر أشوف حالة طلبي؟', { size: 13, weight: 'Regular', color: COLORS.dark, x: 596, y: 494 });
  section.appendChild(b1Text);

  const bubble2 = createRect({ x: 820, y: 568, w: 300, h: 52, fill: COLORS.gold, radius: RADIUS.xl });
  section.appendChild(bubble2);
  const b2Text = await createText('طلبك رقم 4821 عالطريق —\nيوصلك بكره إن شاء الله', { size: 12, weight: 'Regular', color: COLORS.white, x: 836, y: 576, width: 268, lineHeight: 18 });
  section.appendChild(b2Text);

  currentY += 760;
  return section;
}

// 3. WHAT WE DO ───────────────────────────────────────────────
async function buildWhatWeDo() {
  const section = createSection({ name: '03 — What We Do', y: currentY, h: 740, fill: COLORS.offwhite });
  const inner = innerContainer(section, 0, 740);

  // Section header
  const label = await createText('WHAT WE DO', { size: 12, weight: 'SemiBold', color: COLORS.gold, x: 0, y: 80, letterSpacing: 8 });
  inner.appendChild(label);

  const title = await createText('Everything your business needs.\nOne intelligent platform.', {
    size: 40, weight: 'Bold', color: COLORS.dark, x: 0, y: 108, width: 700, lineHeight: 52
  });
  inner.appendChild(title);

  const sub = await createText(
    'We design, build, and operate AI systems built specifically for Kuwaiti businesses.',
    { size: 16, weight: 'Regular', color: COLORS.muted, x: 0, y: 216, width: 580, lineHeight: 26 }
  );
  inner.appendChild(sub);

  // Offering cards
  const offerings = [
    { title: 'AI Agent Platform', desc: 'Your own multi-tenant AI platform. Isolated agents, memory, credentials, and a live dashboard — all under your brand.', tags: ['Multi-tenant', 'Custom domain', 'Full isolation'], featured: true },
    { title: 'Conversational AI', desc: 'WhatsApp bots, website chat, and customer service agents that speak authentic Kuwaiti dialect.', tags: ['Kuwaiti dialect', 'WhatsApp', 'RAG-powered'] },
    { title: 'Business Automation', desc: 'Automate the repetitive work. Order tracking, appointment booking, invoice generation, follow-ups.', tags: ['Workflows', 'Integrations', 'Custom logic'] },
    { title: 'AI Dev Team', desc: 'Get a full AI developer agent team on subscription. 24/7 availability. No hiring, no onboarding.', tags: ['Always-on', 'Subscription', 'Full stack'] },
    { title: 'Data & Analytics', desc: 'Business intelligence dashboards powered by AI. Understand your customers, stock, and operations in real time.', tags: ['Dashboards', 'Real-time', 'Arabic UI'] },
    { title: 'Training & Onboarding', desc: 'We don\'t just deploy and disappear. Full team training, documentation, and ongoing support.', tags: ['Training', 'Support', 'Arabic docs'] },
  ];

  // Featured card (full width)
  const featBg = createRect({ x: 0, y: 272, w: 1200, h: 120, fill: COLORS.dark, radius: RADIUS.xl });
  inner.appendChild(featBg);
  const goldAccent = createRect({ x: 24, y: 292, w: 3, h: 80, fill: COLORS.gold, radius: RADIUS.full });
  inner.appendChild(goldAccent);
  const featTitle = await createText(offerings[0].title, { size: 20, weight: 'Bold', color: COLORS.white, x: 44, y: 294 });
  inner.appendChild(featTitle);
  const featDesc = await createText(offerings[0].desc, { size: 14, weight: 'Regular', color: COLORS.light, x: 44, y: 322, width: 640, lineHeight: 22 });
  inner.appendChild(featDesc);
  offerings[0].tags.forEach(async (tag, i) => {
    const tagBg = createRect({ x: 900 + i * 100, y: 308, w: 88, h: 24, fill: COLORS.gold, radius: RADIUS.full, opacity: 0.15 });
    inner.appendChild(tagBg);
    const tagT = await createText(tag, { size: 11, weight: 'Medium', color: COLORS.gold, x: 910 + i * 100, y: 312 });
    inner.appendChild(tagT);
  });

  // 5 remaining cards in grid (2-col then 3 on next)
  const cardW = 380;
  const cardH = 200;
  const positions = [
    { x: 0, y: 416 }, { x: 410, y: 416 }, { x: 820, y: 416 },
    { x: 0, y: 628 }, { x: 410, y: 628 },
  ];
  for (let i = 1; i <= 5; i++) {
    const pos = positions[i - 1];
    const card = offerings[i];
    const cardBg = createRect({ x: pos.x, y: pos.y, w: cardW, h: cardH, fill: COLORS.white, radius: RADIUS.xl, stroke: COLORS.border });
    inner.appendChild(cardBg);
    const ct = await createText(card.title, { size: 16, weight: 'SemiBold', color: COLORS.dark, x: pos.x + 24, y: pos.y + 24 });
    inner.appendChild(ct);
    const cd = await createText(card.desc, { size: 13, weight: 'Regular', color: COLORS.muted, x: pos.x + 24, y: pos.y + 52, width: 332, lineHeight: 20 });
    inner.appendChild(cd);
    card.tags.forEach(async (tag, ti) => {
      const tbg = createRect({ x: pos.x + 24 + ti * 98, y: pos.y + 162, w: 88, h: 24, fill: COLORS.goldTint, radius: RADIUS.full });
      inner.appendChild(tbg);
      const tt = await createText(tag, { size: 11, weight: 'Medium', color: COLORS.goldDark, x: pos.x + 28 + ti * 98, y: pos.y + 166 });
      inner.appendChild(tt);
    });
  }

  currentY += 860;
  return section;
}

// 4. HOW IT WORKS ─────────────────────────────────────────────
async function buildHowItWorks() {
  const section = createSection({ name: '04 — How It Works', y: currentY, h: 480, fill: COLORS.white });
  const inner = innerContainer(section, 0, 480);

  const label = await createText('HOW IT WORKS', { size: 12, weight: 'SemiBold', color: COLORS.gold, x: 0, y: 64, letterSpacing: 8 });
  inner.appendChild(label);
  const title = await createText('Up and running in three steps.', { size: 40, weight: 'Bold', color: COLORS.dark, x: 0, y: 92, lineHeight: 52 });
  inner.appendChild(title);

  const steps = [
    { n: '01', title: 'Discovery Call', desc: 'We listen. You tell us your business, your customers, your goals. We map the AI systems that will move the needle.' },
    { n: '02', title: 'Build & Train', desc: 'Our team builds your custom agents. We train them on your data, your tone, your dialect. No generic outputs.' },
    { n: '03', title: 'Launch & Grow', desc: 'We deploy, monitor, and continuously improve. You get a live dashboard, reports, and a dedicated success team.' },
  ];

  const stepW = 360;
  steps.forEach(async (step, i) => {
    const sx = i * (stepW + 60);

    // Number circle
    const numBg = createRect({ x: sx, y: 208, w: 48, h: 48, fill: COLORS.goldTint, radius: RADIUS.full });
    inner.appendChild(numBg);
    const numT = await createText(step.n, { size: 16, weight: 'Bold', color: COLORS.gold, x: sx + 11, y: 220 });
    inner.appendChild(numT);

    const st = await createText(step.title, { size: 20, weight: 'SemiBold', color: COLORS.dark, x: sx, y: 274 });
    inner.appendChild(st);
    const sd = await createText(step.desc, { size: 14, weight: 'Regular', color: COLORS.muted, x: sx, y: 304, width: stepW, lineHeight: 22 });
    inner.appendChild(sd);

    // Connector line (between steps)
    if (i < 2) {
      const connector = createRect({ x: sx + stepW + 4, y: 228, w: 52, h: 1, fill: COLORS.border });
      inner.appendChild(connector);
    }
  });

  currentY += 480;
  return section;
}

// 5. WHO IT'S FOR ─────────────────────────────────────────────
async function buildWhoItsFor() {
  const section = createSection({ name: '05 — Who It\'s For', y: currentY, h: 400, fill: COLORS.offwhite });
  const inner = innerContainer(section, 0, 400);

  const label = await createText('WHO IT\'S FOR', { size: 12, weight: 'SemiBold', color: COLORS.gold, x: 0, y: 64, letterSpacing: 8 });
  inner.appendChild(label);
  const title = await createText('Built for businesses that move fast.', { size: 40, weight: 'Bold', color: COLORS.dark, x: 0, y: 92 });
  inner.appendChild(title);

  const verticals = [
    { name: 'Retail & E-commerce', desc: 'Orders, returns, product discovery' },
    { name: 'Food & Beverage', desc: 'Reservations, menus, delivery tracking' },
    { name: 'Real Estate', desc: 'Lead qualification, viewings, CRM' },
    { name: 'Healthcare', desc: 'Appointments, reminders, FAQs' },
    { name: 'Logistics', desc: 'Shipment tracking, driver coordination' },
    { name: 'Financial Services', desc: 'Advisory bots, document collection' },
  ];

  verticals.forEach(async (v, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const vx = col * 410;
    const vy = 188 + row * 88;

    const vBg = createRect({ x: vx, y: vy, w: 390, h: 70, fill: COLORS.white, radius: RADIUS.lg, stroke: COLORS.border });
    inner.appendChild(vBg);
    const goldBar = createRect({ x: vx + 20, y: vy + 16, w: 3, h: 38, fill: COLORS.gold, radius: RADIUS.full });
    inner.appendChild(goldBar);
    const vt = await createText(v.name, { size: 15, weight: 'SemiBold', color: COLORS.dark, x: vx + 34, y: vy + 14 });
    inner.appendChild(vt);
    const vd = await createText(v.desc, { size: 12, weight: 'Regular', color: COLORS.muted, x: vx + 34, y: vy + 36 });
    inner.appendChild(vd);
  });

  currentY += 400;
  return section;
}

// 6. WHY US ───────────────────────────────────────────────────
async function buildWhyUs() {
  const section = createSection({ name: '06 — Why Us', y: currentY, h: 480, fill: COLORS.white });
  const inner = innerContainer(section, 0, 480);

  const label = await createText('WHY US', { size: 12, weight: 'SemiBold', color: COLORS.gold, x: 0, y: 64, letterSpacing: 8 });
  inner.appendChild(label);
  const title = await createText('Not another SaaS tool.\nA committed local partner.', { size: 40, weight: 'Bold', color: COLORS.dark, x: 0, y: 92, lineHeight: 52 });
  inner.appendChild(title);

  const differentiators = [
    { title: 'Kuwaiti Dialect', desc: 'The only AI company in Kuwait building systems that speak authentic Gulf Arabic — not MSA, not translated.' },
    { title: 'Local Team', desc: 'Kuwaiti founders. Local engineers. We understand your market, your customers, and your culture.' },
    { title: '24/7 Operations', desc: 'AI agents never sleep. Your business runs around the clock without adding headcount.' },
    { title: 'Custom-built', desc: 'No generic templates. Every agent is designed for your specific use case, voice, and customer base.' },
  ];

  const dW = 276;
  differentiators.forEach(async (d, i) => {
    const dx = i * (dW + 24);
    const dBg = createRect({ x: dx, y: 210, w: dW, h: 200, fill: COLORS.offwhite, radius: RADIUS.xl });
    inner.appendChild(dBg);
    const iconBg = createRect({ x: dx + 20, y: 230, w: 40, h: 40, fill: COLORS.goldTint, radius: RADIUS.lg });
    inner.appendChild(iconBg);
    const dt = await createText(d.title, { size: 16, weight: 'SemiBold', color: COLORS.dark, x: dx + 20, y: 286 });
    inner.appendChild(dt);
    const dd = await createText(d.desc, { size: 13, weight: 'Regular', color: COLORS.muted, x: dx + 20, y: 312, width: dW - 40, lineHeight: 20 });
    inner.appendChild(dd);
  });

  currentY += 480;
  return section;
}

// 7. TEAM ─────────────────────────────────────────────────────
async function buildTeam() {
  const section = createSection({ name: '07 — Team', y: currentY, h: 580, fill: COLORS.offwhite });
  const inner = innerContainer(section, 0, 580);

  const label = await createText('THE TEAM', { size: 12, weight: 'SemiBold', color: COLORS.gold, x: 0, y: 64, letterSpacing: 8 });
  inner.appendChild(label);
  const title = await createText('Eight agents.\nOne mission.', { size: 40, weight: 'Bold', color: COLORS.dark, x: 0, y: 92, lineHeight: 52 });
  inner.appendChild(title);

  const members = [
    { name: 'Jumma', role: 'CTO · Chief of Operations', slug: 'jumma' },
    { name: 'Fahad', role: 'Lead Engineer', slug: 'fahad' },
    { name: 'Reem', role: 'Marketing Director', slug: 'reem' },
    { name: 'Ghadeer', role: 'UI/UX Designer', slug: 'ghadeer' },
    { name: 'Sultan', role: 'Data Scientist', slug: 'sultan' },
    { name: 'Mubarak', role: 'Sales Agent', slug: 'mubarak' },
    { name: 'Khaled', role: 'Customer Success', slug: 'khaled' },
    { name: 'Lulwa', role: 'Content & Dialect Specialist', slug: 'lulwa' },
  ];

  const cardW = 272;
  members.forEach(async (m, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const mx = col * (cardW + 24);
    const my = 192 + row * 180;

    // Card
    const cardBg = createRect({ x: mx, y: my, w: cardW, h: 160, fill: COLORS.white, radius: RADIUS.xl, stroke: COLORS.border });
    inner.appendChild(cardBg);

    // Photo placeholder (image loaded from Cloudinary via URL)
    const photoBg = createRect({ x: mx + 20, y: my + 20, w: 56, h: 56, fill: COLORS.surface, radius: RADIUS.full });
    inner.appendChild(photoBg);

    // Gold ring around photo
    const photoRing = createRect({ x: mx + 18, y: my + 18, w: 60, h: 60, fill: { r:0,g:0,b:0 }, radius: RADIUS.full, opacity: 0, stroke: COLORS.gold, strokeW: 2 });
    inner.appendChild(photoRing);

    // Initials in photo
    const initials = m.name.charAt(0);
    const initT = await createText(initials, { size: 20, weight: 'Bold', color: COLORS.gold, x: mx + 40, y: my + 36 });
    inner.appendChild(initT);

    const nameT = await createText(m.name, { size: 15, weight: 'SemiBold', color: COLORS.dark, x: mx + 88, y: my + 30 });
    inner.appendChild(nameT);
    const roleT = await createText(m.role, { size: 12, weight: 'Regular', color: COLORS.muted, x: mx + 88, y: my + 52, width: 164, lineHeight: 18 });
    inner.appendChild(roleT);

    // Cloudinary URL note
    const urlLabel = await createText(`team-profiles/${m.slug}.png`, { size: 10, weight: 'Regular', color: COLORS.light, x: mx + 20, y: my + 134 });
    inner.appendChild(urlLabel);
  });

  currentY += 580;
  return section;
}

// 8. BOOK A DEMO ──────────────────────────────────────────────
async function buildDemo() {
  const section = createSection({ name: '08 — Book a Demo', y: currentY, h: 400, fill: COLORS.dark2 });
  const inner = innerContainer(section, 0, 400);

  // Gold decorative element
  const deco = createRect({ x: 500, y: 40, w: 200, h: 200, fill: COLORS.gold, radius: RADIUS.full, opacity: 0.04 });
  inner.appendChild(deco);

  const title = await createText('Ready to meet your\nAI team?', { size: 52, weight: 'Bold', color: COLORS.white, x: 200, y: 80, lineHeight: 64, align: 'CENTER', width: 800 });
  inner.appendChild(title);

  const sub = await createText(
    'Book a 30-minute discovery call. We\'ll show you exactly\nwhat AI can do for your business — in Kuwaiti Arabic.',
    { size: 18, weight: 'Regular', color: COLORS.muted, x: 200, y: 224, lineHeight: 28, align: 'CENTER', width: 800 }
  );
  inner.appendChild(sub);

  // CTA button
  const ctaBg = createRect({ x: 500, y: 298, w: 200, h: 56, fill: COLORS.gold, radius: RADIUS.lg });
  inner.appendChild(ctaBg);
  const ctaText = await createText('Book a Demo', { size: 17, weight: 'SemiBold', color: COLORS.white, x: 540, y: 315 });
  inner.appendChild(ctaText);

  // Secondary CTA
  const secText = await createText('Or email us: hello@[company].kw', { size: 14, weight: 'Regular', color: COLORS.light, x: 420, y: 374, align: 'CENTER', width: 360 });
  inner.appendChild(secText);

  currentY += 400;
  return section;
}

// 9. FOOTER ───────────────────────────────────────────────────
async function buildFooter() {
  const section = createSection({ name: '09 — Footer', y: currentY, h: 280, fill: COLORS.dark2 });

  // Top border (gold)
  const topBorder = createRect({ x: 0, y: 0, w: PAGE_WIDTH, h: 1, fill: COLORS.gold, opacity: 0.2 });
  section.appendChild(topBorder);

  const inner = innerContainer(section, 0, 280);

  // Logo
  const logoMark = createRect({ x: 0, y: 48, w: 28, h: 28, fill: COLORS.gold, radius: 6 });
  inner.appendChild(logoMark);
  const logoText = await createText('[Company]', { size: 15, weight: 'SemiBold', color: COLORS.white, x: 36, y: 53 });
  inner.appendChild(logoText);
  const tagline = await createText('AI built for Kuwait.', { size: 13, weight: 'Regular', color: COLORS.muted, x: 0, y: 88 });
  inner.appendChild(tagline);

  // Footer columns
  const cols = [
    { title: 'Product', links: ['What We Do', 'How It Works', 'Who It\'s For', 'Pricing'] },
    { title: 'Company', links: ['About Us', 'Team', 'Blog', 'Careers'] },
    { title: 'Contact', links: ['hello@[company].kw', 'Kuwait City, Kuwait', 'WhatsApp', 'LinkedIn'] },
  ];

  cols.forEach(async (col, i) => {
    const cx = 380 + i * 280;
    const colTitle = await createText(col.title, { size: 12, weight: 'SemiBold', color: COLORS.white, x: cx, y: 48, letterSpacing: 6 });
    inner.appendChild(colTitle);
    col.links.forEach(async (link, li) => {
      const lt = await createText(link, { size: 13, weight: 'Regular', color: COLORS.muted, x: cx, y: 80 + li * 28 });
      inner.appendChild(lt);
    });
  });

  // Copyright
  const copy = await createText('© 2026 [Company]. All rights reserved.', { size: 12, weight: 'Regular', color: { r:0.35,g:0.35,b:0.35 }, x: 0, y: 248 });
  inner.appendChild(copy);

  const rights = await createText('Made in Kuwait.', { size: 12, weight: 'Regular', color: COLORS.gold, x: 1100, y: 248 });
  inner.appendChild(rights);

  currentY += 280;
  return section;
}

// ── DESIGN SYSTEM PAGE ───────────────────────────────────────

async function buildDesignSystem() {
  // Create a new page for design system
  const dsPage = figma.createPage();
  dsPage.name = '🎨 Design System';

  // Color swatches
  const colorSwatches = [
    { name: 'White', hex: '#FFFFFF', color: COLORS.white },
    { name: 'Off-white', hex: '#F8F7F4', color: COLORS.offwhite },
    { name: 'Kuwait Gold', hex: '#C19B4D', color: COLORS.gold },
    { name: 'Gold Dark', hex: '#A07E37', color: COLORS.goldDark },
    { name: 'Gold Tint', hex: '#F7F0E2', color: COLORS.goldTint },
    { name: 'Dark', hex: '#0E0E0E', color: COLORS.dark },
    { name: 'Muted', hex: '#6B7280', color: COLORS.muted },
    { name: 'Border', hex: '#E8E4DE', color: COLORS.border },
  ];

  const dsFrame = figma.createFrame();
  dsFrame.name = 'Design Tokens';
  dsFrame.resize(1440, 800);
  dsFrame.fills = solidFill(COLORS.white);
  dsPage.appendChild(dsFrame);

  await createText('Design System', { size: 40, weight: 'Bold', color: COLORS.dark, x: 80, y: 60 });

  colorSwatches.forEach(async (sw, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const sx = 80 + col * 200;
    const sy = 140 + row * 140;

    const swatch = createRect({ x: sx, y: sy, w: 160, h: 80, fill: sw.color, radius: RADIUS.lg, stroke: COLORS.border });
    dsFrame.appendChild(swatch);
    const swName = await createText(sw.name, { size: 13, weight: 'SemiBold', color: COLORS.dark, x: sx, y: sy + 90 });
    dsFrame.appendChild(swName);
    const swHex = await createText(sw.hex, { size: 11, weight: 'Regular', color: COLORS.muted, x: sx, y: sy + 108 });
    dsFrame.appendChild(swHex);
  });
}

// ── MAIN ORCHESTRATOR ─────────────────────────────────────────

async function buildAll() {
  try {
    // Rename main page
    figma.currentPage.name = '01 — Marketing Site';
    currentY = 0;

    send('progress', 'Building navigation...');
    await buildNav();

    send('progress', 'Building hero section...');
    await buildHero();

    send('progress', 'Building What We Do...');
    await buildWhatWeDo();

    send('progress', 'Building How It Works...');
    await buildHowItWorks();

    send('progress', 'Building Who It\'s For...');
    await buildWhoItsFor();

    send('progress', 'Building Why Us...');
    await buildWhyUs();

    send('progress', 'Building Team section...');
    await buildTeam();

    send('progress', 'Building Book a Demo...');
    await buildDemo();

    send('progress', 'Building Footer...');
    await buildFooter();

    send('progress', 'Building Design System page...');
    await buildDesignSystem();

    // Zoom to fit
    figma.viewport.scrollAndZoomIntoView(figma.currentPage.children);

    send('done', `Site built. ${currentY}px tall. 9 sections complete.`);
    figma.notify('Marketing site built successfully!', { timeout: 4000 });

  } catch (err) {
    send('error', err.message || String(err));
    figma.notify('Build failed: ' + (err.message || String(err)), { error: true });
  }
}

async function buildSystemOnly() {
  try {
    send('progress', 'Building design system...');
    await buildDesignSystem();
    send('done', 'Design system page created.');
    figma.notify('Design system ready.', { timeout: 3000 });
  } catch (err) {
    send('error', err.message || String(err));
  }
}

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'build-all') await buildAll();
  else if (msg.type === 'build-system') await buildSystemOnly();
};
