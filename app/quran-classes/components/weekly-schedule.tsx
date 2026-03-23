import { IconBook, IconClock, IconMapPin } from "./schedule-icons";

const icons = {
  time: IconClock,
  location: IconMapPin,
  audience: IconBook,
} as const;

type Item = {
  readonly id: keyof typeof icons;
  readonly text: string;
};

type WeeklyScheduleProps = {
  title: string;
  items: readonly Item[];
};

export function WeeklySchedule({ title, items }: WeeklyScheduleProps) {
  return (
    <section
      className="rounded-2xl border border-[var(--color-tan-border)]/60 bg-[var(--color-tan)] px-6 py-8 sm:px-10 sm:py-10"
      aria-labelledby="weekly-schedule-heading"
    >
      <h2
        id="weekly-schedule-heading"
        className="font-serif text-xl font-semibold text-[var(--color-green)] sm:text-2xl"
      >
        {title}
      </h2>
      <ul className="mt-6 flex flex-col gap-6">
        {items.map(({ id, text }) => {
          const Icon = icons[id];
          return (
            <li key={id} className="flex gap-4">
              <span className="mt-0.5 shrink-0 text-[var(--color-green)]">
                <Icon className="h-6 w-6" />
              </span>
              <p className="text-sm leading-relaxed text-zinc-700 sm:text-base">
                {text}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
