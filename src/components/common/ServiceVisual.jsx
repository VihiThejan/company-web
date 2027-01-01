import React from 'react';
import { Box } from '@mui/material';

/*
 * Drawn illustrations for the service sections on the Technology, Marketing,
 * Design and QA pages. They are SVG, so they stay sharp on any screen, and
 * several use screenshots of our own products and demo sites.
 *
 * Palette: the brand's black and white, greys, and one green for "passing"
 * or "healthy" states.
 */

const C = {
  bg: '#0B0B0B',
  panel: '#161616',
  panel2: '#1F1F1F',
  line: '#2E2E2E',
  mute: '#6B6B6B',
  soft: '#A3A3A3',
  white: '#FFFFFF',
  ok: '#4ADE80',
};
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";
const SANS = "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif";

const Win = ({ x, y, w, h, title, children, fill = C.panel }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} stroke={C.line} />
    <circle cx={x + 16} cy={y + 15} r="4" fill={C.line} />
    <circle cx={x + 30} cy={y + 15} r="4" fill={C.line} />
    <circle cx={x + 44} cy={y + 15} r="4" fill={C.line} />
    {title && (
      <text x={x + 60} y={y + 19} fill={C.mute} fontSize="11" fontFamily={MONO}>
        {title}
      </text>
    )}
    {children}
  </g>
);

const Shot = ({ href, x, y, w, h, r = 10, id }) => (
  <g>
    <defs>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx={r} />
      </clipPath>
    </defs>
    <image
      href={href}
      x={x}
      y={y}
      width={w}
      height={h}
      preserveAspectRatio="xMidYMin slice"
      clipPath={`url(#${id})`}
    />
    <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={C.line} />
  </g>
);

const Box3 = ({ x, y, w, h, label, sub, strong }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="12" fill={strong ? C.white : C.panel2} stroke={strong ? C.white : C.line} />
    <text x={x + w / 2} y={y + h / 2 - (sub ? 4 : -5)} textAnchor="middle" fill={strong ? C.bg : C.white} fontSize="15" fontWeight="700" fontFamily={SANS}>
      {label}
    </text>
    {sub && (
      <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fill={strong ? '#444' : C.soft} fontSize="11" fontFamily={SANS}>
        {sub}
      </text>
    )}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, dashed, color = C.mute }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2" strokeDasharray={dashed ? '6 6' : undefined} className={dashed ? 'sv-flow' : undefined} />
    <circle cx={x2} cy={y2} r="3.5" fill={color} />
  </g>
);

/* ---------- Technology / engineering ---------- */

const CustomSoftware = () => (
  <>
    <Shot href="/images/products/unihub.webp" x={250} y={70} w={360} h={230} id="cs-a" />
    <Win x={30} y={150} w={360} h={280} title="booking.service.ts">
      {[
        ['export', ' async function ', 'createBooking', '(req) {'],
        ['  const ', 'slot', ' = await ', 'slots.reserve(req.id);'],
        ['  if ', '(!slot) ', 'throw ', "new Error('Taken');"],
        ['  await ', 'notify', '(req.user, ', 'slot);'],
        ['  return ', '{ ok: ', 'true', ', slot };'],
        ['}', '', '', ''],
      ].map((parts, i) => (
        <text key={i} x={50} y={200 + i * 30} fontSize="13" fontFamily={MONO}>
          <tspan fill={C.mute}>{parts[0]}</tspan>
          <tspan fill={C.white}>{parts[1]}</tspan>
          <tspan fill={C.soft}>{parts[2]}</tspan>
          <tspan fill={C.white}>{parts[3]}</tspan>
        </text>
      ))}
      <rect x={50} y={378} width={190} height={28} rx="14" fill="#0F2A1A" />
      <circle cx={66} cy={392} r="5" fill={C.ok} />
      <text x={78} y={396} fill={C.ok} fontSize="12" fontFamily={SANS} fontWeight="600">
        Build passed · deployed
      </text>
    </Win>
  </>
);

