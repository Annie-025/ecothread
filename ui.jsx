/* ============================================================
   绿迹 EcoThread — 设计系统 / 原子组件
   palette 取自品牌 mark：青柠绿 → 松青 → 靛蓝
   ============================================================ */
const { useState, useEffect, useMemo, useRef, useCallback } = React;

/* ---------- 图标 ---------- */
const Icon = ({ d, size = 16, stroke = 1.6, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {typeof d === 'string' ? <path d={d} /> : d}
  </svg>
);

const Icons = {
  search: (p) => <Icon {...p} d={<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" /></>} />,
  shield: (p) => <Icon {...p} d={<><path d="M12 2 4 5.5v6c0 5 3.4 8.7 8 10.5 4.6-1.8 8-5.5 8-10.5v-6L12 2Z" /><path d="m8.5 12 2.5 2.5 4.5-4.8" /></>} />,
  alert: (p) => <Icon {...p} d={<><path d="M10.3 3.6 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></>} />,
  down: (p) => <Icon {...p} d="m6 9 6 6 6-6" />,
  right: (p) => <Icon {...p} d="m9 6 6 6-6 6" />,
  arrow: (p) => <Icon {...p} d={<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>} />,
  x: (p) => <Icon {...p} d={<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>} />,
  file: (p) => <Icon {...p} d={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M8 13h8" /><path d="M8 17h5" /></>} />,
  scale: (p) => <Icon {...p} d={<><path d="M12 3v18" /><path d="M5 7h14" /><path d="M5 7 2 14h6L5 7Z" /><path d="M19 7l-3 7h6l-3-7Z" /><path d="M8 21h8" /></>} />,
  chat: (p) => <Icon {...p} d={<><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.9L3 21l1.9-4.7A8.4 8.4 0 0 1 4 11.5a8.5 8.5 0 0 1 8.5-8.5 8.5 8.5 0 0 1 8.5 8.5Z" /></>} />,
  up: (p) => <Icon {...p} d={<><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3Z" /><path d="M7 10l4.5-7a2.5 2.5 0 0 1 2.4 3.2L13 10h5.5a2.5 2.5 0 0 1 2.4 3.1l-1.6 6A2.5 2.5 0 0 1 16.9 21H7" /></>} />,
  down2: (p) => <Icon {...p} d={<><path d="M17 14V3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-3Z" /><path d="M17 14l-4.5 7A2.5 2.5 0 0 1 10.1 18L11 14H5.5a2.5 2.5 0 0 1-2.4-3.1l1.6-6A2.5 2.5 0 0 1 7.1 3H17" /></>} />,
  check: (p) => <Icon {...p} d="m4 12 5 5L20 6" />,
  plus: (p) => <Icon {...p} d={<><path d="M12 5v14" /><path d="M5 12h14" /></>} />,
  clock: (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>} />,
  info: (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" /></>} />,
  out: (p) => <Icon {...p} d={<><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></>} />,
  layers: (p) => <Icon {...p} d={<><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>} />,
  trend: (p) => <Icon {...p} d={<><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>} />,
  copy: (p) => <Icon {...p} d={<><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></>} />,
  users: (p) => <Icon {...p} d={<><circle cx="9" cy="8" r="3.2" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16.5 5.2a3 3 0 0 1 0 5.6" /><path d="M18 20a6 6 0 0 0-2-4.5" /></>} />,
  grid: (p) => <Icon {...p} d={<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>} />,
  quiz: (p) => <Icon {...p} d={<><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" /></>} />
};

/* ---------- 数值与算法 ---------- */
const pct = (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;

const TONE = {
  pos: { bg: '#EAF3EE', fg: '#1A5546', rule: '#2C7E78', icon: Icons.check },
  mid: { bg: '#EDF3EC', fg: '#3F5F3B', rule: '#5C8F55', icon: Icons.shield },
  warn: { bg: '#FAF0E2', fg: '#8A4E14', rule: '#B4622C', icon: Icons.alert },
  bad: { bg: '#F9EAE8', fg: '#8E2A24', rule: '#A33A32', icon: Icons.alert },
  neutral: { bg: '#F0F1EC', fg: '#5A635C', rule: '#8E978F', icon: Icons.info }
};

const gradeTone = (t) => (t >= 80 ? '#1A5546' : t >= 65 ? '#4A7A52' : t >= 50 ? '#B4622C' : '#A33A32');
const gradeWash = (t) => (t >= 80 ? '#EAF3EE' : t >= 65 ? '#EFF3EA' : t >= 50 ? '#FAF0E2' : '#F9EAE8');

const SET_MAP = { SKU_01: 'tee', SKU_02: 'jacket', SKU_03: 'hoodie', SKU_04: 'pants' };
const DIM_LABEL = { E: '环境友好度', S: '社会责任', G: '透明度与治理' };

const dimOf = (ev) => {
  if (/碳|再生|有机|PFC|材料|面料|包装|环保|回收/.test(ev.claim)) return 'E';
  if (/工|供应|劳工|SA8000|客诉|权益/.test(ev.claim)) return 'S';
  return 'G';
};

/* 溢价判定 —— 阈值来自 Q18_3（200 元基准，接受区间 5–20%） */
function evaluatePremium(p) {
  const dAbs = p.price - p.basePrice;
  const dPct = (dAbs / p.basePrice) * 100;

  if (dAbs <= 0) return {
    tier: 'zero', label: '零溢价', dPct, dAbs, tone: 'pos',
    title: '同价，直接选它',
    body: '与同类普通款同价，ESG 表现不额外收费。'
  };
  if (dPct <= 10) return {
    tier: 'low', label: '合理溢价', dPct, dAbs, tone: 'pos',
    title: '溢价在舒适区',
    body: `贵 ¥${dAbs.toFixed(0)}，落在 5–10% 的高接受区间。`
  };
  if (dPct <= 20) {
    const ok = p.certLevel === 'sku' && p.durability >= 80;
    return {
      tier: 'mid', label: '临界溢价', dPct, dAbs, tone: ok ? 'mid' : 'warn',
      title: ok ? '临界，但有依据' : '临界，缺依据',
      body: ok
        ? `贵 ¥${dAbs.toFixed(0)}，处于 10–20% 区间；有单品级认证与耐穿度支撑。`
        : `贵 ¥${dAbs.toFixed(0)}，处于 10–20% 区间，但缺少单品级认证支撑。`
    };
  }
  return {
    tier: 'high', label: '溢价过高', dPct, dAbs, tone: 'bad',
    title: '超出可接受上限',
    body: `贵 ¥${dAbs.toFixed(0)}，超过 20% 阈值；该区间接受度不足 3.5%。`
  };
}

/* 一句话结论 —— 随人群视角变化 */
function verdict(p, profile) {
  const ev = evaluatePremium(p);
  const skuN = p.evidence.filter((e) => e.level === 'sku').length;
  const open = p.disputes.filter((d) => d.status !== 'rectified');

  if (profile.id === 'C4') {
    if (p.price <= p.basePrice) return { tone: 'pos', text: `与普通款同价 ¥${p.basePrice}，耐穿度 ${p.durability}/100 —— 不额外花钱就能选它。` };
    return { tone: 'warn', text: `贵 ¥${ev.dAbs.toFixed(0)}。只看性价比的话，¥${p.basePrice} 的普通款够用。` };
  }
  if (profile.id === 'C1') {
    if (open.length) return { tone: 'bad', text: `有未结争议「${open[0].title}」，当前${open[0].statusLabel}，建议暂缓加价。` };
    if (skuN >= 2) return { tone: 'pos', text: `${skuN} 项单品级证据可查，认证编号与碳足迹均能一键溯源。` };
    return { tone: 'warn', text: `暂无单品级 ESG 证据，社媒讨论集中在版型与价格。` };
  }
  if (profile.id === 'C3') return {
    tone: p.durability >= 85 ? 'pos' : 'neutral',
    text: `好评 ${p.rating}（${p.reviews.toLocaleString()} 条），耐穿度 ${p.durability}/100，${p.repairSupport}。`
  };
  if (open.length) return { tone: 'bad', text: `存在未结争议（${open[0].statusLabel}），溢价缺乏证据支撑。` };
  if (ev.tier === 'zero') return { tone: 'pos', text: `与普通款同价 ¥${p.basePrice}，ESG 表现不额外收费。` };
  if (ev.tone === 'pos') return p.certLevel === 'sku'
    ? { tone: 'pos', text: `有单品级认证，较普通款贵 ${pct(ev.dPct)}（¥${ev.dAbs.toFixed(0)}），在合理区间内。` }
    : { tone: 'mid', text: `贵 ${pct(ev.dPct)}（¥${ev.dAbs.toFixed(0)}）在合理区间，但只有品牌级承诺，先看证据再决定。` };
  if (ev.tier === 'mid') return { tone: 'mid', text: `贵 ${pct(ev.dPct)}（¥${ev.dAbs.toFixed(0)}）接近上限，需要单品级认证才说得过去。` };
  return { tone: 'bad', text: `贵 ${pct(ev.dPct)}，超出 20% 上限，证据也不够。` };
}

/* ---------- 原子组件 ---------- */
function Grade({ grade, total, size = 'md', onImage = false }) {
  const c = gradeTone(total);
  const big = size === 'lg';
  return (
    <div className="relative shrink-0" style={{ width: big ? 76 : 52, height: big ? 76 : 52 }}>
      <div className="absolute inset-0 rounded-full"
        style={{ background: onImage ? 'rgba(247,247,243,0.94)' : c, opacity: onImage ? 1 : 0.1, backdropFilter: onImage ? 'blur(6px)' : undefined }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full" style={{ border: `1.5px solid ${c}` }}>
        <span className="font-display leading-none" style={{ color: c, fontSize: big ? 26 : 18 }}>{grade}</span>
        <span className="mt-[3px] font-ui tabular-nums" style={{ color: c, opacity: 0.75, fontSize: big ? 10 : 8.5 }}>{total}</span>
      </div>
    </div>
  );
}

function DimRow({ code, label, value, weight, onClick, active }) {
  const c = gradeTone(value);
  return (
    <button type="button" onClick={onClick}
      className={`group grid w-full grid-cols-[1fr_auto] items-center gap-x-3 rounded-xl px-2.5 py-2 text-left transition-colors ${active ? 'bg-white/80' : 'hover:bg-white/55'}`}>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-ui text-[12.5px] font-medium text-[#1B2A24]">{label}</span>
          <span className="font-ui text-[9px] tracking-[0.03em] text-[#A8B0A8]">{code} · 权重 {weight}%</span>
        </div>
        <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-[#173D33]/10">
          <div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${value}%`, background: c }} />
        </div>
      </div>
      <span className="font-display text-[17px] leading-none tabular-nums" style={{ color: c }}>{value}</span>
    </button>
  );
}

function CertTag({ level, label, small = false }) {
  const m = {
    sku: { bg: '#E4EFE8', fg: '#1A5546', icon: Icons.shield },
    brand: { bg: '#EEEFEA', fg: '#6B736A', icon: Icons.layers },
    none: { bg: '#F2EFE7', fg: '#8C8377', icon: Icons.info }
  }[level] || { bg: '#F2EFE7', fg: '#8C8377', icon: Icons.info };
  const Ic = m.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded font-ui font-medium ${small ? 'px-1.5 py-[1px] text-[9.5px]' : 'px-2 py-[3px] text-[10.5px]'}`}
      style={{ background: m.bg, color: m.fg }}>
      <Ic size={small ? 9 : 11} />{label}
    </span>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button type="button" onClick={onClick}
      className={`rounded-full px-2.5 py-[4px] font-ui text-[10.5px] font-medium transition-colors ${active ? 'bg-[#173D33] text-[#F7F7F3]' : 'bg-[#EDEFE7] text-[#5C665E] hover:bg-[#E3E6DB]'}`}>
      {children}
    </button>
  );
}

/* 品牌 mark —— 用户提供的 logo */
function Logo({ size = 34, className = '' }) {
  return <img src="assets/logo.png" alt="绿迹 EcoThread" width={size} height={size}
    className={`shrink-0 object-contain ${className}`} style={{ width: size, height: size }} />;
}
