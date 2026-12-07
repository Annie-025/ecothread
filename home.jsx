/* ============================================================
   绿迹 EcoThread — 首页
   ============================================================ */

/* ---------- 共用：顶栏 ---------- */
function Header({ page, onNav, product, onSelect, profile, onProfile, search, onSearch }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const h = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) { setOpenProfile(false); setOpenSearch(false); } };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const q = search.trim();
  const list = q ? PRODUCTS.filter((p) => p.name.includes(q) || p.brand.includes(q) || p.id.toLowerCase().includes(q.toLowerCase())) : PRODUCTS;

  return (
    <header className="sticky top-0 z-40 border-b border-white/55 bg-white/58 shadow-[0_1px_0_rgba(255,255,255,0.7),0_10px_30px_-24px_rgba(13,27,22,0.5)] backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto flex h-[62px] max-w-[1320px] items-center gap-5 px-5 lg:px-8">
        <button onClick={() => onNav('home')} className="flex shrink-0 items-center gap-2.5">
          <Logo size={38} />
          <span className="text-left leading-none">
            <span className="block font-display text-[19px] tracking-[0.02em] text-[#0D1B16]">绿迹</span>
            <span className="mt-[4px] block font-ui text-[8px] font-medium uppercase tracking-[0.24em] text-[#98A099]">EcoThread</span>
          </span>
        </button>

        <nav className="ml-1 flex items-center gap-0.5 sm:ml-3 sm:gap-1">
          {[['home', '首页'], ['browse', '商品浏览']].map(([k, l]) => (
            <button key={k} onClick={() => onNav(k)}
              className={`relative px-2 py-1.5 font-ui text-[11.5px] transition-colors sm:px-2.5 sm:text-[12px] ${page === k ? 'text-[#0D1B16]' : 'text-[#8A938B] hover:text-[#3A453D]'}`}>
              {l}
              {page === k && <span className="absolute inset-x-1.5 -bottom-[13px] h-[1.5px] bg-[#173D33] sm:inset-x-2" />}
            </button>
          ))}
        </nav>

        {page === 'browse' && (
          <div className="relative ml-2 hidden max-w-[300px] flex-1 md:block" ref={wrapRef}>
            <div className="flex items-center gap-2 rounded-full border border-[#DFE2D7] bg-white/70 px-3 py-1.5 transition-colors focus-within:border-[#9CB2A5] focus-within:bg-white">
              <Icons.search size={13} className="shrink-0 text-[#98A099]" />
              <input value={search} onChange={(e) => { onSearch(e.target.value); setOpenSearch(true); }} onFocus={() => setOpenSearch(true)}
                placeholder="搜索品牌或 SKU" aria-label="搜索商品"
                className="w-full bg-transparent font-ui text-[11.5px] text-[#1B2A24] outline-none placeholder:text-[#A8B0A8]" />
            </div>
            {openSearch && (
              <div className="absolute left-0 right-0 top-[calc(100%+7px)] z-50 overflow-hidden rounded-2xl border border-white/70 bg-white/88 shadow-[0_24px_54px_-24px_rgba(13,27,22,0.38)] backdrop-blur-2xl">
                {list.map((p) => (
                  <button key={p.id} onClick={() => { onSelect(p.id); setOpenSearch(false); onSearch(''); }}
                    className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-white/70 ${product?.id === p.id ? 'bg-[#F0F3EC]' : ''}`}>
                    <img src={p.image} alt="" className="h-8 w-8 rounded object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-ui text-[11.5px] font-medium text-[#1B2A24]">{p.brand} · {p.name}</span>
                      <span className="block font-ui text-[9.5px] text-[#98A099]">¥{p.price} · {p.certLevelLabel}</span>
                    </span>
                    <Icons.right size={12} className="shrink-0 text-[#C2C9C0]" />
                  </button>
                ))}
                {list.length === 0 && <div className="px-3 py-6 text-center font-ui text-[11px] text-[#98A099]">无匹配商品</div>}
              </div>
            )}
          </div>
        )}

        <div className="relative ml-auto shrink-0">
          <button onClick={() => setOpenProfile((v) => !v)} aria-expanded={openProfile}
            className="flex items-center gap-1.5 rounded-full border border-[#DFE2D7] bg-white/70 py-1 pl-1 pr-2.5 transition-colors hover:border-[#9CB2A5]">
            <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#173D33] font-ui text-[9.5px] font-semibold text-[#F7F7F3]">{profile.code}</span>
            <span className="hidden font-ui text-[11px] text-[#3A453D] sm:block">{profile.short}</span>
            <Icons.down size={11} className="text-[#98A099]" />
          </button>

          {openProfile && (
            <div className="absolute right-0 top-[calc(100%+9px)] z-50 w-[290px] overflow-hidden rounded-2xl border border-white/70 bg-white/88 shadow-[0_24px_54px_-24px_rgba(13,27,22,0.38)] backdrop-blur-2xl">
              <div className="border-b border-[#EFF0E9] px-3.5 py-2.5">
                <div className="font-ui text-[10.5px] font-semibold text-[#1B2A24]">决策偏好画像</div>
                <div className="mt-[2px] font-ui text-[9.5px] text-[#98A099]">K-means 四类人群 · n=300</div>
              </div>
              {Object.values(PREFERENCE_PROFILES).map((p) => (
                <button key={p.id} data-profile={p.id} onClick={() => { onProfile(p.id); setOpenProfile(false); }}
                  className={`flex w-full items-start gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-white/70 ${profile.id === p.id ? 'bg-[#F0F3EC]' : ''}`}>
                  <span className={`mt-[1px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full font-ui text-[8.5px] font-semibold ${profile.id === p.id ? 'bg-[#173D33] text-white' : 'bg-[#EDEFE7] text-[#6B736A]'}`}>{p.code}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-ui text-[11px] font-medium text-[#1B2A24]">{p.name}</span>
                      <span className="shrink-0 font-ui text-[9px] tabular-nums text-[#A8B0A8]">{p.share}</span>
                    </span>
                    <span className="mt-[2px] block font-ui text-[9.5px] leading-relaxed text-[#8A938B]">{p.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ---------- 首页 ---------- */
function Home({ onEnter, profile }) {
  const sources = [
    '品牌官网 · 可持续页面',
    '年度报告 · ESG 章节',
    '认证机构 · 证书数据库',
    '社媒 · 实测与避雷'
  ];

  const findings = [
    { k: 'ESG 排在款式与价格之后', v: '只在同类基础款之间做比较' },
    { k: '核查越费劲，越不愿深究', v: '先给结论，页码留在一跳之内' },
    { k: '分不清承诺与认证', v: '每条宣称标注适用范围' },
    { k: '争议真假难辨', v: '时间线与处置状态一并公开' }
  ];

  const tiers = [
    { level: 'sku', label: '单品级适用', desc: '认证覆盖这一件单品' },
    { level: 'brand', label: '品牌级承诺', desc: '只到集团层面，不覆盖单品' },
    { level: 'none', label: '无有效披露', desc: '找不到可核验的公开材料' }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-[1320px] px-5 pb-12 pt-12 lg:px-8 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#173D33]" />
              <span className="font-ui text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C665E]">
                服装消费 ESG 决策辅助
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(36px,5vw,64px)] font-normal leading-[1.14] tracking-[-0.015em] text-[#0D1B16]">
              做可持续的选择，<br />
              不该先做一场调研。
            </h1>

            <p className="mt-6 max-w-[38ch] font-ui text-[14px] leading-[1.9] text-[#5C665E]">
              绿迹把散落在品牌官网、ESG 报告、认证数据库与社媒里的信息，整理成可以直接采用的结论。
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button onClick={() => onEnter('SKU_01')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#173D33] px-5 py-3 font-ui text-[12.5px] font-medium text-[#F7F7F3] transition-all hover:bg-[#1F5142] active:scale-[0.985]">
                进入商品浏览
                <Icons.arrow size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <a href="#basis"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8DCD1] px-4 py-3 font-ui text-[12.5px] text-[#3A453D] transition-colors hover:border-[#9CB2A5] hover:bg-white/60">
                看设计依据
              </a>
            </div>

            <div className="mt-10 flex items-center gap-2 font-ui text-[10.5px] text-[#98A099]">
              <span className="h-[3px] w-[3px] rounded-full bg-[#C2C9C0]" />
              <span>当前视角 {profile.code} · {profile.short}</span>
            </div>
          </div>

          {/* 信息源收敛示意 */}
          <div className="lg:col-span-5">
            <div className="glass w-full max-w-[400px] p-5 sm:max-w-[520px] lg:max-w-none">
              <div className="flex items-baseline justify-between">
                <span className="font-ui text-[9px] uppercase tracking-[0.16em] text-[#A8B0A8]">一次判断要翻的地方</span>
              </div>

              <ul className="mt-3.5 space-y-0">
                {sources.map((s, i) => (
                  <li key={s} className="flex items-center gap-2.5 border-b border-[#E7E9DF]/70 py-2.5 last:border-0">
                    <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#C9CFC6]" />
                    <span className="font-ui text-[11px] text-[#8A938B]">{s}</span>
                  </li>
                ))}
              </ul>

              <div className="my-4 flex items-center gap-2.5">
                <span className="h-px flex-1 bg-[#DDE1D5]/80" />
                <span className="font-ui text-[9px] tracking-[0.08em] text-[#A8B0A8]">收敛为</span>
                <span className="h-px flex-1 bg-[#DDE1D5]/80" />
              </div>

              <div className="rounded-2xl bg-[#173D33] p-5 shadow-[0_18px_36px_-24px_rgba(13,27,22,0.9)]">
                <div className="font-ui text-[9px] uppercase tracking-[0.16em] text-[#9DBBA9]">绿迹输出</div>
                <div className="mt-2.5 font-display text-[19px] leading-snug text-[#F7F7F3]">
                  一条带证据等级的结论
                </div>
                <div className="mt-2 font-ui text-[10px] leading-relaxed text-[#9DBBA9]">
                  需要时，再点开页码与原文
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 设计依据 */}
      <section id="basis" className="mx-auto max-w-[1320px] px-5 pb-5 lg:px-8">
        <div className="glass p-6 sm:p-9 lg:p-12">
          <div className="flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#173D33]" />
            <span className="font-ui text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C665E]">设计依据</span>
          </div>

          <h2 className="mt-5 max-w-[22ch] font-display text-[clamp(25px,3.2vw,38px)] leading-[1.22] tracking-[-0.01em] text-[#0D1B16]">
            每个界面位置，都对应一条真实的阻力。
          </h2>
          <p className="mt-4 max-w-[46ch] font-ui text-[12px] leading-[1.85] text-[#7C857D]">
            依据来自项目组完成的深度访谈与问卷研究 —— 阻力不在意愿，而在核查的成本。
          </p>

          <div className="mt-9 grid gap-x-12 gap-y-4 lg:mt-11 lg:grid-cols-[minmax(0,200px)_1fr]">
            <h3 className="font-ui text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#7C857D]">从阻力到界面</h3>
            <div className="max-w-[780px] divide-y divide-[#DDE1D5]/80 border-t border-[#D8DCD1]/80">
              {findings.map((f) => (
                <div key={f.k} className="grid grid-cols-[minmax(0,1fr)_14px_minmax(0,1.15fr)] items-baseline gap-x-4 py-4 sm:gap-x-6">
                  <span className="font-ui text-[12.5px] leading-relaxed text-[#1B2A24]">{f.k}</span>
                  <span className="text-center font-ui text-[11px] text-[#C2C9C0]">→</span>
                  <span className="font-ui text-[11.5px] leading-relaxed text-[#7C857D]">{f.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 证据分级 */}
      <section className="mx-auto max-w-[1320px] px-5 pb-5 lg:px-8">
        <div className="glass p-6 sm:p-9 lg:p-12">
          <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(23px,2.8vw,32px)] leading-[1.25] tracking-[-0.01em] text-[#0D1B16]">
                先分清承诺与证据。
              </h2>
              <p className="mt-3 max-w-[36ch] font-ui text-[11.5px] leading-[1.85] text-[#7C857D]">
                品牌最常做的，是用集团层面的愿景回答单品层面的问题。绿迹逐条标注每条宣称实际覆盖到哪里。
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#DDE1D5]/80 border-y border-[#D8DCD1]/80">
                {tiers.map((t) => (
                  <div key={t.level} className="flex items-center gap-4 py-3.5">
                    <CertTag level={t.level} label={t.label} />
                    <span className="font-ui text-[11.5px] text-[#7C857D]">{t.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 收尾 */}
      <section className="mx-auto max-w-[1320px] px-5 pb-16 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-[22px] bg-[#173D33] shadow-[0_36px_70px_-42px_rgba(13,27,22,0.95)]">
          <div className="pointer-events-none absolute -right-20 -top-24 h-[300px] w-[300px] rounded-full bg-[#4E8B7B]/40 blur-[70px]" />
          <div className="pointer-events-none absolute -bottom-28 left-1/4 h-[240px] w-[240px] rounded-full bg-[#9CB07A]/25 blur-[70px]" />
          <div className="relative flex flex-wrap items-center justify-between gap-6 px-7 py-10 sm:px-10 lg:px-12">
            <div>
              <p className="font-display text-[clamp(20px,2.4vw,28px)] leading-snug text-[#F7F7F3]">
                证据先于结论。
              </p>
              <p className="mt-2 font-ui text-[11px] text-[#A8C0B0]">演示数据为公开信息结构的脱敏重构。</p>
            </div>
            <button onClick={() => onEnter('SKU_01')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F7F7F3] px-5 py-2.5 font-ui text-[12px] font-medium text-[#173D33] transition-transform hover:scale-[1.02] active:scale-[0.99]">
              开始浏览 <Icons.arrow size={13} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
