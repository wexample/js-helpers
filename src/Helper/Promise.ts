/**
 * Whether a value is a promise, or anything that can be awaited as one.
 */
export function promiseIsLike(value: unknown): value is PromiseLike<unknown> {
  return (
    value !== null &&
    (typeof value === 'object' || typeof value === 'function') &&
    typeof (value as { then?: unknown }).then === 'function'
  );
}

/**
 * Waits for promises to be done — kept or broken alike —, `timeoutMs` at
 * most: true when they all were, false when the time ran out first. For
 * something done that others answer by finishing what it asked of them — a
 * zone loading what it was told to show —, the caller going on once they have,
 * or once it stops waiting for them.
 */
export async function promiseAllSettledWithin(
  promises: PromiseLike<unknown>[],
  timeoutMs: number
): Promise<boolean> {
  if (!promises.length) {
    return true;
  }

  let timer: ReturnType<typeof setTimeout> | null = null;
  const timeout = new Promise<false>((resolve) => {
    timer = setTimeout(() => resolve(false), timeoutMs);
  });

  try {
    return await Promise.race([Promise.allSettled(promises).then(() => true), timeout]);
  } finally {
    if (timer !== null) {
      clearTimeout(timer);
    }
  }
}
