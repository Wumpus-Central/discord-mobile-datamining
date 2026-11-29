// === Module 14946: isOnConsole ===

// Module 14946 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 14908 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 14909 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};