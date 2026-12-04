// === Module 13254: useIsStricterMessageRequests ===

// Module 13254 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13215 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  return RegionalTeenUtils.useIsTeenInCountrySet(set);
};