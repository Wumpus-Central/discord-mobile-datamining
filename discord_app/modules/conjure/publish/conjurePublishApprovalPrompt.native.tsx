// === Module 10933: conjurePublishApprovalPrompt ===

// Module 10933 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 6015 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 10934 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx");

export function promptPublishApproval(approval_url, c4) {
  _require = approval_url;
  const publishApprovalKindResult = require("conjurePublishApproval").publishApprovalKind(approval_url);
  const obj = require("conjurePublishApproval");
  const tmp = _require;
  if (obj2.validPublishApproval(approval_url, publishApprovalKindResult)) {
    ConjurePublishBlockedSheetDefault(tmp(10931).PUBLISH_APPROVAL_BLOCKED_REASONS[publishApprovalKindResult], c4, () => {
      LinkingDefault.openURL(closure_0);
    });
  }
  obj2 = require("conjurePublishApproval");
}