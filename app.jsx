/* ============================================================
   绿迹 EcoThread — 根组件
   ============================================================ */

function App() {
  const [page, setPage] = useState('home');
  const [skuId, setSkuId] = useState('SKU_01');
  const [profileId, setProfileId] = useState('C2');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('evidence');
  const [focusDim, setFocusDim] = useState(null);
  const [search, setSearch] = useState('');
  const [excerpt, setExcerpt] = useState(null);
  const [reported, setReported] = useState([]);

  const product = PRODUCTS.find((p) => p.id === skuId);
  const profile = PREFERENCE_PROFILES[profileId];

  const openTab = useCallback((tab, dim) => {
    setDrawerTab(tab);
    setFocusDim(dim || null);
    setDrawerOpen(true);
  }, []);

  const enter = useCallback((id) => {
    setSkuId(id);
    setPage('browse');
    setDrawerOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const nav = useCallback((p) => {
    setPage(p);
    setDrawerOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const switchSku = useCallback((id) => { setSkuId(id); setDrawerOpen(false); }, []);
  const handleReport = useCallback(() => setReported((prev) => (prev.includes(skuId) ? prev : [...prev, skuId])), [skuId]);

  return (
    <div className="min-h-[100dvh] bg-[#F7F7F3] text-[#1B2A24]">
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform: translateY(5px);} to { opacity:1; transform:none;} }
        @keyframes fadeIn { from { opacity:0;} to { opacity:1;} }
        @keyframes popIn { from { opacity:0; transform: translateY(14px);} to { opacity:1; transform:none;} }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
        ::selection { background:#CFE0D4; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
        ::-webkit-scrollbar { width:7px; height:7px; }
        ::-webkit-scrollbar-thumb { background:#D3D9CD; border-radius:99px; }
        ::-webkit-scrollbar-track { background:transparent; }
        @media (prefers-reduced-motion: reduce) { * { animation-duration:0.01ms !important; transition-duration:0.01ms !important; } }
      `}</style>

      <Header page={page} onNav={nav} product={product} onSelect={enter}
        profile={profile} onProfile={setProfileId} search={search} onSearch={setSearch} />

      {page === 'home' ? (
        <Home onEnter={enter} profile={profile} />
      ) : (
        <main className="mx-auto max-w-[1320px] px-5 pb-14 pt-6 lg:px-8">
          <div className="grid items-start gap-x-10 gap-y-6 lg:grid-cols-12">
            <ProductGallery product={product} allProducts={PRODUCTS} onSwitch={switchSku} />
            <div className="space-y-5 lg:col-span-7">
              <ProductHead product={product} />
              <EsgBoard product={product} profile={profile} onOpenTab={openTab} activeDim={focusDim} />
              <ProductSpec product={product} />
              <EvidencePreview product={product} onOpen={() => openTab('evidence')} />
            </div>          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E5DB] pt-4">
            <span className="font-ui text-[9.5px] text-[#A8B0A8]">
              数据为公开信息结构的脱敏重构 · 不代表真实品牌评价
            </span>
            <button onClick={() => nav('home')}
              className="group inline-flex items-center gap-1.5 font-ui text-[9.5px] text-[#7C857D] transition-colors hover:text-[#173D33]">
              回到首页 <Icons.arrow size={10} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </main>
      )}

      <Drawer open={drawerOpen} tab={drawerTab} onTab={setDrawerTab} product={product}
        allProducts={PRODUCTS} focusDim={focusDim} onClose={() => setDrawerOpen(false)}
        onExcerpt={setExcerpt} onSwitchSku={switchSku} onReport={handleReport}
        reported={reported.includes(product.id)} />

      <ExcerptModal ev={excerpt} onClose={() => setExcerpt(null)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
