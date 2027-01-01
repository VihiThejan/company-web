import React from 'react';
import { Box } from '@mui/material';

/*
 * A different drawn banner for each page (Technology, Marketing, Design,
 * About, Careers). SVG, so it is sharp at any size. It fills its parent.
 * Black and white to match the brand, with one green for "live" states.
 */

const C = {
  bg: '#000',
  panel: '#121212',
  panel2: '#1C1C1C',
  line: '#2E2E2E',
  mute: '#6B6B6B',
  soft: '#A3A3A3',
  white: '#FFFFFF',
  ok: '#4ADE80',
};
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";
const SANS = "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif";

const Grid = () => (
  <g opacity="0.5">
    {Array.from({ length: 33 }).map((_, i) => (
      <line key={`v${i}`} x1={i * 50} y1={0} x2={i * 50} y2={500} stroke="#151515" />
    ))}
    {Array.from({ length: 11 }).map((_, i) => (
      <line key={`h${i}`} x1={0} y1={i * 50} x2={1600} y2={i * 50} stroke="#151515" />
    ))}
  </g>
);

const Node = ({ x, y, w = 190, h = 74, title, sub, live }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="14" fill={live ? C.white : C.panel2} stroke={live ? C.white : C.line} />
    <text x={x + 20} y={y + 32} fill={live ? C.bg : C.white} fontSize="18" fontWeight="700" fontFamily={SANS}>{title}</text>
    <text x={x + 20} y={y + 54} fill={live ? '#555' : C.soft} fontSize="13" fontFamily={MONO}>{sub}</text>
  </g>
);

/* Technology: code goes in on the left, a running system comes out on the right */
const Technology = () => {
  const stages = [
    ['Plan', 'requirements'],
    ['Build', 'web · api · app'],
    ['Test', '7 / 7 passed'],
    ['Ship', 'docker · ssl'],
    ['Run', 'monitored 24/7'],
  ];
  return (
    <>
      <Grid />
      <rect x={70} y={90} width={420} height={320} rx="16" fill={C.panel} stroke={C.line} />
      {[0, 1, 2].map((i) => <circle key={i} cx={94 + i * 16} cy={114} r="5" fill={C.line} />)}
      {[
        ['const', ' app = ', 'express', '();'],
        ['app.', 'get', "('/api/health', ", '(req, res) =>'],
        ['  res.', 'json', '({ status: ', "'ok' }));"],
        ['', '', '', ''],
        ['await', ' db.', 'connect', '(process.env.DB);'],
        ['app.', 'listen', '(', '8080);'],
      ].map((p, i) => (
        <text key={i} x={96} y={160 + i * 34} fontSize="16" fontFamily={MONO}>
          <tspan fill={C.mute}>{p[0]}</tspan><tspan fill={C.white}>{p[1]}</tspan>
          <tspan fill={C.soft}>{p[2]}</tspan><tspan fill={C.white}>{p[3]}</tspan>
        </text>
      ))}
      <rect x={96} y={368} width={8} height={18} fill={C.white} className="pb-blink" />
      {stages.map(([t, s], i) => {
        const x = 560 + i * 200;
        return (
          <g key={t}>
            {i > 0 && <line x1={x - 20} y1={250} x2={x} y2={250} stroke={C.mute} strokeWidth="2" strokeDasharray="6 6" className="pb-flow" />}
            <Node x={x} y={213} w={180} title={t} sub={s} live={i === stages.length - 1} />
          </g>
        );
      })}
      <line x1={490} y1={250} x2={560} y2={250} stroke={C.mute} strokeWidth="2" strokeDasharray="6 6" className="pb-flow" />
      <circle cx={1530} cy={225} r="6" fill={C.ok} className="pb-pulse" />
    </>
  );
};

