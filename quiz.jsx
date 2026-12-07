/* ============================================================
   绿迹 EcoThread — 偏好测试
   五道题只用来决定先展示哪一类信息，不评分、不贴标签、不下结论
   ============================================================ */

const QUIZ_QUESTIONS = [
  {
    q: '挑一件日常基础款，你通常先看哪里？',
    options: [
      { k: 'evidence', t: '成分、认证编号和检测报告' },
      { k: 'social', t: '真实买家评价和社媒实测' },
      { k: 'price', t: '价格和这一件是否划算' },
      { k: 'durability', t: '面料克重、工艺和耐穿信息' }
    ]
  },
  {
    q: '看到「环保材质」但吊牌没有编号，你会？',
    options: [
      { k: 'evidence', t: '先找能查证的单品级证明' },
      { k: 'social', t: '看看别人有没有踩过坑' },
      { k: 'price', t: '先看它比普通款贵多少' },
      { k: 'durability', t: '先确认它是不是更耐穿' }
    ]
  },
  {
    q: '同类款之间做选择时，你更依赖？',
    options: [
      { k: 'evidence', t: '报告页码和第三方鉴证' },
      { k: 'social', t: '口碑、争议和处理结果' },
      { k: 'price', t: '差价是否在可接受范围' },
      { k: 'durability', t: '质保期限和维修支持' }
    ]
  },
  {
    q: '想「少买、穿久一点」，你更想先知道？',
    options: [
      { k: 'evidence', t: '可核验的耐磨与洗护测试数据' },
      { k: 'social', t: '长期穿着者的真实反馈' },
      { k: 'price', t: '摊到每次穿着的成本' },
      { k: 'durability', t: '面料与缝制工艺本身' }
    ]
  },
  {
    q: '信息很多的时候，你希望页面先给你？',
    options: [
      { k: 'evidence', t: '证据等级和适用范围' },
      { k: 'social', t: '争议时间线和处置状态' },
      { k: 'price', t: '溢价是否合理' },
      { k: 'durability', t: '耐穿信息与售后政策' }
    ]
  }
];

/* 画像在测试里只用中性说法：它改变的是信息展示顺序，不是对人的判断 */
const QUIZ_VIEW = {
  C1: { label: '证据与口碑优先', note: '先看到单品级认证，再看争议与处置状态' },
  C2: { label: '证据与溢价并重', note: '先看认证，同时看差价是否在可接受区间' },
  C3: { label: '耐穿与售后优先', note: '先看到耐用信息与维修支持' },
  C4: { label: '价格差异优先', note: '先看到与普通款的差价' }
};

function recommendProfile(picks) {
  const counts = { evidence: 0, social: 0, price: 0, durability: 0 };
  picks.forEach((k) => { counts[k] += 1; });
  let best = null;
  let bestScore = -1;
  Object.values(PREFERENCE_PROFILES).forEach((p) => {
    const w = p.weights;
    const sum = w.evidence + w.social + w.price + w.durability;
    const score = Object.keys(counts).reduce((acc, k) => acc + (counts[k] / picks.length) * (w[k] / sum), 0);
    if (score > bestScore) { bestScore = score; best = p; }
  });
  return best;
}

