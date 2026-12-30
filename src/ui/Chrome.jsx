const chapters = [
  'Ekor mulai terbuka',
  'Langkah penguasa',
  'Tarian bulu',
  'Serangan merak',
  'Pergi dengan anggun',
];

function FeatherMark() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 21c0-5.2.7-9.7 2.2-13.5C15.4 4.4 17.4 2.4 20 1.5c.2 2.8-.8 5.5-3 8.1-1.8 2.2-3.4 5.9-3.8 11.4H12Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M12 21c-.4-5.5-2-9.2-3.8-11.4C6 7 5 4.3 5.2 1.5 7.8 2.4 9.8 4.4 11 7.5 12.5 11.3 13.2 15.8 13.2 21H12Z"
        fill="currentColor"
        opacity="0.48"
      />
      <circle cx="16.7" cy="6.2" r="1.35" fill="#b91c1c" />
      <circle cx="8.6" cy="6.2" r="1.35" fill="#b91c1c" opacity="0.72" />
    </svg>
  );
}

export function Chrome() {
  return (
    <>
      <div className="progress-track" aria-hidden="true">
        <div id="progress-bar" />
      </div>

      <header className="chrome-header" aria-label="Lord Shen, merak putih">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          <FeatherMark />
          <span>LORD SHEN</span>
        </span>
        <span>MERAK PUTIH</span>
      </header>

      <nav className="chapter-dots" aria-label="Lima bab gerakan Lord Shen">
        {chapters.map((chapter, index) => (
          <span
            key={chapter}
            className={`chapter-dot${index === 0 ? ' is-active' : ''}`}
            aria-label={`Bab ${index + 1}: ${chapter}`}
            aria-current={index === 0 ? 'true' : undefined}
            title={chapter}
          />
        ))}
      </nav>
    </>
  );
}

export function Fallback() {
  return (
    <section
      className="fallback"
      aria-label="Tampilan cadangan Lord Shen saat adegan 3D tidak tersedia"
    >
      <div>
        <svg
          viewBox="0 0 720 520"
          role="img"
          aria-label="Siluet merak putih dengan ekor mengembang seperti kipas"
          focusable="false"
        >
          <defs>
            <radialGradient id="lord-shen-fallback-halo" cx="50%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#fff7e8" stopOpacity="0.28" />
              <stop offset="58%" stopColor="#991b1b" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="360" cy="252" r="238" fill="url(#lord-shen-fallback-halo)" />
          <circle
            cx="360"
            cy="252"
            r="218"
            fill="none"
            stroke="#f3e7cf"
            strokeOpacity="0.24"
            strokeWidth="2"
          />

          <g fill="#f8f3e7">
            <path d="M360 430 150 250c54-18 112 8 150 70 24 39 42 78 60 110Z" opacity="0.42" />
            <path d="M360 430 570 250c-54-18-112 8-150 70-24 39-42 78-60 110Z" opacity="0.42" />
            <path d="M360 430 190 150c58 2 104 48 128 116 16 47 29 103 42 164Z" opacity="0.58" />
            <path d="M360 430 530 150c-58 2-104 48-128 116-16 47-29 103-42 164Z" opacity="0.58" />
            <path d="M360 430 255 92c52 18 84 76 94 148 7 54 10 118 11 190Z" opacity="0.76" />
            <path d="M360 430 465 92c-52 18-84 76-94 148-7 54-10 118-11 190Z" opacity="0.76" />
            <path d="M360 430 360 64c34 42 48 108 42 184-4 60-18 121-42 182Z" opacity="0.92" />
          </g>

          <g fill="none" stroke="#7f1d1d" strokeWidth="7">
            <ellipse cx="205" cy="245" rx="25" ry="38" transform="rotate(-48 205 245)" />
            <ellipse cx="515" cy="245" rx="25" ry="38" transform="rotate(48 515 245)" />
            <ellipse cx="244" cy="168" rx="24" ry="40" transform="rotate(-31 244 168)" />
            <ellipse cx="476" cy="168" rx="24" ry="40" transform="rotate(31 476 168)" />
            <ellipse cx="307" cy="116" rx="23" ry="42" transform="rotate(-15 307 116)" />
            <ellipse cx="413" cy="116" rx="23" ry="42" transform="rotate(15 413 116)" />
            <ellipse cx="360" cy="98" rx="23" ry="44" />
          </g>
          <g fill="#dc2626">
            <circle cx="205" cy="245" r="9" />
            <circle cx="515" cy="245" r="9" />
            <circle cx="244" cy="168" r="9" />
            <circle cx="476" cy="168" r="9" />
            <circle cx="307" cy="116" r="9" />
            <circle cx="413" cy="116" r="9" />
            <circle cx="360" cy="98" r="9" />
          </g>

          <path
            d="M306 462c8-72 25-122 54-150 29 28 46 78 54 150-35 13-73 13-108 0Z"
            fill="#111827"
          />
          <path
            d="M330 462c6-58 16-101 30-128 14 27 24 70 30 128-19 7-41 7-60 0Z"
            fill="#f8f3e7"
          />
          <path d="M360 334 338 462h44Z" fill="#991b1b" />
          <path
            d="M318 356c-30 22-48 50-55 84 24-8 47-28 68-59Z"
            fill="#f8f3e7"
          />
          <path
            d="M402 356c30 22 48 50 55 84-24-8-47-28-68-59Z"
            fill="#f8f3e7"
          />
          <path
            d="M344 342c-3-48 2-82 16-102 14 20 19 54 16 102-10 7-22 7-32 0Z"
            fill="#fffaf0"
          />
          <ellipse cx="360" cy="224" rx="25" ry="31" fill="#fffaf0" />
          <path d="M382 226 421 240l-39 12Z" fill="#d6c7a8" />
          <circle cx="371" cy="219" r="5" fill="#dc2626" />
          <g stroke="#fffaf0" strokeWidth="5" strokeLinecap="round">
            <path d="M350 198 334 158" />
            <path d="M360 195V150" />
            <path d="M370 198l16-40" />
          </g>
          <g fill="#fffaf0">
            <circle cx="332" cy="153" r="8" />
            <circle cx="360" cy="144" r="8" />
            <circle cx="388" cy="153" r="8" />
          </g>
          <path
            d="M205 474c96-24 214-24 310 0"
            fill="none"
            stroke="#f3e7cf"
            strokeOpacity="0.42"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <p>
          Adegan 3D belum bisa jalan di perangkat ini, tetapi kisah Lord Shen
          tetap bisa dibaca sambil kamu scroll.
        </p>
      </div>
    </section>
  );
}
