// discord_app/modules/self_mod/shared/native/SafetyToolsActionSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import CircleXIcon from "../../../../design/components/Icon/native/redesign/generated/CircleXIcon.tsx";
import EyeSlashIcon2 from "../../../../design/components/Icon/native/redesign/generated/EyeSlashIcon.tsx";
import EyeIcon from "../../../../design/components/Icon/native/redesign/generated/EyeIcon.tsx";
import ChevronSmallRightIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallRightIcon.tsx";
import _modDef8736 from "../../../../../_runtime/metro/08736__.js";
import HeartIcon from "../../../../design/components/Icon/native/redesign/generated/HeartIcon.tsx";
import _modDef8860 from "../../../../../_runtime/metro/08860__.js";
import MusicIcon from "../../../../design/components/Icon/native/redesign/generated/MusicIcon.tsx";
import ShieldIcon from "../../../../design/components/Icon/native/redesign/generated/ShieldIcon.tsx";
import _modDef11174 from "../../../../../_runtime/metro/11174__.js";
import FlagIcon from "../../../../design/components/Icon/native/redesign/generated/FlagIcon.tsx";
import _modDef11467 from "../../../../../_runtime/metro/11467__.js";
import SafetyWarningUtils from "../SafetyWarningUtils.tsx";
import _modDef12049 from "../../../../../_runtime/metro/12049__.js";
import _modDef12055 from "../../../../../_runtime/metro/12055__.js";
import EducationIcon from "../../../../design/components/Icon/native/redesign/generated/EducationIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";

require = fn;
const View = fn(17).View;
const Constants = fn(11997);
({ ACTION_SHEET_CONTEXT_MOBILE: closure_6, getSafetyToolsActionSheetKey: metroImportDefault, THROUGHLINE_URL: closure_8, NOFILTR_URL: closure_9, VIBING_WUMPUS_MODAL_KEY: closure_10 } = Constants);
const jsx = fn(21).jsx;
const createStyles = fn(5299);
let obj2 = { container: { flex: 1 }, actionRowGroup: { marginHorizontal: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_24 } };
let closure_12 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/self_mod/shared/native/SafetyToolsActionSheet.tsx");

