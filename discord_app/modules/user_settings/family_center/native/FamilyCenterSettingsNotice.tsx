// === Module 16738: FamilyCenterSettingsNotice ===

// Module 16738 (FamilyCenterSettingsNotice)
import _modDef2874 from "module_2874" /* 2874 */;
import LayerActionCreators from "LayerActionCreators" /* 8326 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10226 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16605 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(7946).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8276).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8276);
  obj2.label = _modDef2874.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1113).intl;
      return activeLinkUserIds(5898).presentFailedToast(intl.formatToPlainString(_modDef2874.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};