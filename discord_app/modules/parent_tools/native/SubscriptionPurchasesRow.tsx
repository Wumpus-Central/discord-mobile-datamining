// discord_app/modules/parent_tools/native/SubscriptionPurchasesRow.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2935 from "../FamilyCenter.messages.js";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import AlertModal from "../../../design/components/AlertModal/native/AlertModal.native.tsx";
import ParentalControlledUserSettings from "../../user_settings/family_center/ParentalControlledUserSettings.tsx";
import FamilyCenterSaveErrorUtils from "../FamilyCenterSaveErrorUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = fn(8517).SHOW_SUBSCRIPTION_CONSENT_CONFIRMATION;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/SubscriptionPurchasesRow.tsx");

export default function SubscriptionPurchasesRow(teenId) {
  teenId = teenId.teenId;
  let ParentalControlledSubscriptionPurchasesAllowed = teenId(17323).ParentalControlledSubscriptionPurchasesAllowed;
  const controlledSetting = ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(teenId);
  importDefault = teenId(17402).useSelectedTeenUser();
  let tmp4 = null;
  if (null != controlledSetting) {
    let obj2 = { label: null, subLabel: null, value: null, onValueChange: null };
    let intl = tmp(1114).intl;
    obj2.label = intl.string(_modDef2935.bUeYRf);
    let obj3 = { variant: "body-xs/medium", color: "text-muted", children: null };
    let intl2 = tmp(1114).intl;
    obj3.children = intl2.string(_modDef2935["v4z/im"]);
    obj2.subLabel = jsx(tmp(5925).Text, { variant: "body-xs/medium", color: "text-muted", children: null });
    obj2.value = controlledSetting;
    obj2.onValueChange = function handleChange(addFlagResult) {
      if (closure_3) {
        if (addFlagResult) {
          const obj3 = {
            key: "FamilyCenterAllowSubscriptions",
            title: null,
            content: null,
            confirmText: null,
            cancelText: null,
            variant: "primary",
            onConfirm: null,
          };
          const intl = util.intl;
          obj3.title = intl.string(_modDef2935.fBqerK);
          const intl2 = util.intl;
          const obj2 = AlertModal;
          let str = UserUtilsDefault.getName(closure_1);
          if (str == null) {
            str = "";
          }
          const obj5 = { teenName: str };
          obj3.content = intl2.format(_modDef2935.jnSZTM, obj5);
          const intl3 = util.intl;
          obj3.confirmText = intl3.string(_modDef2935.SjzvrV);
          const intl4 = util.intl;
          obj3.cancelText = intl4.string(_modDef2935["DEz1/V"]);
          obj3.onConfirm = function onConfirm() {
            const ParentalControlledSubscriptionPurchasesAllowed =
              teenId(17323).ParentalControlledSubscriptionPurchasesAllowed;
            teenId(17327).showToastIfSaveFails(
              ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(closure_1_0, true),
            );
          };
          obj2.showConfirmModal(obj3);
        }
      }
      let ParentalControlledSubscriptionPurchasesAllowed =
        ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
      FamilyCenterSaveErrorUtils.showToastIfSaveFails(
        ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(teenId, addFlagResult),
      );
    };
    tmp4 = jsx(tmp(7879).TableSwitchRow, { label: null, subLabel: null, value: null, onValueChange: null });
  }
  return tmp4;
}
export function useShowSubscriptionPurchasesRow(id1) {
  const ParentalControlledSubscriptionPurchasesAllowed =
    ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
  return null != ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(id1);
}