/* Marketing: posts and a search result feeding a rising chart */
const Marketing = () => {
  const pts = [[860, 400], [940, 380], [1020, 390], [1100, 340], [1180, 330], [1260, 270], [1340, 240], [1420, 170], [1500, 130]];
  return (
    <>
      <Grid />
      {[
        { x: 80, y: 80, r: -7, bg: '#D94B2B', t: 'New season', s: 'offer week' },
        { x: 270, y: 60, r: 3, bg: C.white, t: 'Now open', s: 'book online', dark: true },
        { x: 460, y: 90, r: -2, bg: '#1F6F4A', t: 'Free visit', s: 'this Friday' },
      ].map((p, i) => (
        <g key={i} transform={`rotate(${p.r} ${p.x + 80} ${p.y + 160})`} className="pb-float" style={{ animationDelay: `${i * 500}ms` }}>
          <rect x={p.x} y={p.y} width={170} height={300} rx="18" fill={C.panel} stroke={C.line} />
          <circle cx={p.x + 22} cy={p.y + 24} r="9" fill={C.line} />
          <rect x={p.x + 38} y={p.y + 19} width={70} height={9} rx="4" fill={C.line} />
          <rect x={p.x + 10} y={p.y + 46} width={150} height={170} rx="12" fill={p.bg} />
          <text x={p.x + 24} y={p.y + 118} fill={p.dark ? C.bg : C.white} fontSize="22" fontWeight="800" fontFamily={SANS}>{p.t}</text>
          <text x={p.x + 24} y={p.y + 144} fill={p.dark ? '#444' : 'rgba(255,255,255,0.85)'} fontSize="14" fontFamily={SANS}>{p.s}</text>
          <text x={p.x + 14} y={p.y + 246} fill={C.white} fontSize="16" fontFamily={SANS}>♥   ✉   ↗</text>
          <rect x={p.x + 14} y={p.y + 262} width={110} height={8} rx="4" fill={C.line} />
        </g>
      ))}
      <rect x={680} y={70} width={340} height={46} rx="23" fill={C.white} />
      <text x={710} y={99} fill={C.bg} fontSize="16" fontFamily={SANS}>web design company Sri Lanka</text>
      <line x1={680} y1={420} x2={1540} y2={420} stroke={C.line} />
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.white} strokeWidth="4" className="pb-draw" />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={C.white} />)}
      <circle cx={1500} cy={130} r="14" fill="none" stroke={C.ok} strokeWidth="2" className="pb-pulse" />
      <text x={1540} y={110} textAnchor="end" fill={C.soft} fontSize="14" fontFamily={SANS}>enquiries</text>
      {['Search', 'Social', 'Video', 'Ads'].map((k, i) => (
        <g key={k}>
          <rect x={860 + i * 130} y={446} width={116} height={32} rx="16" fill={C.panel2} stroke={C.line} />
          <text x={918 + i * 130} y={467} textAnchor="middle" fill={C.white} fontSize="14" fontWeight="600" fontFamily={SANS}>{k}</text>
        </g>
      ))}
    </>
  );
};

