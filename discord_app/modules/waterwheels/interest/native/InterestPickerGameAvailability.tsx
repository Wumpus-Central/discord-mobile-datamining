// === Module 15635: InterestPickerGameAvailability ===

// Module 15635 (InterestPickerGameAvailability)
import utils from "utils" /* 6904 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerGameAvailability.tsx");

export function isInterestPickerGameAvailable(game) {
  let tmp = null != game;
  if (tmp) {
    tmp = !utils.isAgeRestrictedContentClassification(game.contentClassification);
  }
  return tmp;
}