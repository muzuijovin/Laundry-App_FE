export const capitalize = (text: string) =>
  text
    .toLowerCase()
    .split(' ')
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join(' ');