/* Design: a design canvas with a frame being laid out, layers and a palette */
const Design = () => (
  <>
    <rect width="1600" height="500" fill="#0A0A0A" />
    {Array.from({ length: 64 }).map((_, i) =>
      Array.from({ length: 20 }).map((__, j) => (
        <circle key={`${i}-${j}`} cx={i * 25 + 12} cy={j * 25 + 12} r="1" fill="#222" />
      )),
    )}
    <rect x={60} y={60} width={230} height={380} rx="12" fill={C.panel} stroke={C.line} />
    <text x={80} y={92} fill={C.soft} fontSize="13" fontFamily={SANS}>Layers</text>
    {['Header', 'Hero heading', 'Hero image', 'Book button', 'Menu cards', 'Footer'].map((l, i) => (
      <g key={l}>
        <rect x={74} y={110 + i * 44} width={202} height={34} rx="8" fill={i === 3 ? C.white : 'transparent'} />
        <rect x={86} y={121 + i * 44} width={12} height={12} rx="3" fill="none" stroke={i === 3 ? C.bg : C.mute} />
        <text x={108} y={132 + i * 44} fill={i === 3 ? C.bg : C.white} fontSize="14" fontFamily={SANS}>{l}</text>
      </g>
    ))}
    <rect x={400} y={70} width={760} height={360} rx="10" fill={C.white} />
    <rect x={400} y={70} width={760} height={50} rx="10" fill="#F1F1EF" />
    <rect x={424} y={88} width={110} height={14} rx="4" fill="#000" />
    {[0, 1, 2].map((i) => <rect key={i} x={900 + i * 70} y={90} width={54} height={10} rx="4" fill="#BDBDB8" />)}
    <text x={430} y={190} fill="#000" fontSize="44" fontWeight="800" fontFamily={SANS}>Build your</text>
    <text x={430} y={240} fill="#000" fontSize="44" fontWeight="800" fontFamily={SANS}>rice and curry.</text>
    <rect x={430} y={270} width={300} height={12} rx="6" fill="#DADAD7" />
    <rect x={430} y={292} width={240} height={12} rx="6" fill="#DADAD7" />
    <rect x={430} y={330} width={150} height={46} rx="23" fill="#000" />
    <text x={505} y={359} textAnchor="middle" fill={C.white} fontSize="16" fontWeight="700" fontFamily={SANS}>Book a table</text>
    <rect x={426} y={326} width={158} height={54} rx="27" fill="none" stroke="#2F6FED" strokeWidth="2" strokeDasharray="5 4" />
    {[[426, 326], [584, 326], [426, 380], [584, 380]].map(([x, y], i) => (
      <rect key={i} x={x - 5} y={y - 5} width={10} height={10} fill={C.white} stroke="#2F6FED" strokeWidth="2" />
    ))}
    <ellipse cx={960} cy={270} rx="150" ry="120" fill="#1F6F4A" />
    {[[900, 230, '#E0A526'], [990, 220, '#D94B2B'], [1020, 300, '#F4E2C1'], [920, 310, '#7A3E1D'], [960, 265, '#FFFFFF']].map(([x, y, c], i) => (
      <circle key={i} cx={x} cy={y} r="30" fill={c} />
    ))}
    <g className="pb-cursor">
      <polygon points="600,392 600,424 609,415 616,430 622,427 615,412 628,412" fill={C.white} stroke={C.bg} strokeWidth="1.5" />
      <rect x={630} y={418} width={54} height={22} rx="6" fill="#2F6FED" />
      <text x={657} y={433} textAnchor="middle" fill={C.white} fontSize="12" fontWeight="700" fontFamily={SANS}>Vihi</text>
    </g>
    <rect x={1250} y={60} width={290} height={380} rx="12" fill={C.panel} stroke={C.line} />
    <text x={1270} y={92} fill={C.soft} fontSize="13" fontFamily={SANS}>Colours</text>
    {['#000000', '#1F6F4A', '#E0A526', '#D94B2B', '#F1F1EF'].map((c, i) => (
      <g key={c}>
        <rect x={1270 + i * 52} y={106} width={42} height={42} rx="10" fill={c} stroke={C.line} />
      </g>
    ))}
    <text x={1270} y={184} fill={C.soft} fontSize="13" fontFamily={SANS}>Type</text>
    <text x={1270} y={240} fill={C.white} fontSize="52" fontWeight="800" fontFamily={SANS}>Aa</text>
    <text x={1370} y={222} fill={C.white} fontSize="15" fontWeight="700" fontFamily={SANS}>Heading 44</text>
    <text x={1370} y={244} fill={C.soft} fontSize="13" fontFamily={SANS}>Body 16 · 1.6</text>
    <text x={1270} y={290} fill={C.soft} fontSize="13" fontFamily={SANS}>Button</text>
    <rect x={1270} y={304} width={250} height={44} rx="22" fill={C.white} />
    <text x={1395} y={332} textAnchor="middle" fill={C.bg} fontSize="15" fontWeight="700" fontFamily={SANS}>Radius 22 · Fill black</text>
    <text x={1270} y={384} fill={C.soft} fontSize="13" fontFamily={SANS}>Breakpoints</text>
    {['Phone', 'Tablet', 'Desktop'].map((b, i) => (
      <g key={b}>
        <rect x={1270 + i * 86} y={396} width={76} height={28} rx="14" fill={i === 2 ? C.white : C.panel2} />
        <text x={1308 + i * 86} y={415} textAnchor="middle" fill={i === 2 ? C.bg : C.white} fontSize="12" fontFamily={SANS}>{b}</text>
      </g>
    ))}
  </>
);

/* About: what we have done so far, as a timeline */
const About = () => {
  const steps = [
    ['2023', 'Started in Sri Lanka', 'Vihi IT Solutions begins'],
    ['', 'UniHub goes live', 'unihub.lk'],
    ['Dec 2026', 'Code Recap 2026', 'wrapped.vihiitsolutions.com'],
    ['Dec 2026', 'Pinthera website', 'app coming soon'],
    ['Jan 2027', '12 demo websites', 'one per industry'],
  ];
  return (
    <>
      <Grid />
      <line x1={80} y1={250} x2={1400} y2={250} stroke={C.line} strokeWidth="3" />
      <line x1={80} y1={250} x2={1400} y2={250} stroke={C.white} strokeWidth="3" className="pb-draw-x" />
      {steps.map(([d, t, s], i) => {
        const x = 110 + i * 315;
        const up = i % 2 === 0;
        const last = i === steps.length - 1;
        return (
          <g key={t}>
            <circle cx={x} cy={250} r={i === steps.length - 1 ? 14 : 10} fill={i === steps.length - 1 ? C.ok : C.white} className={i === steps.length - 1 ? 'pb-pulse' : undefined} />
            <line x1={x} y1={up ? 236 : 264} x2={x} y2={up ? 180 : 320} stroke={C.mute} />
            <g transform={`translate(${last ? x + 20 : x - 20} ${up ? 70 : 330})`} textAnchor={last ? 'end' : 'start'}>
              {d && <text x={0} y={22} fill={C.soft} fontSize="15" fontFamily={MONO}>{d}</text>}
              <text x={0} y={60} fill={C.white} fontSize="26" fontWeight="800" fontFamily={SANS}>{t}</text>
              <text x={0} y={88} fill={C.soft} fontSize="15" fontFamily={SANS}>{s}</text>
            </g>
          </g>
        );
      })}
    </>
  );
};

