/** Los últimos 7 días; el último cuadrito es hoy. */
export function WeekPips({ semana }: { semana: boolean[] }) {
  const cumplidos = semana.filter(Boolean).length;
  const color = (hecho: boolean, esHoy: boolean) => {
    if (esHoy) return hecho ? "bg-coral" : "bg-white";
    return hecho ? "bg-lavender" : "bg-heat-0";
  };
  return (
    <div
      role="img"
      aria-label={`Últimos 7 días: ${cumplidos} cumplidos`}
      className="flex gap-[3px]"
    >
      {semana.map((hecho, i) => (
        <span
          key={i}
          className={`size-2.5 border-[1.5px] border-ink ${color(hecho, i === semana.length - 1)}`}
        />
      ))}
    </div>
  );
}
