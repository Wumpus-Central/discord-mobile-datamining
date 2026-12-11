// === Module 16832: FamilyCenterSettingsNotice ===

// Module 16832 (FamilyCenterSettingsNotice)
import _modDef2879 from "module_2879" /* 2879 */;
import LayerActionCreators from "LayerActionCreators" /* 8385 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10285 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16696 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(8000).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8335).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8335);
  obj2.label = _modDef2879.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1113).intl;
      return activeLinkUserIds(5949).presentFailedToast(intl.formatToPlainString(_modDef2879.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};