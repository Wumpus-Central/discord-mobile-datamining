// === Module 10335: PurchaseSurveyActions ===

// Module 10335 (PurchaseSurveyActions)
import QualtricsActionCreators from "QualtricsActionCreators" /* 5765 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5778 */;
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