const Cloud = () => (
  <>
    <text x={40} y={56} fill={C.soft} fontSize="12" fontFamily={MONO}>production · healthy</text>
    <circle cx={30} cy={52} r="5" fill={C.ok} className="sv-pulse" />
    <Box3 x={40} y={90} w={140} h={70} label="Users" sub="web and mobile" />
    <Box3 x={250} y={90} w={150} h={70} label="Edge + SSL" sub="CDN, firewall" strong />
    <Box3 x={470} y={90} w={130} h={70} label="Monitor" sub="alerts 24/7" />
    <rect x={150} y={220} width={340} height={150} rx="16" fill="none" stroke={C.line} strokeDasharray="4 6" />
    <text x={166} y={244} fill={C.mute} fontSize="11" fontFamily={MONO}>docker · cloud server</text>
    <Box3 x={170} y={260} w={140} h={90} label="App" sub="containers" />
    <Box3 x={330} y={260} w={140} h={90} label="API" sub="scales on load" />
    <Box3 x={200} y={410} w={110} h={50} label="Database" />
    <Box3 x={340} y={410} w={110} h={50} label="Backups" />
    <Arrow x1={180} y1={125} x2={250} y2={125} dashed />
    <Arrow x1={325} y1={160} x2={325} y2={220} dashed />
    <Arrow x1={470} y1={125} x2={400} y2={125} />
    <Arrow x1={255} y1={350} x2={255} y2={410} />
    <Arrow x1={395} y1={350} x2={395} y2={410} dashed />
  </>
);

const Bars = ({ x, y, w, h, values, highlight }) => {
  const max = Math.max(...values);
  const bw = w / values.length;
  return values.map((v, i) => {
    const bh = (v / max) * h;
    return (
      <rect
        key={i}
        x={x + i * bw + 3}
        y={y + h - bh}
        width={bw - 6}
        height={bh}
        rx="3"
        fill={i === highlight ? C.white : C.line}
        className="sv-grow"
        style={{ animationDelay: `${i * 60}ms` }}
      />
    );
  });
};

const Dashboard = () => (
  <>
    <Win x={30} y={40} w={580} h={400} title="sales-dashboard">
      {[
        ['Orders', '1,284', '+12%'],
        ['Revenue', 'Rs 4.2M', '+8%'],
        ['Repeat', '38%', '+3%'],
      ].map(([k, v, d], i) => (
        <g key={k}>
          <rect x={50 + i * 184} y={70} width={170} height={84} rx="10" fill={C.panel2} />
          <text x={66 + i * 184} y={96} fill={C.soft} fontSize="12" fontFamily={SANS}>{k}</text>
          <text x={66 + i * 184} y={130} fill={C.white} fontSize="24" fontWeight="800" fontFamily={SANS}>{v}</text>
          <text x={200 + i * 184} y={130} textAnchor="end" fill={C.ok} fontSize="12" fontWeight="600" fontFamily={SANS}>{d}</text>
        </g>
      ))}
      <rect x={50} y={172} width={330} height={248} rx="10" fill={C.panel2} />
      <text x={66} y={196} fill={C.soft} fontSize="12" fontFamily={SANS}>Orders by month</text>
      <Bars x={66} y={212} w={298} h={190} values={[40, 52, 47, 61, 58, 72, 69, 84, 80, 95, 110, 98]} highlight={10} />
      <rect x={396} y={172} width={194} height={248} rx="10" fill={C.panel2} />
      <text x={412} y={196} fill={C.soft} fontSize="12" fontFamily={SANS}>Channel mix</text>
      <circle cx={493} cy={290} r="56" fill="none" stroke={C.line} strokeWidth="22" />
      <circle cx={493} cy={290} r="56" fill="none" stroke={C.white} strokeWidth="22" strokeDasharray="190 352" transform="rotate(-90 493 290)" />
      <circle cx={493} cy={290} r="56" fill="none" stroke={C.mute} strokeWidth="22" strokeDasharray="90 352" strokeDashoffset="-190" transform="rotate(-90 493 290)" />
      <text x={493} y={296} textAnchor="middle" fill={C.white} fontSize="16" fontWeight="800" fontFamily={SANS}>54%</text>
      <text x={412} y={386} fill={C.white} fontSize="11" fontFamily={SANS}>■ Web</text>
      <text x={470} y={386} fill={C.mute} fontSize="11" fontFamily={SANS}>■ App</text>
      <text x={528} y={386} fill={C.line} fontSize="11" fontFamily={SANS}>■ Shop</text>
    </Win>
  </>
);

