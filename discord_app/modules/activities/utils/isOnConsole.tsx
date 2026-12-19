// === Module 16159: isOnConsole ===

// Module 16159 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16054 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16127 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};