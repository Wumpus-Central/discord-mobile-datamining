// discord_app/modules/qualtrics/CUJSurveyCardHooks.tsx
import QualtricsActionCreators from "QualtricsActionCreators.tsx";
import SurveyActionCreators from "../../actions/SurveyActionCreators.tsx";
import CUJSurveyCardUtils from "CUJSurveyCardUtils.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../_runtime/metro/00019__.js";
import QualtricsStore from "QualtricsStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardHooks.tsx");

export function useCUJSurveyCardDelivery(survey) {
  _require = survey;
  dependencyMap = async function _markSeen() {
    await closure_0(tmp19[7]).surveySeen(key.key);
    if (1 === tmp7) {
      c3 = 0;
      closure_128_0 = tmp19;
      tmp3(tmp19[8]).captureException(closure_128_0);
      c5 = 3;
      tmp3(tmp19[8]);
    } else if (arg0 === 1) {
      c5 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  };
  items = [QualtricsStore];
  const items1 = [survey.id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => QualtricsStore.getSurvey(survey.id),
    items1,
  );
  const items2 = [stateFromStores];
  const items3 = [stateFromStores, survey.id];
  const memo = noop.useMemo(() => {
    let cUJSurveyCardTemplate = null;
    if (null != stateFromStores) {
      cUJSurveyCardTemplate = CUJSurveyCardUtils.getCUJSurveyCardTemplate(tmp);
    }
    return cUJSurveyCardTemplate;
  }, items2);
  const effect = noop.useEffect(() => {
    if (null == stateFromStores) {
      const surveyDetails = QualtricsActionCreators.fetchSurveyDetails(survey.id);
    }
  }, items3);
  return {
    template: memo,
    markSeen() {
      const self = this;
      const apply = closure_2.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    },
    close() {
      SurveyActionCreators.surveyHide(survey.key, true);
    },
  };
}
export function useCUJSurveyCardController(surveyId, template) {
  closure_0 = surveyId;
  [tmp2, dependencyMap] = rating(first2.useState(false), 2);
  const tmp3 = rating(first2.useState(), 2);
  rating = tmp3[0];
  const tmp5 = rating(first2.useState(""), 2);
  const first1 = tmp5[0];
  const tmp7 = rating(first2.useState("idle"), 2);
  first2 = tmp7[0];
  closure_6 = tmp7[1];
  first2.useRef(null);
  first2.useRef(null);
  items = [surveyId];
  closure_9 = first2.useCallback((current) => {
    closure_0 = current;
    closure_1 = async function _persist() {
      closure_1 = tmp3;
      await current(closure_2_2[6]).submitSurveyResponse(closure_0, current);
      if (1 === tmp7) {
        c2 = 0;
        closure_1_6("unknown_error");
        c4 = 3;
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_128_0 = value;
        if (obj6.test(closure_128_0.responseId)) {
          closure_1_6("complete");
        } else if (true === closure_128_0.retryable) {
          ref.current = null;
          closure_1_6("retryable_error");
        } else {
          closure_1_6("unknown_error");
        }
        c2 = 0;
        obj6 = /^R_[a-zA-Z0-9]+$/;
      }
      return value;
    };
    if (null != ref.current) {
      return ref.current;
    } else {
      closure_8.current = current;
      closure_6("submitting");
      ref.current = (function persist() {
        const self = this;
        const apply = closure_1.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      return ref.current;
    }
  }, items);
  return {
    isTextStep: tmp2,
    rating,
    setRating: tmp3[1],
    text: first1,
    setText: tmp5[1],
    canGoNext: null != rating,
    submission: first2,
    next() {
      if (null != first) {
        dependencyMap(true);
      }
    },
    submit() {
      if (null != first) {
        if ("" !== first1.trim()) {
          const obj2 = {};
          obj2[template.ratingId] = first;
          obj2[template.textId] = first1;
          let obj = obj2;
        } else {
          obj = {};
          obj[template.ratingId] = first;
        }
        closure_9(obj);
      }
    },
    skip() {
      if (null != first) {
        const obj = {};
        obj[template.ratingId] = tmp;
        closure_9(obj);
      }
    },
    retry() {
      let tmp = "retryable_error" === first2;
      if (tmp) {
        tmp = null != ref2.current;
      }
      if (tmp) {
        closure_9(ref2.current);
      }
    },
    saveRatingOnClose() {
      let tmp2 = null != first;
      if (tmp2) {
        tmp2 = "idle" === first2;
      }
      if (tmp2) {
        const obj = {};
        obj[template.ratingId] = first;
        closure_9(obj);
      }
    },
  };
}
