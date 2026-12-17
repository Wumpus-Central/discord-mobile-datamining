// === Module 17014: FamilyCenterSettingsNotice ===

// Module 17014 (FamilyCenterSettingsNotice)
import _modDef2892 from "module_2892" /* 2892 */;
import LayerActionCreators from "LayerActionCreators" /* 8479 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10390 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16878 */;
import noop from "module_19" /* 19 */;

require = fn;
const SafetySettingsNoticeType = fn(8098).SafetySettingsNoticeType;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  activeLinkUserIds = activeLinkUserIds(8428).useActiveLinkUserIds();
  const obj2 = { label: null, noticeType: null, labelHook: null, count: null };
  const obj = activeLinkUserIds(8428);
  obj2.label = _modDef2892.i284fU;
  obj2.noticeType = SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE;
  obj2.labelHook = function handleMessageParentClick() {
    openLinkedUsersChannelDefault(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const intl = activeLinkUserIds(1114).intl;
      return activeLinkUserIds(6036).presentFailedToast(intl.formatToPlainString(_modDef2892.D1BwNC, { count: length.length }));
    });
  };
  obj2.count = activeLinkUserIds.length;
  return jsx(SafetySettingsNoticeDefault, { label: null, noticeType: null, labelHook: null, count: null });
};