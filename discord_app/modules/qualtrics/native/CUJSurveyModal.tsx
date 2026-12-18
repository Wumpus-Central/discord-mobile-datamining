// discord_app/modules/qualtrics/native/CUJSurveyModal.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2373 from "../CUJSurveyCard.messages.js";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SurveyStore from "../../../stores/SurveyStore.tsx";

require = fn;
function CUJSurveyScreen(saveRatingOnCloseRef) {
  ({ template, onClose } = saveRatingOnCloseRef);
  saveRatingOnCloseRef = saveRatingOnCloseRef.saveRatingOnCloseRef;
  let iter;
  closure_4 = undefined;
  const tmp = closure_8();
  iter = onClose(iter[5]).useCUJSurveyCardController(saveRatingOnCloseRef.surveyId, template);
  const choices = template.choices;
  ({ isTextStep, submission } = iter);
  const effect = choices.useEffect(() => {
    saveRatingOnCloseRef.current = iter.saveRatingOnClose;
  });
  let sum = null;
  if (null != iter.rating) {
    sum = choices.findIndex((id) => id.id === iter.rating) + 1;
  }
  let tmp6 = "retryable_error" === submission;
  if (!tmp6) {
    tmp6 = "unknown_error" === submission;
  }
  closure_4 = tmp6;
  items = [tmp6, onClose];
  const effect1 = choices.useEffect(() => {
    if (closure_4) {
      onClose();
    }
  }, items);
  let tmp11;
  const obj = onClose(iter[5]);
  if ("complete" !== submission) {
    let num2 = 1;
    if (isTextStep) {
      num2 = 2;
    }
    tmp11 = num2;
  }
  const obj3 = { question: tmp11, thanksBody: null, onClose: null, footer: null, children: null };
  let intl = onClose(tmp3[7]).intl;
  obj3.thanksBody = intl.string(saveRatingOnCloseRef(iter[8]).ZQGwuV);
  obj3.onClose = onClose;
  const obj4 = { style: tmp.action, children: null };
  if (isTextStep) {
    const obj5 = { text: null, loading: null, onPress: null };
    const intl3 = onClose(tmp3[7]).intl;
    obj5.text = intl3.string(onClose(tmp3[7]).t.geKm7t);
    obj5.loading = "submitting" === submission;
    obj5.onPress = iter.submit;
    let obj6 = obj5;
  } else {
    obj6 = { text: null, disabled: null, onPress: null };
    const intl2 = onClose(tmp3[7]).intl;
    obj6.text = intl2.string(onClose(tmp3[7]).t.PDTjLN);
    obj6.disabled = !iter.canGoNext;
    obj6.onPress = iter.next;
  }
  obj4.children = jsx(onClose(iter[9]).Button, obj6);
  obj3.footer = <closure_4 style={tmp.action}>{null}</closure_4>;
  if (isTextStep) {
    const obj7 = {
      label: template.text.QuestionText,
      placeholder: null,
      value: null,
      onChange: null,
      maxLength: 500,
      disabled: null,
      autoFocus: true,
    };
    const intl4 = onClose(tmp3[7]).intl;
    obj7.placeholder = intl4.string(tmp9(tmp3[8])["zt+NnY"]);
    ({ text: obj9.value, setText: obj9.onChange } = iter);
    obj7.disabled = "idle" !== submission;
    let tmp8Result = jsx(onClose(tmp3[10]).TextArea, {
      label: template.text.QuestionText,
      placeholder: null,
      value: null,
      onChange: null,
      maxLength: 500,
      disabled: null,
      autoFocus: true,
    });
  } else {
    const obj8 = {
      value: sum,
      onChange(arg0) {
        return iter.setRating(choices[arg0 - 1].id);
      },
      label: template.rating.QuestionText,
      endpointLabels: null,
      getScoreLabel: null,
      scoreRows: null,
    };
    const obj16 = { low: choices[0].label, high: choices[choices.length - 1].label };
    obj8.endpointLabels = obj16;
    obj8.getScoreLabel = function getScoreLabel(number) {
      const intl = util.intl;
      return intl.formatToPlainString(_modDef2373.F7VzXA, { number, label: choices[number - 1].label });
    };
    obj8.scoreRows = items;
    tmp8Result = jsx(tmp9(tmp3[11]), {
      value: sum,
      onChange(arg0) {
        return iter.setRating(choices[arg0 - 1].id);
      },
      label: template.rating.QuestionText,
      endpointLabels: null,
      getScoreLabel: null,
      scoreRows: null,
    });
  }
  obj3.children = tmp8Result;
  return jsx(saveRatingOnCloseRef(iter[6]), {
    question: tmp11,
    thanksBody: null,
    onClose: null,
    footer: null,
    children: null,
  });
}
const View = fn(17).View;
const jsx = fn(21).jsx;
let items = [[1, 2, 3, 4, 5]];
const createStyles = fn(5327);
let closure_8 = createStyles.createStyles({ action: { flex: 1 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/native/CUJSurveyModal.tsx");

export default function CUJSurveyModal(surveyId) {
  surveyId = surveyId.surveyId;
  const surveyKey = surveyId.surveyKey;
  const template = surveyId.template;
  const modalKey = surveyId.modalKey;
  closure_4 = modalKey.useRef(() => {});
  items = [modalKey];
  const callback = modalKey.useCallback(() => ModalActionCreatorsDefault.popWithKey(modalKey), items);
  const items1 = [callback];
  const stateFromStores = surveyId(template[13]).useStateFromStores(items1, () => {
    const currentSurvey = SurveyStore.getCurrentSurvey();
    let key;
    if (currentSurvey != null) {
      key = currentSurvey.key;
    }
    return key === surveyKey;
  });
  closure_7 = modalKey.useRef(stateFromStores);
  const items2 = [stateFromStores, callback];
  const effect = modalKey.useEffect(() => {
    closure_7.current = stateFromStores;
    if (!stateFromStores) {
      callback();
    }
  }, items2);
  const items3 = [surveyKey];
  const effect1 = modalKey.useEffect(
    () => () => {
      ref.current();
      if (ref2.current) {
        surveyId(template[14]).surveyHide(surveyKey, true);
        const obj = surveyId(template[14]);
      }
    },
    items3,
  );
  let obj = surveyId(template[13]);
  const items4 = [surveyId, template, callback];
  const screens = surveyId(template[15]).useNavigatorScreens(() => {
    let obj = { survey: null };
    const obj2 = {
      headerLeft() {
        return null;
      },
      headerRight: NavigatorHeader.getHeaderCloseButton(callback),
      headerTitle() {
        const obj = { title: null };
        const intl = surveyId(template[7]).intl;
        obj.title = intl.string(surveyKey(template[8]).BgGN7g);
        return stateFromStores(surveyId(template[6]).SurveyModalHeader, obj);
      },
      render() {
        return stateFromStores(CUJSurveyScreen, { surveyId, template, onClose, saveRatingOnCloseRef });
      },
    };
    obj.survey = obj2;
    return obj;
  }, items4);
  return stateFromStores(surveyId(template[17]).Modal, { screens, initialRouteName: "survey" });
}
