// discord_app/modules/safety_hub/native/AppealIngestionConfirmSubmission.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import SafetyHubUtils from "../SafetyHubUtils.tsx";
import useSafetyHubClassifications from "../hooks/useSafetyHubClassifications.tsx";
import AppealIngestionModal from "AppealIngestionModal.tsx";
import AppealIngestionActivitySummaryDefault from "AppealIngestionActivitySummary.tsx";
import AppealIngestionPolicySummaryDefault from "AppealIngestionPolicySummary.tsx";
import AppealIngestionBreadcrumbsDefault from "AppealIngestionBreadcrumbs.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SafetyHubStore from "../SafetyHubStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5204);
let closure_7 = createStyles.createStyles({
  container: { flex: 1, paddingHorizontal: 16 },
  detailsAction: { marginBottom: 16 },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/safety_hub/native/AppealIngestionConfirmSubmission.tsx");

export default function AppealIngestionConfirmSubmission(isDsaEligible) {
  isDsaEligible = isDsaEligible.isDsaEligible;
  const tmp = closure_7();
  items = [SafetyHubStore];
  const stateFromStores = initialize.useStateFromStores(items, () => SafetyHubStore.getAppealClassificationId());
  const safetyHubClassification = useSafetyHubClassifications.useSafetyHubClassification(stateFromStores);
  const items1 = [SafetyHubStore];
  const stateFromStores1 = initialize.useStateFromStores(items1, () => SafetyHubStore.getAppealSignal());
  const items2 = [SafetyHubStore];
  const stateFromStores2 = initialize.useStateFromStores(items2, () => SafetyHubStore.getFreeTextAppealReason());
  const classification = safetyHubClassification.classification;
  let flagged_content;
  if (classification != null) {
    flagged_content = classification.flagged_content;
  }
  if (flagged_content == null) {
    flagged_content = [];
  }
  const intl = util.intl;
  const intl2 = util.intl;
  const stringResult = intl.string(util.t["C5q+pW"]);
  const items3 = [
    hasOwnProperty(AppealIngestionModal.AppealIngestionModalHeader, {
      headerText: stringResult,
      subHeaderText: intl2.string(util.t["G2g/g5"]),
    }),
  ];
  const obj5 = { style: tmp.container, children: null };
  const obj6 = { reasons: null };
  const stringResult1 = intl2.string(util.t["G2g/g5"]);
  const tmp13 = AppealIngestionBreadcrumbsDefault;
  const items4 = [SafetyHubUtils.getAppealSignalDisplayText(stateFromStores1), stateFromStores2];
  obj6.reasons = items4.filter((item) => item.length > 0);
  const items5 = [hasOwnProperty(tmp13, obj6), , ,];
  if (!isDsaEligible) {
    items5[1] = isDsaEligible;
    let tmp10Result = flagged_content.length > 0;
    if (tmp10Result) {
      const obj7 = { flaggedContent: flagged_content };
      tmp10Result = hasOwnProperty(AppealIngestionActivitySummaryDefault, obj7);
    }
    const obj8 = { children: null };
    items5[2] = tmp10Result;
    const obj9 = { classification: safetyHubClassification.classification };
    items5[3] = hasOwnProperty(AppealIngestionPolicySummaryDefault, obj9);
    obj5.children = items5;
    items3[1] = timestampProducer(View, obj5);
    obj8.children = items3;
    return timestampProducer(AppealIngestionModal.AppealIngestionModalScreen, obj8);
  } else {
    const obj10 = {
      variant: "heading-sm/medium",
      color: "text-link",
      style: tmp.detailsAction,
      onPress() {
        return require("ActionSheetActionCreators").openLazy(
          require("asyncRequireImpl")(paths[13], paths.paths),
          "AppealIngestionFreeTextAppealReasonActionSheet",
          {
            onSave(userInput) {
              closure_1_1(572).dispatch({ type: "SAFETY_HUB_APPEAL_SIGNAL_CUSTOM_INPUT_CHANGE", userInput });
              const obj = closure_1_1(572);
              const obj2 = { type: "SAFETY_HUB_APPEAL_SIGNAL_CUSTOM_INPUT_CHANGE", userInput };
              closure_1_1(5634).hideActionSheet("AppealIngestionFreeTextAppealReasonActionSheet");
            },
            onClose() {
              return closure_1_1(5634).hideActionSheet("AppealIngestionFreeTextAppealReasonActionSheet");
            },
          },
        );
      },
      children: null,
    };
    if (stateFromStores2.length > 0) {
      const intl4 = util.intl;
      let stringResult2 = intl4.string(util.t.tnE3bZ);
    } else {
      const intl3 = util.intl;
      stringResult2 = intl3.string(util.t.uoQFIp);
    }
    obj10.children = stringResult2;
    hasOwnProperty(Text_Text.Text, obj10);
  }
  const tmp2Result = SafetyHubUtils;
}
