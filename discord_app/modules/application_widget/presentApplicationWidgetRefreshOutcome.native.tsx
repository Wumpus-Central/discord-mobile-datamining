// === Module 14813: presentApplicationWidgetRefreshOutcome ===

// Module 14813 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 5860 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import RetryIcon from "RetryIcon" /* 10757 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 14814 */;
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