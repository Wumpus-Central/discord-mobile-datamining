// === Module 16334: FormatNumeric ===

// Module 16334 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16335 */;

require = arg1;
const dependencyMap = arg6;

export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}