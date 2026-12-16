import { telHref } from "@/lib/format";
import { PhoneIcon } from "./icons";

const tones = {
  light: { card: "bg-white text-ink ring-rule", badge: "bg-umber text-sandal", label: "text-umber-mid", hover: "hover:ring-umber-mid" },
  heart: { card: "bg-white text-ink ring-heart/20", badge: "bg-heart text-white", label: "text-heart", hover: "hover:ring-heart" },
};

/**
 * A telephone number as a card that can be pressed to call. Until the number
 * is confirmed (while it is `null` in `src/config/site.ts`) the card shows
 * `fallback` instead and cannot be pressed.
 */
export function CallCard({
  number,
  label,
  fallback,
  tone = "light",
  className = "",
}: {
  number: string | null;
  /** What the number is for: "Appointment helpline", "Emergency line". */
  label: string;
  /** What to say while there is no number: "To be announced". */
  fallback: string;
  /** `heart` is for the emergency line. */
  tone?: keyof typeof tones;
  className?: string;
}) {
  const t = tones[tone];
  const shape = `flex items-center gap-4 rounded-[1.25rem] py-4 pr-6 pl-4 sm:pr-8 ring-1 sm:gap-5 ${t.card} ${className}`;

  const inside = (
    <>
      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${t.badge}`}>
        <PhoneIcon className="h-6 w-6" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className={`label ${t.label}`}>{label}</span>
        <span className="font-serif text-[1.5rem] leading-8 tracking-(--serif-tracking) tabular-nums sm:text-[1.625rem]">
          {number ?? fallback}
        </span>
      </span>
    </>
  );

  if (!number) return <p className={shape}>{inside}</p>;
  return (
    <a href={telHref(number)} className={`${shape} transition-shadow ${t.hover}`}>
      {inside}
    </a>
  );
}
