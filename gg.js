/**
 * Відкладає виклик функції до завершення паузи між подіями.
 * @template {(...args: any[]) => void} T
 * @param {T} fn
 * @param {number} [delayMs=300]
 */
export function debounce(fn, delayMs = 300) {
  let timerId = null;

  const debounced = (...args) => {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      timerId = null;
      fn(...args);
    }, delayMs);
  };

  debounced.cancel = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  };

  return debounced;
}