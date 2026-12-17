// === Module 15244: presentApplicationWidgetRefreshOutcome ===

// Module 15244 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6036 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6037 */;
import RetryIcon from "RetryIcon" /* 11095 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15245 */;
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