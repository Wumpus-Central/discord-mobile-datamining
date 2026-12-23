// discord_app/modules/qualtrics/native/NPSSurveyModal.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import _modDef2242 from "../SentimentSurveyCard.messages.js";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import SurveyModalScreenDefault from "SurveyModalScreen.tsx";
import NumericRatingSelectorDefault from "../../feedback/native/NumericRatingSelector.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import SurveyStore from "../../../stores/SurveyStore.tsx";

require = fn;
function SurveyScreen(arg0) {
  ({ step, score, reason } = arg0);
  ({ onNext, onFinish: importDefault } = arg0);
  ({ onScoreChange, onReasonChange, onClose } = arg0);
  let num = 1;
  const tmp = closure_9();
  if ("score" !== step) {
    let num2;
    if ("reason" === step) {
      num2 = 2;
    }
    num = num2;
  }
  const obj = { question: num, thanksBody: null, onClose: null, footer: null, children: null };
  let intl = reason(1114).intl;
  obj.thanksBody = intl.string(_modDef2242["4xWajj"]);
  obj.onClose = onClose;
  const obj2 = { style: tmp.action, children: null };
  const intl2 = reason(1114).intl;
  const t = reason(1114).t;
  const obj3 = { text: intl2.string("score" === step ? t.PDTjLN : t.geKm7t), disabled: null == score, onPress: null };
  if ("score" !== step) {
    onNext = () => importDefault(reason);
  }
  obj3.onPress = onNext;
  obj2.children = jsx(reason(5939).Button, {
    text: intl2.string("score" === step ? t.PDTjLN : t.geKm7t),
    disabled: null == score,
    onPress: null,
  });
  obj.footer = <View style={tmp.action}>{null}</View>;
  if ("score" === step) {
    const obj4 = { value: score, onChange: onScoreChange, label: null, scaleDescription: null, getScoreLabel: null };
    const intl5 = reason(1114).intl;
    obj4.label = intl5.string(_modDef2242.hgrowF);
    const intl6 = reason(1114).intl;
    obj4.scaleDescription = intl6.string(_modDef2242["8h0pcW"]);
    obj4.getScoreLabel = function getScoreLabel(score) {
      const intl = reason(1114).intl;
      return intl.formatToPlainString(_modDef2242.BcGrrr, { score });
    };
    let tmp2Result = jsx(NumericRatingSelectorDefault, {
      value: score,
      onChange: onScoreChange,
      label: null,
      scaleDescription: null,
      getScoreLabel: null,
    });
    const tmp3Result = NumericRatingSelectorDefault;
  } else {
    const obj5 = { label: null, description: null, value: null, onChange: null, maxLength: 500, autoFocus: true };
    const intl3 = reason(1114).intl;
    obj5.label = intl3.string(_modDef2242.nUuUpI);
    const intl4 = reason(1114).intl;
    obj5.description = intl4.string(_modDef2242.oQE6BC);
    obj5.value = reason;
    obj5.onChange = onReasonChange;
    tmp2Result = jsx(reason(7620).TextArea, {
      label: null,
      description: null,
      value: null,
      onChange: null,
      maxLength: 500,
      autoFocus: true,
    });
  }
  obj.children = tmp2Result;
  return jsx(SurveyModalScreenDefault, {
    question: num,
    thanksBody: null,
    onClose: null,
    footer: null,
    children: null,
  });
}
const View = fn(17).View;
const AnalyticEvents = fn(1071).AnalyticEvents;
let jsx = fn(21).jsx;
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles({ action: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyModal.tsx");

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
  jsx = tmp5[1];
  items = [closure_6];
  const stateFromStores = surveyId(responseId[13]).useStateFromStores(items, () => {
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
          surveyKey(responseId[15]).track(first2.SENTIMENT_SURVEY_ACTIONED, obj2);
          const obj = surveyKey(responseId[15]);
        }
        surveyId(responseId[16]).surveyHide(closure_1_1, true);
        const obj3 = surveyId(responseId[16]);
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
  let obj = surveyId(responseId[13]);
  const items6 = [first, first1, first2, callback, callback1];
  const screens = surveyId(responseId[17]).useNavigatorScreens(() => {
    let obj = { survey: null };
    const obj2 = {
      headerLeft() {
        return null;
      },
      headerRight: NavigatorHeader.getHeaderCloseButton(callback),
      headerTitle() {
        const obj = { title: null };
        const intl = surveyId(1114).intl;
        obj.title = intl.string(surveyKey(2242)["8I9sPr"]);
        return onReasonChange(surveyId(19201).SurveyModalHeader, obj);
      },
      render() {
        return onReasonChange(closure_10, {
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
  return jsx(surveyId(responseId[19]).Modal, { screens, initialRouteName: "survey" });
}
