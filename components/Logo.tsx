'use client';

interface LogoProps {
  size?: number;
  variant?: 'minimal' | 'stamp' | 'monochrome-stamp';
  color?: string;
  backgroundColor?: string;
}

export default function Logo({
  size = 40,
  variant = 'minimal',
  color = 'currentColor',
  backgroundColor = '#B8552D', // Deep warm Indian terracotta
}: LogoProps) {
  // Dimensions for the 3x3 grid
  const pad = 12;         // Padding inside stamp
  const gap = 5;          // Gap between shapes
  const itemSize = 22;    // Size of each shape
  const r = itemSize / 2; // Radius for circle

  // Calculate coordinates
  const c1 = pad;
  const c2 = pad + itemSize + gap;
  const c3 = pad + (itemSize + gap) * 2;

  // Render minimal grid
  const renderGrid = (fgColor: string, isStamp: boolean) => {
    // Translucent style for squares to match the uploaded design
    const squareOpacity = isStamp ? 0.35 : 0.4;
    const circleOpacity = 1.0;

    return (
      <>
        {/* Row 1 */}
        <rect x={c1} y={c1} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
        <rect x={c2} y={c1} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
        <circle cx={c3 + r} cy={c1 + r} r={r} fill={fgColor} fillOpacity={circleOpacity} />

        {/* Row 2 */}
        <rect x={c1} y={c2} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
        <rect x={c2} y={c2} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
        <rect x={c3} y={c2} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />

        {/* Row 3 */}
        <rect x={c1} y={c3} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
        <rect x={c2} y={c3} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
        <rect x={c3} y={c3} width={itemSize} height={itemSize} fill={fgColor} fillOpacity={squareOpacity} rx={1} />
      </>
    );
  };

  if (variant === 'stamp') {
    // Stamp variant displays a solid terracotta background tile
    const totalSize = pad * 2 + itemSize * 3 + gap * 2; // 12 * 2 + 22 * 3 + 5 * 2 = 24 + 66 + 10 = 100
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'inline-block', verticalAlign: 'middle' }}
      >
        {/* Terracotta Tile Base */}
        <rect width="100" height="100" fill={backgroundColor} rx={4} />
        {/* White/Cream shapes */}
        {renderGrid('#F5F2EC', true)}
      </svg>
    );
  }

  if (variant === 'monochrome-stamp') {
    // Monochrome stamp variant uses current themes
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'inline-block', verticalAlign: 'middle', border: '1px solid currentColor', borderRadius: '4px' }}
      >
        {renderGrid(color, false)}
      </svg>
    );
  }

  // Default Minimal View (No background tile, just paths)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      {renderGrid(color, false)}
    </svg>
  );
}
