import useReveal from '../hooks/useReveal';
import GlassCard from '../components/ui/GlassCard';
import MagicRings from '../components/ui/magicring';

const AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBMt1BIsS2z-U6-0W2M6uD1oE7H-_X6fLhM0z6N_f_w6o-G4U9n5H-G7k_r9z-H_k=s1024';

const FEATURE_IMG_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAwAxZqKPKr-YgRCdGV47FS8usrqiIylTfBLb2YpCmQe7YCC4jCfm_KJrm_kboxDpIxH3Tp1QmdBMnX9tliJqbNskK3Y5KqD33261colGiYbCIT1qWP7saESaxZcZu8h0Og9CFrlLw_r9fsqB2wzi3SpED2VUVKiI0UXLXCIEyXfBGcv7RBS4xafKsDqNEG2EW6cJkvS7d-gfWlYdTY9YVfaMH2Hxr3Qob0a4azaFrO1CyFxj-LmN9zuKKRJSHV-Xzos1uaEcMoQCaN';

const PARTNER_LOGOS = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP7ijzeVvloW4UOXA2X9dYfYfp2TvJovZrV-OwL4jjIJqJzvjQOZN5camRPrumODu7zPJqS32NZve-gYMqy6Vd0lNVxUOEJmihZ0wNTrt8iIF87Mqoeb9tpENad_B3hMEDj0RWcIUQHbIGJGBYa_vodjcwvf6WvRDMWkaLrqKsWe6-26_35_KSHBcWXEPmtkLspqMsGUTE1sIHY6Kkz6SFzPZUj67zlyno2mEvvHEjnvcTotQNmLJZWUOQzr3jJOUOb3CVlhKFJi_7',
    alt: 'Partner Logo 1',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhquW_FCDJrxJaHx7APTQXNixn9_yUil62_CC9YglpSoUmt9UhkiHpvY0ufrfDysK4RdGDAjYXn2iq9IPE6Qn0IlrLOugzRxvMs47Nc81S9v6nWzgN4J1S2oN55_Ioqi6c9PUPV9HRj8-njP1xqz1KYOnAMU9sS-tiFc5ooCw5tLAGHl-bO3ASexWuAsNXrahsCUql3NR5KdQ08ibIovlOMAMvLaYYcmBLutAZ9VYdQczSvipB-lmZROYetiUV_N6w2h0pvs1pLtWZ',
    alt: 'Partner Logo 2',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGP_MOt9pVCmzDGLSr-ph04PNpOdoDLRpPjIkGfmDp1LyVD2KBs8Szj7M2sUnklLhEQnR9ycupTNNTzt08qopmJ75Bs5ycEXD2ydbUWRWopyS8WvbefVJpF53mHL_ISBQjABUEPGQqz-26qtvxgiu-4L2H_ywN111ZLV-oNcc2HBYMwRsuzWTJZ_Sn3f3DBosVotBQBEXvl3NKoLASBcD2eK_2JXFLJ0jo28W6hLF3brYjIVguX1Rg_Hp3U0CyAD7WUdqDzCAQBZRX',
    alt: 'Partner Logo 3',
  },
];

