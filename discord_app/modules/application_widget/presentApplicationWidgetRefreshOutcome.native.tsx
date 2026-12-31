// === Module 15636: presentApplicationWidgetRefreshOutcome ===

// Module 15636 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6116 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import RetryIcon from "RetryIcon" /* 11656 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15637 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    ToastActionCreatorsDefault.open("APPLICATION_WIDGET_REFRESH", obj2);
    const tmpResult = ToastActionCreatorsDefault;
  } else {
    ToastUtils.presentError(text);
  }
};