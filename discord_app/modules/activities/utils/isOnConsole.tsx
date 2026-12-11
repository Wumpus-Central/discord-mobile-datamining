// === Module 15800: isOnConsole ===

// Module 15800 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15695 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15767 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};