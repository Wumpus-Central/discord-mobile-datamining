// === Module 15467: isOnConsole ===

// Module 15467 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15365 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15434 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};