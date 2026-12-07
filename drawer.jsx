/* ============================================================
   绿迹 EcoThread — 核查工作台抽屉
   ============================================================ */

/* ---------- Tab 1 证据 ---------- */
function EvidenceTab({ product, focusDim, onExcerpt }) {
  const [dim, setDim] = useState(focusDim || 'ALL');
  useEffect(() => { setDim(focusDim || 'ALL'); }, [focusDim, product.id]);

  const list = product.evidence.filter((e) => dim === 'ALL' || dimOf(e) === dim);
  const cnt = (lv) => product.evidence.filter((e) => e.level === lv).length;

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[#DCE5D8] bg-[#F4F8F0]/80 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-ui text-[11px] font-medium text-[#173D33]">认证适用范围</span>
          <CertTag level={product.certLevel} label={product.certLevelLabel} />
        </div>
        <p className="mt-1.5 font-ui text-[10.5px] leading-[1.7] text-[#5C665E]">{product.certHeadline}</p>
        <div className="mt-2.5 flex gap-4 border-t border-[#E3EBDD] pt-2">
          {[['单品级', cnt('sku'), '#173D33'], ['品牌级', cnt('brand'), '#8A938B'], ['无披露', cnt('none'), '#B8BFB7']].map(([l, n, c]) => (
            <span key={l} className="flex items-baseline gap-1 font-ui text-[9.5px] text-[#8A938B]">
              {l} <b className="font-display text-[12px] tabular-nums" style={{ color: c }}>{n}</b>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <Chip active={dim === 'ALL'} onClick={() => setDim('ALL')}>全部</Chip>
        {Object.keys(DIM_LABEL).map((k) => <Chip key={k} active={dim === k} onClick={() => setDim(k)}>{k} {DIM_LABEL[k]}</Chip>)}
      </div>

      <div className="space-y-2">
        {list.map((e) => (
          <article key={e.id} className="rounded-2xl border border-[#E7E9DF] bg-white/70 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-ui text-[11.5px] leading-[1.6] text-[#1B2A24]">{e.claim}</h4>
              <CertTag level={e.level} label={e.levelLabel} small />
            </div>
            <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#EFF0E9] pt-2.5">
              {[['来源', e.source], ['位置', e.page], ['年份', e.year], ['鉴证', e.verifier]].map(([k, val]) => (
                <div key={k} className="min-w-0">
                  <dt className="font-ui text-[8.5px] uppercase tracking-[0.1em] text-[#B8BFB7]">{k}</dt>
                  <dd className={`mt-[1px] font-ui text-[10px] leading-snug ${k === '鉴证' && val.startsWith('无') ? 'text-[#B4622C]' : 'text-[#3A453D]'}`}>{val}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="truncate font-ui text-[9.5px] text-[#A8B0A8]" title={e.scope}>{e.scope}</span>
              <button onClick={() => onExcerpt(e)}
                className="flex shrink-0 items-center gap-1 rounded-full border border-[#DFE2D7] px-2 py-[2px] font-ui text-[9.5px] text-[#3A453D] transition-colors hover:border-[#9CB2A5] hover:text-[#173D33]">
                原文 <Icons.out size={8} />
              </button>
            </div>
          </article>
        ))}
        {list.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#D3D9CD]/80 py-10 text-center font-ui text-[10.5px] text-[#A8B0A8]">
            该维度无独立披露
          </div>
        )}
      </div>

      <p className="font-ui text-[9.5px] leading-relaxed text-[#A8B0A8]">
        证据按产品级适用性排序 —— 品牌级承诺不等于该单品合规。
      </p>
    </div>
  );
}

/* ---------- Tab 2 舆情 ---------- */
function Donut({ data }) {
  const total = data.pos + data.neutral + data.neg;
  const segs = [
    { v: data.pos, c: '#173D33', label: '正面' },
    { v: data.neutral, c: '#C6BC9C', label: '中立' },
    { v: data.neg, c: '#A33A32', label: '负面' }
  ];
  const R = 31, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="flex items-center gap-4">
      <div className="relative shrink-0">
        <svg width="82" height="82" viewBox="0 0 82 82" className="-rotate-90">
          <circle cx="41" cy="41" r={R} fill="none" stroke="#EFF0E9" strokeWidth="9" />
          {segs.map((s, i) => {
            const len = (s.v / total) * C;
            const el = <circle key={i} cx="41" cy="41" r={R} fill="none" stroke={s.c} strokeWidth="9"
              strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc}
              style={{ transition: 'stroke-dasharray .7s ease, stroke-dashoffset .7s ease' }} />;
            acc += len; return el;
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-[15px] leading-none tabular-nums text-[#173D33]">{data.pos}</span>
          <span className="mt-[2px] font-ui text-[7.5px] text-[#A8B0A8]">% 正面</span>
        </div>
      </div>
      <div className="flex-1 space-y-1.5">
        {segs.map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <span className="h-[6px] w-[6px] rounded-full" style={{ background: s.c }} />
            <span className="font-ui text-[10px] text-[#5C665E]">{s.label}</span>
            <span className="ml-auto font-ui text-[10.5px] font-medium tabular-nums text-[#1B2A24]">{s.v}%</span>
          </div>
        ))}
        <div className="pt-0.5 font-ui text-[8.5px] text-[#B8BFB7]">n={total} · 已过滤营销通稿</div>
      </div>
    </div>
  );
}

function SocialTab({ product, onReport, reported }) {
  const [platform, setPlatform] = useState('ALL');
  const [sortBy, setSortBy] = useState('heat');
  const [onlyNeg, setOnlyNeg] = useState(false);
  useEffect(() => { setPlatform('ALL'); setSortBy('heat'); setOnlyNeg(false); }, [product.id]);

  const rank = { high: 3, mid: 2, low: 1 };
  const list = useMemo(() => {
    let l = product.posts.slice();
    if (platform !== 'ALL') l = l.filter((p) => p.platform === platform);
    if (onlyNeg) l = l.filter((p) => p.sentiment === 'neg');
    l.sort((a, b) => (sortBy === 'heat' ? b.heat - a.heat : rank[b.credibility] - rank[a.credibility] || b.heat - a.heat));
    return l;
  }, [product, platform, sortBy, onlyNeg]);

  const st = {
    rectified: { bg: '#E4EFE8', fg: '#1A5546', Ic: Icons.shield },
    partial: { bg: '#FAF0E2', fg: '#8A4E14', Ic: Icons.alert },
    ignored: { bg: '#F9EAE8', fg: '#8E2A24', Ic: Icons.clock }
  };
  const se = {
    pos: { c: '#1A5546', t: '正面', Ic: Icons.up },
    neutral: { c: '#8A938B', t: '中立', Ic: Icons.info },
    neg: { c: '#8E2A24', t: '负面', Ic: Icons.down2 }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E7E9DF] bg-white/70 p-3.5">
        <div className="mb-2.5 flex items-baseline justify-between">
          <span className="font-ui text-[11px] font-medium text-[#1B2A24]">情绪分布</span>
          <span className="font-ui text-[9px] text-[#B8BFB7]">小红书 / 抖音</span>
        </div>
        <Donut data={product.sentiment} />
      </div>

      <div>
        <div className="mb-2 flex items-baseline gap-2">
          <span className="font-ui text-[11px] font-medium text-[#1B2A24]">漂绿争议</span>
          <span className="font-ui text-[9px] tabular-nums text-[#A8B0A8]">{product.disputes.length}</span>
        </div>

        {product.disputes.length === 0 ? (
          <div className="flex items-center gap-2 rounded-2xl border border-[#DCE5D8] bg-[#F4F8F0]/80 px-3 py-2.5">
            <Icons.shield size={12} className="shrink-0 text-[#2C7E78]" />
            <span className="font-ui text-[10px] text-[#3A453D]">近 12 个月无环保 / 劳工类公开争议。</span>
          </div>
        ) : (
          <div className="space-y-2">
            {product.disputes.map((d) => {
              const s = st[d.status];
              const Si = s.Ic;
              return (
                <div key={d.id} className="overflow-hidden rounded-2xl border border-[#E7E9DF] bg-white/70">
                  <div className="p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-ui text-[11px] leading-[1.55] text-[#1B2A24]">{d.title}</h4>
                      <span className="flex shrink-0 items-center gap-1 rounded-full px-1.5 py-[2px] font-ui text-[8.5px] font-medium" style={{ background: s.bg, color: s.fg }}>
                        <Si size={8} />{d.statusLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 font-ui text-[10px] leading-[1.65] text-[#7C857D]">{d.summary}</p>
                  </div>
                  <ol className="border-t border-[#EFF0E9] bg-white/35 px-3.5 py-2.5">
                    {d.timeline.map((t, i) => (
                      <li key={i} className="relative flex gap-2.5 pb-2 last:pb-0">
                        <span className="relative flex w-2.5 shrink-0 justify-center">
                          <span className="mt-[4px] h-[5px] w-[5px] rounded-full"
                            style={{ background: i === d.timeline.length - 1 ? s.fg : '#C9CFC6' }} />
                          {i < d.timeline.length - 1 && <span className="absolute top-[9px] h-full w-px bg-[#E3E5DB]" />}
                        </span>
                        <span className="min-w-0">
                          <span className="mr-1.5 font-ui text-[9px] tabular-nums text-[#B8BFB7]">{t.date}</span>
                          <span className="font-ui text-[9.5px] leading-[1.65] text-[#5C665E]">{t.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Chip active={platform === 'ALL'} onClick={() => setPlatform('ALL')}>全部</Chip>
          <Chip active={platform === '小红书'} onClick={() => setPlatform('小红书')}>小红书</Chip>
          <Chip active={platform === '抖音'} onClick={() => setPlatform('抖音')}>抖音</Chip>
          <div className="ml-auto flex items-center gap-[2px] rounded-full bg-[#EDEFE7] p-[2px]">
            {[['heat', '热度'], ['cred', '可信']].map(([k, l]) => (
              <button key={k} onClick={() => setSortBy(k)}
                className={`rounded-full px-2 py-[2px] font-ui text-[9.5px] transition-colors ${sortBy === k ? 'bg-white text-[#173D33]' : 'text-[#8A938B]'}`}>{l}</button>
            ))}
          </div>
          <button onClick={() => setOnlyNeg((v) => !v)}
            className={`rounded-full px-2 py-[3px] font-ui text-[9.5px] transition-colors ${onlyNeg ? 'bg-[#F9EAE8] text-[#8E2A24]' : 'bg-[#EDEFE7] text-[#8A938B]'}`}>仅质疑</button>
        </div>

        <div className="space-y-2">
          {list.map((p, i) => {
            const ss = se[p.sentiment];
            const Ss = ss.Ic;
            return (
              <article key={i} className="rounded-2xl border border-[#E7E9DF] bg-white/70 p-3">
                <div className="flex items-center gap-1.5">
                  <span className={`rounded-full px-1.5 py-[1px] font-ui text-[8.5px] font-medium ${p.platform === '小红书' ? 'bg-[#F8EBEC] text-[#9C4440]' : 'bg-[#EDF0F3] text-[#44505A]'}`}>{p.platform}</span>
                  <span className="font-ui text-[8.5px] text-[#A8B0A8]">{p.tag}</span>
                  <span className="ml-auto flex items-center gap-[2px] font-ui text-[8.5px]" style={{ color: ss.c }}><Ss size={8} />{ss.t}</span>
                </div>
                <h4 className="mt-1.5 font-ui text-[11px] leading-[1.55] text-[#1B2A24]">{p.title}</h4>
                <p className="line-clamp-2 mt-1 font-ui text-[10px] leading-[1.65] text-[#7C857D]">{p.excerpt}</p>
                <div className="mt-1.5 flex items-center gap-2 font-ui text-[8.5px] text-[#B8BFB7]">
                  <span>{p.author}</span><span>{p.date}</span>
                  <span className="ml-auto flex items-center gap-1 tabular-nums"><Icons.trend size={8} />{p.heat.toLocaleString()}</span>
                </div>
              </article>
            );
          })}
          {list.length === 0 && <div className="py-8 text-center font-ui text-[10px] text-[#A8B0A8]">无匹配内容</div>}
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-[#D3D9CD]/80 bg-white/40 p-3.5">
        <div className="flex items-start gap-2.5">
          <Icons.users size={13} className="mt-[1px] shrink-0 text-[#2C7E78]" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="font-ui text-[11px] font-medium text-[#1B2A24]">众包纠偏</span>
              <span className="font-ui text-[8.5px] text-[#B8BFB7]">本月 {product.community} 条</span>
            </div>
            <p className="mt-1 font-ui text-[9.5px] leading-[1.6] text-[#8A938B]">吊牌与宣传不符、或亲身耐穿体验。</p>
            <button onClick={onReport} disabled={reported}
              className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-ui text-[9.5px] font-medium transition-colors ${reported ? 'bg-[#E4EFE8] text-[#1A5546]' : 'bg-[#173D33] text-[#F7F7F3] hover:bg-[#1F5142]'}`}>
              {reported ? <><Icons.check size={9} />已提交</> : <><Icons.plus size={9} />反馈实测</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Tab 3 对比 ---------- */
function CompareTab({ product, allProducts, onSwitchSku }) {
  const [onlyLow, setOnlyLow] = useState(false);
  const [onlySku, setOnlySku] = useState(false);
  const [anchor, setAnchor] = useState(product.id);
  useEffect(() => { setAnchor(product.id); setOnlyLow(false); setOnlySku(false); }, [product.id]);

  const set = COMPETITOR_SETS[SET_MAP[product.id]];
  const rows = useMemo(() => set.map((r) => (r.isCurrent ? {
    ...r, brand: product.brand, name: product.name, cert: product.certLevel,
    durability: product.durability, rating: product.rating, esg: { total: product.esg.total, grade: product.esg.grade }
  } : r)), [product, set]);

  const anchorPrice = (rows.find((r) => r.id === anchor) || rows[0]).price;
  const delta = (price) => ((price - anchorPrice) / anchorPrice) * 100;
  const filtered = rows.filter((r) => (!onlyLow || delta(r.price) <= 10) && (!onlySku || r.cert === 'sku'));

  const ev = evaluatePremium(product);
  const t = TONE[ev.tone] || TONE.neutral;
  const pos = (v) => Math.max(0, Math.min(100, (v / 30) * 100));

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-[#E7E9DF] bg-white/70">
        <div className="flex items-baseline justify-between border-b border-[#EFF0E9] px-3.5 py-2.5">
          <span className="font-ui text-[11px] font-medium text-[#1B2A24]">绿色溢价评估</span>
          <span className="font-ui text-[9px] text-[#B8BFB7]">200 元基准</span>
        </div>

        <div className="p-3.5">
          <div className="flex items-end gap-2">
            <div>
              <div className="font-ui text-[9px] text-[#A8B0A8]">普通款</div>
              <div className="font-display text-[17px] leading-tight tabular-nums text-[#5C665E]">¥{product.basePrice}</div>
            </div>
            <Icons.right size={11} className="mb-1.5 text-[#C9CFC6]" />
            <div>
              <div className="font-ui text-[9px] text-[#A8B0A8]">本品</div>
              <div className="font-display text-[17px] leading-tight tabular-nums text-[#0D1B16]">¥{product.price}</div>
            </div>
            <div className="ml-auto text-right">
              <div className="font-ui text-[9px] text-[#A8B0A8]">溢价</div>
              <div className="font-display text-[19px] leading-tight tabular-nums" style={{ color: t.fg }}>
                {ev.dAbs === 0 ? '0%' : pct(ev.dPct)}
              </div>
            </div>
          </div>

          <div className="relative mt-7">
            <span className="absolute -translate-x-1/2 transition-all duration-500" style={{ left: `${pos(Math.abs(ev.dPct))}%`, top: -19 }}>
              <span className="block whitespace-nowrap rounded-sm px-1.5 py-[1px] font-ui text-[8.5px] font-semibold text-white" style={{ background: t.fg }}>
                {ev.dAbs === 0 ? '0%' : pct(ev.dPct)}
              </span>
              <span className="mx-auto block h-[6px] w-px" style={{ background: t.fg }} />
            </span>

            <div className="relative h-[5px] w-full overflow-hidden rounded-full bg-[#EFF0E9]">
              <div className="absolute inset-y-0 left-0" style={{ width: `${pos(10)}%`, background: '#2C7E78' }} />
              <div className="absolute inset-y-0" style={{ left: `${pos(10)}%`, width: `${pos(20) - pos(10)}%`, background: '#C6BC9C' }} />
              <div className="absolute inset-y-0 right-0" style={{ left: `${pos(20)}%`, background: '#D8B0A8' }} />
            </div>

            <div className="relative mt-1.5 h-3">
              {[0, 10, 20, 30].map((v) => (
                <span key={v} className="absolute -translate-x-1/2 font-ui text-[8.5px] tabular-nums text-[#B8BFB7]" style={{ left: `${pos(v)}%`, top: 0 }}>
                  {v === 30 ? '30%+' : `${v}%`}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 rounded-[2px] px-3 py-2.5" style={{ background: t.bg }}>
            <div className="font-ui text-[11px] font-medium" style={{ color: t.fg }}>{ev.title}</div>
            <p className="mt-1 font-ui text-[10px] leading-[1.65]" style={{ color: t.fg, opacity: 0.88 }}>{ev.body}</p>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <span className="font-ui text-[11px] font-medium text-[#1B2A24]">同品类对比</span>
          <button onClick={() => setOnlyLow((v) => !v)}
            className={`ml-1 flex items-center gap-1 rounded-full px-2 py-[3px] font-ui text-[9.5px] transition-colors ${onlyLow ? 'bg-[#E4EFE8] text-[#1A5546]' : 'bg-[#EDEFE7] text-[#8A938B]'}`}>
            {onlyLow && <Icons.check size={8} />}溢价 ≤10%
          </button>
          <button onClick={() => setOnlySku((v) => !v)}
            className={`flex items-center gap-1 rounded-full px-2 py-[3px] font-ui text-[9.5px] transition-colors ${onlySku ? 'bg-[#E4EFE8] text-[#1A5546]' : 'bg-[#EDEFE7] text-[#8A938B]'}`}>
            {onlySku && <Icons.check size={8} />}单品级认证
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E7E9DF] bg-white/70">
          <table className="w-full min-w-[400px] border-collapse">
            <thead>
              <tr className="border-b border-[#EDEFE7] bg-white/45">
                {['商品', '价格', '价差', '耐穿', 'ESG', '认证'].map((h, i) => (
                  <th key={h} className={`px-2 py-2 font-ui text-[8.5px] font-medium uppercase tracking-[0.08em] text-[#A8B0A8] ${i === 0 ? 'text-left' : i === 5 ? 'text-left' : 'text-right'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F3ED]">
              {filtered.map((r) => {
                const d = delta(r.price);
                const isA = r.id === anchor;
                return (
                  <tr key={r.id} className={r.isCurrent ? 'bg-[#F8FAF4]' : ''}>
                    <td className="px-2 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setAnchor(r.id)} aria-label="设为基准"
                          className={`grid h-3 w-3 shrink-0 place-items-center rounded-full border transition-colors ${isA ? 'border-[#173D33] bg-[#173D33]' : 'border-[#C9CFC6] hover:border-[#9CB2A5]'}`}>
                          {isA && <span className="h-[3px] w-[3px] rounded-full bg-white" />}
                        </button>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="truncate font-ui text-[10px] font-medium text-[#1B2A24]">{r.brand}</span>
                            {r.isCurrent && <span className="shrink-0 font-ui text-[7.5px] text-[#2C7E78]">当前</span>}
                          </div>
                          <div className="truncate font-ui text-[8.5px] text-[#B8BFB7]" title={r.name}>{r.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-ui text-[10px] tabular-nums text-[#1B2A24]">¥{r.price}</td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-ui text-[9.5px] tabular-nums"
                      style={{ color: isA ? '#B8BFB7' : Math.abs(d) <= 10 ? '#1A5546' : d > 20 ? '#A33A32' : '#B4622C' }}>
                      {isA ? '基准' : pct(d)}
                    </td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-ui text-[9.5px] tabular-nums text-[#5C665E]">{r.durability}</td>
                    <td className="px-2 py-2.5 text-right">
                      {r.esg ? (
                        <span className="font-display text-[11px] tabular-nums" style={{ color: gradeTone(r.esg.total) }}>{r.esg.total}</span>
                      ) : <span className="font-ui text-[8.5px] text-[#B8BFB7]">—</span>}
                    </td>
                    <td className="px-2 py-2.5"><CertTag level={r.cert} label={r.cert === 'sku' ? '单品级' : r.cert === 'brand' ? '品牌级' : '无'} small /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="px-3 py-7 text-center">
              <div className="font-ui text-[10px] text-[#A8B0A8]">无匹配商品</div>
              <button onClick={() => { setOnlyLow(false); setOnlySku(false); }}
                className="mt-1.5 font-ui text-[9.5px] text-[#2C7E78] underline underline-offset-2">清除筛选</button>
            </div>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="font-ui text-[9px] text-[#B8BFB7]">切换：</span>
          {allProducts.filter((p) => p.id !== product.id).map((p) => (
            <button key={p.id} onClick={() => onSwitchSku(p.id)}
              className="rounded-full border border-[#DFE2D7] px-2 py-[2px] font-ui text-[9px] text-[#5C665E] transition-colors hover:border-[#9CB2A5] hover:text-[#173D33]">
              {p.brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- 抽屉 ---------- */
function Drawer({ open, tab, onTab, product, allProducts, focusDim, onClose, onExcerpt, onSwitchSku, onReport, reported }) {
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open && window.innerWidth < 1024 ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const tabs = [
    { k: 'evidence', label: '证据', Ic: Icons.file },
    { k: 'social', label: '舆情', Ic: Icons.chat },
    { k: 'compare', label: '对比', Ic: Icons.scale }
  ];

  return (
    <>
      <div onClick={onClose} aria-hidden="true"
        className={`fixed inset-0 z-40 bg-[#0D1B16]/22 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
      <aside aria-hidden={!open}
        className={`fixed right-0 top-0 z-50 flex h-[100dvh] w-full flex-col border-l border-white/60 bg-[#F7F7F3]/94 shadow-[-30px_0_70px_-32px_rgba(13,27,22,0.45)] backdrop-blur-2xl transition-transform duration-[420ms] sm:w-[428px] xl:w-[468px] ${open ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <div className="flex items-start justify-between gap-3 border-b border-[#E7E9DF]/80 bg-white/45 px-4 pb-2.5 pt-3.5">
          <div className="min-w-0">
            <div className="font-ui text-[11.5px] font-medium text-[#0D1B16]">核查工作台</div>
            <div className="mt-1 truncate font-ui text-[9.5px] text-[#98A099]">{product.brand} · {product.name}</div>
          </div>
          <button onClick={onClose} aria-label="关闭"
            className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[#98A099] transition-colors hover:bg-[#F0F1EC] hover:text-[#1B2A24]">
            <Icons.x size={13} />
          </button>
        </div>

        <div className="flex border-b border-[#E7E9DF]/80 bg-white/45 px-3">
          {tabs.map((t) => {
            const active = tab === t.k;
            return (
              <button key={t.k} onClick={() => onTab(t.k)}
                className={`relative flex flex-1 items-center justify-center gap-1.5 py-2.5 font-ui text-[10.5px] transition-colors ${active ? 'text-[#173D33]' : 'text-[#98A099] hover:text-[#5C665E]'}`}>
                <t.Ic size={11} />{t.label}
                {active && <span className="absolute inset-x-3 bottom-0 h-[1.5px] bg-[#173D33]" />}
              </button>
            );
          })}
        </div>

        <div key={tab + product.id} className="flex-1 overflow-y-auto p-3.5" style={{ animation: 'fadeUp .3s ease-out' }}>
          {tab === 'evidence' && <EvidenceTab product={product} focusDim={focusDim} onExcerpt={onExcerpt} />}
          {tab === 'social' && <SocialTab product={product} onReport={onReport} reported={reported} />}
          {tab === 'compare' && <CompareTab product={product} allProducts={allProducts} onSwitchSku={onSwitchSku} />}
        </div>

        <div className="border-t border-[#E7E9DF]/80 bg-white/45 px-4 py-2 font-ui text-[8.5px] text-[#B8BFB7]">
          演示数据 · 公开信息的脱敏重构
        </div>
      </aside>
    </>
  );
}

/* ---------- 原文浮窗 ---------- */
function ExcerptModal({ ev, onClose }) {
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    if (ev) document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [ev, onClose]);

  if (!ev) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[#0D1B16]/38 backdrop-blur-[3px]" style={{ animation: 'fadeIn .18s ease-out' }} onClick={onClose} />
      <div className="relative w-full max-w-[500px] overflow-hidden rounded-t-[22px] bg-[#F7F7F3]/96 shadow-[0_40px_80px_-30px_rgba(13,27,22,0.55)] backdrop-blur-2xl sm:rounded-[22px]"
        style={{ animation: 'popIn .3s cubic-bezier(0.16,1,0.3,1)' }}>
        <div className="flex items-start justify-between gap-3 border-b border-[#E7E9DF]/80 bg-white/55 px-4 py-3">
          <div className="min-w-0">
            <div className="font-ui text-[8.5px] uppercase tracking-[0.14em] text-[#B8BFB7]">原文摘录</div>
            <h3 className="mt-1 font-ui text-[11.5px] leading-snug text-[#1B2A24]">{ev.source}</h3>
          </div>
          <button onClick={onClose} aria-label="关闭" className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[#98A099] hover:bg-[#F0F1EC]">
            <Icons.x size={13} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <CertTag level={ev.level} label={ev.levelLabel} small />
            <span className="font-ui text-[9px] text-[#A8B0A8]">{ev.page}</span>
            <span className="font-ui text-[9px] tabular-nums text-[#B8BFB7]">{ev.year}</span>
          </div>

          <blockquote className="mt-3 border-l-2 border-[#9CB2A5] bg-white/60 px-3.5 py-3 font-ui text-[11px] leading-[1.9] text-[#3A453D]">
            {ev.excerpt}
          </blockquote>

          <dl className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-white/55 p-3">
            <div>
              <dt className="font-ui text-[8.5px] uppercase tracking-[0.1em] text-[#B8BFB7]">鉴证机构</dt>
              <dd className={`mt-[2px] font-ui text-[10px] ${ev.verifier.startsWith('无') ? 'text-[#B4622C]' : 'text-[#173D33]'}`}>{ev.verifier}</dd>
            </div>
            <div>
              <dt className="font-ui text-[8.5px] uppercase tracking-[0.1em] text-[#B8BFB7]">适用范围</dt>
              <dd className="mt-[2px] font-ui text-[10px] leading-snug text-[#3A453D]">{ev.scope}</dd>
            </div>
          </dl>
        </div>

        <div className="flex gap-2 border-t border-[#E7E9DF]/80 bg-white/55 px-4 py-3">
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#DFE2D7] py-2 font-ui text-[10.5px] text-[#3A453D] transition-colors hover:border-[#9CB2A5] hover:text-[#173D33]">
            <Icons.copy size={10} />复制引用
          </button>
          <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#173D33] py-2 font-ui text-[10.5px] font-medium text-[#F7F7F3] transition-colors hover:bg-[#1F5142]">
            <Icons.out size={10} />前往核验
          </button>
        </div>
      </div>
    </div>
  );
}
