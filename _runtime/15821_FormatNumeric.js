// === Module 15821: FormatNumeric ===

// Module 15821 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15822 */;

require = arg1;
const dependencyMap = arg6;

export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}