const Home = () => {
  const heroRef    = useReveal<HTMLElement>();
  const bentoRef   = useReveal<HTMLElement>();
  const featuredRef = useReveal<HTMLElement>();
  const contactRef  = useReveal<HTMLElement>();

  return (
    <main className="pt-32 pb-stack-xl max-w-[1440px] mx-auto px-margin-page relative z-10">

      {/* MagicRings — spans the hero section height, outside reveal-section stacking context */}
      <div
        className="absolute pointer-events-none"
        style={{ top: 0, left: 0, right: 0, height: '680px', zIndex: 0 }}
      >
        <MagicRings
          color="#A855F7"
          colorTwo="#6366F1"
          ringCount={6}
          speed={1}
          attenuation={10}
          lineThickness={2}
          baseRadius={0.35}
          radiusStep={0.1}
          scaleRate={0.1}
          opacity={1}
          blur={0}
          noiseAmount={0.1}
          rotation={0}
          ringGap={1.5}
          fadeIn={0.7}
          fadeOut={0.5}
          followMouse={false}
          mouseInfluence={0.2}
          hoverScale={1.2}
          parallax={0.05}
          clickBurst={false}
        />
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="reveal-section relative grid grid-cols-1 md:grid-cols-12 gap-gutter items-center mb-stack-xl"
      >
        <div className="md:col-span-7 space-y-stack-sm">
          <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/50">
            <span className="material-symbols-outlined text-hologram-start text-[18px]">neurology</span>
            <span className="font-technical-sm text-technical-sm text-on-surface-variant uppercase tracking-widest">
              Enterprise AI Intelligence
            </span>
          </div>

          <h1 className="font-display-hero text-display-hero text-on-surface leading-none">
            一只德牧<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-hologram-start to-primary">
              AI 产品经理
            </span>
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            Visionary AI PM crafting the cognitive future. Expert in RAG architectures and enterprise AI solutions.
            Dedicated to open-source alignment.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="holographic-border px-8 py-4 rounded-lg font-label-caps text-label-caps flex items-center gap-2 group transition-all">
              VIEW PORTFOLIO
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
            <a
              href="#contact"
              className="px-8 py-4 rounded-lg font-label-caps text-label-caps bg-on-surface text-white hover:scale-105 transition-all"
            >
              LET'S TALK
            </a>
          </div>
        </div>

        {/* Avatar */}
        <div className="md:col-span-5 relative flex justify-center items-center">
          <div className="absolute inset-0 bg-gradient-to-br from-hologram-start/20 to-hologram-end/20 blur-3xl opacity-30 animate-pulse" />
          <div className="relative w-full aspect-square max-w-[480px] overflow-hidden rounded-3xl border border-white/60 shadow-2xl animate-float">
            <img
              alt="German Shepherd AI PM Avatar"
              className="w-full h-full object-cover"
              src={AVATAR_URL}
            />
            <GlassCard className="absolute bottom-6 right-6 p-6 rounded-2xl border border-white/50 shadow-xl max-w-[200px] z-10">
              <span className="font-technical-sm text-technical-sm text-primary block mb-2 font-bold tracking-tighter">
                COGNITIVE STATUS
              </span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                <span className="font-label-caps text-[12px] text-on-surface">LLM AGENT READY</span>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ── Bento Grid ───────────────────────────────────────────────────── */}
      <section
        ref={bentoRef}
        className="reveal-section grid grid-cols-1 md:grid-cols-4 gap-6 mb-stack-xl"
      >
        {/* RAG Systems — spans 2 columns */}
        <GlassCard className="md:col-span-2 p-10 rounded-3xl flex flex-col justify-between group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
            <span
              className="material-symbols-outlined text-[120px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              architecture
            </span>
          </div>
          <div className="relative z-10">
            <span className="font-technical-sm text-technical-sm text-hologram-start mb-4 block">
              CORE ARCHITECTURE
            </span>
            <h3 className="font-headline-lg text-headline-lg mb-4">RAG Systems &amp; Data Fabric</h3>
            <p className="text-on-surface-variant max-w-sm">
              Designing high-performance retrieval pipelines for enterprise-grade generative AI applications.
            </p>
          </div>
          <div className="flex gap-2 mt-8 flex-wrap relative z-10">
            {['LlamaIndex', 'LangChain', 'Vector DBs'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/80 rounded-full border border-white/50 font-technical-sm text-technical-sm text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Metric: 12+ */}
        <GlassCard className="p-8 rounded-3xl flex flex-col justify-center items-center text-center">
          <span className="font-display-hero text-headline-lg text-on-surface mb-2">12+</span>
          <span className="font-label-caps text-label-caps text-on-surface-variant">AI AGENTS DEPLOYED</span>
        </GlassCard>

        {/* Metric: 98% */}
        <GlassCard className="p-8 rounded-3xl flex flex-col justify-center items-center text-center holographic-border border-0">
          <span className="font-display-hero text-headline-lg text-on-surface mb-2">98%</span>
          <span className="font-label-caps text-label-caps text-on-surface-variant">ACCURACY OPTIMIZED</span>
        </GlassCard>

        {/* Open Source */}
        <GlassCard className="p-8 rounded-3xl">
          <span className="material-symbols-outlined text-primary mb-4 block">verified_user</span>
          <h4 className="font-headline-md text-headline-md mb-2">Open Source</h4>
          <p className="text-on-surface-variant font-body-md">
            Committed to ethical AI and transparent model alignment protocols.
          </p>
        </GlassCard>

        {/* Enterprise Solutions — spans 3 columns */}
        <GlassCard className="md:col-span-3 p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex-1">
            <h4 className="font-headline-md text-headline-md mb-2">Enterprise Solutions</h4>
            <p className="text-on-surface-variant">
              Bridging the gap between frontier models and legacy enterprise workflows through intelligent
              abstraction layers.
            </p>
          </div>
          <div className="flex -space-x-4 shrink-0">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.alt}
                className="w-12 h-12 rounded-full border-4 border-white overflow-hidden glass-card"
              >
                <img alt={logo.alt} src={logo.src} className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-white glass-card flex items-center justify-center font-technical-sm text-on-surface-variant bg-white">
              +8
            </div>
          </div>
        </GlassCard>
      </section>

      {/* ── Featured Achievement ─────────────────────────────────────────── */}
      <section ref={featuredRef} className="reveal-section mb-stack-xl">
        <GlassCard className="rounded-[40px] p-2 border border-white/70">
          <div className="relative h-[400px] rounded-[36px] overflow-hidden">
            <img
              alt="Advanced RAG Architecture Visual"
              className="w-full h-full object-cover"
              src={FEATURE_IMG_URL}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent flex flex-col justify-end p-12">
              <span className="font-label-caps text-label-caps text-white/70 mb-4 uppercase">
                Featured Project
              </span>
              <h2 className="font-headline-lg text-headline-lg text-white mb-6">
                The Singularity Neural Gateway
              </h2>
              <div className="flex gap-4">
                <button className="bg-white text-on-surface px-6 py-3 rounded-lg font-label-caps text-label-caps hover:bg-hologram-start transition-colors">
                  EXPLORE CASE STUDY
                </button>
                <button className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-lg border border-white/30 font-label-caps text-label-caps">
                  LIVE DEMO
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <section
        ref={contactRef}
        id="contact"
        className="reveal-section max-w-4xl mx-auto text-center mb-stack-xl"
      >
        <h3 className="font-headline-lg text-headline-lg mb-6">Let's build the cognitive future.</h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
          Available for select consulting engagements and collaborative open-source initiatives.
        </p>
        <div className="glass-card p-2 rounded-2xl max-w-lg mx-auto flex items-center border border-white/80">
          <input
            className="bg-transparent border-none flex-1 px-6 font-body-md text-on-surface-variant outline-none"
            placeholder="Enter your email"
            type="email"
          />
          <button className="bg-on-surface text-white px-8 py-3 rounded-xl font-label-caps text-label-caps hover:bg-primary transition-all active:scale-95">
            CONTACT
          </button>
        </div>
      </section>

    </main>
  );
};

export default Home;
