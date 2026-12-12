// discord_app/modules/in_app_reports/native/components/NodeView.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ColorUtils from "../../../../utils/ColorUtils.tsx";
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import CustomMarkupAll from "../../../markup/CustomMarkup.native.tsx";
import CircleInformationIcon from "../../../../design/components/Icon/native/redesign/generated/CircleInformationIcon.tsx";
import MenuTypes from "../../MenuTypes.tsx";
import InAppReportsOptionRowDefault from "InAppReportsOptionRow.tsx";
import ArrowDefault from "Arrow.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import DevSettingsStore from "../../../devtools/dev_settings/DevSettingsStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";

require = fn;
function HeaderView(node) {
  ({ header, subheader, description } = node.node);
  const tmp = closure_18();
  const obj = { style: tmp.headerContainer, children: null };
  let tmp6 = null != header;
  if (tmp6) {
    tmp6 = "" !== header;
  }
  if (tmp6) {
    const obj2 = {
      ref: node.headerRef,
      style: tmp.header,
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      accessibilityRole: "header",
      children: header,
    };
    tmp6 = closure_1_16(Text_Text.Text, obj2);
  }
  items = [tmp6, ,];
  let tmp9 = null;
  if (null != subheader) {
    tmp9 = null;
    if (subheader.length > 0) {
      const obj3 = {
        style: tmp.subheader,
        variant: "body-md/medium",
        color: "text-default",
        children: tmp3(subheader),
      };
      tmp9 = closure_1_16(Text_Text.Text, obj3);
    }
  }
  items[1] = tmp9;
  let tmp12 = null;
  if (null != description) {
    tmp12 = null;
    if (description.length > 0) {
      const obj4 = { style: tmp.description, variant: "body-xs/medium", color: "text-default", children: description };
      tmp12 = closure_1_16(Text_Text.Text, obj4);
    }
  }
  items[2] = tmp12;
  obj.children = items;
  return closure_1_17(timestampProducer, obj);
}
function InfoView(node) {
  const info = node.node.info;
  const tmp = closure_18();
  let tmp4 = null;
  if (null != info) {
    const obj = { style: null, children: null };
    items = [tmp.infoBox];
    const obj2 = { backgroundColor: ColorUtils.hexWithOpacity(tmp.infoBox.backgroundColor, 0.1) };
    items[1] = obj2;
    obj.style = items;
    const obj4 = { size: "md", color: tmp.infoBox.backgroundColor };
    const items1 = [closure_1_16(CircleInformationIcon.CircleInformationIcon, obj4)];
    const obj5 = { style: tmp.infoBoxText, children: null };
    const obj6 = {
      variant: "body-sm/normal",
      color: "interactive-text-active",
      includeFontPadding: true,
      children: tmp3(info),
    };
    obj5.children = closure_1_16(Text_Text.Text, obj6);
    items1[1] = closure_1_16(timestampProducer, obj5);
    obj.children = items1;
    tmp4 = closure_1_17(timestampProducer, obj);
  }
  return tmp4;
}
function ChildItem(child) {
  child = child.child;
  importDefault = Object.assign(child, Object.assign({ child: 0, nodeMap: 0 }));
  const tmp = closure_18();
  [tmp3, tmp4] = child;
  const tmp2 = _slicedToArray(child, 2);
  const tmp5 = child;
  items = [DevSettingsStore];
  let stateFromStores = child(504).useStateFromStores(items, () =>
    DevSettingsStore.get("iar_show_report_sub_type_labels"),
  );
  if (child.nodeMap[tmp4] != null) {
    const report_type = tmp8.report_type;
  }
  const obj2 = { label: tmp3, trailing: null, onPress: null, accessibilityRole: "button", children: null };
  const obj = child(504);
  obj2.trailing = closure_16(ArrowDefault, {});
  obj2.onPress = _slicedToArray(
    noop.useState(() => () => closure_1_1.onPress(child)),
    1,
  )[0];
  if (stateFromStores) {
    stateFromStores = null != report_type;
  }
  if (stateFromStores) {
    const obj3 = { style: tmp.debugText, variant: "body-xs/normal", color: "text-muted", children: report_type };
    stateFromStores = closure_16(tmp5(5762).Text, obj3);
  }
  obj2.children = stateFromStores;
  return closure_16(InAppReportsOptionRowDefault, obj2);
}
function ChildrenView(node) {
  const children = node.node.children;
  ({ onSelectChild: require, nodeMap: importDefault } = node);
  let tmp2 = null;
  if (null != children) {
    tmp2 = null;
    if (0 !== children.length) {
      const obj = {
        style: tmp.childrenContainer,
        children: children.map((child) => {
          const tmp = _slicedToArray(child, 2);
          return closure_2_16(ChildItem, { child, nodeMap, onPress }, "" + tmp[0] + "+" + tmp[1]);
        }),
      };
      tmp2 = closure_16(closure_6, obj);
    }
  }
  return tmp2;
}
function NullComponent() {
  return null;
}
get_ActivityIndicator = fn(17);
({ View: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const REMEDIATION_ELEMENT_TYPES = fn(8332).REMEDIATION_ELEMENT_TYPES;
const IN_APP_REPORTS_NODE = fn(8330).IN_APP_REPORTS_NODE;
const Constants = fn(1071);
({ AnalyticEvents: map1, ChannelTypes: closure_14 } = Constants);
const Permissions = fn(1082).Permissions;
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: {
    flex: 1,
    alignSelf: "stretch",
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    marginTop: 30,
  },
  scrollView: { flex: 1, alignSelf: "stretch", marginTop: 24 },
  childrenContainer: null,
  headerContainer: null,
  header: null,
  subheader: null,
  description: null,
  infoBox: null,
  infoBoxText: null,
  debugText: null,
};
let obj3 = {
  flex: 1,
  alignSelf: "stretch",
  justifyContent: "flex-start",
  alignItems: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  marginTop: 30,
};
obj2.childrenContainer = {
  flex: 1,
  alignSelf: "stretch",
  paddingHorizontal: 16,
  gap: nativeDefault.space.PX_8,
  marginBottom: nativeDefault.space.PX_8,
};
obj2.headerContainer = { alignSelf: "stretch", marginBottom: 24, paddingHorizontal: 16 };
obj2.header = { marginBottom: 8, textAlign: "center" };
obj2.subheader = { lineHeight: 20, marginBottom: 8, textAlign: "center" };
obj2.description = { lineHeight: 16, marginBottom: 8, textAlign: "center" };
let obj4 = {
  flex: 1,
  alignSelf: "stretch",
  paddingHorizontal: 16,
  gap: nativeDefault.space.PX_8,
  marginBottom: nativeDefault.space.PX_8,
};
obj2.infoBox = {
  alignSelf: "stretch",
  alignItems: "center",
  backgroundColor: nativeDefault.unsafe_rawColors.BLUE_345,
  borderRadius: nativeDefault.radii.xs,
  borderColor: nativeDefault.unsafe_rawColors.BLUE_345,
  borderWidth: 1,
  padding: 8,
  flexDirection: "row",
  marginBottom: 16,
  marginHorizontal: 16,
};
obj2.infoBoxText = { flex: 1, marginStart: 8 };
obj2.debugText = { marginTop: 4, lineHeight: 16 };
let closure_18 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/NodeView.tsx");

export default function NodeView(node) {
  let external_link = node;
  const tmp = closure_18();
  let navigation = external_link(ref[21]).useNavigation();
  let obj = external_link(ref[21]);
  const isScreenReaderEnabled = external_link(ref[22]).useIsScreenReaderEnabled();
  ref = node.useRef(null);
  _slicedToArray = node.useRef(false);
  items = [navigation, isScreenReaderEnabled];
  const effect = node.useEffect(() => {
    if (isScreenReaderEnabled) {
      function focusHeader() {
        if (!ref2.current) {
          tmp.current = true;
          const obj2 = { ref, delay: 300 };
          const result = external_link(ref[23]).setAccessibilityFocus(obj2);
          const obj = external_link(ref[23]);
        }
      }
      closure_0 = navigation.addListener("transitionEnd", (data) => {
        data = data.data;
        let closing;
        if (data != null) {
          closing = data.closing;
        }
        if (true !== closing) {
          if (!ref2.current) {
            ref2.current = true;
            const obj2 = { ref, delay: 300 };
            const result = external_link(ref[23]).setAccessibilityFocus(obj2);
            const obj = external_link(ref[23]);
          }
        }
      });
      const _setTimeout = setTimeout;
      navigation = setTimeout(focusHeader, 500);
      return () => {
        closure_0();
        clearTimeout(closure_1);
      };
    }
  }, items);
  node = node.node;
  const reportType = node.reportType;
  ({ reportSubType, history } = node);
  const nodeMap = node.nodeMap;
  const closeModal = node.closeModal;
  const onSubmit = node.onSubmit;
  ({ reportId, onNavigate } = node);
  let items1 = [reportType];
  const memo = node.useMemo(() => {
    let channel_id;
    if ("message" === reportType.name) {
      channel_id = reportType.record.channel_id;
    }
    return channel_id;
  }, items1);
  const elements1 = node.elements;
  external_link = "checkbox";
  const found = elements1.find((type) => type.type === skip);
  const elements2 = node.elements;
  external_link = "text_line_resource";
  const found1 = elements2.find((type) => type.type === skip);
  const elements3 = node.elements;
  external_link = "text";
  const found2 = elements3.find((type) => type.type === skip);
  const REPORT_TO_MOD = external_link(ref[24]).ReportMenuTypeSets.REPORT_TO_MOD;
  const hasItem = REPORT_TO_MOD.has(reportType.name);
  let obj2 = external_link(ref[22]);
  [tmp14, closure_13] = node.useState(false);
  [first, closure_15] = node.useState(false);
  [first1, closure_17] = node.useState(() => ({}));
  [obj30.hasError, closure_18] = node.useState(false);
  const items2 = [node, found, first1];
  const callback = node.useCallback((destination) => {
    const obj = { nodeRef: node.id, destination, multiSelect: null };
    let tmp2;
    if (null != found) {
      const obj2 = { name: tmp.name, state: first1 };
      tmp2 = obj2;
    }
    obj.multiSelect = tmp2;
    return obj;
  }, items2);
  const items3 = [found];
  const effect1 = node.useEffect(() => {
    if (null != found) {
      const data = found.data;
      if (null != data) {
        function _loop(arg0, arg1) {
          closure_0 = arg0;
          closure_1 = arg1;
          if (true === closure_0) {
            closure_17((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[closure_0] = closure_1;
              return obj;
            });
          }
        }
        const tmp2 = data[Symbol.iterator]();
        while (tmp2 !== undefined) {
          let tmp7 = closure_4(tmp4, 4);
          closure_0 = tmp7[3];
          let _loopResult = _loop(tmp7[0], tmp7[1]);
          continue;
        }
      }
    }
  }, items3);
  const items4 = [navigation, node];
  const effect2 = node.useEffect(
    () =>
      navigation.addListener("beforeRemove", () => {
        onNavigate = onNavigate.onNavigate;
        if (onNavigate != null) {
          onNavigate("..");
        }
      }),
    items4,
  );
  const items5 = [node.is_auto_submit, first, onSubmit, node.id];
  const effect3 = node.useEffect(() => {
    let is_auto_submit = node.is_auto_submit;
    if (is_auto_submit) {
      is_auto_submit = !first;
    }
    if (is_auto_submit) {
      closure_15(true);
      const obj = { nodeRef: node.id, destination: null };
      items = ["", node.id];
      obj.destination = items;
      onSubmit(obj);
    }
  }, items5);
  const items6 = [node, nodeMap, navigation, history, onNavigate, closeModal, reportType, callback];
  const callback1 = node.useCallback((arg0) => {
    const tmp2 = nodeMap[_slicedToArray(undefined, arg0, 2)[1]];
    if (null == tmp2) {
      closeModal();
    } else {
      const elements = tmp2.elements;
      const skip = "skip";
      if (null != elements.find((type) => type.type === skip)) {
        const button = tmp2.button;
        let type;
        if (button != null) {
          type = button.type;
        }
        if ("next" === type) {
          items = ["", tmp2.button.target];
          return callback1(items);
        }
      }
      if (reportType.name === MenuTypes.ReportNames.MESSAGE) {
        const obj2 = {
          message_id: reportType.record.id,
          content_type: reportType.name,
          report_sub_type: tmp2.report_type,
          current_node: node.id,
          next_node: tmp2.id,
        };
        AppAnalyticsUtilsDefault.trackWithMetadata(constants.IAR_NAVIGATE, obj2);
      }
      const obj3 = { node: tmp2, history: null };
      const items1 = [];
      items1[HermesBuiltin.arraySpread(history, 0)] = tmp;
      obj3.history = items1;
      navigation.push(IN_APP_REPORTS_NODE, obj3);
      if (onNavigate != null) {
        tmp16(tmp2.key);
      }
    }
  }, items6);
  const items7 = [node, history, navigation];
  const effect4 = node.useEffect(() => {
    const button = node.button;
    let type;
    if (button != null) {
      type = button.type;
    }
    let tmp3 = "done" === type;
    if (!tmp3) {
      const button2 = node.button;
      let type1;
      if (button2 != null) {
        type1 = button2.type;
      }
      tmp3 = "cancel" === type1;
    }
    if (!tmp3) {
      tmp3 = 0 === history.length;
    }
    if (tmp3) {
      const obj = { headerLeft: NullComponent };
      navigation.setOptions(obj);
    }
  }, items7);
  const callback2 = node.useCallback((getChannelId) => {
    const channel = closeModal.getChannel(getChannelId.getChannelId());
    let tmp2 = null != channel;
    if (tmp2) {
      let result = channel.type !== first.DM && channel.type !== tmp3.GROUP_DM;
      if (result) {
        const obj = { channelId: channel.id };
        result = onSubmit.canWithPartialContext(closure_15.MANAGE_MESSAGES, obj);
      }
      tmp2 = result;
    }
    return tmp2;
  }, []);
  const tmp13 = _slicedToArray(node.useState(false), 2);
  const iarReportSettingsUpsells = external_link(ref[27]).useIarReportSettingsUpsells(reportSubType);
  const elements4 = node.elements;
  external_link = "ignore_users";
  let tmp28 = null != elements4.find((type) => type.type === skip);
  if (tmp28) {
    let tmp29 = "message" === reportType.name;
    if (!tmp29) {
      tmp29 = "first_dm" === reportType.name;
    }
    if (!tmp29) {
      tmp29 = "user" === reportType.name;
    }
    if (!tmp29) {
      tmp29 = "report_to_mod_message" === reportType.name;
    }
    tmp28 = tmp29;
  }
  let obj3 = external_link(ref[27]);
  let userIsTeen = external_link(ref[28]).useUserIsTeen();
  const tmp2Result = external_link(ref[28]);
  const activeLinkUsers = external_link(ref[29]).useActiveLinkUsers();
  if (userIsTeen) {
    userIsTeen = activeLinkUsers.length > 0;
  }
  if (userIsTeen) {
    const elements5 = node.elements;
    external_link = "share_with_parents";
    userIsTeen = null != elements5.find((type) => type.type === skip);
  }
  const rect = { style: tmp.container, bottom: true, top: true, children: null };
  const obj4 = { style: tmp.scrollView, children: null };
  const obj5 = { element: null };
  const elements6 = node.elements;
  external_link = "success";
  const tmp2Result2 = external_link(ref[29]);
  const tmp32 = history;
  obj5.element = elements6.find((type) => type.type === skip);
  const items8 = [
    first1(navigation(ref[31]), obj5),
    first1(callback, { node, headerRef: ref }),
    first1(callback1, { node }),
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
  ];
  let tmp33Result = null;
  if (null != found1) {
    const obj6 = { element: found1 };
    tmp33Result = tmp33(tmp34(tmp3[32]), obj6);
  }
  items8[3] = tmp33Result;
  let tmp33Result18 = null != found2;
  if (tmp33Result18) {
    tmp33Result18 = "voice_call" !== reportType.name;
  }
  if (tmp33Result18) {
    const obj7 = { element: found2 };
    tmp33Result18 = tmp33(tmp34(tmp3[33]), obj7);
  }
  items8[4] = tmp33Result18;
  const elements7 = node.elements;
  external_link = "message_preview";
  let tmp33Result19 = null;
  if (null != elements7.find((type) => type.type === skip)) {
    if ("message" !== reportType.name) {
      if ("first_dm" !== reportType.name) {
        tmp33Result19 = null;
      }
    }
    const obj8 = { message: reportType.record };
    tmp33Result19 = tmp33(tmp34(tmp3[34]), obj8);
  }
  items8[5] = tmp33Result19;
  const elements8 = node.elements;
  external_link = "user_preview";
  let tmp33Result20 = null;
  if (null != elements8.find((type) => type.type === skip)) {
    tmp33Result20 = null;
    if ("user" === reportType.name) {
      const obj9 = { user: reportType.record };
      tmp33Result20 = tmp33(tmp34(tmp3[35]), obj9);
    }
  }
  items8[6] = tmp33Result20;
  const elements9 = node.elements;
  external_link = "widget_preview";
  let tmp33Result21 = null;
  if (null != elements9.find((type) => type.type === skip)) {
    tmp33Result21 = null;
    if ("widget" === reportType.name) {
      ({ widget: obj13.widget, user_id: obj13.userId } = reportType);
      tmp33Result21 = tmp33(tmp34(tmp3[36]), { widget: null, userId: null });
      const obj10 = { widget: null, userId: null };
    }
  }
  items8[7] = tmp33Result21;
  const elements10 = node.elements;
  external_link = "channel_preview";
  let tmp33Result22 = null;
  if (null != elements10.find((type) => type.type === skip)) {
    tmp33Result22 = null;
    if ("voice_call" === reportType.name) {
      const obj11 = { channel: reportType.record };
      tmp33Result22 = tmp33(tmp34(tmp3[37]), obj11);
    }
  }
  items8[8] = tmp33Result22;
  const elements11 = node.elements;
  external_link = "channel_preview";
  let tmp33Result23 = null;
  if (null != elements11.find((type) => type.type === skip)) {
    tmp33Result23 = null;
    if ("stage_channel" === reportType.name) {
      const obj12 = { stageInstance: reportType.record };
      tmp33Result23 = tmp33(tmp34(tmp3[37]), obj12);
    }
  }
  items8[9] = tmp33Result23;
  const elements12 = node.elements;
  external_link = "guild_preview";
  let tmp33Result24 = null;
  if (null != elements12.find((type) => type.type === skip)) {
    tmp33Result24 = null;
    if ("guild" === reportType.name) {
      const obj14 = { guild: reportType.record };
      tmp33Result24 = tmp33(tmp34(tmp3[38]), obj14);
    }
  }
  items8[10] = tmp33Result24;
  const elements13 = node.elements;
  external_link = "guild_scheduled_event_preview";
  let tmp33Result25 = null;
  if (null != elements13.find((type) => type.type === skip)) {
    tmp33Result25 = null;
    if ("guild_scheduled_event" === reportType.name) {
      const obj15 = { event: reportType.record };
      tmp33Result25 = tmp33(tmp34(tmp3[39]), obj15);
    }
  }
  items8[11] = tmp33Result25;
  const elements14 = node.elements;
  external_link = "guild_discovery_preview";
  let tmp33Result26 = null;
  if (null != elements14.find((type) => type.type === skip)) {
    tmp33Result26 = null;
    if ("guild_discovery" === reportType.name) {
      const obj16 = { guild: reportType.record };
      tmp33Result26 = tmp33(tmp34(tmp3[40]), obj16);
    }
  }
  items8[12] = tmp33Result26;
  const elements15 = node.elements;
  external_link = "info_rows";
  let tmp33Result27 = null;
  if (null != elements15.find((type) => type.type === skip)) {
    const obj17 = { element: null };
    const elements16 = node.elements;
    external_link = "info_rows";
    obj17.element = elements16.find((type) => type.type === skip);
    tmp33Result27 = tmp33(tmp34(tmp3[41]), obj17);
    const tmp34Result = tmp34(tmp3[41]);
  }
  items8[13] = tmp33Result27;
  const obj18 = { element: null, menuName: null, history: null };
  const elements17 = node.elements;
  external_link = "breadcrumbs";
  const tmp35 = navigation(ref[31]);
  obj18.element = elements17.find((type) => type.type === skip);
  obj18.menuName = reportType.name;
  obj18.history = history;
  items8[14] = first1(navigation(ref[42]), obj18);
  let tmp33Result28 = "voice_call" === reportType.name;
  if (tmp33Result28) {
    const obj19 = { channel: reportType.record, reportId, leaveCall: null, leaveGuild: null };
    const elements18 = node.elements;
    external_link = "leave_voice_call";
    obj19.leaveCall = null != elements18.find((type) => type.type === skip);
    const elements19 = node.elements;
    external_link = "leave_guild";
    obj19.leaveGuild = null != elements19.find((type) => type.type === skip);
    tmp33Result28 = tmp33(tmp34(tmp3[43]), obj19);
    const tmp34Result9 = tmp34(tmp3[43]);
  }
  items8[15] = tmp33Result28;
  let elements = node.elements;
  let tmp31Result = elements.some((type) => onNavigate.includes(type.type)) && "voice_call" !== reportType.name;
  if (tmp31Result) {
    if (!tmp28) {
      const items9 = [tmp28, , , , ,];
      if (userIsTeen) {
        const obj20 = { parents: activeLinkUsers };
        userIsTeen = tmp33(tmp34(tmp3[46]), obj20);
      }
      items9[1] = userIsTeen;
      const elements20 = node.elements;
      external_link = "block_users";
      let tmp56 = null != elements20.find((type) => type.type === skip);
      if (tmp56) {
        let tmp57 = "message" === reportType.name;
        if (!tmp57) {
          tmp57 = "first_dm" === reportType.name;
        }
        if (!tmp57) {
          tmp57 = "user" === reportType.name;
        }
        if (!tmp57) {
          tmp57 = "report_to_mod_message" === reportType.name;
        }
        tmp56 = tmp57;
      }
      if (!tmp56) {
        items9[2] = tmp56;
        let tmp60 = !tmp28;
        if (!tmp28) {
          const elements21 = node.elements;
          external_link = "mute_users";
          tmp60 = null != elements21.find((type) => type.type === skip);
        }
        if (tmp60) {
          let tmp61 = "message" === reportType.name;
          if (!tmp61) {
            tmp61 = "first_dm" === reportType.name;
          }
          if (!tmp61) {
            tmp61 = "user" === reportType.name;
          }
          if (!tmp61) {
            tmp61 = "report_to_mod_message" === reportType.name;
          }
          tmp60 = tmp61;
        }
        if (!tmp60) {
          items9[3] = tmp60;
          const elements22 = node.elements;
          external_link = "delete_message";
          let callback2Result = null != elements22.find((type) => type.type === skip);
          if (callback2Result) {
            let tmp65 = "message" === reportType.name;
            if (!tmp65) {
              tmp65 = "report_to_mod_message" === reportType.name;
            }
            callback2Result = tmp65;
          }
          if (callback2Result) {
            callback2Result = callback2(reportType.record);
          }
          if (callback2Result) {
            const obj21 = { message: reportType.record, reportId };
            callback2Result = tmp33(tmp34(tmp3[49]), obj21);
          }
          items9[4] = callback2Result;
          const elements23 = node.elements;
          external_link = "leave_guild";
          let tmp33Result29 = null != elements23.find((type) => type.type === skip);
          if (tmp33Result29) {
            tmp33Result29 = "guild" === reportType.name;
          }
          if (tmp33Result29) {
            const obj22 = { guild: reportType.record, reportId, addCallback: node.addOnCloseCallback };
            tmp33Result29 = tmp33(tmp34(tmp3[50]), obj22);
          }
          const obj23 = { children: null };
          items9[5] = tmp33Result29;
          obj23.children = items9;
          tmp31Result = tmp31(tmp52, obj23);
        } else {
          if ("user" === reportType.name) {
            let author3 = reportType.record;
          } else {
            author3 = reportType.record.author;
          }
          const obj24 = { user: author3, channelId: memo, reportId };
          tmp33(tmp34(tmp3[48]), obj24);
          const tmp34Result10 = tmp34(tmp3[48]);
        }
      } else {
        if ("user" === reportType.name) {
          let author2 = reportType.record;
        } else {
          author2 = reportType.record.author;
        }
        const obj25 = { user: author2, channelId: memo, reportId };
        tmp33(tmp34(tmp3[47]), obj25);
        const tmp34Result11 = tmp34(tmp3[47]);
      }
    } else {
      if ("user" === reportType.name) {
        let author = reportType.record;
      } else {
        author = reportType.record.author;
      }
      const obj26 = { user: author, channelId: memo, reportId };
      tmp33(tmp34(tmp3[45]), obj26);
      const tmp34Result12 = tmp34(tmp3[45]);
    }
  }
  items8[16] = tmp31Result;
  const elements24 = node.elements;
  external_link = "settings_upsells";
  let tmp33Result33 = null != elements24.find((type) => type.type === skip);
  if (tmp33Result33) {
    let tmp68 = "message" === reportType.name;
    if (!tmp68) {
      tmp68 = "report_to_mod_message" === reportType.name;
    }
    tmp33Result33 = tmp68;
  }
  if (tmp33Result33) {
    tmp33Result33 = null != iarReportSettingsUpsells;
  }
  if (tmp33Result33) {
    const obj27 = {
      settingsUpsells: iarReportSettingsUpsells,
      channelId: reportType.record.channel_id,
      reportId,
      reportType,
      reportSubType,
    };
    tmp33Result33 = tmp33(tmp34(tmp3[51]), obj27);
  }
  items8[17] = tmp33Result33;
  items8[18] = first1(navigation(ref[52]), {
    element: found,
    state: first1,
    onPress(arg0, arg1) {
      const obj = {};
      const merged = Object.assign(first1);
      if (arg0 in first1) {
        delete tmp[tmp2];
      } else {
        obj[arg0] = arg1;
      }
      closure_17(obj);
    },
  });
  items8[19] = first1(ChildrenView, { node, onSelectChild: callback1, nodeMap });
  const elements25 = node.elements;
  external_link = "external_link";
  let tmp33Result34 = null;
  if (null != elements25.find((type) => type.type === skip)) {
    const obj29 = { elements: null };
    const elements26 = node.elements;
    external_link = "external_link";
    obj29.elements = elements26.filter((type) => type.type === external_link);
    tmp33Result34 = tmp33(tmp34(tmp3[53]), obj29);
    const tmp34Result13 = tmp34(tmp3[53]);
  }
  items8[20] = tmp33Result34;
  obj4.children = items8;
  const items10 = [closure_17(tmp32, obj4)];
  const obj30 = {
    isModeratorReport: hasItem,
    disabled: null,
    button: null,
    description: null,
    hasError: null,
    onPress: null,
  };
  const obj28 = {
    element: found,
    state: first1,
    onPress(arg0, arg1) {
      const obj = {};
      const merged = Object.assign(first1);
      if (arg0 in first1) {
        delete tmp[tmp2];
      } else {
        obj[arg0] = arg1;
      }
      closure_17(obj);
    },
  };
  const tmp34Result8 = navigation(ref[42]);
  if (!tmp14) {
    let should_submit_data;
    if (found != null) {
      should_submit_data = found.should_submit_data;
    }
    let tmp73 = true === should_submit_data;
    if (tmp73) {
      const _Object = Object;
      tmp73 = 0 === Object.keys(first1).length;
    }
  }
  obj30.disabled = tmp14;
  obj30.button = node.button;
  let body;
  if ("voice_call" === reportType.name) {
    let is_localized;
    if (found2 != null) {
      is_localized = found2.data.is_localized;
    }
    if (is_localized) {
      body = found2.data.body;
    }
  }
  obj30.description = body;
  obj30.onPress = function onPress(type) {
    type = type.type;
    if ("done" !== type) {
      if ("cancel" !== type) {
        if ("next" === type) {
          items = ["", type.target];
          callback1(items);
        } else if ("submit" === type) {
          closure_13(true);
          const items1 = [""];
          items1[1] = items1.successNodeId;
          const promise = onSubmit(callback(items1));
          const nextPromise = onSubmit(callback(items1)).then(() => {
            closure_18(false);
            callback1(items1);
          });
          onSubmit(callback(items1))
            .then(() => {
              closure_18(false);
              callback1(items1);
            })
            .catch(() => {
              closure_1_18(true);
            })
            .finally(() => {
              closure_1_13(false);
            });
          const catchPromise = onSubmit(callback(items1))
            .then(() => {
              closure_18(false);
              callback1(items1);
            })
            .catch(() => {
              closure_1_18(true);
            });
        }
      }
    }
    callback1(["", -1]);
  };
  items10[1] = first1(navigation(ref[54]), obj30);
  rect.children = items10;
  return closure_17(external_link(ref[30]).SafeAreaPaddingView, rect);
}
