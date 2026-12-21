// === Module 16167: isOnConsole ===

// Module 16167 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16062 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16135 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};