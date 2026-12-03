// === Module 16492: FamilyCenterSettingsNotice ===

// Module 16492 (FamilyCenterSettingsNotice)
import _modDef2902 from "module_2902" /* 2902 */;
import LayerActionCreators from "LayerActionCreators" /* 8284 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10096 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16360 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(7906).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8234).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8234);
  obj2.label = _modDef2902.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1112).intl;
      return activeLinkUserIds(5858).presentFailedToast(intl.formatToPlainString(_modDef2902.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};