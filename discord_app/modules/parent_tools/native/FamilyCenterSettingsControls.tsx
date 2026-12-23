// discord_app/modules/parent_tools/native/FamilyCenterSettingsControls.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import _modDef2933 from "../FamilyCenter.messages.js";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import useUserLinks from "../hooks/useUserLinks.tsx";
import FamilyCenterActionCreatorsDefault from "../FamilyCenterActionCreators.tsx";
import LayerActionCreators from "../../../actions/LayerActionCreators.tsx";
import useSubscriptionParentalConsentEnabledDefault from "../hooks/useSubscriptionParentalConsentEnabled.tsx";
import openLinkedUsersChannelDefault from "../openLinkedUsersChannel.tsx";
import useUserIsTeenAgeGroupDefault from "../hooks/useUserIsTeenAgeGroup.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function SpendingLimitRow(teenId) {
  teenId = teenId.teenId;
  let flag = teenId.hasLoaded;
  if (flag === undefined) {
    flag = true;
  }
  const tmp = closure_10();
  const spendingLimitDisplayState = teenId(17417).useSpendingLimitDisplayState(teenId.cap);
  const tmp6 = useSubscriptionParentalConsentEnabledDefault();
  const kind = spendingLimitDisplayState.kind;
  if ("off" === kind) {
    const obj2 = { trailing: null };
    const intl9 = tmp2(1114).intl;
    const obj3 = { variant: "body-sm/normal", color: "text-subtle", children: intl9.string(_modDef2933.YEnpaj) };
    obj2.trailing = closure_8(tmp2(5923).Text, obj3);
    let tmp21 = obj2;
    const stringResult = intl9.string(_modDef2933.YEnpaj);
  } else if ("on" === kind) {
    const obj4 = { trailing: null };
    const obj5 = { variant: "body-sm/normal", color: "text-subtle", children: spendingLimitDisplayState.monthlyText };
    obj4.trailing = closure_8(tmp2(5923).Text, obj5);
    tmp21 = obj4;
  } else if ("close-to-limit" === kind) {
    const obj6 = { trailing: null, subLabel: null };
    const obj7 = { variant: "body-sm/normal", color: "text-subtle", children: spendingLimitDisplayState.monthlyText };
    obj6.trailing = closure_8(tmp2(5923).Text, obj7);
    const obj8 = {
      variant: "body-sm/normal",
      style: tmp.subLabelWarning,
      children: spendingLimitDisplayState.remainingText,
    };
    obj6.subLabel = closure_8(tmp2(5923).Text, obj8);
    tmp21 = obj6;
  } else if ("spent" === kind) {
    const obj9 = { trailing: null, subLabel: null };
    const obj10 = { variant: "body-sm/normal", color: "text-subtle", children: spendingLimitDisplayState.monthlyText };
    obj9.trailing = closure_8(tmp2(5923).Text, obj10);
    const intl8 = tmp2(1114).intl;
    const obj11 = {
      variant: "body-sm/normal",
      style: tmp.subLabelCritical,
      children: intl8.string(_modDef2933.Q2msVQ),
    };
    obj9.subLabel = closure_8(tmp2(5923).Text, obj11);
    tmp21 = obj9;
    const stringResult1 = intl8.string(_modDef2933.Q2msVQ);
  } else if ("blocked" === kind) {
    const obj12 = { trailing: null, subLabel: null };
    if (tmp6) {
      if (tmp7) {
        const intl7 = tmp2(1114).intl;
        const obj13 = {
          variant: "body-sm/normal",
          style: tmp.subLabelCritical,
          children: intl7.string(_modDef2933["04rD6m"]),
        };
        let tmp17 = closure_8(tmp2(5923).Text, obj13);
        const stringResult2 = intl7.string(_modDef2933["04rD6m"]);
      } else {
        const obj14 = { variant: "body-sm/normal", color: "text-muted", accessibilityLabel: null, children: null };
        const intl3 = tmp2(1114).intl;
        const intl4 = tmp2(1114).intl;
        const _HermesInternal = HermesInternal;
        obj14.accessibilityLabel =
          "" + intl3.string(_modDef2933["04rD6m"]) + " \u00B7 " + intl4.string(_modDef2933.Amjgus);
        const intl5 = tmp2(1114).intl;
        const stringResult3 = intl3.string(_modDef2933["04rD6m"]);
        const obj15 = {
          variant: "body-sm/normal",
          style: tmp.subLabelCritical,
          children: intl5.string(_modDef2933["04rD6m"]),
        };
        items = [closure_8(tmp2(5923).Text, obj15), " \u00B7 "];
        const intl6 = tmp2(1114).intl;
        items[2] = intl6.string(_modDef2933.Amjgus);
        obj14.children = items;
        tmp17 = closure_9(tmp2(5923).Text, obj14);
        const stringResult4 = intl5.string(_modDef2933["04rD6m"]);
      }
      obj12.subLabel = tmp17;
    } else {
      const intl = tmp2(1114).intl;
      const obj16 = { variant: "body-sm/normal", color: "text-subtle", children: intl.string(_modDef2933.kGFuGn) };
      obj12.trailing = closure_8(tmp2(5923).Text, obj16);
      const intl2 = tmp2(1114).intl;
      const stringResult5 = intl.string(_modDef2933.kGFuGn);
      const obj17 = {
        variant: "body-sm/normal",
        style: tmp.subLabelCritical,
        children: intl2.string(_modDef2933.FUu2b0),
      };
      obj12.subLabel = closure_8(tmp2(5923).Text, obj17);
      tmp21 = obj12;
      const stringResult6 = intl2.string(_modDef2933.FUu2b0);
    }
  }
  let subLabel;
  if (flag) {
    subLabel = tmp21.subLabel;
  }
  const obj18 = { label: null, trailing: null, subLabel: null, onPress: null, arrow: null, disabled: null };
  const intl10 = tmp2(1114).intl;
  obj18.label = intl10.string(_modDef2933.gMeekL);
  let trailing;
  if (flag) {
    trailing = tmp21.trailing;
  }
  obj18.trailing = trailing;
  let tmp31 = subLabel;
  if (tmp6) {
    const obj19 = { spacing: nativeDefault.space.PX_4, children: null };
    const obj20 = { variant: "body-xs/medium", color: "text-muted", children: null };
    const intl11 = tmp2(1114).intl;
    obj20.children = intl11.string(_modDef2933.SOZoha);
    const items1 = [closure_8(tmp2(5923).Text, obj20), subLabel];
    obj19.children = items1;
    tmp31 = closure_9(tmp2(5922).Stack, obj19);
  }
  obj18.subLabel = tmp31;
  let fn;
  if (null != teenId) {
    fn = () => {
      ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(17414, dependencyMap.paths), { teenId }, hasOwnProperty, {
        animation: "slide_from_right",
      });
    };
  }
  obj18.onPress = fn;
  obj18.arrow = null != teenId;
  obj18.disabled = null == teenId;
  return closure_8(teenId(7020).TableRow, obj18);
}
function FamilyCenterSettingsTeenControls() {
  function handleOpenSettings() {
    navigation.navigate(UserSettingsSections.CONTENT_AND_SOCIAL);
  }
  const tmp = closure_10();
  activeLinkUserIds = activeLinkUserIds(handleOpenSettings[17]).useActiveLinkUserIds();
  const obj = activeLinkUserIds(handleOpenSettings[17]);
  const selectedTeenUser = activeLinkUserIds(handleOpenSettings[18]).useSelectedTeenUser();
  const obj2 = activeLinkUserIds(handleOpenSettings[18]);
  importDefault = activeLinkUserIds(handleOpenSettings[19]).useNavigation();
  let rules;
  if (selectedTeenUser != null) {
    const restrictedSchedule = selectedTeenUser.restrictedSchedule;
    if (restrictedSchedule != null) {
      rules = restrictedSchedule.rules;
    }
  }
  if (rules == null) {
    rules = [];
  }
  const obj3 = activeLinkUserIds(handleOpenSettings[19]);
  const teenSpendingLimit = activeLinkUserIds(handleOpenSettings[13]).useTeenSpendingLimit();
  const tmp2Result = activeLinkUserIds(handleOpenSettings[13]);
  let showTeenSubscriptionPurchasesRow = activeLinkUserIds(
    handleOpenSettings[20],
  ).useShowTeenSubscriptionPurchasesRow();
  const tmp2Result2 = activeLinkUserIds(handleOpenSettings[20]);
  ({ subLabel, trailing } = require("useScheduleTimeControlsRowProps")(rules));
  const obj4 = { style: tmp.teenControlsContainer, children: null };
  const obj5 = { style: tmp.controlledSettingsHeader, children: null };
  const obj6 = { variant: "body-sm/semibold", children: null };
  let intl = tmp2(tmp3[8]).intl;
  obj6.children = intl.string(require("../FamilyCenter.messages.js").ahKIJO);
  items = [closure_8(activeLinkUserIds(handleOpenSettings[7]).Text, obj6)];
  const obj7 = { variant: "body-sm/medium", color: "text-muted", children: null };
  const intl2 = tmp2(tmp3[8]).intl;
  obj7.children = intl2.format(require("../FamilyCenter.messages.js").X9rW0j, {
    openSettingsHook(children, arg1) {
      return React5(
        Text_Text.Text,
        { variant: "body-sm/medium", color: "text-link", onPress: handleOpenSettings, children },
        arg1,
      );
    },
  });
  items[1] = closure_8(activeLinkUserIds(handleOpenSettings[7]).Text, obj7);
  obj5.children = items;
  const items1 = [closure_9(activeLinkUserIds(handleOpenSettings[16]).Stack, obj5), ,];
  const obj9 = { style: tmp.controlsGroup, children: null };
  const items2 = [closure_8(SpendingLimitRow, { cap: teenSpendingLimit }), ,];
  if (showTeenSubscriptionPurchasesRow) {
    showTeenSubscriptionPurchasesRow = closure_8(tmp7(tmp3[20]), {});
  }
  items2[1] = showTeenSubscriptionPurchasesRow;
  const obj10 = { label: null, subLabel: null, trailing: null, onPress: null, arrow: null };
  const intl3 = tmp2(tmp3[8]).intl;
  obj10.label = intl3.string(require("../FamilyCenter.messages.js")["1Op+NP"]);
  obj10.subLabel = subLabel;
  obj10.trailing = trailing;
  let handleTimeControlsPress;
  if (rules.length > 0) {
    handleTimeControlsPress = function handleTimeControlsPress() {
      navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, {
        selectedSubPage: constants.SCREEN_TIME_CONTROLS,
      });
    };
  }
  const obj11 = { hasIcons: false, children: null };
  obj10.onPress = handleTimeControlsPress;
  obj10.arrow = rules.length > 0;
  items2[2] = closure_8(activeLinkUserIds(handleOpenSettings[15]).TableRow, obj10);
  obj11.children = items2;
  obj9.children = closure_9(activeLinkUserIds(handleOpenSettings[22]).TableRowGroup, obj11);
  items1[1] = closure_8(View, obj9);
  const obj12 = { text: null, onPress: null, shrink: true, grow: false, variant: "secondary", size: "sm" };
  const intl4 = tmp2(tmp3[8]).intl;
  obj12.text = intl4.formatToPlainString(require("../FamilyCenter.messages.js").w0JA3P, {
    count: activeLinkUserIds.length,
  });
  obj12.onPress = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(handleOpenSettings[8]).intl;
      return activeLinkUserIds(handleOpenSettings[26]).presentFailedToast(
        intl.formatToPlainString(closure_1(handleOpenSettings[9]).D1BwNC, { count: length.length }),
      );
    });
  };
  items1[2] = closure_8(activeLinkUserIds(handleOpenSettings[23]).Button, obj12);
  obj4.children = items1;
  return closure_9(activeLinkUserIds(handleOpenSettings[16]).Stack, obj4);
}
function FamilyCenterSettingsParentalControls() {
  const tmp = closure_10();
  selectedTeenUser = selectedTeenUser(17400).useSelectedTeenUser();
  let obj = selectedTeenUser(17400);
  const shouldLoadSettingsForSelectedTeenUser = selectedTeenUser(17400).useShouldLoadSettingsForSelectedTeenUser();
  const obj2 = selectedTeenUser(17400);
  dependencyMap = selectedTeenUser(1509).useNavigation();
  let rules;
  if (selectedTeenUser != null) {
    const restrictedSchedule = selectedTeenUser.restrictedSchedule;
    if (restrictedSchedule != null) {
      rules = restrictedSchedule.rules;
    }
  }
  if (rules == null) {
    rules = [];
  }
  const ParentalControlledSpendingLimit = tmp2(17321).ParentalControlledSpendingLimit;
  let id;
  if (selectedTeenUser != null) {
    id = selectedTeenUser.id;
  }
  const controlledSetting = ParentalControlledSpendingLimit.useControlledSetting(id);
  const obj3 = selectedTeenUser(1509);
  let id1;
  if (selectedTeenUser != null) {
    id1 = selectedTeenUser.id;
  }
  const showSubscriptionPurchasesRow = selectedTeenUser(17420).useShowSubscriptionPurchasesRow(id1);
  const tmp2Result = selectedTeenUser(17420);
  let id2;
  if (selectedTeenUser != null) {
    id2 = selectedTeenUser.id;
  }
  let id3;
  const hasLoadedSettingsForTeen = selectedTeenUser(17400).useHasLoadedSettingsForTeen(id2);
  if (selectedTeenUser != null) {
    id3 = selectedTeenUser.id;
  }
  items = [id3, shouldLoadSettingsForSelectedTeenUser];
  const effect = rules.useEffect(() => {
    let id;
    if (selectedTeenUser != null) {
      id = selectedTeenUser.id;
    }
    if (tmp3) {
      const teenSettingsAndConsents = FamilyCenterActionCreatorsDefault.fetchTeenSettingsAndConsents(
        selectedTeenUser.id,
      );
    }
    tmp3 = null != id && shouldLoadSettingsForSelectedTeenUser;
  }, items);
  const tmp2Result2 = selectedTeenUser(17400);
  ({ subLabel, trailing } = shouldLoadSettingsForSelectedTeenUser(17419)(rules));
  const obj4 = { style: tmp.parentalControlsContainer, children: null };
  const obj5 = { variant: "body-sm/semibold", children: null };
  const intl = tmp2(1114).intl;
  obj5.children = intl.string(shouldLoadSettingsForSelectedTeenUser(2933).ahKIJO);
  const items1 = [closure_8(selectedTeenUser(5923).Text, obj5), ,];
  const obj6 = { variant: "body-sm/medium", color: "text-muted", children: null };
  const intl2 = tmp2(1114).intl;
  obj6.children = intl2.string(shouldLoadSettingsForSelectedTeenUser(2933).Sv236e);
  items1[1] = closure_8(selectedTeenUser(5923).Text, obj6);
  const obj7 = { style: tmp.controlsGroup, children: null };
  const obj8 = { label: null, onPress: null, arrow: true };
  const intl3 = tmp2(1114).intl;
  obj8.label = intl3.string(selectedTeenUser(1114).t["+o1pDZ"]);
  obj8.onPress = function onPress() {
    navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, {
      selectedSubPage: constants.CONTENT_AND_SOCIAL,
    });
  };
  const items2 = [closure_8(selectedTeenUser(7020).TableRow, obj8), , , ,];
  const obj9 = { label: null, onPress: null, arrow: true };
  const intl4 = tmp2(1114).intl;
  obj9.label = intl4.string(selectedTeenUser(1114).t.OAuOHD);
  obj9.onPress = function onPress() {
    navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, {
      selectedSubPage: constants.DATA_AND_PRIVACY,
    });
  };
  items2[1] = closure_8(selectedTeenUser(7020).TableRow, obj9);
  let id4;
  if (selectedTeenUser != null) {
    id4 = selectedTeenUser.id;
  }
  let tmp18Result = null != id4;
  if (tmp18Result) {
    const obj10 = { cap: controlledSetting, teenId: selectedTeenUser.id, hasLoaded: hasLoadedSettingsForTeen };
    tmp18Result = closure_8(SpendingLimitRow, obj10);
  }
  items2[2] = tmp18Result;
  let id5;
  if (selectedTeenUser != null) {
    id5 = selectedTeenUser.id;
  }
  let tmp18Result3 = null != id5 && showSubscriptionPurchasesRow;
  if (tmp18Result3) {
    const obj11 = { teenId: selectedTeenUser.id };
    tmp18Result3 = closure_8(tmp15(17420), obj11);
  }
  items2[3] = tmp18Result3;
  let id6;
  if (selectedTeenUser != null) {
    id6 = selectedTeenUser.id;
  }
  let tmp18Result4 = null != id6;
  if (tmp18Result4) {
    const obj12 = { label: null, subLabel: null, trailing: null, onPress: null, arrow: true };
    const intl5 = tmp2(1114).intl;
    obj12.label = intl5.string(tmp15(2933)["1Op+NP"]);
    obj12.subLabel = subLabel;
    obj12.trailing = trailing;
    obj12.onPress = function handleScreenTimeControlsPress() {
      const obj = { selectedSubPage: constants.SCREEN_TIME_CONTROLS, autoOpenCreate: null };
      let tmp2 = 0 === rules.length;
      if (tmp2) {
        let id;
        if (selectedTeenUser != null) {
          id = selectedTeenUser.id;
        }
        tmp2 = null != id;
      }
      obj.autoOpenCreate = tmp2;
      navigation.navigate(UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS, obj);
    };
    tmp18Result4 = closure_8(tmp2(7020).TableRow, obj12);
  }
  items2[4] = tmp18Result4;
  obj7.children = closure_9(selectedTeenUser(7111).TableRowGroup, { hasIcons: false, children: items2 });
  items1[2] = closure_8(View, obj7);
  obj4.children = items1;
  return closure_9(selectedTeenUser(5922).Stack, obj4);
}
const View = fn(17).View;
const FamilyCenterConstants = fn(8515);
({ CHANGE_SPENDING_LIMIT_MODAL_KEY: hasOwnProperty, FamilyCenterSubPages: closure_6 } = FamilyCenterConstants);
const UserSettingsSections = fn(1071).UserSettingsSections;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  teenControlsContainer: { gap: nativeDefault.space.PX_16 },
  controlledSettingsHeader: null,
  parentalControlsContainer: null,
  controlsGroup: null,
  subLabelWarning: null,
  subLabelCritical: null,
};
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.controlledSettingsHeader = { gap: nativeDefault.space.PX_4 };
let obj4 = { gap: nativeDefault.space.PX_4 };
obj2.parentalControlsContainer = { gap: nativeDefault.space.PX_4 };
let obj5 = { gap: nativeDefault.space.PX_4 };
obj2.controlsGroup = { marginTop: nativeDefault.space.PX_8 };
let obj6 = { marginTop: nativeDefault.space.PX_8 };
obj2.subLabelWarning = { color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
let obj7 = { color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
obj2.subLabelCritical = { color: nativeDefault.colors.TEXT_FEEDBACK_CRITICAL };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterSettingsControls.tsx");

export default function FamilyCenterSettingsControls() {
  const tmp = useUserIsTeenAgeGroupDefault();
  if (0 === obj.useActiveLinkUserIds().length) {
    return null;
  } else {
    const obj2 = {
      children: React5(tmp ? FamilyCenterSettingsTeenControls : FamilyCenterSettingsParentalControls, {}),
    };
    React5(View, obj2);
  }
  obj = useUserLinks;
}
