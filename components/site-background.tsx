import type { CSSProperties } from 'react'

type NetworkNode = {
  left: number
  top: number
  angle: number
  delay: number
}

const NETWORK_NODES: NetworkNode[] = [
  { left: 77, top: 13, angle: 148, delay: -2 },
  { left: 89, top: 27, angle: 205, delay: -5 },
  { left: 64, top: 7, angle: 32, delay: -8 },
  { left: 93, top: 56, angle: 162, delay: -1 },
  { left: 71, top: 69, angle: 212, delay: -6 },
  { left: 85, top: 83, angle: 118, delay: -3 },
  { left: 56, top: 91, angle: 250, delay: -7 },
]

type BackdropParticle = {
  left: number
  top: number
  size: number
  duration: number
  delay: number
  tone: 'cyan' | 'blue' | 'white'
  drift: number
  peak: number
}

const BACKDROP_PARTICLES: BackdropParticle[] = [
  { left: 68, top: 14, size: 3, duration: 26, delay: -4, tone: 'cyan', drift: 16, peak: 0.5 },
  { left: 82, top: 9, size: 2, duration: 32, delay: -18, tone: 'white', drift: -12, peak: 0.42 },
  { left: 91, top: 31, size: 3, duration: 24, delay: -9, tone: 'blue', drift: 10, peak: 0.45 },
  { left: 58, top: 24, size: 2, duration: 34, delay: -22, tone: 'cyan', drift: -14, peak: 0.35 },
  { left: 74, top: 44, size: 2, duration: 28, delay: -13, tone: 'white', drift: 12, peak: 0.4 },
  { left: 87, top: 52, size: 4, duration: 22, delay: -6, tone: 'cyan', drift: -10, peak: 0.38 },
  { left: 63, top: 66, size: 2, duration: 36, delay: -27, tone: 'blue', drift: 18, peak: 0.4 },
  { left: 79, top: 78, size: 3, duration: 30, delay: -15, tone: 'white', drift: -16, peak: 0.36 },
  { left: 92, top: 86, size: 2, duration: 27, delay: -3, tone: 'cyan', drift: 8, peak: 0.34 },
  { left: 44, top: 12, size: 2, duration: 33, delay: -24, tone: 'cyan', drift: 14, peak: 0.3 },
  { left: 25, top: 58, size: 2, duration: 31, delay: -12, tone: 'blue', drift: 12, peak: 0.3 },
  { left: 12, top: 24, size: 3, duration: 29, delay: -19, tone: 'cyan', drift: -12, peak: 0.28 },
  { left: 52, top: 47, size: 2, duration: 35, delay: -8, tone: 'white', drift: -10, peak: 0.3 },
  { left: 67, top: 92, size: 2, duration: 25, delay: -17, tone: 'blue', drift: 15, peak: 0.32 },
]

type StreamStop = readonly [offset: string, color: string, opacity: number]

type StreamSpec = {
  id: string
  path: string
  x1: number
  y1: number
  x2: number
  y2: number
  stops: StreamStop[]
  duration: string
  begin: string
}

const STREAMS: StreamSpec[] = [
  {
    id: 'a',
    path: 'M -60 520 C 180 470 330 300 590 326 C 850 352 990 486 1190 402 C 1300 356 1400 300 1510 318',
    x1: -60,
    y1: 0,
    x2: 1510,
    y2: 0,
    stops: [
      ['0%', '#27DFFF', 0],
      ['26%', '#27DFFF', 0.42],
      ['56%', '#176BFF', 0.5],
      ['82%', '#27DFFF', 0.3],
      ['100%', '#27DFFF', 0],
    ],
    duration: '48s',
    begin: '-12s',
  },
  {
    id: 'b',
    path: 'M -80 180 C 200 70 440 210 660 168 C 880 126 1060 36 1510 132',
    x1: -80,
    y1: 0,
    x2: 1510,
    y2: 0,
    stops: [
      ['0%', '#27DFFF', 0],
      ['30%', '#176BFF', 0.36],
      ['62%', '#27DFFF', 0.42],
      ['100%', '#27DFFF', 0],
    ],
    duration: '60s',
    begin: '-30s',
  },
  {
    id: 'c',
    path: 'M 1420 900 C 1360 730 1230 690 1110 610 C 990 530 950 450 1020 360',
    x1: 1420,
    y1: 900,
    x2: 1020,
    y2: 360,
    stops: [
      ['0%', '#27DFFF', 0],
      ['34%', '#27DFFF', 0.36],
      ['68%', '#176BFF', 0.42],
      ['100%', '#27DFFF', 0],
    ],
    duration: '64s',
    begin: '-6s',
  },
  {
    id: 'd',
    path: 'M -60 760 C 180 700 340 790 540 722 C 700 668 800 688 930 780',
    x1: -60,
    y1: 0,
    x2: 930,
    y2: 0,
    stops: [
      ['0%', '#43E6CF', 0],
      ['38%', '#43E6CF', 0.3],
      ['70%', '#176BFF', 0.34],
      ['100%', '#176BFF', 0],
    ],
    duration: '54s',
    begin: '-22s',
  },
]

export function SiteBackground() {
  return (
    <div className="site-backdrop" aria-hidden="true">
      <div className="site-backdrop-aurora">
        <span className="aurora-blob aurora-a" />
        <span className="aurora-blob aurora-b" />
        <span className="aurora-blob aurora-c" />
        <span className="aurora-blob aurora-d" />
      </div>

      <div className="site-backdrop-grid" />

      <div className="site-backdrop-nodes">
        {NETWORK_NODES.map((node, index) => (
          <span
            key={index}
            className="net-node"
            style={
              {
                left: `${node.left}%`,
                top: `${node.top}%`,
                animationDelay: `${node.delay}s`,
                '--angle': `${node.angle}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <svg className="site-backdrop-streams" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          {STREAMS.map((stream) => (
            <linearGradient
              key={stream.id}
              id={`stream-grad-${stream.id}`}
              gradientUnits="userSpaceOnUse"
              x1={stream.x1}
              y1={stream.y1}
              x2={stream.x2}
              y2={stream.y2}
            >
              {stream.stops.map(([offset, color, opacity]) => (
                <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
              ))}
            </linearGradient>
          ))}
        </defs>
        {STREAMS.map((stream) => (
          <path key={stream.id} className="stream-trail" d={stream.path} stroke={`url(#stream-grad-${stream.id})`} />
        ))}
        <g className="stream-pulse">
          {STREAMS.map((stream) => (
            <g key={stream.id}>
              <animateMotion dur={stream.duration} begin={stream.begin} repeatCount="indefinite" path={stream.path} />
              <circle r={6.5} fill="#27DFFF" opacity={0.16} />
              <circle r={2.1} fill="#d7f8ff" />
            </g>
          ))}
        </g>
      </svg>

      <div className="site-backdrop-particles">
        {BACKDROP_PARTICLES.map((particle, index) => (
          <span
            key={index}
            className={`bg-particle ${particle.tone}`}
            style={
              {
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: particle.size,
                height: particle.size,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
                '--drift': `${particle.drift}px`,
                '--peak': particle.peak,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="site-backdrop-noise" />
    </div>
  )
}
