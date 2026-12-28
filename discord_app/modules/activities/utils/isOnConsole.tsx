// === Module 16312: isOnConsole ===

// Module 16312 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16201 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16280 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};