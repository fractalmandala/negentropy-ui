import { clsx, type ClassValue } from "clsx"

/** Join class names. Fractalstyler resolves conflicts by cascade order, not by
 * attribute order, so there is nothing to merge — the classes are kept. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}