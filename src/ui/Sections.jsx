const iconProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

function EyeFeatherIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 21c0-6 0-11 0-16" />
      <path d="M12 5c3.5 1.5 5 4 5 7 0 3.6-2 6.2-5 7-3-.8-5-3.4-5-7 0-3 1.5-5.5 5-7Z" />
      <circle cx="12" cy="11" r="2.4" />
      <circle cx="12" cy="11" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StepIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 19c4-1 7-4 9-9" />
      <path d="M13 10c2.5-.5 5 .5 7 3" />
      <path d="M13 10 11 4" />
      <path d="M4 21h16" />
    </svg>
  );
}

function FanIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 21 5 8" />
      <path d="M12 21V5" />
      <path d="M12 21l7-13" />
      <path d="M5 8c2.3-2 4.7-3 7-3s4.7 1 7 3" />
      <circle cx="12" cy="21" r="1.2" />
    </svg>
  );
}

function StrikeIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 20 17 7" />
      <path d="M14 4l6 6" />
      <path d="M17 7l3-3" />
      <path d="M5 14c2 0 4 1 5 3" />
    </svg>
  );
}

function LeaveIcon() {
  return (
    <svg {...iconProps}>
      <path d="M20 4c-6 1-10 5-12 12" />
      <path d="M8 16l-4 4" />
      <path d="M20 4c.5 5-1.5 9-6 12" />
      <circle cx="17" cy="7" r="1.4" />
    </svg>
  );
}

function ScrollIcon() {
  return (
    <svg {...iconProps} width={20} height={20}>
      <path d="M12 4v14" />
      <path d="m6.5 13.5 5.5 5.5 5.5-5.5" />
    </svg>
  );
}

const panels = [
  {
    id: 'putih-di-tengah-sunyi',
    number: '01',
    kicker: 'Putih di Tengah Sunyi',
    title: 'LORD SHEN',
    body: 'Merak putih berjubah hitam dan merah, tenang tetapi terasa berbahaya. Scroll pelan-pelan, biar dia yang membuka pertunjukan.',
    icon: <EyeFeatherIcon />,
    hero: true,
  },
  {
    id: 'langkah-penguasa',
    number: '02',
    kicker: 'Bab Dua',
    title: 'Langkah Penguasa',
    body: 'Ekor panjangnya merapat seperti jubah kedua, lalu ia melangkah menyamping dengan kepala tegak. Tidak terburu-buru, karena semua mata memang sudah tertuju padanya.',
    icon: <StepIcon />,
  },
  {
    id: 'tarian-bulu',
    number: '03',
    kicker: 'Bab Tiga',
    title: 'Tarian Bulu',
    body: 'Sekali berputar, ekornya mengembang jadi kipas raksasa. Mata-mata bulu membuka bergantian seperti riak, dan inilah pose paling megahnya.',
    icon: <FanIcon />,
  },
  {
    id: 'serangan-merak',
    number: '04',
    kicker: 'Bab Empat',
    title: 'Serangan Merak',
    body: 'Keanggunan berubah jadi serangan saat ia melompat sambil berputar. Ia mendarat ringan, satu sayap menghunus ke arahmu.',
    icon: <StrikeIcon />,
  },
  {
    id: 'pergi-dengan-anggun',
    number: '05',
    kicker: 'Bab Lima',
    title: 'Pergi dengan Anggun',
    body: 'Pose serangan melunak, ekor menutup perlahan, lalu ia berbalik dan melangkah pergi. Yang tertinggal hanya siluet dan rasa bahwa ancamannya belum selesai.',
    icon: <LeaveIcon />,
    closing: true,
  },
];

export function Sections() {
  return (
    <>
      {panels.map((panel) => (
        <section
          className="panel"
          data-panel={panel.number}
          id={panel.id}
          key={panel.id}
        >
          <div className="panel-inner">
            <p className="kicker">
              <span className="panel-icon">{panel.icon}</span>
              <span>
                {panel.number} / 05 — {panel.kicker}
              </span>
            </p>

            {panel.hero ? <h1>{panel.title}</h1> : <h2>{panel.title}</h2>}

            <p>{panel.body}</p>

            {panel.hero && (
              <p className="scroll-hint">
                <ScrollIcon />
                <span>Geser ke bawah</span>
              </p>
            )}

            {panel.closing && (
              <>
                <div className="team-row" aria-label="Tim pembuat">
                  <span>Kimberly</span>
                  <span>Glenn</span>
                  <span>Wazowski</span>
                </div>
                <div className="tech-row" aria-label="Teknologi yang dipakai">
                  <span>React</span>
                  <span>React Three Fiber</span>
                  <span>drei</span>
                  <span>GSAP ScrollTrigger</span>
                  <span>Lenis</span>
                </div>
              </>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
