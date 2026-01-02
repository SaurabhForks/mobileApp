

export default function CategoryIcon({
  label,
  icon,
  bgColor,
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${bgColor}`}
      >
        {icon}
      </div>
      <span className="text-xs text-brand-muted">{label}</span>
    </div>
  );
}
