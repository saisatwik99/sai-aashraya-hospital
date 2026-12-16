/** Fills the `{name}` placeholders of a sentence: `fill("{current} of {total}", { current: 1, total: 4 })`. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (placeholder, name: string) => String(values[name] ?? placeholder));

/** A telephone number in the form a phone can dial. */
export const telHref = (number: string) => `tel:${number.replace(/[^+\d]/g, "")}`;
