// === Module 10799: conjurePublishApprovalPrompt ===

// Module 10799 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 5913 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 10800 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx");

export function promptPublishApproval(approval_url) {
  _require = approval_url;
  let str = "publish";
  if (approval_url.includes("/enroll/")) {
    str = "enroll";
  }
  let ConjurePublishBlockedReason = dependencyMap;
  if (obj.validPublishApproval(approval_url, str)) {
    if ("enroll" === str) {
      ConjurePublishBlockedReason = tmp(10801).ConjurePublishBlockedReason;
      let PUBLISH_APPROVAL_REQUIRED = ConjurePublishBlockedReason.PUBLISH_ENROLL_APPROVAL_REQUIRED;
    } else {
      PUBLISH_APPROVAL_REQUIRED = tmp(10801).ConjurePublishBlockedReason.PUBLISH_APPROVAL_REQUIRED;
    }
    ConjurePublishBlockedSheetDefault(PUBLISH_APPROVAL_REQUIRED, undefined, () => {
      LinkingDefault.openURL(closure_0);
    });
  }
  obj = require("conjurePublishApproval");
}