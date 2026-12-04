import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

const brainLeft =
  'M23 7C16 5 12 10 12 16C5 18 3 23 4 27M23 7V17C23 23 14 21 14 27C14 33 23 30 23 37V49C16 52 10 46 10 41C2 39 2 32 6 29';
const brainRight =
  'M33 7C40 5 44 10 44 16C51 18 53 23 52 27M33 7V17C33 23 42 21 42 27C42 33 33 30 33 37V49C40 52 46 46 46 41C54 39 54 32 50 29';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050505',
        }}
      >
        <svg width="118" height="118" viewBox="0 0 56 56" fill="none">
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
      </div>
    ),
    {
      ...size,
    }
  );
}