export default function SafetyToolsActionSheet(channelId) {
  channelId = channelId.channelId;
  const warningId = channelId.warningId;
  const warningType = channelId.warningType;
  const recipientId = channelId.recipientId;
  const onClose = channelId.onClose;
  let callback;
  const tmp = callback();
  const actionRowGroup = tmp;
  const lastChannelMessage = channelId(warningType[7]).useLastChannelMessage(channelId);
  let obj = channelId(warningType[7]);
  const shouldShowHelplineLink = channelId(warningType[8]).useShouldShowHelplineLink();
  let obj2 = channelId(warningType[8]);
  const shouldShowThroughlineLink = channelId(warningType[8]).useShouldShowThroughlineLink();
  let obj3 = channelId(warningType[8]);
  const tmp5 = null != channelId(warningType[9]).useSafetyToolsButtonTooltipForChannel(channelId);
  const isNudgeWarning = tmp5;
  let obj4 = channelId(warningType[9]);
  items = [actionRowGroup];
  let items1 = [recipientId];
  const stateFromStores = channelId(warningType[10]).useStateFromStores(items, () => RelationshipStore.isBlocked(recipientId), items1);
  let obj5 = channelId(warningType[10]);
  let items2 = [actionRowGroup];
  let items3 = [recipientId];
  const stateFromStores1 = channelId(warningType[10]).useStateFromStores(items2, () => RelationshipStore.isIgnored(recipientId), items3);
  const items4 = [channelId, warningId, warningType, recipientId, tmp5];
  callback = recipientId.useCallback((cta) => {
    SafetyWarningUtils.trackCtaEvent({ channelId, warningId, senderId: recipientId, warningType, cta, isNudgeWarning });
  }, items4);
  const items5 = [stateFromStores, stateFromStores1, shouldShowHelplineLink, shouldShowThroughlineLink, callback, recipientId, channelId, warningId, warningType, onClose, lastChannelMessage];
  const memo = recipientId.useMemo(() => {
    const tmp4 = jsx(ChevronSmallRightIcon.ChevronSmallRightIcon, { size: "md", color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT });
    let obj2 = { label: null, subLabel: null, icon: null, IconComponent: null, trailing: null, onPress: null };
    const intl = util.intl;
    obj2.label = intl.string(util.t.ZSbbMJ);
    const intl2 = util.intl;
    obj2.subLabel = intl2.string(util.t.iNcsrW);
    obj2.icon = _modDef8860;
    obj2.IconComponent = HeartIcon.HeartIcon;
    obj2.trailing = tmp4;
    obj2.onPress = function onPress() {
      closure_0 = shouldShowHelplineLink(channelId);
      const obj = warningId(warningType[16]);
      obj.openLazy(channelId(warningType[18])(warningType[17], warningType.paths), shouldShowHelplineLink(channelId), {
        recipientId,
        channelId,
        warningId,
        warningType,
        onClose() {
          warningId(warningType[16]).hideActionSheet(closure_0);
        },
        trackAnalyticsEvent
      });
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_CTL);
    };
    let obj3 = { label: null, subLabel: null, icon: null, IconComponent: null, onPress: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(util.t.ZSbbMJ);
    const intl4 = util.intl;
    obj3.subLabel = intl4.string(util.t.S9O1ZZ);
    obj3.icon = _modDef8860;
    obj3.IconComponent = HeartIcon.HeartIcon;
    obj3.onPress = function onPress() {
      warningId(warningType[19]).openURL(shouldShowThroughlineLink);
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_THROUGHLINE);
    };
    let obj4 = { label: null, subLabel: null, icon: null, IconComponent: null, onPress: null };
    const intl5 = util.intl;
    obj4.label = intl5.string(util.t.ZSbbMJ);
    const intl6 = util.intl;
    obj4.subLabel = intl6.string(util.t.g5uwC5);
    obj4.icon = _modDef8860;
    obj4.IconComponent = HeartIcon.HeartIcon;
    obj4.onPress = function onPress() {
      warningId(warningType[19]).openURL(closure_9);
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_NO_FILTR);
    };
    const intl7 = util.intl;
    const string = intl7.string;
    const t = util.t;
    if (stateFromStores1) {
      let stringResult = string(t["9e0wLn"]);
    } else {
      stringResult = string(t.B7ZT06);
    }
    const obj5 = { label: stringResult, subLabel: null, icon: null, IconComponent: null, disabled: null, onPress: null };
    let stringResult1;
    if (!stateFromStores1) {
      const intl8 = util.intl;
      stringResult1 = intl8.string(util.t.fCfp49);
    }
    obj5.subLabel = stringResult1;
    obj5.icon = importDefault(stateFromStores1 ? 7054 : 7052);
    if (stateFromStores1) {
      let EyeSlashIcon = EyeIcon.EyeIcon;
    } else {
      EyeSlashIcon = EyeSlashIcon2.EyeSlashIcon;
    }
    obj5.IconComponent = EyeSlashIcon;
    obj5.disabled = stateFromStores;
    obj5.onPress = function onPress() {
      const obj = warningId(warningType[24]);
      if (stateFromStores1) {
        obj.unignoreUser(recipientId, lastChannelMessage, closure_1_0);
        trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_UNIGNORE);
      } else {
        obj.ignoreUser(recipientId, lastChannelMessage, closure_1_0);
        trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_IGNORE);
      }
    };
    items = [obj5, , ];
    const intl9 = util.intl;
    const string2 = intl9.string;
    const t2 = util.t;
    if (stateFromStores) {
      let string2Result = string2(t2.Hro40y);
    } else {
      string2Result = string2(t2.oDxaKy);
    }
    const obj6 = { label: string2Result, subLabel: null, icon: null, IconComponent: null, onPress: null };
    let stringResult2;
    if (!stateFromStores) {
      const intl10 = util.intl;
      stringResult2 = intl10.string(util.t.Lj37az);
    }
    const obj7 = { sectionKey: "action", buttons: null };
    obj6.subLabel = stringResult2;
    obj6.icon = _modDef12049;
    obj6.IconComponent = CircleXIcon.CircleXIcon;
    obj6.onPress = function onPress() {
      if (stateFromStores) {
        const tmpResult = warningId(warningType[24]);
        let obj = { location: lastChannelMessage };
        const obj2 = {
          onSuccess() {
              return warningId(warningType[27]).showUnblockSuccessToast(recipientId, channelId);
            },
          onError() {
              return warningId(8089).showFailedToast();
            }
        };
        tmpResult.unblockUser(recipientId, obj, closure_1_0, obj2);
        trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_UNBLOCK);
      } else {
        const obj3 = {
          importer() {
              return channelId(warningType[18])(warningType[29], warningType.paths).then((result) => {
                closure_0 = result.default;
                return /* F148676 */ function() { ... };
              });
            },
          isDismissable: false
        };
        warningId(warningType[28]).openLazy(obj3);
        const tmpResult2 = warningId(warningType[28]);
      }
    };
    items[1] = obj6;
    const obj8 = { label: null, subLabel: null, icon: null, IconComponent: null, onPress: null };
    const intl11 = util.intl;
    obj8.label = intl11.string(util.t.X27yhD);
    const intl12 = util.intl;
    obj8.subLabel = intl12.string(util.t["0tydOa"]);
    obj8.icon = _modDef11467;
    obj8.IconComponent = FlagIcon.FlagIcon;
    obj8.onPress = function onPress() {
      onClose();
      const result = channelId(warningType[32]).showReportModalForInappropriateConversationSafetyAlert(lastChannelMessage);
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_REPORT);
    };
    items[2] = obj8;
    obj7.buttons = items;
    const items1 = [obj7, , ];
    const obj9 = { label: null, subLabel: null, icon: null, IconComponent: null, trailing: null, onPress: null };
    const intl13 = util.intl;
    obj9.label = intl13.string(util.t.syuaPI);
    const intl14 = util.intl;
    obj9.subLabel = intl14.string(util.t.LLBnNk);
    obj9.icon = _modDef8736;
    obj9.IconComponent = MusicIcon.MusicIcon;
    obj9.trailing = tmp4;
    obj9.onPress = function onPress() {
      warningId(warningType[16]).hideActionSheet();
      const obj = warningId(warningType[16]);
      warningId(warningType[35]).pushLazy(channelId(warningType[18])(warningType[36], warningType.paths), {
        onClose() {

        }
      }, stateFromStores);
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_VIBING_WUMPUS);
    };
    const items2 = [obj9, , ];
    const obj10 = { label: null, subLabel: null, icon: null, IconComponent: null, trailing: null, onPress: null };
    const intl15 = util.intl;
    obj10.label = intl15.string(util.t["7LgVmt"]);
    const intl16 = util.intl;
    obj10.subLabel = intl16.string(util.t.pwoRjc);
    obj10.icon = _modDef12055;
    obj10.IconComponent = EducationIcon.EducationIcon;
    obj10.trailing = tmp4;
    obj10.onPress = function onPress() {
      closure_0 = shouldShowHelplineLink(channelId);
      const obj = warningId(warningType[16]);
      obj.openLazy(channelId(warningType[18])(warningType[39], warningType.paths), shouldShowHelplineLink(channelId), {
        recipientId,
        channelId,
        warningId,
        warningType,
        onClose() {
          warningId(warningType[16]).hideActionSheet(closure_0);
        }
      });
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_SAFETY_TIPS);
    };
    items2[1] = obj10;
    if (!shouldShowHelplineLink) {
      if (shouldShowThroughlineLink) {
        obj4 = obj3;
      }
      obj2 = obj4;
    }
    items2[2] = obj2;
    items1[1] = { sectionKey: "support", buttons: items2 };
    const obj11 = { sectionKey: "info", buttons: null };
    const obj12 = { label: null, icon: null, IconComponent: null, trailing: null, onPress: null };
    const intl17 = util.intl;
    obj12.label = intl17.string(util.t.otdt24);
    obj12.icon = _modDef11174;
    obj12.IconComponent = ShieldIcon.ShieldIcon;
    obj12.trailing = tmp4;
    obj12.onPress = function onPress() {
      closure_0 = shouldShowHelplineLink(channelId);
      const obj = warningId(warningType[16]);
      obj.openLazy(channelId(warningType[18])(warningType[42], warningType.paths), shouldShowHelplineLink(channelId), {
        recipientId,
        channelId,
        warningId,
        warningType,
        onClose() {
          warningId(warningType[16]).hideActionSheet(closure_0);
        }
      });
      trackAnalyticsEvent(channelId(warningType[11]).CtaEventTypes.USER_SAFETY_TOOLS_ABOUT_SAFETY_ALERTS);
    };
    const items3 = [obj12];
    obj11.buttons = items3;
    items1[2] = obj11;
    return items1;
  }, items5);
  let obj7 = { headerTitle: null, channelId: null, recipientId: null, warningId: null, warningType: null, onClose: null, children: null };
  let obj6 = channelId(warningType[10]);
  let intl = channelId(warningType[13]).intl;
  obj7.headerTitle = intl.string(channelId(warningType[13]).t.MAhAp6);
  obj7.channelId = channelId;
  obj7.recipientId = recipientId;
  obj7.warningId = warningId;
  obj7.warningType = warningType;
  obj7.onClose = onClose;
  const tmp9 = warningId(warningType[43]);
  obj7.children = stateFromStores1(onClose, {
    style: tmp.container,
    children: memo.map((buttons) => {
      const obj = { style: actionRowGroup.actionRowGroup, children: null };
      const obj2 = { hasIcons: true, children: null };
      buttons = buttons.buttons;
      obj2.children = buttons.map((item, index) => {
        ({ label, subLabel, IconComponent, icon, trailing, onPress, disabled } = item);
        return stateFromStores1(channelId(6924).TableRow, { label, subLabel, onPress, trailing, disabled, icon: stateFromStores1(channelId(6936).TableRowIcon, { source: icon, IconComponent }) }, index);
      });
      obj.children = jsx(TableRowGroup.TableRowGroup, { hasIcons: true, children: null });
      return <View key={buttons.sectionKey} style={actionRowGroup.actionRowGroup}>{null}</View>;
    })
  });
  return stateFromStores1(tmp9, obj7);
};