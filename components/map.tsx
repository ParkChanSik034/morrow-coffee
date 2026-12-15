export function Map() {
  return (
    <figure className="map">
      <svg viewBox="0 0 640 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="640" height="350" fill="#e7e4d7" />
        <path d="M480 0h160v130h-100zM0 260l170 15 30 75H0z" fill="#d4dac8" />
        <g fill="none" stroke="#f9f6ed" strokeWidth="14">
          <path d="M-20 90L210 132 420 82 680 118M-20 211L165 193 345 217 660 181M89-20L126 131 108 223 169 370M231-20L215 142 280 365M400-20L433 124 406 224 435 370M561-20L530 180 577 370" />
          <path d="M-15 296Q250 252 660 302" strokeWidth="24" />
        </g>
        <path d="M320 130c-21 0-36 15-36 35 0 25 36 56 36 56s36-31 36-56c0-20-15-35-36-35z" fill="#41482e" />
        <circle cx="320" cy="165" r="10" fill="#f8f4eb" />
      </svg>
      <figcaption>가상 매장 위치 안내</figcaption>
    </figure>
  );
}

