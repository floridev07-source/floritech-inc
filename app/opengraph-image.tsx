import { ImageResponse } from 'next/og';

export const alt = 'Floritech Inc. — Promote the Best of Technology Innovation';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const brainLeft =
  'M23 7C16 5 12 10 12 16C5 18 3 23 4 27M23 7V17C23 23 14 21 14 27C14 33 23 30 23 37V49C16 52 10 46 10 41C2 39 2 32 6 29';
const brainRight =
  'M33 7C40 5 44 10 44 16C51 18 53 23 52 27M33 7V17C33 23 42 21 42 27C42 33 33 30 33 37V49C40 52 46 46 46 41C54 39 54 32 50 29';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#050505',
          backgroundImage:
            'radial-gradient(circle at 80% 35%, rgba(107, 143, 255, 0.22), transparent 55%)',
          color: '#eeeee9',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <path
                d={brainLeft}
                stroke="#eeeee9"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={brainRight}
                stroke="#eeeee9"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.03em' }}>
              floritech-inc
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: 16,
              letterSpacing: '0.14em',
              color: '#8da9ec',
            }}
          >
            <span>07.07.2030</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: 16,
              letterSpacing: '0.16em',
              color: '#949daf',
              textTransform: 'uppercase',
            }}
          >
            PROMOTE THE BEST OF TECHNOLOGY INNOVATION
          </div>
          <div
            style={{
              fontSize: 74,
              lineHeight: 1.02,
              fontWeight: 600,
              letterSpacing: '-0.04em',
              color: '#eeeee9',
            }}
          >
            We engineer what comes next.
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: '#a8a8aa',
            }}
          >
            Intelligence · Energy · Health · Software · Academy
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #29292b',
            paddingTop: '24px',
            fontSize: 18,
            color: '#969698',
          }}
        >
          <span>floritech-inc.com</span>
          <span>First Floritech Summit · Cotonou, Benin · July 2032</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
