/**
 * ID helpers. We avoid Math.random for deterministic, collision-free IDs based
 * on a monotonic counter + timestamp passed in by the caller.
 */
let counter = 0;

/** Generate a unique id. Pass a timestamp (Date.now()) from the call site. */
export function createId(prefix: string, now: number): string {
  counter += 1;
  return `${prefix}_${now.toString(36)}_${counter.toString(36)}`;
}
