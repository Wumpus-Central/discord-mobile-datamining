// discord_app/modules/parent_tools/native/SubscriptionPurchasesRow.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2881 from "../FamilyCenter.messages.js";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import AlertModal from "../../../design/components/AlertModal/native/AlertModal.native.tsx";
import ParentalControlledUserSettings from "../../user_settings/family_center/ParentalControlledUserSettings.tsx";
import FamilyCenterSaveErrorUtils from "../FamilyCenterSaveErrorUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/SubscriptionPurchasesRow.tsx");

export default function SubscriptionPurchasesRow(teenId) {
  teenId = teenId.teenId;
  let ParentalControlledSubscriptionPurchasesAllowed = teenId(16885).ParentalControlledSubscriptionPurchasesAllowed;
  const controlledSetting = ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(teenId);
  importDefault = teenId(16966).useSelectedTeenUser();
  let tmp4 = null;
  if (null != controlledSetting) {
    let obj2 = { label: null, subLabel: null, value: null, onValueChange: null };
    let intl = tmp(1113).intl;
    obj2.label = intl.string(_modDef2881.bUeYRf);
    const obj3 = { variant: "body-xs/medium", color: "text-muted", children: null };
    let intl2 = tmp(1113).intl;
    obj3.children = intl2.string(_modDef2881["v4z/im"]);
    obj2.subLabel = jsx(tmp(5762).Text, { variant: "body-xs/medium", color: "text-muted", children: null });
    obj2.value = controlledSetting;
    obj2.onValueChange = function handleChange(arg0) {
      if (arg0) {
        const obj = {
          key: "FamilyCenterAllowSubscriptions",
          title: null,
          content: null,
          confirmText: null,
          cancelText: null,
          variant: "primary",
          onConfirm: null,
        };
        const intl = util.intl;
        obj.title = intl.string(_modDef2881.fBqerK);
        const intl2 = util.intl;
        const tmpResult = AlertModal;
        let str = UserUtilsDefault.getName(closure_1);
        if (str == null) {
          str = "";
        }
        const obj2 = { teenName: str };
        obj.content = intl2.format(_modDef2881.jnSZTM, obj2);
        const intl3 = util.intl;
        obj.confirmText = intl3.string(_modDef2881.SjzvrV);
        const intl4 = util.intl;
        obj.cancelText = intl4.string(_modDef2881["DEz1/V"]);
        obj.onConfirm = function onConfirm() {
          const ParentalControlledSubscriptionPurchasesAllowed =
            teenId(16885).ParentalControlledSubscriptionPurchasesAllowed;
          teenId(16889).showToastIfSaveFails(
            ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(closure_1_0, true),
          );
        };
        tmpResult.showConfirmModal(obj);
      } else {
        let ParentalControlledSubscriptionPurchasesAllowed =
          ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
        FamilyCenterSaveErrorUtils.showToastIfSaveFails(
          ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(teenId, false),
        );
        const tmpResult2 = FamilyCenterSaveErrorUtils;
      }
    };
    tmp4 = jsx(tmp(7712).TableSwitchRow, { label: null, subLabel: null, value: null, onValueChange: null });
  }
  return tmp4;
}
export function useShowSubscriptionPurchasesRow(id1) {
  const ParentalControlledSubscriptionPurchasesAllowed =
    ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
  return null != ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(id1);
}
