// === Module 16780: FormatNumeric ===

// Module 16780 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16781 */;

require = arg1;
const dependencyMap = arg6;

export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}