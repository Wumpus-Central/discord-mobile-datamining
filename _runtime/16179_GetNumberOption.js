// === Module 16179: GetNumberOption ===

// Module 16179 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16180 */;

require = arg1;
const dependencyMap = arg6;

export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}