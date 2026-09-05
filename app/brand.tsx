const brainLeft = 'M23 7C16 5 12 10 12 16C5 18 3 23 4 27M23 7V17C23 23 14 21 14 27C14 33 23 30 23 37V49C16 52 10 46 10 41C2 39 2 32 6 29';
const brainRight = 'M33 7C40 5 44 10 44 16C51 18 53 23 52 27M33 7V17C33 23 42 21 42 27C42 33 33 30 33 37V49C40 52 46 46 46 41C54 39 54 32 50 29';

export function BrainMark() {
  return <svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d={brainLeft}/><path d={brainRight}/></g></svg>;
}

// Letterforms are paths so the same rounded lettering renders without a font download.
export function Wordmark() {
  return <svg className="brand-wordmark" viewBox="0 0 426 86" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 72V23Q11 8 27 12M3 34H28"/>
      <path d="M42 12V61Q42 73 51 72"/>
      <g transform="translate(57 24) scale(.93)"><path d={brainLeft}/><path d={brainRight}/></g>
      <path d="M119 72V34M119 48Q124 31 140 34"/>
      <path d="M154 34V72"/>
      <path d="M180 20V58Q180 76 195 70M169 34H197"/>
      <path d="M211 52H245C245 25 208 26 208 52C208 74 231 79 243 68"/>
      <path d="M288 38C264 22 248 47 260 64Q271 80 288 68"/>
      <path d="M305 12V72M305 49C305 27 336 26 336 48V72"/>
      <g transform="translate(348 28) scale(.61)">
        <path d="M0 52H13M29 34V72M48 72V34M48 49C48 27 79 26 79 48V72M127 38C103 22 87 47 99 64Q110 80 127 68"/>
      </g>
    </g>
    <circle cx="154" cy="16" r="4.4" fill="currentColor"/>
    <circle cx="365.69" cy="37.76" r="2.684" fill="currentColor"/>
  </svg>;
}