const AI = () => {
  const nodes = [
    [360, 110], [360, 190], [360, 270], [360, 350],
    [460, 150], [460, 230], [460, 310],
    [560, 230],
  ];
  const links = [];
  [0, 1, 2, 3].forEach((a) => [4, 5, 6].forEach((b) => links.push([a, b])));
  [4, 5, 6].forEach((a) => links.push([a, 7]));
  return (
    <>
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={C.line} strokeWidth="1.5" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 7 ? 14 : 10} fill={i === 7 ? C.white : C.panel2} stroke={C.mute} className="sv-pulse" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
      <rect x={40} y={90} width={250} height={64} rx="16" fill={C.panel2} />
      <text x={58} y={118} fill={C.soft} fontSize="12" fontFamily={SANS}>Customer</text>
      <text x={58} y={140} fill={C.white} fontSize="14" fontFamily={SANS}>Where is my order #4821?</text>
      <rect x={60} y={176} width={250} height={84} rx="16" fill={C.white} />
      <text x={78} y={204} fill="#555" fontSize="12" fontFamily={SANS}>Assistant</text>
      <text x={78} y={226} fill={C.bg} fontSize="14" fontFamily={SANS}>It left Colombo today and</text>
      <text x={78} y={246} fill={C.bg} fontSize="14" fontFamily={SANS}>arrives tomorrow by 4 PM.</text>
      <rect x={40} y={300} width={250} height={120} rx="16" fill={C.panel} stroke={C.line} />
      <text x={58} y={328} fill={C.soft} fontSize="12" fontFamily={SANS}>Forecast: next week's demand</text>
      <polyline points="58,400 96,388 134,392 172,370 210,360 248,340 272,330" fill="none" stroke={C.white} strokeWidth="2.5" />
      <polyline points="210,360 248,334 272,318" fill="none" stroke={C.ok} strokeWidth="2.5" strokeDasharray="5 5" />
    </>
  );
};

/* ---------- Full stack / data ---------- */

const Stack = () => {
  const layers = [
    ['Web and mobile apps', 'React · Next.js · Flutter', 80],
    ['APIs and business logic', 'Node.js · NestJS · Spring Boot', 190],
    ['Data', 'PostgreSQL · MySQL · MongoDB', 300],
  ];
  return (
    <>
      {layers.map(([t, s, y], i) => (
        <g key={t} className="sv-float" style={{ animationDelay: `${i * 300}ms` }}>
          <polygon points={`320,${y} 560,${y + 45} 320,${y + 90} 80,${y + 45}`} fill={i === 0 ? C.white : C.panel2} stroke={i === 0 ? C.white : C.line} />
          <text x={320} y={y + 44} textAnchor="middle" fill={i === 0 ? C.bg : C.white} fontSize="15" fontWeight="700" fontFamily={SANS}>{t}</text>
          <text x={320} y={y + 63} textAnchor="middle" fill={i === 0 ? '#555' : C.soft} fontSize="11" fontFamily={MONO}>{s}</text>
        </g>
      ))}
      <text x={320} y={440} textAnchor="middle" fill={C.mute} fontSize="12" fontFamily={MONO}>one team, front to back</text>
    </>
  );
};

const Pipeline = () => (
  <>
    {[
      ['Sales', 90], ['Website', 170], ['Sheets', 250], ['CRM', 330],
    ].map(([t, y]) => (
      <g key={t}>
        <Box3 x={30} y={y} w={120} h={54} label={t} />
        <Arrow x1={150} y1={y + 27} x2={230} y2={230} dashed />
      </g>
    ))}
    <Box3 x={230} y={190} w={150} h={80} label="Clean + join" sub="ETL pipeline" strong />
    <Arrow x1={380} y1={230} x2={440} y2={230} dashed />
    <rect x={440} y={110} width={170} height={240} rx="14" fill={C.panel} stroke={C.line} />
    <text x={456} y={136} fill={C.soft} fontSize="12" fontFamily={SANS}>Weekly report</text>
    <Bars x={456} y={150} w={138} h={120} values={[3, 5, 4, 7, 6, 9]} highlight={5} />
    <text x={456} y={306} fill={C.white} fontSize="20" fontWeight="800" fontFamily={SANS}>+18%</text>
    <text x={456} y={330} fill={C.soft} fontSize="11" fontFamily={SANS}>vs last week</text>
  </>
);

/* ---------- Design ---------- */

