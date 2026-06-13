import { useState, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type MenuKey = 'career' | 'volunteer' | null;

/* ── Mega menu data ───────────────────────────────────────────────────────── */

const CAREER_ITEMS = [
  { role: 'AI Product Manager',  company: 'Enterprise AI Corp',  period: '2023 – 至今',  desc: '负责企业级 RAG 系统的产品设计与落地，管理 12+ AI Agent 部署。' },
  { role: 'Senior PM',           company: 'Tech Startup',         period: '2021 – 2023',  desc: '主导智能客服平台从 0 到 1，DAU 增长 300%。' },
  { role: 'Product Manager',     company: 'Internet Co.',          period: '2019 – 2021',  desc: '负责推荐系统产品化，推动模型精准度提升至 98%。' },
  { role: 'Associate PM',        company: 'AI Lab',                period: '2017 – 2019',  desc: '参与 NLP 产品原型研究，获内部创新奖。' },
];
const CAREER_TAGS = ['RAG Architecture', 'LLM Product', 'Data Strategy', 'LangChain', 'LlamaIndex', 'Vector DB'];

const VOLUNTEER_ITEMS = [
  { role: 'AI 公益导师',  company: '开源教育基金会',     period: '2022 – 至今',  desc: '为欠发达地区学生提供 AI 素养课程，累计受益人数 500+。' },
  { role: '技术志愿者',  company: '动物保护协会',        period: '2021 – 2022',  desc: '搭建智能领养匹配系统，提升领养成功率 40%。' },
  { role: '产品顾问',    company: 'NGO Tech Alliance',   period: '2020 – 2021',  desc: '协助 5 家公益组织完成数字化转型规划。' },
  { role: '社区组织者',  company: '德牧救助站',          period: '2018 – 至今',  desc: '组织线下救助活动，累计救助流浪犬 200+ 只。' },
];
const VOLUNTEER_TAGS = ['AI 教育', '动物保护', 'NGO 数字化', '社区建设', '开源贡献'];

/* ── Shared item types ────────────────────────────────────────────────────── */
type Item = { role: string; company: string; period: string; desc: string };

interface MegaMenuProps {
  items: Item[];
  tags: string[];
  linkTo: string;
  linkLabel: string;
  sidebarTitle: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const MegaMenu = ({ items, tags, linkTo, linkLabel, sidebarTitle, onMouseEnter, onMouseLeave }: MegaMenuProps) => (
  <div
    className="fixed left-0 right-0 z-40 border-t border-outline-variant/20 shadow-glow-cyan mega-menu-panel"
    style={{
      top: '64px',
      background: 'rgba(250,248,255,0.85)',
      backdropFilter: 'blur(32px)',
      WebkitBackdropFilter: 'blur(32px)',
    }}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    <div className="grid grid-cols-12 gap-6 p-8 max-w-[1440px] mx-auto">
      {/* 4 cards — 9 cols */}
      <div className="col-span-9 grid grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.role} className="glass-card p-5 rounded-2xl">
            <span className="font-technical-sm text-technical-sm text-hologram-start block mb-1">{item.period}</span>
            <h4 className="font-headline-md text-headline-md mb-0.5">{item.role}</h4>
            <p className="font-technical-sm text-technical-sm text-primary mb-2">{item.company}</p>
            <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Sidebar — 3 cols */}
      <div className="col-span-3 flex flex-col gap-4">
        <div className="glass-card p-5 rounded-2xl flex-1">
          <span className="font-label-caps text-label-caps text-on-surface-variant mb-3 block">{sidebarTitle}</span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-white/80 rounded-full border border-white/50 font-technical-sm text-technical-sm text-on-surface-variant">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <Link
          to={linkTo}
          className="block text-center px-6 py-3 bg-on-surface text-white rounded-xl font-label-caps text-label-caps hover:bg-primary transition-all"
        >
          {linkLabel} →
        </Link>
      </div>
    </div>
  </div>
);

/* ── Header ───────────────────────────────────────────────────────────────── */

const NAV_H = 64;

const Header = () => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const open = useCallback((key: MenuKey) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(key);
  }, []);

  const close = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  }, []);

  const navLinkClass = (active: boolean, defaultColor = 'text-primary') =>
    [
      'font-label-caps text-label-caps cursor-pointer transition-colors duration-200',
      'relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:transition-colors after:duration-200',
      active
        ? `${defaultColor} after:bg-primary`
        : `${defaultColor} after:bg-transparent hover:after:bg-primary`,
    ].join(' ');

  return (
    <>
      {/* ── Nav bar ─────────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 w-full z-50 bg-white/60 backdrop-blur-xl border-b border-outline-variant/30 px-margin-page shadow-glow-cyan"
        style={{ height: `${NAV_H}px` }}
      >
        {/* single flex row, vertically centered */}
        <div className="flex items-center justify-between h-full">
          <Link to="/" className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-wider">
            Singularity
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <button
              className={navLinkClass(openMenu === 'career')}
              onMouseEnter={() => open('career')}
              onMouseLeave={close}
              onClick={() => navigate('/career')}
            >
              职业履历 &amp; 职业成就
            </button>

            <button
              className={navLinkClass(openMenu === 'volunteer', 'text-on-surface-variant')}
              onMouseEnter={() => open('volunteer')}
              onMouseLeave={close}
              onClick={() => navigate('/volunteer')}
            >
              公益履历
            </button>

            <a
              href="#contact"
              className="font-label-caps text-label-caps bg-on-surface text-white px-6 py-2 rounded-full hover:scale-105 active:scale-95 transition-all"
            >
              Connect
            </a>
          </div>

          <button className="md:hidden text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      {/* ── Mega menus ──────────────────────────────────────────────────── */}
      {openMenu === 'career' && (
        <MegaMenu
          items={CAREER_ITEMS}
          tags={CAREER_TAGS}
          linkTo="/career"
          linkLabel="查看完整履历"
          sidebarTitle="核心技能"
          onMouseEnter={() => open('career')}
          onMouseLeave={close}
        />
      )}
      {openMenu === 'volunteer' && (
        <MegaMenu
          items={VOLUNTEER_ITEMS}
          tags={VOLUNTEER_TAGS}
          linkTo="/volunteer"
          linkLabel="查看完整公益履历"
          sidebarTitle="参与领域"
          onMouseEnter={() => open('volunteer')}
          onMouseLeave={close}
        />
      )}
    </>
  );
};

export default Header;
