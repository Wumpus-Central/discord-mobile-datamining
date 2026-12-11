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
const IN_APP_REPORTS_NODE = fn(8325).IN_APP_REPORTS_NODE;
let jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportModal.tsx");

export default function InAppReportModal(initialReportId) {
  ({ reportType: require, menu } = initialReportId);
  ({
    afterSubmit: dependencyMap,
    voiceCallSession: asyncGeneratorStep,
    isEligibleForFeedback: _slicedToArray,
  } = initialReportId);
  noop = undefined;
  c6 = undefined;
  jsx = undefined;
  c8 = undefined;
  first = undefined;
  closure_10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  function addOnCloseCallback(HeaderActionButton) {
    closure_0 = HeaderActionButton;
    _undefined3((arg0) => {
      items = [];
      items[HermesBuiltin.arraySpread(arg0, 0)] = closure_0;
      return items;
    });
  }
  function closeModal() {
    const result = in_app_reports_ReportUtils.trackCloseReportModalAnalytics(closure_1_0, c13, first);
    showReportModal.hideReportModal();
    const item = _undefined2.forEach((fn) => fn());
    if (_slicedToArray) {
      const result1 = in_app_reports_ReportUtils.showInAppReportsFeedbackModal(closure_1_0, first);
      const tmpResult = in_app_reports_ReportUtils;
    }
  }
  ({ nodes: c5, root_node_id: c6, success_node_id: c7, fail_node_id: c8 } = menu);
  [first, closure_10] = noop.useState(initialReportId.initialReportId);
  [c11, c12] = noop.useState(undefined);
  const tmp3 = _slicedToArray(noop.useState(undefined), 2);
  [c13, c14] = noop.useState([]);
  const tmp4 = _slicedToArray(noop.useState([]), 2);
  [c15, c16] = noop.useState([]);
  menu(5771)(() => {
    const orFetchLinkedUsers = FamilyCenterUtils.getOrFetchLinkedUsers();
  });
  items = [closeModal, first];
  const memo = noop.useMemo(() => {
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
              closure_2 = tmp5;
              closure_1 = tmp2;
              closure_129_0 = closure_0;
              closure_129_1 = undefined;
              closure_129_2 = undefined;
              closure_129_3 = undefined;
              c3 = 1;
              c4 = 1;
              const obj5 = { value: nodeMap(8323).submitReport(closure_1, closure_0, closure_0), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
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
              closure_1_10(closure_129_2);
              const result = nodeMap(8320).markVoiceCallReported(c3, closure_129_2);
              const obj = nodeMap(8320);
            }
            closure_129_3 = closure_129_0[closure_129_0.length - 1];
            closure_1_12(reportId[closure_129_3.nodeRef].report_type);
            if (null != closure_2) {
              addOnCloseCallback(closure_2);
            }
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp37) {
          c4 = tmp;
          throw tmp37;
        }
      }
    };
    if (null == _undefined[closure_6]) {
      let result = in_app_reports_ReportUtils.trackCloseReportModalAnalytics(nodeMap, c13, onNavigate);
      const tmp5 = nodeMap;
      const tmp7 = onNavigate;
      showReportModal.hideReportModal();
      const item = _undefined2.forEach((fn) => fn());
      if (failNodeId) {
        const result1 = in_app_reports_ReportUtils.showInAppReportsFeedbackModal(tmp5, tmp7);
        const tmp3Result = in_app_reports_ReportUtils;
      }
      return {};
    } else {
      const obj3 = { initialStack: null, screens: null };
      let obj4 = { name, params: null };
      let obj5 = { node: tmp2, history: [] };
      obj4.params = obj5;
      items = [obj4];
      obj3.initialStack = items;
      nodeMap = tmp;
      const reportType = nodeMap;
      const reportSubType = c11;
      const successNodeId = addOnCloseCallback;
      failNodeId = onSubmit;
      _undefined = onNavigate;
      closure_6 = closeModal;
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
        closure_1_14((arg0) => {
          items = [];
          items[HermesBuiltin.arraySpread(arg0, 0)] = closure_0;
          return items;
        });
      };
      let obj6 = {};
      const obj7 = {
        headerRight() {
          const obj = { source: menu(7915), onPress, accessibilityLabel: null };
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
      obj6[name] = obj7;
      obj3.screens = obj6;
      return obj3;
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
