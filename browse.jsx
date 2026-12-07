/* ============================================================
   绿迹 EcoThread — 商品浏览工作台
   ============================================================ */

/* ---------- 左：图集（玻璃托盘 + 左侧切换轴 + 大图） ---------- */
function ProductGallery({ product, allProducts, onSwitch }) {
  const idx = Math.max(0, allProducts.findIndex((p) => p.id === product.id));
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-[86px]">
      <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
        <div className="glass p-2.5 sm:p-3">
          <div className="flex gap-2.5 sm:gap-3">
            {/* 切换轴 */}
            <div className="flex w-[54px] shrink-0 flex-col gap-2.5 sm:w-[70px]">
              {allProducts.map((p) => {
                const active = p.id === product.id;
                return (
                  <button key={p.id} data-sku={p.id} onClick={() => onSwitch(p.id)}
                    aria-label={`${p.brand} ${p.name}`} aria-pressed={active}
                    className="thumb-btn group relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[12px]"
                    style={{ opacity: active ? 1 : 0.72 }}>
                    <img src={p.image} alt="" className="thumb-img h-full w-full object-cover group-hover:scale-[1.08]" />
                    <span className="pointer-events-none absolute inset-0 rounded-[12px] bg-[#173D33]" style={{ opacity: active ? 0 : 0.12 }} />
                    <span className="thumb-ring pointer-events-none absolute inset-0 rounded-[12px] ring-2 ring-inset ring-[#173D33]"
                      style={{ opacity: active ? 1 : 0 }} />
                  </button>
                );
              })}

              <div className="mt-auto flex flex-col items-center gap-1 pt-2">
                <span className="h-5 w-px bg-[#D8DCD1]" />
                <span className="font-display text-[12px] leading-none tabular-nums text-[#173D33]">{pad(idx + 1)}</span>
                <span className="font-ui text-[8px] leading-none tabular-nums text-[#A8B0A8]">{pad(allProducts.length)}</span>
              </div>
            </div>

            {/* 大图：四张叠放交叉淡入 */}
            <div className="relative flex-1 overflow-hidden rounded-[16px] bg-[#EDEBE1]" style={{ aspectRatio: '5 / 6' }}>
              {allProducts.map((p) => (
                <img key={p.id} src={p.image} alt={p.id === product.id ? p.name : ''} aria-hidden={p.id !== product.id}
                  className="stage-img absolute inset-0 h-full w-full object-cover"
                  style={{ opacity: p.id === product.id ? 1 : 0, transform: p.id === product.id ? 'scale(1)' : 'scale(1.055)' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 右：标题与价格 ---------- */
function ProductHead({ product }) {
  return (
    <div className="glass p-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-ui text-[9.5px] uppercase tracking-[0.16em] text-[#98A099]">{product.brand}</span>
        <span className="font-ui text-[9.5px] tabular-nums text-[#B8BFB7]">{product.id}</span>
      </div>
      <h1 className="mt-2 font-display text-[27px] leading-[1.22] tracking-[-0.008em] text-[#0D1B16]">{product.name}</h1>
      <p className="mt-1.5 font-ui text-[11px] text-[#8A938B]">{product.spec}</p>

      <div className="mt-4 flex items-baseline gap-2.5">
        <span className="font-display text-[32px] leading-none tabular-nums tracking-[-0.02em] text-[#0D1B16]">
          <span className="text-[16px]">¥</span>{product.price}
        </span>
        <span className="font-ui text-[11px] text-[#98A099]">同类普通款 ¥{product.basePrice}</span>
      </div>
    </div>
  );
}

/* ---------- 右：规格与行动 ---------- */
function ProductSpec({ product }) {
  return (
    <div className="glass space-y-4 p-5">
      <dl className="grid grid-cols-2 gap-x-6 divide-y divide-[#E7E9DF]">
        {product.params.map(([k, v]) => (
          <div key={k} className="flex min-w-0 items-baseline justify-between gap-2 py-2">
            <dt className="shrink-0 font-ui text-[10px] text-[#98A099]">{k}</dt>
            <dd className="truncate font-ui text-[10.5px] text-[#3A453D]" title={v}>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-3">
        <button className="flex-1 rounded-full bg-[#173D33] px-6 py-3 font-ui text-[12px] font-medium text-[#F7F7F3] shadow-[0_12px_28px_-16px_rgba(23,61,51,0.9)] transition-all hover:bg-[#1F5142] active:scale-[0.99]">
          加入购物袋
        </button>
        <div className="flex flex-wrap gap-1.5">
          {product.material.map((m) => (
            <span key={m} className="rounded-full border border-[#DFE2D7] bg-white/50 px-2.5 py-1 font-ui text-[9.5px] text-[#7C857D]">{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- 右：绿迹 ESG 信息卡 ---------- */
function EsgBoard({ product, profile, onOpenTab, activeDim }) {
  const ev = evaluatePremium(product);
  const v = verdict(product, profile);
  const t = TONE[v.tone] || TONE.neutral;
  const Tv = t.icon;
  const w = profile.weights;
  const segs = [
    { k: 'evidence', label: '认证证据', v: w.evidence, c: '#173D33' },
    { k: 'social', label: '社媒舆情', v: w.social, c: '#4E8B7B' },
    { k: 'price', label: '价格溢价', v: w.price, c: '#9CB07A' },
    { k: 'durability', label: '耐穿品质', v: w.durability, c: '#B9B49A' }
  ];
  const openN = product.disputes.filter((d) => d.status !== 'rectified').length;

  return (
    <div className="glass glass-hero glass-accent overflow-hidden">
      {/* 头部 */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E7E9DF]/80 px-5 py-3">
        <div className="flex items-center gap-2">
          <Logo size={16} />
          <span className="font-ui text-[11.5px] font-medium text-[#173D33]">绿迹 ESG 信息卡</span>
        </div>
        <div className="flex items-center gap-2">
          {openN > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-[#F9EAE8] px-1.5 py-[2px] font-ui text-[9px] font-medium text-[#8E2A24]">
              <Icons.alert size={8} />{openN} 起未结争议
            </span>
          )}
          <span className="rounded-full bg-[#F0F3EC] px-2 py-[2px] font-ui text-[9px] font-medium text-[#3A453D]">{profile.code} 视角</span>
        </div>
      </div>

      {/* 主体 */}
      <div className="grid gap-4 p-4 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-5">
        <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
          <Grade grade={product.esg.grade} total={product.esg.total} size="lg" />
          <div className="min-w-0 sm:w-full">
            <button onClick={() => onOpenTab('evidence')} className="block"><CertTag level={product.certLevel} label={product.certLevelLabel} /></button>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-[15px] tabular-nums" style={{ color: ev.tone === 'bad' ? '#A33A32' : ev.tone === 'warn' ? '#B4622C' : '#173D33' }}>
                {ev.dAbs === 0 ? '同价' : pct(ev.dPct)}
              </span>
              <span className="font-ui text-[9.5px] text-[#98A099]">{ev.label}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-baseline justify-between">
            <span className="font-ui text-[9px] uppercase tracking-[0.14em] text-[#A8B0A8]">三维度</span>
            <span className="font-ui text-[9px] text-[#B8BFB7]">点开看证据</span>
          </div>
          <DimRow code="E" label={DIM_LABEL.E} value={product.esg.E} weight={45} active={activeDim === 'E'} onClick={() => onOpenTab('evidence', 'E')} />
          <DimRow code="S" label={DIM_LABEL.S} value={product.esg.S} weight={30} active={activeDim === 'S'} onClick={() => onOpenTab('evidence', 'S')} />
          <DimRow code="G" label={DIM_LABEL.G} value={product.esg.G} weight={25} active={activeDim === 'G'} onClick={() => onOpenTab('evidence', 'G')} />

          {/* 视角权重：一条堆叠条 */}
          <div className="mt-4 border-t border-[#E7E9DF]/80 pt-3">
            <div className="flex items-baseline justify-between">
              <span className="font-ui text-[8.5px] uppercase tracking-[0.1em] text-[#B8BFB7]">{profile.code} 视角权重</span>
            </div>
            <div className="mt-1.5 flex h-[4px] w-full overflow-hidden rounded-full">
              {segs.map((s) => <span key={s.k} style={{ width: `${s.v}%`, background: s.c }} />)}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1">
              {segs.map((s) => (
                <span key={s.k} className="flex items-center gap-1 font-ui text-[9px] text-[#8A938B]">
                  <span className="h-[5px] w-[5px] rounded-full" style={{ background: s.c }} />{s.label} {s.v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 结论 */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="glass-in flex items-start gap-2.5 px-3 py-2.5" style={{ background: t.bg, borderColor: 'rgba(255,255,255,0.55)' }} aria-live="polite">
          <span className="mt-[1px] shrink-0" style={{ color: t.fg }}><Tv size={13} /></span>
          <p className="font-ui text-[11.5px] leading-[1.7]" style={{ color: t.fg }}>{v.text}</p>
        </div>
      </div>

      {/* 三个入口 */}
      <div className="grid grid-cols-3 divide-x divide-[#E7E9DF]/80 border-t border-[#E7E9DF]/80">
        {[
          { k: 'evidence', Ic: Icons.file, label: '证据溯源', sub: `${product.evidence.length} 项` },
          { k: 'social', Ic: Icons.chat, label: '舆情漂绿', sub: `${product.disputes.length} 起` },
          { k: 'compare', Ic: Icons.scale, label: '同类择优', sub: '溢价评估' }
        ].map((it) => (
          <button key={it.k} onClick={() => onOpenTab(it.k)}
            className="group flex items-center justify-center gap-2 px-2 py-3 transition-colors hover:bg-white/55">
            <it.Ic size={12} className="text-[#7C857D] group-hover:text-[#173D33]" />
            <span className="font-ui text-[10.5px] text-[#3A453D] group-hover:text-[#173D33]">{it.label}</span>
            <span className="font-ui text-[9px] tabular-nums text-[#B8BFB7]">{it.sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- 右：证据速览 ---------- */
function EvidencePreview({ product, onOpen }) {
  const rows = product.evidence.slice(0, 3);
  return (
    <div className="glass overflow-hidden">
      <div className="flex items-baseline justify-between border-b border-[#E7E9DF]/80 px-5 py-3">
        <span className="font-ui text-[11px] font-medium text-[#1B2A24]">关键证据</span>
        <button onClick={onOpen}
          className="group inline-flex items-center gap-1 font-ui text-[9.5px] text-[#7C857D] transition-colors hover:text-[#173D33]">
          全部 {product.evidence.length} 项 <Icons.right size={9} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="divide-y divide-[#EDEFE7]/70">
        {rows.map((e) => (
          <button key={e.id} onClick={onOpen}
            className="group flex w-full items-center gap-3 px-5 py-2.5 text-left transition-colors hover:bg-white/55">
            <CertTag level={e.level} label={e.level === 'sku' ? '单品级' : e.level === 'brand' ? '品牌级' : '无披露'} small />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-ui text-[10.5px] text-[#1B2A24]">{e.claim}</span>
              <span className="mt-[1px] block truncate font-ui text-[9px] text-[#A8B0A8]">
                {e.source} · {e.page}
              </span>
            </span>
            <span className="hidden shrink-0 font-ui text-[9px] text-[#98A099] sm:block">{e.verifier.startsWith('无') ? '无鉴证' : e.verifier.split(/[（(]/)[0]}</span>
            <Icons.right size={10} className="shrink-0 text-[#D3D9CD] transition-transform group-hover:translate-x-0.5 group-hover:text-[#9CB2A5]" />
          </button>
        ))}
      </div>
    </div>
  );
}
