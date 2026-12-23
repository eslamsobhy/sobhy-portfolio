import { Head, Torso, type Outfit } from "./Character";

export function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8}>
      {[0, 14].map((dx, i) => (
        <path key={dx} className="now-float" style={{ animationDelay: `${i}s` }} d={`M${x + dx} ${y} q-8 -10 0 -20 q8 -10 0 -20`} />
      ))}
    </g>
  );
}

export function Mug({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Steam x={x + 8} y={y - 6} />
      <rect x={x} y={y} width={30} height={34} rx={5} fill="#f97362" />
      <path d={`M${x + 30} ${y + 8} q16 8 0 18`} stroke="#f97362" strokeWidth={5} fill="none" />
    </g>
  );
}

export function Table({ y = 320 }: { y?: number }) {
  return (
    <g fill="#8a5a3b">
      <rect x={190} y={y} width={420} height={20} rx={6} />
      <rect x={215} y={y + 18} width={18} height={400 - y} />
      <rect x={567} y={y + 18} width={18} height={400 - y} />
    </g>
  );
}

export function Seated({ wear }: { wear: Outfit }) {
  return (
    <g>
      <rect x={340} y={200} width={120} height={180} rx={24} fill="#3f3f46" />
      <Torso x={400} y={240} wear={wear} />
      <Head x={400} y={190} />
    </g>
  );
}
