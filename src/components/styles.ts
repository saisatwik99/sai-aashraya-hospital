/*
 * The few groups of classes that several parts of the page share. Titles,
 * buttons and labels are classes of their own in `src/app/globals.css`.
 */

/** The width of the page's content, with room at the sides on a phone. */
export const container = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";

/** A coloured block with rounded corners, set a little in from the edges of the screen. */
export const panel = "mx-3 overflow-hidden rounded-[1.75rem] sm:mx-4 sm:rounded-[2.25rem] lg:mx-5";

/** The space above and below a section that stands on the page's own background. */
export const sectionSpace = "py-20 sm:py-28 lg:py-36";

export const body = "text-[17px] leading-[29px] text-pretty text-ink-soft";

export const card = "rounded-[1.5rem] sm:rounded-[1.75rem]";

/** The note that sits on a photograph to say where it was taken. */
export const chip =
  "absolute rounded-full bg-umber-deep/65 px-3.5 py-1.5 text-[12px] leading-4 font-medium text-white backdrop-blur-md";

/** How long a piece of the page's opening waits before it rises into place (see `.rise` in `globals.css`). */
export const riseAfter = (milliseconds: number) => ({ "--delay": `${milliseconds}ms` }) as React.CSSProperties;
