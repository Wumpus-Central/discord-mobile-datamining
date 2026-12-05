// === Module 16689: FamilyCenterSettingsNotice ===

// Module 16689 (FamilyCenterSettingsNotice)
import _modDef2874 from "module_2874" /* 2874 */;
import LayerActionCreators from "LayerActionCreators" /* 8325 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10223 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16556 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(7945).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8275).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8275);
  obj2.label = _modDef2874.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1113).intl;
      return activeLinkUserIds(5897).presentFailedToast(intl.formatToPlainString(_modDef2874.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};