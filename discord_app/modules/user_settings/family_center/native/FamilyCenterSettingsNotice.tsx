// === Module 17483: FamilyCenterSettingsNotice ===

// Module 17483 (FamilyCenterSettingsNotice)
import _modDef2935 from "module_2935" /* 2935 */;
import LayerActionCreators from "LayerActionCreators" /* 8567 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10502 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 17346 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(8185).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8516).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8516);
  obj2.label = _modDef2935.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1114).intl;
      return activeLinkUserIds(6116).presentFailedToast(intl.formatToPlainString(_modDef2935.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};