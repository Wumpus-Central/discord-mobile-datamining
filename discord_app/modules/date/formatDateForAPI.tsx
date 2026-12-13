// === Module 18240: formatDateForAPI ===

// Module 18240 (formatDateForAPI)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/date/formatDateForAPI.tsx");

export default function formatDateForAPI(clone) {
  const cloneResult = clone.clone();
  return clone.clone().locale("en").format("YYYY-MM-DD");
};