const WireframeToUI = () => (
  <>
    <rect x={30} y={70} width={270} height={340} rx="12" fill="none" stroke={C.mute} strokeDasharray="5 5" />
    <rect x={50} y={94} width={90} height={12} rx="3" fill={C.line} />
    <rect x={50} y={130} width={200} height={26} rx="4" fill={C.line} />
    <rect x={50} y={164} width={160} height={26} rx="4" fill={C.line} />
    <rect x={50} y={206} width={230} height={10} rx="3" fill={C.panel2} />
    <rect x={50} y={224} width={190} height={10} rx="3" fill={C.panel2} />
    <rect x={50} y={252} width={90} height={30} rx="15" fill={C.mute} />
    <rect x={50} y={300} width={230} height={90} rx="8" fill="none" stroke={C.line} />
    <line x1={50} y1={300} x2={280} y2={390} stroke={C.line} />
    <line x1={280} y1={300} x2={50} y2={390} stroke={C.line} />
    <text x={30} y={440} fill={C.mute} fontSize="12" fontFamily={MONO}>wireframe</text>
    <Arrow x1={306} y1={240} x2={334} y2={240} color={C.white} />
    <Shot href="/images/demos/restaurant.webp" x={340} y={70} w={270} h={340} id="wf-b" />
    <text x={340} y={440} fill={C.white} fontSize="12" fontFamily={MONO}>final design</text>
  </>
);

const BrandBoard = () => (
  <>
    <rect x={30} y={40} width={280} height={250} rx="14" fill={C.white} />
    <image href="/brand/vihi-mark.svg" x={95} y={75} width={150} height={150} />
    <text x={170} y={264} textAnchor="middle" fill={C.bg} fontSize="12" fontFamily={MONO}>logo mark</text>
    {[C.bg, '#262626', '#5E5E5E', '#DADAD7', C.white].map((c, i) => (
      <g key={c}>
        <rect x={330 + i * 56} y={40} width={48} height={110} rx="10" fill={c} stroke={C.line} />
        <text x={354 + i * 56} y={170} textAnchor="middle" fill={C.mute} fontSize="9" fontFamily={MONO}>{c.toUpperCase()}</text>
      </g>
    ))}
    <rect x={330} y={190} width={280} height={100} rx="14" fill={C.panel} stroke={C.line} />
    <text x={350} y={258} fill={C.white} fontSize="58" fontWeight="800" fontFamily={SANS} style={{ fontStretch: '125%' }}>Aa</text>
    <text x={470} y={236} fill={C.white} fontSize="14" fontWeight="700" fontFamily={SANS}>Archivo</text>
    <text x={470} y={258} fill={C.soft} fontSize="11" fontFamily={SANS}>display + text</text>
    <rect x={30} y={310} width={580} height={130} rx="14" fill={C.panel} stroke={C.line} />
    {['Business card', 'Social post', 'Invoice', 'App icon'].map((t, i) => (
      <g key={t}>
        <rect x={50 + i * 140} y={330} width={120} height={70} rx="8" fill={i === 1 ? C.white : C.panel2} stroke={C.line} />
        <image href={i === 1 ? '/brand/vihi-mark.svg' : '/brand/vihi-mark-white.svg'} x={96 + i * 140} y={350} width={28} height={28} />
        <text x={110 + i * 140} y={422} textAnchor="middle" fill={C.soft} fontSize="11" fontFamily={SANS}>{t}</text>
      </g>
    ))}
  </>
);

const Devices = () => (
  <>
    <rect x={30} y={60} width={460} height={300} rx="14" fill={C.panel} stroke={C.line} />
    <Shot href="/images/demos/tourism.webp" x={44} y={74} w={432} h={272} r={6} id="dv-a" />
    <rect x={200} y={360} width={120} height={22} fill={C.panel} />
    <rect x={160} y={382} width={200} height={10} rx="5" fill={C.line} />
    <rect x={450} y={150} width={160} height={300} rx="24" fill={C.panel} stroke={C.line} />
    <Shot href="/images/demos/clinic.webp" x={460} y={162} w={140} h={276} r={16} id="dv-b" />
  </>
);

