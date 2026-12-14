// === Module 15848: isOnConsole ===

// Module 15848 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15743 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15815 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};