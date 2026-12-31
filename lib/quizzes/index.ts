import { advancedConversions } from "./advanced-conversions";
import { prefixes } from "./prefixes";
import { simpleConversions } from "./simple-conversions";
import type { Quiz } from "./types";

/** Every quiz on the Quick recall tab, in the order it is listed. */
export const QUIZZES: Quiz[] = [
  prefixes,
  simpleConversions,
  advancedConversions,
];
