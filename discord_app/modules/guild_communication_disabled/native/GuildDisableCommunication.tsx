// discord_app/modules/guild_communication_disabled/native/GuildDisableCommunication.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useMountEffectDefault from "../../../hooks/useMountEffect.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import TableRadioGroup from "../../../design/components/TableRow/native/TableRadioGroup.native.tsx";
import TableRadioRow from "../../../design/components/TableRow/native/TableRadioRow.native.tsx";
import useSafeAreaInsetsKeyboardAwareDefault from "../../safe_area/useSafeAreaInsetsKeyboardAware.native.tsx";
import TextArea from "../../../design/components/TextInput/native/TextArea.native.tsx";
import useSafeAreaAvoidingInputsDefault from "../../safe_area/useSafeAreaAvoidingInputs.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const GuildDisableCommunicationConstants = fn(5225);
({
  DisableCommunicationDuration,
  GUILD_COMMUNICATION_DISABLED_RESOURCE_LINK: closure_8,
  SET_COMMUNICATION_DISABLED_MODAL_NAME: closure_9,
} = GuildDisableCommunicationConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_11, Fragment: closure_12, jsxs: map1 } = jsxProd);
let items = [
  {
    value: DisableCommunicationDuration.DURATION_60_SEC,
    getLabel() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.iruf5E, { minutes: 1 });
    },
  },
  {
    value: DisableCommunicationDuration.DURATION_5_MIN,
    getLabel() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.iruf5E, { minutes: 5 });
    },
  },
  {
    value: DisableCommunicationDuration.DURATION_10_MIN,
    getLabel() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.iruf5E, { minutes: 10 });
    },
  },
  {
    value: DisableCommunicationDuration.DURATION_1_HOUR,
    getLabel() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.LnvrA3, { hours: 1 });
    },
  },
  {
    value: DisableCommunicationDuration.DURATION_1_DAY,
    getLabel() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.jzH70Z, { days: 1 });
    },
  },
  {
    value: DisableCommunicationDuration.DURATION_1_WEEK,
    getLabel() {
      const intl = util.intl;
      return intl.formatToPlainString(util.t.iVZYyl, { weeks: 1 });
    },
  },
];
const createStyles = fn(5310);
let obj2 = {
  container: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  reasonTextArea: null,
  buttonContainer: null,
};
let obj = {
  value: DisableCommunicationDuration.DURATION_60_SEC,
  getLabel() {
    const intl = util.intl;
    return intl.formatToPlainString(util.t.iruf5E, { minutes: 1 });
  },
};
let obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.reasonTextArea = { marginVertical: nativeDefault.space.PX_16 };
let obj5 = { marginVertical: nativeDefault.space.PX_16 };
obj2.buttonContainer = { marginBottom: nativeDefault.space.PX_16 };
let closure_15 = createStyles.createStyles(obj2);
let obj6 = { marginBottom: nativeDefault.space.PX_16 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_communication_disabled/native/GuildDisableCommunication.tsx");

export default noop.memo(function GuildDisableCommunication(arg0) {
  ({ user: require, guildId: importDefault, onClose: dependencyMap } = arg0);
  c3 = undefined;
  _slicedToArray = undefined;
  loading = undefined;
  closure_6 = undefined;
  helpdeskArticle = async function _handleSubmitButtonPressed() {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        if (0 === dependencyMap) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else if (loading) {
            c4 = 3;
          } else {
            timestampProducer(true);
            c3 = 1;
            const obj7 = tmp3(12662);
            dependencyMap = 2;
            c4 = 1;
            const obj5 = {
              value: obj7.setCommunicationDisabledDuration(
                guild_id,
                id.id,
                items[asyncGeneratorStep].value,
                ref.current,
              ),
              done: false,
            };
            return obj5;
          }
        } else if (1 === tmp7) {
          c3 = 0;
          const obj6 = { text: null, variant: "critical" };
          const intl = user(1114).intl;
          obj6.text = intl.string(user(1114).t.fEptJP);
          tmp3(6022).open("GUILD_COMMUNICATION_DISABLED_ERROR", obj6);
          closure_129_6(false);
          c4 = 3;
          const obj8 = { value: undefined, done: true };
          return obj8;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
          const intl2 = user(1114).intl;
          const obj11 = tmp3(6022);
          const name = tmp3(5926).getName(closure_129_1, null, closure_129_0);
          user = name;
          if (name == null) {
            user = "";
          }
          const obj = { text: null, variant: "success" };
          const obj9 = { user };
          obj.text = intl2.formatToPlainString(user(1114).t.O9C3Nt, obj9);
          obj11.open("GUILD_COMMUNICATION_DISABLED_SUCCESS", obj);
          closure_129_2();
          const obj12 = tmp3(5926);
        }
        c3 = 0;
        c4 = 3;
        const obj10 = { value, done: true };
        return obj10;
      } catch (tmp33) {
        if (tmp4 === c3) {
          c4 = tmp2;
          throw tmp33;
        } else {
          dependencyMap = tmp;
        }
      }
    }
  };
  const tmp = closure_15();
  [c3, c4] = loading.useState(0);
  [loading, closure_6] = loading.useState(false);
  closure_7 = loading.useRef("");
  const ref = loading.useRef(null);
  const ref1 = loading.useRef(null);
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets;
  let obj = { insets, inputs: null, scrollViewRef: ref };
  items = [{ ref: ref1, offset: { type: "toBottom" } }];
  obj.inputs = items;
  useSafeAreaAvoidingInputsDefault(obj);
  useMountEffectDefault(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.OPEN_MODAL, { type, guild_id, other_user_id: require.id });
  });
  let obj2 = { style: tmp.container, ref, contentContainerStyle: null, children: null };
  const tmp2 = _slicedToArray(loading.useState(0), 2);
  obj2.contentContainerStyle = { paddingHorizontal: nativeDefault.space.PX_12, paddingBottom: insets.bottom };
  const obj4 = { children: null };
  let obj5 = { style: null, variant: "heading-sm/semibold", children: null };
  let obj3 = { paddingHorizontal: nativeDefault.space.PX_12, paddingBottom: insets.bottom };
  obj5.style = { marginVertical: nativeDefault.space.PX_16 };
  let intl = util.intl;
  obj5.children = intl.format(util.t.Ns83GT, { helpdeskArticle });
  const items1 = [closure_11(Text_Text.Text, obj5), , ,];
  let obj8 = { title: null, defaultValue: 0, onChange: null, hasIcons: false, children: null };
  let intl2 = util.intl;
  obj8.title = intl2.string(util.t["9XsExm"]);
  obj8.onChange = function onChange(arg0) {
    _undefined(arg0);
  };
  obj8.children = items.map((getLabel, value) =>
    closure_1_11(TableRadioRow.TableRadioRow, { value, label: getLabel.getLabel() }, value),
  );
  items1[1] = closure_11(TableRadioGroup.TableRadioGroup, obj8);
  let obj9 = {
    ref: ref1,
    containerStyle: tmp.reasonTextArea,
    placeholder: null,
    label: null,
    maxLength: 512,
    onChange: null,
  };
  const intl3 = util.intl;
  obj9.placeholder = intl3.string(util.t.GakiH1);
  const intl4 = util.intl;
  obj9.label = intl4.string(util.t.ewHW15);
  obj9.onChange = function onChange(current) {
    closure_7.current = current;
  };
  items1[2] = closure_11(TextArea.TextArea, obj9);
  let obj10 = { style: tmp.buttonContainer, children: null };
  let obj11 = { variant: "primary", text: null, loading: null, onPress: null };
  const intl5 = util.intl;
  obj11.text = intl5.string(util.t.MlPTIi);
  obj11.loading = loading;
  obj11.onPress = function handleSubmitButtonPressed() {
    const self = this;
    const apply = closure_8.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  obj10.children = closure_11(components_Button_Button.Button, obj11);
  items1[3] = closure_11(closure_6, obj10);
  obj4.children = items1;
  obj2.children = closure_13(closure_12, obj4);
  return closure_11(closure_7, obj2);
});
