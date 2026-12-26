"use client";

export default function AuthIllustration() {
  return (
    <svg className="auth-illustration-svg" viewBox="0 0 440 260" role="img" aria-label="Ilustrasi kalkulator dan perlengkapan belajar matematika">
      <defs>
        <linearGradient id="calcBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dff2ff" />
          <stop offset="1" stopColor="#65aafa" />
        </linearGradient>
        <linearGradient id="calcScreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#82c7ff" />
          <stop offset="1" stopColor="#f4fbff" />
        </linearGradient>
        <linearGradient id="bookBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ed0ff" />
          <stop offset="1" stopColor="#236ed0" />
        </linearGradient>
        <filter id="artShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="9" floodColor="#001d56" floodOpacity=".28" />
        </filter>
      </defs>
      <path d="M42 175c-20-35 17-62 48-79 48-27 81-65 142-61 53 3 74 42 113 63 38 21 65 50 49 82-18 36-71 39-119 44-69 7-209 20-233-49Z" fill="#d8edff" opacity=".96"/>
      <g opacity=".9" fill="#64b6ff">
        <path d="M62 77h34v8H62zM75 64h8v34h-8z"/>
        <path d="M348 71h31v7h-31zM360 59h7v31h-7z"/>
        <path d="m391 150 7 7-22 22-7-7zM391 179l7-7-22-22-7 7z"/>
      </g>
      <g filter="url(#artShadow)">
        <g transform="translate(48 143) rotate(-8)">
          <path d="M0 22 48 5l17 10-47 20Z" fill="#f7fbff"/>
          <path d="M0 22v53l18 12V35Z" fill="#0b3c91"/>
          <path d="M18 35 65 15v55L18 87Z" fill="url(#bookBlue)"/>
          <path d="m7 26 11 7v54L7 80Z" fill="#bce5ff"/>
        </g>
        <g transform="translate(320 155) rotate(8)">
          <path d="m0 16 54-17 15 10-53 19Z" fill="#fff"/>
          <path d="M0 16v48l16 12V28Z" fill="#0a3a88"/>
          <path d="m16 28 53-19v49L16 76Z" fill="#3185e5"/>
          <path d="m7 19 9 9v48l-9-8Z" fill="#d5efff"/>
        </g>
        <g transform="translate(147 27) rotate(-13 70 105)">
          <rect x="5" y="0" width="133" height="211" rx="23" fill="#06245e"/>
          <rect x="13" y="8" width="117" height="195" rx="17" fill="url(#calcBody)" stroke="#bce4ff" strokeWidth="2"/>
          <rect x="27" y="22" width="89" height="45" rx="7" fill="#124b91"/>
          <rect x="33" y="28" width="77" height="33" rx="4" fill="url(#calcScreen)"/>
          <path d="M42 48h28" stroke="#3c8ad3" strokeWidth="4" strokeLinecap="round"/>
          <g fill="#14549e" stroke="#d7efff" strokeWidth="1.5">
            <rect x="26" y="82" width="22" height="22" rx="5"/><rect x="57" y="82" width="22" height="22" rx="5"/><rect x="88" y="82" width="22" height="22" rx="5"/>
            <rect x="26" y="113" width="22" height="22" rx="5"/><rect x="57" y="113" width="22" height="22" rx="5"/><rect x="88" y="113" width="22" height="22" rx="5"/>
            <rect x="26" y="144" width="22" height="22" rx="5"/><rect x="57" y="144" width="22" height="22" rx="5"/><rect x="88" y="144" width="22" height="22" rx="5"/>
            <rect x="26" y="175" width="22" height="16" rx="5"/><rect x="57" y="175" width="53" height="16" rx="5"/>
          </g>
          <g fill="#eaf7ff"><circle cx="37" cy="93" r="3"/><circle cx="68" cy="93" r="3"/><circle cx="99" cy="93" r="3"/><circle cx="37" cy="124" r="3"/><circle cx="68" cy="124" r="3"/><circle cx="99" cy="124" r="3"/><circle cx="37" cy="155" r="3"/><circle cx="68" cy="155" r="3"/><circle cx="99" cy="155" r="3"/></g>
        </g>
      </g>
      <path d="M104 224h230" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}
