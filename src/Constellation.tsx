import { memo } from "react";

// Minimal pattern definition: points and connectors
type Pattern = {
  points: ReadonlyArray<readonly [number, number]>;
  connectors: ReadonlyArray<readonly [number, number]>;
};

const PATTERNS: Record<string, Pattern> = {
  dipper: {
    points: [
      [0, 0],
      [60, 40],
      [130, 70],
      [190, 50],
      [260, 30],
      [320, 20],
      [390, 40],
    ],
    connectors: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  orion: {
    points: [
      [40, 20],
      [160, 40],
      [80, 90],
      [40, 85],
      [120, 95],
      [70, 180],
      [160, 160],
    ],
    connectors: [
      [0, 2],
      [1, 2],
      [3, 2],
      [2, 4],
      [3, 5],
      [4, 6],
    ],
  },
  cygnus: {
    points: [
      [100, 0],
      [100, 120],
      [30, 80],
      [170, 80],
      [100, 200],
    ],
    connectors: [
      [0, 1],
      [1, 4],
      [2, 1],
      [1, 3],
    ],
  },
  cassiopeia: {
    points: [
      [0, 60],
      [60, 20],
      [120, 80],
      [180, 30],
      [240, 90],
    ],
    connectors: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
};

// 5 instances, spread top/bottom/left/right/center; prioritize cygnus & dipper
const INSTANCES: Array<{
  pattern: keyof typeof PATTERNS;
  dx: number;
  dy: number;
  scaleTier: 1 | 2 | 3 | 4 | 5; // 2-5 tiers
  light: boolean; // use light twinkle
}> = [
  { pattern: "cygnus", dx: 140, dy: 110, scaleTier: 4, light: true }, // top-left
  { pattern: "dipper", dx: 760, dy: 130, scaleTier: 5, light: false }, // top-right
  { pattern: "orion", dx: 500, dy: 300, scaleTier: 3, light: true }, // center
  { pattern: "cassiopeia", dx: 200, dy: 460, scaleTier: 2, light: true }, // bottom-left
  { pattern: "cygnus", dx: 720, dy: 420, scaleTier: 3, light: false }, // bottom-right
];

function tierToScale(tier: 1 | 2 | 3 | 4 | 5): number {
  switch (tier) {
    case 1:
      return 0.85;
    case 2:
      return 0.95;
    case 3:
      return 1.05;
    case 4:
      return 1.15;
    case 5:
      return 1.3;
  }
}

function Constellation() {
  return (
    <div className="constellation" aria-hidden="true">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
        {INSTANCES.map((inst, idx) => {
          const pat = PATTERNS[inst.pattern];
          const scale = tierToScale(inst.scaleTier);
          const animOffset = (idx * 320) % 1600; // stagger
          const duration = 2000 + (idx % 3) * 300; // light, gentle pulse 2.0s..2.6s
          return (
            <g key={`c-${idx}`} style={{ opacity: 0.86 }}>
              <g className="constellation-lines">
                {pat.connectors.map(([a, b], i) => {
                  const [ax, ay] = pat.points[a];
                  const [bx, by] = pat.points[b];
                  return (
                    <line
                      key={`l-${idx}-${i}`}
                      x1={inst.dx + ax * scale}
                      y1={inst.dy + ay * scale}
                      x2={inst.dx + bx * scale}
                      y2={inst.dy + by * scale}
                    />
                  );
                })}
              </g>
              <g className="constellation-stars">
                {pat.points.map(([x, y], i) => {
                  const cx = inst.dx + x * scale;
                  const cy = inst.dy + y * scale;
                  const r = 2.2 + (i % 3) * 0.6; // subtle size variety
                  const delay = animOffset + i * 140;
                  const cls = `star-glow${inst.light ? " light" : ""}`;
                  return (
                    <g
                      key={`s-${idx}-${i}`}
                      style={{
                        animationDelay: `${delay}ms`,
                        animationDuration: `${duration}ms`,
                      }}
                    >
                      <circle className="star-core" cx={cx} cy={cy} r={r} />
                      <circle className={cls} cx={cx} cy={cy} r={r * 3.1} />
                    </g>
                  );
                })}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default memo(Constellation);
