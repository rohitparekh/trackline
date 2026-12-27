const colours = [
  "bg-pine text-white",
  "bg-signal text-ink",
  "bg-ink text-white",
  "bg-pine-soft text-ink",
];

/** The same name always gets the same colour. */
function colourFor(name: string) {
  const sum = [...name].reduce((total, letter) => (total * 7 + letter.charCodeAt(0)) % 997, 0);
  return colours[sum % colours.length];
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

/** Decorative: always show the name in text nearby, or use AvatarStack. */
export function Avatar({ name, className = "size-8 text-xs" }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold ${colourFor(name)} ${className}`}
    >
      {initials(name)}
    </span>
  );
}

export function AvatarStack({ names }: { names: string[] }) {
  if (names.length === 0) return <span className="text-sm text-muted">No members</span>;

  return (
    <span role="img" aria-label={`Members: ${names.join(", ")}`} className="flex -space-x-2">
      {names.slice(0, 4).map((name) => (
        <Avatar key={name} name={name} className="size-8 text-xs ring-2 ring-card" />
      ))}
      {names.length > 4 && (
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-line text-xs font-bold ring-2 ring-card">
          +{names.length - 4}
        </span>
      )}
    </span>
  );
}
