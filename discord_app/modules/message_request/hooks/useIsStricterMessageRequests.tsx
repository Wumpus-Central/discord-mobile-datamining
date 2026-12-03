// === Module 13191: useIsStricterMessageRequests ===

// Module 13191 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13152 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  return RegionalTeenUtils.useIsTeenInCountrySet(set);
};