const Flow = () => {
  const screens = [
    ['/images/demos/shop.webp', 'Browse'],
    ['/images/demos/salon.webp', 'Choose'],
    ['/images/demos/finance.webp', 'Confirm'],
  ];
  return (
    <>
      {screens.map(([src, label], i) => (
        <g key={label}>
          <rect x={30 + i * 200} y={90} width={180} height={300} rx="20" fill={C.panel} stroke={C.line} />
          <Shot href={src} x={40 + i * 200} y={100} w={160} h={280} r={12} id={`fl-${i}`} />
          <rect x={30 + i * 200} y={404} width={74} height={26} rx="13" fill={i === 2 ? C.white : C.panel2} />
          <text x={67 + i * 200} y={421} textAnchor="middle" fill={i === 2 ? C.bg : C.white} fontSize="12" fontWeight="600" fontFamily={SANS}>{label}</text>
          {i < 2 && <Arrow x1={212 + i * 200} y1={240} x2={228 + i * 200} y2={240} color={C.white} />}
        </g>
      ))}
      <text x={30} y={60} fill={C.soft} fontSize="12" fontFamily={MONO}>clickable prototype · 3 steps</text>
    </>
  );
};

/* ---------- QA ---------- */

const TestRunner = () => {
  const rows = [
    'login › rejects a wrong password',
    'booking › reserves a free slot',
    'booking › blocks a double booking',
    'cart › applies the discount once',
    'payments › handles a declined card',
    'reports › exports to PDF',
    'a11y › every page has one h1',
  ];
  return (
    <Win x={30} y={40} w={580} h={400} title="npm test">
      {rows.map((r, i) => (
        <g key={r} className="sv-fade" style={{ animationDelay: `${i * 180}ms` }}>
          <text x={54} y={96 + i * 36} fill={C.ok} fontSize="14" fontFamily={MONO}>✓</text>
          <text x={78} y={96 + i * 36} fill={C.white} fontSize="13" fontFamily={MONO}>{r}</text>
          <text x={586} y={96 + i * 36} textAnchor="end" fill={C.mute} fontSize="12" fontFamily={MONO}>{[42, 118, 96, 31, 204, 77, 12][i]} ms</text>
        </g>
      ))}
      <line x1={54} y1={360} x2={586} y2={360} stroke={C.line} />
      <text x={54} y={392} fill={C.ok} fontSize="14" fontWeight="700" fontFamily={MONO}>7 passed</text>
      <text x={150} y={392} fill={C.mute} fontSize="13" fontFamily={MONO}>· 0 failed · runs on every change</text>
    </Win>
  );
};

const Checklist = () => {
  const rows = [
    ['Sign up with a new email', true],
    ['Reset a forgotten password', true],
    ['Book on a phone, pay on desktop', true],
    ['Switch language to Sinhala', true],
    ['Cancel inside 24 hours', false],
  ];
  return (
    <>
      <rect x={60} y={40} width={520} height={400} rx="16" fill={C.white} />
      <text x={90} y={82} fill={C.bg} fontSize="18" fontWeight="800" fontFamily={SANS}>Release checklist</text>
      <text x={90} y={104} fill="#5E5E5E" fontSize="12" fontFamily={SANS}>Tested by hand on real devices</text>
      {rows.map(([t, done], i) => (
        <g key={t}>
          <rect x={90} y={130 + i * 56} width={24} height={24} rx="6" fill={done ? C.bg : C.white} stroke={C.bg} strokeWidth="2" />
          {done && <polyline points={`${96},${142 + i * 56} ${101},${147 + i * 56} ${109},${137 + i * 56}`} fill="none" stroke={C.white} strokeWidth="2.5" />}
          <text x={128} y={148 + i * 56} fill={done ? C.bg : '#5E5E5E'} fontSize="15" fontFamily={SANS}>{t}</text>
          <text x={550} y={148 + i * 56} textAnchor="end" fill={done ? '#166534' : '#5E5E5E'} fontSize="12" fontWeight="600" fontFamily={SANS}>{done ? 'Pass' : 'In progress'}</text>
        </g>
      ))}
    </>
  );
};

const Load = () => {
  const pts = [[60, 380], [130, 372], [200, 368], [270, 360], [340, 350], [410, 338], [480, 318], [560, 286]];
  return (
    <>
      <text x={60} y={60} fill={C.soft} fontSize="12" fontFamily={SANS}>Response time as users grow</text>
      <text x={60} y={96} fill={C.white} fontSize="30" fontWeight="800" fontFamily={SANS}>180 ms</text>
      <text x={200} y={96} fill={C.ok} fontSize="13" fontWeight="600" fontFamily={SANS}>at 1,000 users at once</text>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={60} y1={160 + i * 70} x2={580} y2={160 + i * 70} stroke={C.line} strokeDasharray="3 5" />
      ))}
      <line x1={60} y1={220} x2={580} y2={220} stroke={C.mute} strokeDasharray="8 6" />
      <text x={580} y={212} textAnchor="end" fill={C.mute} fontSize="11" fontFamily={SANS}>target: under 500 ms</text>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.white} strokeWidth="3" className="sv-draw" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={C.white} />
      ))}
      <text x={60} y={440} fill={C.mute} fontSize="11" fontFamily={SANS}>10 users</text>
      <text x={580} y={440} textAnchor="end" fill={C.mute} fontSize="11" fontFamily={SANS}>1,000 users</text>
    </>
  );
};

