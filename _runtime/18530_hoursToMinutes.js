// === Module 18530: hoursToMinutes ===

// Module 18530 (hoursToMinutes)
import daysInWeek from "daysInWeek" /* 18409 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj = { default: requiredArgs };
  let tmp3 = obj;
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;

export default function hoursToMinutes(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 * daysInWeek.minutesInHour);
};
export default exports.default;