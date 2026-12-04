// === Module 18680: weeksToDays ===

// Module 18680 (weeksToDays)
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

export default function weeksToDays(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 * daysInWeek.daysInWeek);
};
export default exports.default;