// === Module 13186: useIsStricterMessageRequests ===

// Module 13186 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13147 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  return RegionalTeenUtils.useIsTeenInCountrySet(set);
};