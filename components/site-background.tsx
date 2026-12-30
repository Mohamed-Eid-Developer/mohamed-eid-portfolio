import type { CSSProperties } from 'react'

type NetworkNode = {
  left: number
  top: number
  angle: number
}

const NETWORK_NODES: NetworkNode[] = [
  { left: 78, top: 14, angle: 148 },
  { left: 90, top: 30, angle: 205 },
  { left: 66, top: 8, angle: 32 },
  { left: 92, top: 58, angle: 162 },
  { left: 73, top: 72, angle: 214 },
  { left: 86, top: 84, angle: 118 },
]

type BackdropMote = {
  left: number
  top: number
  size: number
  opacity: number
  tone: 'cyan' | 'blue' | 'white'
}

const BACKDROP_MOTES: BackdropMote[] = [
  { left: 70, top: 16, size: 3, opacity: 0.4, tone: 'cyan' },
  { left: 84, top: 10, size: 2, opacity: 0.32, tone: 'white' },
  { left: 91, top: 34, size: 3, opacity: 0.34, tone: 'blue' },
  { left: 61, top: 27, size: 2, opacity: 0.28, tone: 'cyan' },
  { left: 76, top: 47, size: 2, opacity: 0.3, tone: 'white' },
  { left: 88, top: 65, size: 3, opacity: 0.28, tone: 'blue' },
  { left: 68, top: 79, size: 2, opacity: 0.26, tone: 'cyan' },
  { left: 47, top: 18, size: 2, opacity: 0.22, tone: 'cyan' },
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
      ['0%', '#36D9E8', 0],
      ['26%', '#36D9E8', 0.34],
      ['56%', '#398BFF', 0.42],
      ['82%', '#36D9E8', 0.26],
      ['100%', '#36D9E8', 0],
    ],
  },
  {
    id: 'b',
    path: 'M -80 180 C 200 70 440 210 660 168 C 880 126 1060 36 1510 132',
    x1: -80,
    y1: 0,
    x2: 1510,
    y2: 0,
    stops: [
      ['0%', '#36D9E8', 0],
      ['30%', '#398BFF', 0.3],
      ['62%', '#36D9E8', 0.34],
      ['100%', '#36D9E8', 0],
    ],
  },
  {
    id: 'c',
    path: 'M 1420 900 C 1360 730 1230 690 1110 610 C 990 530 950 450 1020 360',
    x1: 1420,
    y1: 900,
    x2: 1020,
    y2: 360,
    stops: [
      ['0%', '#36D9E8', 0],
      ['34%', '#36D9E8', 0.3],
      ['68%', '#398BFF', 0.34],
      ['100%', '#36D9E8', 0],
    ],
  },
  {
    id: 'd',
    path: 'M -60 760 C 180 700 340 790 540 722 C 700 668 800 688 930 780',
    x1: -60,
    y1: 0,
    x2: 930,
    y2: 0,
    stops: [
      ['0%', '#398BFF', 0],
      ['38%', '#398BFF', 0.24],
      ['70%', '#36D9E8', 0.26],
      ['100%', '#36D9E8', 0],
    ],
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
            style={{ left: `${node.left}%`, top: `${node.top}%`, '--angle': `${node.angle}deg` } as CSSProperties}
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
      </svg>

      <div className="site-backdrop-motes">
        {BACKDROP_MOTES.map((mote, index) => (
          <span
            key={index}
            className={`bg-mote ${mote.tone}`}
            style={{ left: `${mote.left}%`, top: `${mote.top}%`, width: mote.size, height: mote.size, opacity: mote.opacity } as CSSProperties}
          />
        ))}
      </div>

      <div className="site-backdrop-noise" />
    </div>
  )
}
