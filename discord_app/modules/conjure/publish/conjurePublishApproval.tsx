// discord_app/modules/conjure/publish/conjurePublishApproval.tsx
import conjurePublishBlockedReason from "conjurePublishBlockedReason.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = { enroll: "enroll", publish: "publish", link: "link-app" };
let closure_1 = Object.keys(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApproval.tsx");

export const PUBLISH_APPROVAL_BLOCKED_REASONS = {
  enroll: conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_ENROLL_APPROVAL_REQUIRED,
  publish: conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_APPROVAL_REQUIRED,
  link: conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_LINK_APPROVAL_REQUIRED,
};
export function validPublishApproval(approval_url, approval_kind) {
  let isMatch = typeof approval_kind === "string";
  if (typeof approval_kind !== "string") {
    if (isMatch) {
      isMatch = typeof approval_url === "string";
    }
    if (isMatch) {
      const _RegExp = RegExp;
      const _HermesInternal = HermesInternal;
      const regExp = new RegExp(
        "^https://[a-z0-9.-]+/" + obj[approval_kind] + "/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      );
      isMatch = regExp.test(approval_url);
    }
    return isMatch;
  } else {
    const _Object = Object;
    hasOwnProperty = Object.prototype.hasOwnProperty;
    const call = hasOwnProperty.call;
    typeof call === "unknown" ? hasOwnProperty(approval_kind) : call(obj, approval_kind);
  }
}
export function publishApprovalKind(approval_url) {
  let str = closure_1.find((item) => approval_url.includes("/" + obj[item] + "/"));
  if (str == null) {
    str = "publish";
  }
  return str;
}
