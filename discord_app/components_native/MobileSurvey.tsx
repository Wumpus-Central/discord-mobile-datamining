// === Module 20291: MobileSurvey ===

// Module 20291 (MobileSurvey)
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useAlertStore from "useAlertStore" /* 5847 */;
import LinkingDefault from "Linking" /* 6113 */;
import CUJSurveyCardExperimentDefault from "CUJSurveyCardExperiment" /* 19219 */;
import noop from "module_19" /* 19 */;
import SurveyStore from "SurveyStore" /* 5765 */;

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("components_native/MobileSurvey.tsx");

export default function MobileSurvey() {
  items = [SurveyStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => currentSurvey.getCurrentSurvey());
  const items1 = [stateFromStores];
  const effect = noop.useEffect(() => {
    if (null != combined) {
      if (true !== tmp.nps) {
        if (true === tmp.embedded) {
          CUJSurveyCardExperimentDefault;
        }
        const obj3 = { type: "survey", promotion_id: tmp.id };
        AnalyticsUtilsDefault.track(constants.OPEN_MODAL, obj3);
        stateFromStores(18370).surveySeen(tmp.key);
        const _HermesInternal = HermesInternal;
        combined = "mobile-survey-" + tmp.key;
        const obj5 = stateFromStores(5847);
        const obj7 = { title: null, content: null, actions: null };
        ({ prompt: obj6.title, body } = tmp);
        obj7.content = body;
        const obj8 = { variant: "primary", text: tmp.cta, icon: null, iconPosition: "end", onPress: null };
        const obj9 = { size: "sm", color: nativeDefault.colors.ICON_OVERLAY_LIGHT };
        obj8.icon = closure_1_6(stateFromStores(15164).WindowLaunchIcon, obj9);
        obj8.onPress = function onPress() {
          LinkingDefault.openURL(combined.url);
          stateFromStores(18370).surveyHide(combined.key, false);
        };
        items = [closure_1_6(stateFromStores(5851).AlertActionButton, obj8), ];
        if (null != tmp.secondary_cta) {
          if ("" !== tmp.secondary_cta) {
            let secondary_cta = tmp.secondary_cta;
          }
          const obj10 = { children: null };
          const obj16 = {
            variant: "secondary",
            text: secondary_cta,
            onPress() {
                    return stateFromStores(18370).surveyHide(combined.key, true);
                  }
          };
          items[1] = closure_1_6(tmp23, obj16);
          obj10.children = items;
          obj7.actions = closure_1_8(closure_1_7, obj10);
          obj5.openAlert(combined, closure_1_6(stateFromStores(5851).AlertModal, obj7), undefined, { dismissable: false });
          return () => useAlertStore.dismissAlert(combined);
        }
        const intl = stateFromStores(1114).intl;
        secondary_cta = intl.string(stateFromStores(1114).t.f3Pet9);
        const obj4 = stateFromStores(18370);
      }
    }
  }, items1);
  return null;
};