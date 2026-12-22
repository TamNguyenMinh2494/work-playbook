/**
 * Minimal reactive primitives mirroring Angular Signals (zero dependencies).
 * Provides unidirectional data flow: signal() -> computed() -> effect().
 */

/** @type {(() => void) | null} */
let activeListener = null;

/**
 * Create a writable reactive signal.
 * @template T
 * @param {T} initialValue
 */
export function signal(initialValue) {
  let value = initialValue;
  /** @type {Set<() => void>} */
  const subscribers = new Set();

  function read() {
    if (activeListener) subscribers.add(activeListener);
    return value;
  }

  read.set = (next) => {
    if (Object.is(value, next)) return;
    value = next;
    subscribers.forEach((fn) => fn());
  };

  read.update = (fn) => {
    read.set(fn(value));
  };

  return read;
}

/**
 * Create a read-only derived signal.
 * @template T
 * @param {() => T} computeFn
 * @returns {() => T}
 */
export function computed(computeFn) {
  const out = signal(undefined);
  effect(() => {
    out.set(computeFn());
  });
  return () => out();
}

/**
 * Run a reactive side effect whenever its read signals change.
 * @param {() => void} fn
 * @returns {() => void} dispose
 */
export function effect(fn) {
  let active = true;
  const runner = () => {
    if (!active) return;
    const prev = activeListener;
    activeListener = runner;
    try {
      fn();
    } finally {
      activeListener = prev;
    }
  };
  runner();
  return () => {
    active = false;
  };
}
