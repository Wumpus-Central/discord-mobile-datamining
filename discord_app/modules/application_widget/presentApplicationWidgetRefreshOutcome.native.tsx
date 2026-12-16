// === Module 15201: presentApplicationWidgetRefreshOutcome ===

// Module 15201 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6021 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
import RetryIcon from "RetryIcon" /* 11083 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15202 */;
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