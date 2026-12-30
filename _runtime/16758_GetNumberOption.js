// === Module 16758: GetNumberOption ===

// Module 16758 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16759 */;

require = arg1;
const dependencyMap = arg6;

export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}