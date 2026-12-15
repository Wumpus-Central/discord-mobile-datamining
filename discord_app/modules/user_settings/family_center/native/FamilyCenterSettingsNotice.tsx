// === Module 16960: FamilyCenterSettingsNotice ===

// Module 16960 (FamilyCenterSettingsNotice)
import _modDef2881 from "module_2881" /* 2881 */;
import LayerActionCreators from "LayerActionCreators" /* 8463 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10372 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16824 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(8076).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8412).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8412);
  obj2.label = _modDef2881.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1113).intl;
      return activeLinkUserIds(6016).presentFailedToast(intl.formatToPlainString(_modDef2881.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};