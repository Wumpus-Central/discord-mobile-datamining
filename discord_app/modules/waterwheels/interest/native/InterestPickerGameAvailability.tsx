// === Module 18338: InterestPickerGameAvailability ===

// Module 18338 (InterestPickerGameAvailability)
import utils from "utils" /* 6806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerGameAvailability.tsx");

export function isInterestPickerGameAvailable(game) {
  let tmp = null != game;
  if (tmp) {
    tmp = !utils.isAgeRestrictedContentClassification(game.contentClassification);
  }
  return tmp;
}