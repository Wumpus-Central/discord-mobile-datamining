// === Module 16779: GetNumberOption ===

// Module 16779 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16780 */;

require = arg1;
const dependencyMap = arg6;

export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}