const Security = () => (
  <>
    <path d="M160 70 L260 110 L260 220 C260 300 210 350 160 380 C110 350 60 300 60 220 L60 110 Z" fill={C.panel2} stroke={C.white} strokeWidth="2" />
    <rect x={132} y={205} width={56} height={44} rx="6" fill={C.white} />
    <path d="M142 205 V188 a18 18 0 0 1 36 0 V205" fill="none" stroke={C.white} strokeWidth="6" />
    <circle cx={160} cy={226} r="5" fill={C.bg} />
    <rect x={60} y={150} width={200} height="3" fill={C.ok} className="sv-scan" />
    <Win x={300} y={60} w={310} h={360} title="security scan">
      {[
        ['HTTPS and security headers', 'ok'],
        ['Passwords hashed (bcrypt)', 'ok'],
        ['SQL injection checks', 'ok'],
        ['Rate limits on sign-in', 'ok'],
        ['Dependencies up to date', 'ok'],
        ['Server ports locked down', 'ok'],
        ['Backups restore tested', 'ok'],
      ].map(([t], i) => (
        <g key={t}>
          <circle cx={324} cy={112 + i * 40} r="5" fill={C.ok} />
          <text x={340} y={116 + i * 40} fill={C.white} fontSize="13" fontFamily={SANS}>{t}</text>
        </g>
      ))}
    </Win>
  </>
);


/* ---------- Marketing ---------- */

const SEO = () => (
  <>
    <rect x={30} y={40} width={580} height={48} rx="24" fill={C.white} />
    <circle cx={62} cy={64} r="9" fill="none" stroke="#5E5E5E" strokeWidth="2.5" />
    <line x1={69} y1={71} x2={76} y2={78} stroke="#5E5E5E" strokeWidth="2.5" />
    <text x={90} y={70} fill={C.bg} fontSize="16" fontFamily={SANS}>best rice and curry near Colombo</text>
    {[
      ['restaurant.vihiitsolutions.com', 'Twelve Curries · Rice and curry, built your way', 'Our demo site · fast, mobile-first, search-ready', true],
      ['another result', 'Food delivery in Colombo', 'A slower page further down', false],
      ['another result', 'Restaurants list', 'An older page with no mobile layout', false],
    ].map(([url, t, d, top], i) => (
      <g key={i} className="sv-fade" style={{ animationDelay: `${i * 200}ms` }}>
        <rect x={30} y={112 + i * 100} width={580} height={88} rx="12" fill={top ? C.panel2 : C.panel} stroke={top ? C.white : C.line} />
        <text x={50} y={138 + i * 100} fill={top ? C.ok : C.mute} fontSize="12" fontFamily={MONO}>{url}</text>
        <text x={50} y={162 + i * 100} fill={top ? C.white : C.soft} fontSize="17" fontWeight="700" fontFamily={SANS}>{t}</text>
        <text x={50} y={184 + i * 100} fill={C.mute} fontSize="12" fontFamily={SANS}>{d}</text>
        <text x={590} y={162 + i * 100} textAnchor="end" fill={top ? C.white : C.mute} fontSize="26" fontWeight="800" fontFamily={SANS}>#{i + 1}</text>
      </g>
    ))}
    <text x={610} y={445} textAnchor="end" fill={C.mute} fontSize="11" fontFamily={SANS}>Illustration</text>
    {[['Speed', 98], ['SEO', 100], ['Access', 96]].map(([k, v], i) => (
      <g key={k}>
        <circle cx={90 + i * 110} cy={440} r="22" fill="none" stroke={C.line} strokeWidth="5" />
        <circle cx={90 + i * 110} cy={440} r="22" fill="none" stroke={C.ok} strokeWidth="5" strokeDasharray={`${(v / 100) * 138} 138`} transform={`rotate(-90 ${90 + i * 110} 440)`} />
        <text x={90 + i * 110} y={445} textAnchor="middle" fill={C.white} fontSize="13" fontWeight="700" fontFamily={SANS}>{v}</text>
        <text x={120 + i * 110} y={445} fill={C.soft} fontSize="11" fontFamily={SANS}>{k}</text>
      </g>
    ))}
  </>
);

