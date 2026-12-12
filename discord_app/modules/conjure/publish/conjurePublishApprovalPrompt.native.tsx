// discord_app/modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx
import LinkingDefault from "../../../lib/native/Linking.tsx";
import ConjurePublishBlockedSheetDefault from "native/ConjurePublishBlockedSheet.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx");

export function promptPublishApproval(approval_url, c4) {
  _require = approval_url;
  const publishApprovalKindResult = require("conjurePublishApproval").publishApprovalKind(approval_url);
  const obj = require("conjurePublishApproval");
  const tmp = _require;
  if (obj2.validPublishApproval(approval_url, publishApprovalKindResult)) {
    ConjurePublishBlockedSheetDefault(
      tmp(10853).PUBLISH_APPROVAL_BLOCKED_REASONS[publishApprovalKindResult],
      c4,
      () => {
        LinkingDefault.openURL(closure_0);
      },
    );
  }
  obj2 = require("conjurePublishApproval");
}
