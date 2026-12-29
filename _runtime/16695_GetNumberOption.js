// === Module 16695: GetNumberOption ===

// Module 16695 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16696 */;

require = arg1;
const dependencyMap = arg6;

export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}