const Social = () => {
  const posts = [
    { x: 40, y: 90, r: -6, bg: '#D94B2B', title: 'Avurudu', sub: 'offer week', dark: false },
    { x: 230, y: 60, r: 0, bg: C.white, title: 'New menu', sub: 'this Friday', dark: true },
    { x: 420, y: 90, r: 6, bg: '#1F6F4A', title: 'Book a', sub: 'free visit', dark: false },
  ];
  return (
    <>
      {posts.map((p, i) => (
        <g key={i} transform={`rotate(${p.r} ${p.x + 90} ${p.y + 150})`} className="sv-float" style={{ animationDelay: `${i * 400}ms` }}>
          <rect x={p.x} y={p.y} width={180} height={300} rx="16" fill={C.panel} stroke={C.line} />
          <circle cx={p.x + 22} cy={p.y + 22} r="9" fill={C.line} />
          <rect x={p.x + 38} y={p.y + 17} width={70} height={9} rx="4" fill={C.line} />
          <rect x={p.x + 10} y={p.y + 42} width={160} height={170} rx="10" fill={p.bg} />
          <text x={p.x + 24} y={p.y + 110} fill={p.dark ? C.bg : C.white} fontSize="26" fontWeight="800" fontFamily={SANS}>{p.title}</text>
          <text x={p.x + 24} y={p.y + 140} fill={p.dark ? '#444' : 'rgba(255,255,255,0.85)'} fontSize="15" fontFamily={SANS}>{p.sub}</text>
          <text x={p.x + 14} y={p.y + 240} fill={C.white} fontSize="16" fontFamily={SANS}>♥   ✉   ↗</text>
          <rect x={p.x + 14} y={p.y + 256} width={120} height={8} rx="4" fill={C.line} />
          <rect x={p.x + 14} y={p.y + 272} width={90} height={8} rx="4" fill={C.panel2} />
        </g>
      ))}
      <rect x={150} y={410} width={340} height={44} rx="22" fill={C.panel2} stroke={C.line} />
      {['Mon', 'Wed', 'Fri', 'Sun'].map((d, i) => (
        <g key={d}>
          <circle cx={190 + i * 85} cy={432} r="6" fill={i < 3 ? C.ok : C.mute} />
          <text x={202 + i * 85} y={437} fill={C.soft} fontSize="12" fontFamily={SANS}>{d}</text>
        </g>
      ))}
    </>
  );
};

const Video = () => (
  <>
    <rect x={30} y={30} width={580} height={300} rx="14" fill={C.panel} stroke={C.line} />
    <Shot href="/images/products/code-recap-card-month.webp" x={235} y={44} w={170} h={272} r={10} id="vd-a" />
    <circle cx={320} cy={180} r="30" fill="rgba(0,0,0,0.55)" stroke={C.white} strokeWidth="2" />
    <polygon points="311,165 311,195 337,180" fill={C.white} />
    <text x={50} y={60} fill={C.soft} fontSize="12" fontFamily={MONO}>code-recap-promo.mp4 · 0:37</text>
    <text x={590} y={60} textAnchor="end" fill={C.mute} fontSize="12" fontFamily={MONO}>9:16 · 16:9 · 1:1</text>
    <rect x={30} y={350} width={580} height={110} rx="14" fill={C.panel} stroke={C.line} />
    {[
      ['Video', 370, [[50, 140, C.white], [194, 160, C.soft], [358, 120, C.white], [482, 110, C.soft]]],
      ['Text', 400, [[90, 90, C.mute], [300, 120, C.mute]]],
      ['Music', 430, [[50, 542, '#2A4A38']]],
    ].map(([label, y, clips]) => (
      <g key={label}>
        {clips.map(([x, w, c], i) => (
          <rect key={i} x={x} y={y} width={w} height={20} rx="5" fill={c} opacity={c === C.white ? 0.9 : 1} />
        ))}
      </g>
    ))}
    <line x1={300} y1={358} x2={300} y2={452} stroke={C.ok} strokeWidth="2" className="sv-scan-x" />
  </>
);

