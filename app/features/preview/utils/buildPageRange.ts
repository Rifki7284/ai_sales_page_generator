export default function buildPageRange(
  current: number,
  last: number,
): (number | "...")[] {
  const range: number[] = [];
  for (let i = 1; i <= last; i++) {
    if (i === 1 || i === last || (i >= current - 1 && i <= current + 1)) {
      range.push(i);
    }
  }
  const result: (number | "...")[] = [];
  let prev: number | null = null;
  for (const page of range) {
    if (prev !== null && page - prev > 1) result.push("...");
    result.push(page);
    prev = page;
  }
  return result;
}
