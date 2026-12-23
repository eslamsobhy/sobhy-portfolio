const SKIN = "#d29a74";
const HAIR = "#1d1714";

type HeadProps = { x: number; y: number; asleep?: boolean; rotate?: number };

/** Cartoon head centred on (x, y), about 80 units wide. */
export function Head({ x, y, asleep = false, rotate = 0 }: HeadProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <circle cx={-34} cy={4} r={8} fill={SKIN} />
      <circle cx={34} cy={4} r={8} fill={SKIN} />
      <ellipse rx={34} ry={39} fill={SKIN} />
      {/* beard and moustache */}
      <path d="M-34 4 Q-34 44 0 44 Q34 44 34 4 Q28 24 14 18 Q0 12 -14 18 Q-28 24 -34 4Z" fill={HAIR} />
      <path d="M-13 24 Q0 30 13 24" stroke="#b86a5a" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* curly hair */}
      <g fill={HAIR}>
        <path d="M-37 -4 Q-40 -40 0 -44 Q40 -40 37 -4 Q30 -26 14 -26 Q-10 -20 -22 -26 Q-34 -20 -37 -4Z" />
        {[
          [-32, -24, 12], [-20, -38, 14], [-3, -45, 15], [15, -43, 14], [29, -32, 13], [36, -18, 9], [-37, -12, 8],
        ].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      {/* brows and eyes */}
      <path d="M-23 -12 Q-14 -18 -6 -13 M6 -13 Q14 -18 23 -12" stroke={HAIR} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      {asleep ? (
        <path d="M-20 -1 Q-14 4 -8 -1 M8 -1 Q14 4 20 -1" stroke={HAIR} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      ) : (
        <g fill={HAIR} className="now-blink">
          <circle cx={-14} cy={-2} r={3.5} />
          <circle cx={14} cy={-2} r={3.5} />
        </g>
      )}
      <path d="M0 -2 Q-6 12 1 13" stroke="#a96f50" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** The same head in profile, looking to the right. */
export function ProfileHead({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={30} ry={38} fill={SKIN} />
      {/* nose */}
      <path d="M26 -10 Q44 6 40 10 Q36 14 26 13Z" fill={SKIN} />
      {/* beard along the jaw, and moustache */}
      <path d="M-8 8 Q0 24 16 22 Q26 18 34 21 Q34 44 10 44 Q-14 42 -18 14Z" fill={HAIR} />
      <path d="M22 27 H31" stroke="#b86a5a" strokeWidth={4} strokeLinecap="round" />
      {/* curly hair, over the top and down the back */}
      <g fill={HAIR}>
        <path d="M27 -22 Q14 -46 -12 -44 Q-40 -34 -32 14 Q-22 8 -18 -8 Q-10 -26 27 -22Z" />
        {[
          [-30, 2, 10], [-32, -16, 13], [-22, -33, 14], [-5, -42, 15], [13, -40, 13], [24, -30, 9],
        ].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <circle cx={-10} cy={3} r={8} fill={SKIN} stroke="#a96f50" strokeWidth={2} />
      <path d="M10 -14 Q18 -19 27 -14" stroke={HAIR} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <circle cx={19} cy={-4} r={3.5} fill={HAIR} className="now-blink" />
    </g>
  );
}

/** Jacket when it is cool, T-shirt when it is warm. */
export const outfit = (temperature: number) =>
  temperature < 22
    ? { top: "#23242b", sleeve: "#23242b", warm: false }
    : { top: "#10b981", sleeve: SKIN, warm: true };

export type Outfit = ReturnType<typeof outfit>;

/** A rounded limb drawn through the given points. */
export function Limb({ d, color, width = 20 }: { d: string; color: string; width?: number }) {
  return <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
}

/** Upper body centred on x, with the shoulders at y. */
export function Torso({ x, y, wear, height = 100 }: { x: number; y: number; wear: Outfit; height?: number }) {
  return (
    <g>
      <rect x={x - 12} y={y - 22} width={24} height={30} fill={SKIN} />
      <path
        d={`M${x - 46} ${y + height} L${x - 46} ${y + 24} Q${x - 44} ${y} ${x - 18} ${y} L${x + 18} ${y} Q${x + 44} ${y} ${x + 46} ${y + 24} L${x + 46} ${y + height}Z`}
        fill={wear.top}
      />
      {!wear.warm && <path d={`M${x} ${y + 4} L${x} ${y + height}`} stroke="#4b4d58" strokeWidth={3} />}
    </g>
  );
}

export { SKIN };
