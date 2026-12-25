// === Module 16304: isOnConsole ===

// Module 16304 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16193 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16272 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  return isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
};