// Decorative month grid of the sign in screens, same look as kelolakonten.com:
// 1px lines, flat pastel cells, no shadows. Carries no information.
const filled: Record<number, string> = {
  2: '#c9daff',
  5: '#fbe3a6',
  8: '#bfe8da',
  11: '#ffd8bc',
  14: '#dcd0ff',
  16: '#ffcfdf',
  19: '#bde7ef',
  23: '#c9daff',
  26: '#ffcdbf',
  28: '#bfe8da',
  31: '#d3d8ff',
};

export const CalendarArt = () => (
  <div
    aria-hidden="true"
    className="flex-1 grid grid-cols-7 auto-rows-fr gap-[1px] bg-newTableBorder border-t border-newTableBorder select-none"
  >
    {Array.from({ length: 35 }, (_, index) => {
      const day = index + 1;
      const color = filled[day];
      return (
        <div
          key={day}
          className="bg-newBgColorInner p-[12px] font-[500] text-[clamp(16px,1.6vw,24px)] leading-none text-textItemBlur"
          style={color ? { background: color, color: '#14213b' } : undefined}
        >
          {day <= 31 ? day : ''}
        </div>
      );
    })}
  </div>
);
