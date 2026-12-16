// discord_app/modules/in_app_reports/native/components/InAppReportModal.tsx
import util from "../../../../intl/index.native.tsx";
import Navigator from "../../../../design/components/Navigator/native/Navigator.native.tsx";
import HeaderActionButton2 from "../../../../design/components/Navigator/native/HeaderActionButton.native.tsx";
import showReportModal from "../../showReportModal.native.tsx";
import in_app_reports_ReportUtils from "../../ReportUtils.tsx";
import FamilyCenterUtils from "../../../parent_tools/FamilyCenterUtils.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const IN_APP_REPORTS_NODE = fn(8403).IN_APP_REPORTS_NODE;
let jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportModal.tsx");

export default function InAppReportModal(isEligibleForFeedback) {
  ({ reportType: require, menu } = isEligibleForFeedback);
  ({ afterSubmit: dependencyMap, voiceCallSession: asyncGeneratorStep, initialReportId } = isEligibleForFeedback);
  isEligibleForFeedback = isEligibleForFeedback.isEligibleForFeedback;
  c6 = undefined;
  jsx = undefined;
  c8 = undefined;
  c9 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  c17 = undefined;
  function addOnCloseCallback(HeaderActionButton) {
    closure_0 = HeaderActionButton;
    _undefined2((arg0) => {
      items = [];
      items[HermesBuiltin.arraySpread(arg0, 0)] = closure_0;
      return items;
    });
  }
  function closeModal() {
    if (null == initialReportId) {
      const result = in_app_reports_ReportUtils.trackCloseReportModalAnalytics(closure_1_0, c14, first);
    }
    showReportModal.hideReportModal();
    const item = _undefined.forEach((fn) => fn());
    if (isEligibleForFeedback) {
      const result1 = in_app_reports_ReportUtils.showInAppReportsFeedbackModal(closure_1_0, first);
    }
  }
  ({ nodes: c6, root_node_id: c7, success_node_id: c8, fail_node_id: c9 } = menu);
  const tmp = initialReportId(isEligibleForFeedback.useState(initialReportId), 2);
  const first = tmp[0];
  closure_11 = tmp[1];
  [c12, c13] = initialReportId(isEligibleForFeedback.useState(undefined), 2);
  const tmp3 = initialReportId(isEligibleForFeedback.useState(undefined), 2);
  [c14, c15] = initialReportId(isEligibleForFeedback.useState([]), 2);
  const tmp4 = initialReportId(isEligibleForFeedback.useState([]), 2);
  [c16, c17] = initialReportId(isEligibleForFeedback.useState([]), 2);
  menu(5840)(() => {
    const orFetchLinkedUsers = FamilyCenterUtils.getOrFetchLinkedUsers();
  });
  items = [closeModal, first];
  const memo = isEligibleForFeedback.useMemo(() => {
    let nodeMap = async function _onSubmit(arg0) {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_2 = tmp2;
              closure_1 = tmp5;
              closure_129_0 = closure_0;
              closure_129_1 = undefined;
              closure_129_2 = undefined;
              closure_129_3 = undefined;
              if (null != c3) {
                if (null != first) {
                  c4 = 3;
                }
              }
              c3 = 1;
              c4 = 1;
              const obj5 = { value: nodeMap(8401).submitReport(closure_1, closure_0, closure_0), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_1 = value;
            let report_id;
            if (closure_129_1 != null) {
              const body = closure_129_1.body;
              if (body != null) {
                report_id = body.report_id;
              }
            }
            closure_129_2 = report_id;
            if (null != closure_129_2) {
              closure_1_11(closure_129_2);
              const result = nodeMap(8398).markVoiceCallReported(c3, closure_129_2);
              const obj = nodeMap(8398);
            }
            closure_129_3 = closure_129_0[closure_129_0.length - 1];
            closure_1_13(closure_1_6[closure_129_3.nodeRef].report_type);
            if (null != closure_2) {
              addOnCloseCallback(closure_2);
            }
          }
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } catch (tmp33) {
          c4 = tmp;
          throw tmp33;
        }
      }
    };
    if (null == name[addOnCloseCallback]) {
      if (null == failNodeId) {
        let result = in_app_reports_ReportUtils.trackCloseReportModalAnalytics(nodeMap, c14, first);
      }
      showReportModal.hideReportModal();
      const item = _undefined.forEach((fn) => fn());
      if (reportId) {
        const result1 = in_app_reports_ReportUtils.showInAppReportsFeedbackModal(nodeMap, first);
      }
      return {};
    } else {
      let obj4 = { initialStack: null, screens: null };
      let obj5 = { name, params: null };
      let obj6 = { node: tmp2, history: [] };
      obj5.params = obj6;
      items = [obj5];
      obj4.initialStack = items;
      nodeMap = tmp;
      const reportType = nodeMap;
      const reportSubType = c12;
      const successNodeId = onSubmit;
      failNodeId = onNavigate;
      reportId = first;
      name = closeModal;
      onSubmit = function onSubmit(arg0) {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      };
      onNavigate = function onNavigate(arg0) {
        closure_0 = arg0;
        closure_1_15((arg0) => {
          items = [];
          items[HermesBuiltin.arraySpread(arg0, 0)] = closure_0;
          return items;
        });
      };
      const obj7 = {};
      const obj8 = {
        headerRight() {
          const obj = { source: menu(7992), onPress, accessibilityLabel: null };
          const intl = util.intl;
          obj.accessibilityLabel = intl.string(util.t.cpT0Cq);
          return addOnCloseCallback(HeaderActionButton2.HeaderActionButton, obj);
        },
        headerTitle() {
          return null;
        },
        fullscreen: true,
        render(arg0) {
          nodeMap = arg0;
          const obj = {};
          const merged = Object.assign(arg0);
          obj.nodeMap = nodeMap;
          obj.reportType = reportType;
          obj.reportSubType = reportSubType;
          obj.successNodeId = successNodeId;
          obj.failNodeId = failNodeId;
          obj.onSubmit = function onSubmit(arg0) {
            items = [];
            items[HermesBuiltin.arraySpread(history.history, 0)] = arg0;
            return onSubmit(items);
          };
          obj.closeModal = closeModal;
          obj.addOnCloseCallback = addOnCloseCallback;
          obj.reportId = reportId;
          obj.onNavigate = onNavigate;
          return addOnCloseCallback(reportType(reportSubType[8]), obj);
        },
      };
      obj7[name] = obj8;
      obj4.screens = obj7;
      return obj4;
    }
  }, items);
  ({ initialStack, screens } = memo);
  let tmp9 = null;
  if (null != initialStack) {
    tmp9 = null;
    if (null != screens) {
      let obj = { screens, initialRouteStack: initialStack, headerBackTitle: null };
      let intl = util.intl;
      obj.headerBackTitle = intl.string(util.t["13/7kX"]);
      tmp9 = jsx(Navigator.Navigator, { screens, initialRouteStack: initialStack, headerBackTitle: null });
    }
  }
  return tmp9;
}
