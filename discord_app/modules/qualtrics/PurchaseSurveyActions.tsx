// === Module 10330: PurchaseSurveyActions ===

// Module 10330 (PurchaseSurveyActions)
import QualtricsActionCreators from "QualtricsActionCreators" /* 5764 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5777 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/qualtrics/PurchaseSurveyActions.tsx");

export function fireCheckoutSucceededSurvey(arg0) {
  let isAuthenticatedResult = AuthenticationStore.isAuthenticated();
  if (isAuthenticatedResult) {
    isAuthenticatedResult = !map.has(arg0);
  }
  if (isAuthenticatedResult) {
    const result = map.set(arg0, true);
    QualtricsActionCreators.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.CHECKOUT_SUCCEEDED);
  }
}