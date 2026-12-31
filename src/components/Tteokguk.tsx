/** 새해 첫날 돌 앞에 놓이는 떡국. (0, 0)이 그릇 윗면 가운데, 폭 약 112. */
export default function Tteokguk() {
  const line = { stroke: "#5f584f", strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <g data-tteokguk="1" pointerEvents="none">
      <ellipse cx={0} cy={41} rx={44} ry={6} fill="#4a3f33" opacity={0.16} />
      {/* 그릇 */}
      <path d="M-20 34 L-17 41 H17 L20 34 Z" fill="#dfe6e8" {...line} />
      <path d="M-55 0 C-52 24 -32 37 0 37 C32 37 52 24 55 0 Z" fill="#fbfaf5" {...line} />
      <path d="M-50 15 C-42 27 -24 32 0 32 C24 32 42 27 50 15" fill="none" stroke="#5d87a8" strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={55} ry={14} fill="#fbfaf5" {...line} />
      <ellipse cx={0} cy={1} rx={48} ry={10.5} fill="#f1e6c8" />
      {/* 떡 */}
      {[
        [-32, 1, -12],
        [-17, 6, 10],
        [-15, -4, -6],
        [17, 6, -10],
        [33, 1, 12],
        [18, -4, 8],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}`} cx={x} cy={y} rx={9.5} ry={4} transform={`rotate(${r} ${x} ${y})`} fill="#fffefa" stroke="#b9ab8b" strokeWidth={1.1} />
      ))}
      {/* 고명: 지단, 김, 파 */}
      <g strokeLinecap="round" strokeWidth={3} fill="none">
        <path d="M-9 -1 L5 -5 M-7 3 L8 -1" stroke="#f0b93a" />
        <path d="M-3 5 L10 3 M0 -6 L11 -3" stroke="#37433a" strokeWidth={2.6} />
      </g>
      <g fill="none" stroke="#5f9a55" strokeWidth={1.8}>
        <circle cx={-25} cy={-3} r={2} />
        <circle cx={26} cy={5} r={2} />
        <circle cx={27} cy={-4} r={2} />
      </g>
    </g>
  );
}
