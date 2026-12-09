// discord_app/modules/qualtrics/native/NPSSurveyModal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import _modDef2199 from "../SentimentSurveyCard.messages.js";
import setAccessibilityFocus from "../../a11y/native/setAccessibilityFocus.android.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import ClipboardCheckIcon from "../../../design/components/Icon/native/redesign/generated/ClipboardCheckIcon.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import SurveyStore from "../../../stores/SurveyStore.tsx";

require = fn;
function SurveyHeader() {
  const obj = { title: null, icon: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2199["8I9sPr"]);
  const obj2 = { style: closure_14().headerIcon, children: null };
  const tmp = closure_14();
  obj2.children = closure_1_11(ClipboardCheckIcon.ClipboardCheckIcon, {
    size: "sm",
    color: nativeDefault.colors.ICON_DEFAULT,
  });
  obj.icon = closure_1_11(metroImportDefault, obj2);
  return closure_1_11(NavigatorHeader.NavigatorHeader, obj);
}
function SurveyScreen(step) {
  step = step.step;
  ({ score, reason } = step);
  ({ onNext, onFinish: dependencyMap } = step);
  ({ onScoreChange, onReasonChange, onClose } = step);
  const tmp3 = closure_14(reason(7313)().insets.bottom);
  const ref = noop.useRef(null);
  items = [step];
  const effect = noop.useEffect(() => {
    if ("thanks" === step) {
      hasOwnProperty.dismiss();
      const obj2 = { ref };
      const result = setAccessibilityFocus.setAccessibilityFocus(obj2);
    }
  }, items);
  let obj = { style: tmp3.screen, children: null };
  let obj2 = {
    style: tmp3.scroll,
    contentContainerStyle: tmp3.scrollContent,
    keyboardShouldPersistTaps: "handled",
    children: null,
  };
  const items1 = [tmp3.content];
  let thanks = tmp10;
  if ("thanks" === step) {
    thanks = tmp3.thanks;
  }
  const obj3 = { style: items1, children: null };
  items1[1] = thanks;
  const obj4 = { children: null };
  const obj5 = { style: null, children: null };
  if ("thanks" === step) {
    obj5.style = tmp3.successIcon;
    const obj6 = { size: "md", color: reason(575).colors.ICON_FEEDBACK_POSITIVE };
    obj5.children = closure_11(step(7596).CheckmarkSmallIcon, obj6);
    const items2 = [closure_11(closure_7, obj5), , ,];
    const obj7 = { ref, variant: "heading-lg/semibold", children: null };
    const intl6 = step(1113).intl;
    obj7.children = intl6.string(step(1113).t.kZbFIO);
    items2[1] = closure_11(step(5725).Heading, obj7);
    const obj8 = { variant: "body-md/normal", color: "text-subtle", style: tmp3.thanksBody, children: null };
    const intl7 = step(1113).intl;
    obj8.children = intl7.string(reason(2199)["4xWajj"]);
    items2[2] = closure_11(step(5725).Text, obj8);
    const obj9 = { text: null, variant: "secondary", onPress: null };
    const intl8 = step(1113).intl;
    obj9.text = intl8.string(step(1113).t.cpT0Cq);
    obj9.onPress = onClose;
    items2[3] = closure_11(step(5739).Button, obj9);
    obj4.children = items2;
    let tmp16 = step;
    let tmp17 = obj4;
  } else {
    obj5.style = tmp3.progress;
    let intl = step(1113).intl;
    let num = 2;
    if ("score" === step) {
      num = 1;
    }
    const obj10 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const obj11 = { step: num };
    obj10.children = intl.format(reason(2199).oVt9CC, obj11);
    const items3 = [closure_11(step(5725).Text, obj10)];
    const obj12 = {
      style: tmp3.track,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj13 = { style: "score" === step ? tmp3.first : tmp3.second };
    obj12.children = closure_11(closure_7, obj13);
    items3[1] = closure_11(closure_7, obj12);
    obj5.children = items3;
    const items4 = [closure_13(closure_7, obj5)];
    if ("score" === step) {
      const obj14 = { value: score, onChange: onScoreChange, label: null, scaleDescription: null, getScoreLabel: null };
      const intl4 = tmp12(1113).intl;
      obj14.label = intl4.string(reason(2199).hgrowF);
      const intl5 = tmp12(1113).intl;
      obj14.scaleDescription = intl5.string(reason(2199)["8h0pcW"]);
      obj14.getScoreLabel = function getScoreLabel(score) {
        const intl = step(1113).intl;
        return intl.formatToPlainString(reason(2199).BcGrrr, { score });
      };
      let tmp8Result = closure_11(reason(18677), obj14);
      const tmpResult = reason(18677);
    } else {
      const obj15 = { label: null, description: null, value: null, onChange: null, maxLength: 500, autoFocus: true };
      const intl2 = tmp12(1113).intl;
      obj15.label = intl2.string(reason(2199).nUuUpI);
      const intl3 = tmp12(1113).intl;
      obj15.description = intl3.string(reason(2199).oQE6BC);
      obj15.value = reason;
      obj15.onChange = onReasonChange;
      tmp8Result = closure_11(tmp12(7415).TextArea, obj15);
    }
    items4[1] = tmp8Result;
    obj4.children = items4;
    tmp16 = tmp12;
    tmp17 = obj4;
  }
  obj3.children = closure_13(closure_12, tmp17);
  obj2.children = closure_11(closure_7, obj3);
  const items5 = [closure_11(closure_6, obj2)];
  let tmp8Result4 = null;
  if ("thanks" !== step) {
    const obj16 = { style: tmp3.footer, children: null };
    const obj17 = { direction: "horizontal", spacing: reason(575).space.PX_8, style: tmp3.actions, children: null };
    let tmp8Result3 = null;
    if ("reason" === step) {
      const obj18 = { style: tmp3.action, children: null };
      const obj19 = { text: null, variant: "secondary", onPress: null };
      const intl9 = tmp16(1113).intl;
      obj19.text = intl9.string(tmp16(1113).t["5Wxrcd"]);
      obj19.onPress = function onPress() {
        return dependencyMap("");
      };
      obj18.children = closure_11(tmp16(5739).Button, obj19);
      tmp8Result3 = closure_11(closure_7, obj18);
    }
    const items6 = [tmp8Result3];
    const obj20 = { style: tmp3.action, children: null };
    const intl10 = tmp16(1113).intl;
    const t = tmp16(1113).t;
    const obj21 = {
      text: intl10.string("score" === step ? t.PDTjLN : t.geKm7t),
      disabled: null == score,
      onPress: null,
    };
    if ("score" !== step) {
      onNext = () => dependencyMap(reason);
    }
    obj21.onPress = onNext;
    obj20.children = closure_11(tmp16(5739).Button, obj21);
    items6[1] = closure_11(closure_7, obj20);
    obj17.children = items6;
    obj16.children = closure_13(tmp16(5724).Stack, obj17);
    tmp8Result4 = closure_11(closure_7, obj16);
  }
  items5[1] = tmp8Result4;
  obj.children = items5;
  return closure_13(closure_7, obj);
}
get_ActivityIndicator = fn(17);
({ Keyboard: hasOwnProperty, ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const AnalyticEvents = fn(1071).AnalyticEvents;
const ACTION_SHEET_MAX_WIDTH = fn(7614).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_11, Fragment: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5204);
let closure_14 = createStyles.createStyles(() => {
  let num = arg0;
  if (arg0 === undefined) {
    num = 0;
  }
  const obj = {
    screen: { flex: 1, paddingBottom: num },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, padding: nativeDefault.space.PX_16 },
    content: null,
    progress: null,
    track: null,
    first: null,
    second: null,
    footer: null,
    actions: null,
    action: null,
    thanks: null,
    successIcon: null,
    thanksBody: null,
    headerIcon: null,
  };
  const obj2 = { flexGrow: 1, padding: nativeDefault.space.PX_16 };
  obj.content = {
    width: "100%",
    maxWidth: ACTION_SHEET_MAX_WIDTH,
    alignSelf: "center",
    gap: nativeDefault.space.PX_16,
  };
  const obj3 = { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center", gap: nativeDefault.space.PX_16 };
  obj.progress = { gap: nativeDefault.space.PX_8 };
  const obj4 = { gap: nativeDefault.space.PX_8 };
  obj.track = {
    height: nativeDefault.space.PX_4,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    overflow: "hidden",
  };
  const size = { height: "100%", width: "50%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  obj.first = size;
  const size1 = { height: "100%", width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  obj.second = size1;
  const obj5 = {
    height: nativeDefault.space.PX_4,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    overflow: "hidden",
  };
  obj.footer = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_MUTED,
  };
  obj.actions = { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center" };
  obj.action = { flex: 1 };
  obj.thanks = { flex: 1, justifyContent: "center", gap: 0 };
  const obj6 = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_MUTED,
  };
  obj.successIcon = {
    alignSelf: "flex-start",
    padding: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
    marginBottom: nativeDefault.space.PX_16,
  };
  const obj7 = {
    alignSelf: "flex-start",
    padding: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
    marginBottom: nativeDefault.space.PX_16,
  };
  obj.thanksBody = { marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 };
  const obj9 = { marginEnd: nativeDefault.space.PX_8, transform: null };
  const obj8 = { marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 };
  items = [{ translateY: -nativeDefault.space.PX_4 / 2 }];
  obj9.transform = items;
  obj.headerIcon = obj9;
  return obj;
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyModal.tsx");

export default function NPSSurveyModal(surveyId) {
  surveyId = surveyId.surveyId;
  const surveyKey = surveyId.surveyKey;
  const responseId = surveyId.responseId;
  let first;
  noop = undefined;
  let tmp = first(noop.useState("score"), 2);
  first = tmp[0];
  noop = tmp[1];
  const tmp3 = first(noop.useState(null), 2);
  const first1 = tmp3[0];
  closure_6 = tmp3[1];
  const tmp5 = first(noop.useState(""), 2);
  const first2 = tmp5[0];
  closure_8 = tmp5[1];
  items = [closure_8];
  const stateFromStores = surveyId(responseId[21]).useStateFromStores(items, () => {
    const currentSurvey = SurveyStore.getCurrentSurvey();
    let key;
    if (currentSurvey != null) {
      key = currentSurvey.key;
    }
    return key === surveyKey;
  });
  closure_10 = noop.useRef({ score: first1, finished: false, isSurveyCurrent: stateFromStores });
  const items1 = [first1, first, stateFromStores];
  const effect = noop.useEffect(() => {
    closure_10.current = { score: first1, finished: "thanks" === first, isSurveyCurrent: stateFromStores };
  }, items1);
  const items2 = [responseId];
  const callback = noop.useCallback(() => ModalActionCreatorsDefault.popWithKey(responseId), items2);
  const items3 = [stateFromStores, first, callback];
  const effect1 = noop.useEffect(() => {
    let tmp = stateFromStores;
    if (!stateFromStores) {
      tmp = "thanks" === first;
    }
    if (!tmp) {
      callback();
    }
  }, items3);
  const items4 = [surveyId, surveyKey, responseId];
  const effect2 = noop.useEffect(
    () => () => {
      const current = ref.current;
      const score = current.score;
      if (current.isSurveyCurrent) {
        if (!current.finished) {
          const obj2 = { survey_id, response_id, action_type: "dismissed", score, has_text: false };
          surveyKey(responseId[23]).track(stateFromStores.SENTIMENT_SURVEY_ACTIONED, obj2);
          const obj = surveyKey(responseId[23]);
        }
        surveyId(responseId[24]).surveyHide(closure_1_1, true);
        const obj3 = surveyId(responseId[24]);
      }
    },
    items4,
  );
  const items5 = [surveyId, surveyKey, responseId, first1];
  const callback1 = noop.useCallback((str) => {
    if (null != first1) {
      const currentSurvey = SurveyStore.getCurrentSurvey();
      let key;
      if (currentSurvey != null) {
        key = currentSurvey.key;
      }
      if (key === surveyKey) {
        const trimmed = str.trim();
        const obj2 = {
          survey_id: surveyId,
          response_id: responseId,
          action_type: "submitted",
          score: tmp,
          has_text: "" !== trimmed,
          free_text: null,
        };
        let tmp12;
        if ("" !== trimmed) {
          tmp12 = trimmed;
        }
        obj2.free_text = tmp12;
        AnalyticsUtilsDefault.track(AnalyticEvents.SENTIMENT_SURVEY_ACTIONED, obj2);
        closure_4("thanks");
      }
    }
  }, items5);
  let obj = surveyId(responseId[21]);
  const items6 = [first, first1, first2, callback, callback1];
  const screens = surveyId(responseId[25]).useNavigatorScreens(() => {
    const obj = { survey: null };
    const obj2 = {
      headerLeft() {
        return null;
      },
      headerRight: NavigatorHeader.getHeaderCloseButton(callback),
      headerTitle() {
        return onClose(closure_1_15, {});
      },
      render() {
        return callback(SurveyScreen, {
          step,
          score,
          reason,
          onScoreChange,
          onReasonChange,
          onNext() {
            return closure_1_4("reason");
          },
          onFinish,
          onClose,
        });
      },
    };
    obj.survey = obj2;
    return obj;
  }, items6);
  return callback(surveyId(responseId[26]).Modal, { screens, initialRouteName: "survey" });
}