const Ads = () => (
  <Win x={30} y={40} w={580} h={400} title="campaign report · last 30 days">
    {[
      ['Reach', '48,200'],
      ['Clicks', '2,930'],
      ['Enquiries', '184'],
      ['Cost per enquiry', 'Rs 410'],
    ].map(([k, v], i) => (
      <g key={k}>
        <rect x={50 + i * 138} y={70} width={126} height={76} rx="10" fill={C.panel2} />
        <text x={62 + i * 138} y={94} fill={C.soft} fontSize="11" fontFamily={SANS}>{k}</text>
        <text x={62 + i * 138} y={126} fill={C.white} fontSize="21" fontWeight="800" fontFamily={SANS}>{v}</text>
      </g>
    ))}
    <text x={50} y={180} fill={C.soft} fontSize="12" fontFamily={SANS}>From ad to enquiry</text>
    {[
      ['Saw the ad', 520],
      ['Clicked', 360],
      ['Visited the landing page', 280],
      ['Sent an enquiry', 150],
    ].map(([k, w], i) => (
      <g key={k}>
        <rect x={50} y={196 + i * 46} width={w} height={34} rx="8" fill={i === 3 ? C.white : C.panel2} className="sv-grow-x" style={{ animationDelay: `${i * 120}ms` }} />
        <text x={64} y={218 + i * 46} fill={i === 3 ? C.bg : C.white} fontSize="13" fontWeight="600" fontFamily={SANS}>{k}</text>
      </g>
    ))}
    <text x={586} y={420} textAnchor="end" fill={C.mute} fontSize="11" fontFamily={SANS}>Sample figures</text>
  </Win>
);

const VISUALS = {
  'custom-software': CustomSoftware,
  cloud: Cloud,
  dashboard: Dashboard,
  ai: AI,
  stack: Stack,
  pipeline: Pipeline,
  'wireframe-to-ui': WireframeToUI,
  brand: BrandBoard,
  devices: Devices,
  flow: Flow,
  'test-runner': TestRunner,
  checklist: Checklist,
  load: Load,
  security: Security,
  seo: SEO,
  social: Social,
  video: Video,
  ads: Ads,
};

export default function ServiceVisual({ kind, label }) {
  const Art = VISUALS[kind];
  if (!Art) return null;
  return (
    <Box
      role="img"
      aria-label={label}
      sx={{
        width: '100%',
        height: '100%',
        display: 'grid',
        placeItems: 'center',
        background: 'radial-gradient(120% 90% at 70% 100%, #242424 0%, #0B0B0B 55%, #000 100%)',
        '& svg': { width: '100%', height: '100%', display: 'block' },
        '@keyframes svFlow': { to: { strokeDashoffset: -24 } },
        '@keyframes svPulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.45 } },
        '@keyframes svGrow': { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
        '@keyframes svFloat': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        '@keyframes svFade': { from: { opacity: 0 }, to: { opacity: 1 } },
        '@keyframes svScan': { '0%': { transform: 'translateY(-60px)' }, '100%': { transform: 'translateY(200px)' } },
        '@keyframes svDraw': { from: { strokeDashoffset: 700 }, to: { strokeDashoffset: 0 } },
        '& .sv-flow': { animation: 'svFlow 1.2s linear infinite' },
        '& .sv-pulse': { animation: 'svPulse 2.4s ease-in-out infinite' },
        '& .sv-grow': { transformBox: 'fill-box', transformOrigin: 'bottom', animation: 'svGrow 0.9s cubic-bezier(0.22,1,0.36,1) both' },
        '& .sv-float': { animation: 'svFloat 4s ease-in-out infinite' },
        '& .sv-fade': { animation: 'svFade 0.6s ease both' },
        '& .sv-scan': { animation: 'svScan 3s ease-in-out infinite alternate' },
        '& .sv-draw': { strokeDasharray: 700, animation: 'svDraw 1.8s ease both' },
        '@keyframes svScanX': { from: { transform: 'translateX(-250px)' }, to: { transform: 'translateX(290px)' } },
        '@keyframes svGrowX': { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        '& .sv-scan-x': { animation: 'svScanX 6s linear infinite' },
        '& .sv-grow-x': { transformBox: 'fill-box', transformOrigin: 'left', animation: 'svGrowX 1s cubic-bezier(0.22,1,0.36,1) both' },
        '@media (prefers-reduced-motion: reduce)': { '& *': { animation: 'none !important' } },
      }}
    >
      <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <Art />
      </svg>
    </Box>
  );
}
