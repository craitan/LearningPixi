import { fromEvent } from "rxjs";
import { filter, map } from "rxjs/operators";

/**
 * Creates an RxJS observable for keyboard events, filtered to the specified keys
 * and mapped to the key string. Deduplicates the repeated filter+map pipeline
 * that was used for both keydown and keyup handlers.
 *
 * @param {string} eventType - "keydown" or "keyup"
 * @param {string[]} keys - Array of key names to listen for (e.g. ["ArrowLeft", "ArrowRight", " "])
 * @param {function} [extraFilter] - Optional additional filter predicate receiving the raw KeyboardEvent
 * @returns {import("rxjs").Observable<string>} Observable emitting matched key strings
 */
export function createKeyStream(eventType, keys, extraFilter) {
  const event$ = fromEvent(document, eventType);
  return event$.pipe(
    filter(
      (event) =>
        keys.includes(event.key) && (extraFilter ? extraFilter(event) : true)
    ),
    map((event) => event.key)
  );
}
