// discord_app/modules/qualtrics/PurchaseSurveyActions.tsx
import QualtricsActionCreators from "QualtricsActionCreators.tsx";
import SurveyActionTypes from "../../../discord_common/js/shared/shared-constants/SurveyActionTypes.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";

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