/* Careers: what you would work on here */
const Careers = () => {
  const products = [
    ['UniHub', 'Live', 90, 90],
    ['Code Recap', 'Live', 340, 60],
    ['Pinthera', 'Live site', 590, 100],
    ['AdaptCRM', 'Building', 180, 300],
    ['LaunchKit', 'Building', 430, 330],
    ['Vihi Monitor', 'In-house', 680, 290],
  ];
  const stack = ['React', 'Next.js', 'Node.js', 'NestJS', 'Flutter', 'PostgreSQL', 'MongoDB', 'Docker', 'Figma', 'Cloudflare', 'Spring Boot', 'Playwright'];
  return (
    <>
      <Grid />
      {products.map(([t, s, x, y], i) => (
        <g key={t} className="pb-float" style={{ animationDelay: `${i * 350}ms` }}>
          <rect x={x} y={y} width={220} height={110} rx="18" fill={i < 3 ? C.white : C.panel2} stroke={i < 3 ? C.white : C.line} />
          <text x={x + 22} y={y + 48} fill={i < 3 ? C.bg : C.white} fontSize="24" fontWeight="800" fontFamily={SANS}>{t}</text>
          <circle cx={x + 28} cy={y + 78} r="5" fill={i < 3 ? '#16A34A' : C.mute} />
          <text x={x + 42} y={y + 83} fill={i < 3 ? '#444' : C.soft} fontSize="14" fontFamily={SANS}>{s}</text>
        </g>
      ))}
      <text x={1000} y={110} fill={C.soft} fontSize="16" fontFamily={SANS}>What you'd work with</text>
      {stack.map((t, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <g key={t}>
            <rect x={1000 + col * 180} y={130 + row * 70} width={164} height={50} rx="25" fill={C.panel2} stroke={C.line} />
            <text x={1082 + col * 180} y={161 + row * 70} textAnchor="middle" fill={C.white} fontSize="16" fontWeight="600" fontFamily={SANS}>{t}</text>
          </g>
        );
      })}
    </>
  );
};

const BANNERS = {
  technology: [Technology, 'From code to a running system: plan, build, test, ship and run'],
  marketing: [Marketing, 'Social posts and search feeding a rising line of enquiries'],
  design: [Design, 'A website design being laid out, with layers, colours and type'],
  about: [About, 'Timeline: started in 2023, UniHub, Code Recap 2026, Pinthera and 12 demo websites'],
  careers: [Careers, 'Our products and the tools you would work with'],
};

export default function PageBanner({ kind }) {
  const entry = BANNERS[kind];
  if (!entry) return null;
  const [Art, label] = entry;
  return (
    <Box
      role="img"
      aria-label={label}
      sx={{
        width: '100%',
        // Phones and small tablets: the banner keeps its own shape, so the
        // drawing fills it. Larger screens: it fills the page's banner area.
        height: { xs: 'auto', md: '100%' },
        aspectRatio: { xs: '16 / 5', md: 'auto' },
        bgcolor: C.bg,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        '& svg': { width: '100%', height: '100%', display: 'block' },
        '@keyframes pbFlow': { to: { strokeDashoffset: -24 } },
        '@keyframes pbPulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.35 } },
        '@keyframes pbFloat': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        '@keyframes pbBlink': { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
        '@keyframes pbDraw': { from: { strokeDashoffset: 1400 }, to: { strokeDashoffset: 0 } },
        '@keyframes pbCursor': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-40px,-18px)' } },
        '& .pb-flow': { animation: 'pbFlow 1.2s linear infinite' },
        '& .pb-pulse': { animation: 'pbPulse 2.2s ease-in-out infinite' },
        '& .pb-float': { animation: 'pbFloat 5s ease-in-out infinite' },
        '& .pb-blink': { animation: 'pbBlink 1s step-end infinite' },
        '& .pb-draw': { strokeDasharray: 1400, animation: 'pbDraw 2.4s ease both' },
        '& .pb-draw-x': { strokeDasharray: 1400, animation: 'pbDraw 3s ease both' },
        '& .pb-cursor': { animation: 'pbCursor 4s ease-in-out infinite' },
        '@media (prefers-reduced-motion: reduce)': { '& *': { animation: 'none !important' } },
      }}
    >
      <svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <Art />
      </svg>
    </Box>
  );
}