function QuizModal({ open, onClose, onApply }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (open) { setStep(0); setAnswers([]); setResult(null); }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [open, onClose]);

  if (!open) return null;

  const q = QUIZ_QUESTIONS[step];
  const picked = answers[step];
  const isLast = step === QUIZ_QUESTIONS.length - 1;

  const choose = (k) => {
    const next = answers.slice();
    next[step] = k;
    setAnswers(next);
  };

  const next = () => {
    if (!picked) return;
    if (isLast) { setResult(recommendProfile(answers)); return; }
    setStep((s) => s + 1);
  };

  const back = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const view = result ? QUIZ_VIEW[result.code] : null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label="偏好测试">
      <div className="absolute inset-0 bg-[#0D1B16]/40 backdrop-blur-[5px]" style={{ animation: 'fadeIn .2s ease-out' }} onClick={onClose} />

      <div className="glass glass-modal relative w-full max-w-[560px] overflow-hidden rounded-[22px]"
        style={{ animation: 'popIn .38s cubic-bezier(0.16,1,0.3,1)' }}>

        {/* 头部 */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E7E9DF]/80 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-2.5">
            <span className="mt-[1px] grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#173D33] text-[#F7F7F3]"><Icons.quiz size={14} /></span>
            <div>
              <div className="font-ui text-[12px] font-medium text-[#0D1B16]">偏好测试</div>
              <div className="mt-[3px] font-ui text-[9.5px] leading-relaxed text-[#98A099]">
                没有对错，只用来调整先展示哪一类信息
              </div>
            </div>
          </div>
          <button onClick={onClose} aria-label="关闭测试"
            className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[#98A099] transition-colors hover:bg-white/70 hover:text-[#1B2A24]">
            <Icons.x size={13} />
          </button>
        </div>

        {!result ? (
          <>
            {/* 进度 */}
            <div className="flex items-center gap-1.5 px-5 pt-5 sm:px-6">
              {QUIZ_QUESTIONS.map((_, i) => (
                <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#173D33]/12">
                  <span className="block h-full rounded-full bg-[#173D33] transition-[width] duration-500 ease-out"
                    style={{ width: i <= step ? '100%' : '0%' }} />
                </span>
              ))}
            </div>

            <div key={step} className="rise px-5 pb-2 pt-5 sm:px-6" aria-live="polite">
              <div className="font-ui text-[9px] uppercase tracking-[0.16em] text-[#A8B0A8]">第 {step + 1} 题 / 共 {QUIZ_QUESTIONS.length} 题</div>
              <h3 className="mt-2 font-display text-[21px] leading-snug tracking-[-0.01em] text-[#0D1B16]">{q.q}</h3>

              <div className="mt-5 space-y-2">
                {q.options.map((o) => {
                  const active = picked === o.k;
                  return (
                    <button key={o.k} type="button" onClick={() => choose(o.k)} aria-pressed={active}
                      className={`glass-in flex w-full items-center gap-3 px-3.5 py-3 text-left transition-all ${active ? 'ring-1 ring-[#173D33]/45' : 'hover:bg-white/85'}`}>
                      <span className={`grid h-[16px] w-[16px] shrink-0 place-items-center rounded-full border transition-colors ${active ? 'border-[#173D33] bg-[#173D33]' : 'border-[#C2CCC2]'}`}>
                        {active && <span className="h-[4px] w-[4px] rounded-full bg-white" />}
                      </span>
                      <span className="font-ui text-[11.5px] text-[#3A453D]">{o.t}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-5 pb-5 pt-4 sm:px-6">
              <button onClick={back} disabled={step === 0}
                className="font-ui text-[10.5px] text-[#8A938B] transition-colors hover:text-[#173D33] disabled:pointer-events-none disabled:opacity-35">
                上一题
              </button>
              <button onClick={next} disabled={!picked}
                className="group inline-flex items-center gap-2 rounded-full bg-[#173D33] px-5 py-2.5 font-ui text-[11.5px] font-medium text-[#F7F7F3] shadow-[0_14px_30px_-18px_rgba(23,61,51,0.95)] transition-all hover:bg-[#1F5142] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-35">
                {isLast ? '完成' : '下一题'}
                <Icons.arrow size={12} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </>
        ) : (
          <div key="result" className="rise px-5 pb-6 pt-7 sm:px-6" aria-live="polite">
            <div className="font-ui text-[9px] uppercase tracking-[0.16em] text-[#A8B0A8]">浏览视角参考</div>
            <div className="mt-4 flex items-center gap-3.5">
              <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-[#173D33]/45 font-display text-[19px] text-[#173D33]">
                {result.code}
              </span>
              <div>
                <div className="font-display text-[21px] leading-snug text-[#0D1B16]">{view.label}</div>
                <div className="mt-1 font-ui text-[10.5px] text-[#8A938B]">{view.note}</div>
              </div>
            </div>

            <div className="glass-in mt-6 px-4 py-3.5">
              <p className="font-ui text-[11px] leading-[1.8] text-[#5C665E]">
                这个视角只决定我们先展示哪一类信息。商品数据、证据等级和结论口径都不会变化，也不代表对你的评价。
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button onClick={() => { setResult(null); setStep(0); setAnswers([]); }}
                className="font-ui text-[10.5px] text-[#8A938B] transition-colors hover:text-[#173D33]">
                重新测试
              </button>
              <button onClick={() => onApply(result.id)}
                className="group inline-flex items-center gap-2 rounded-full bg-[#173D33] px-5 py-2.5 font-ui text-[11.5px] font-medium text-[#F7F7F3] shadow-[0_14px_30px_-18px_rgba(23,61,51,0.95)] transition-all hover:bg-[#1F5142] active:scale-[0.985]">
                用这个视角浏览
                <Icons.arrow size={12} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
