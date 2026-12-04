// === Module 18649: secondsToMilliseconds ===

// Module 18649 (secondsToMilliseconds)
import daysInWeek from "daysInWeek" /* 18407 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj = { default: requiredArgs };
  let tmp3 = obj;
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;

export default function secondsToMilliseconds(arg0) {
  requiredArgs.default(1, arguments);
  return arg0 * daysInWeek.millisecondsInSecond;
};
export default exports.default;