// === Module 16957: SubscriptionPurchasesRow ===

// Module 16957 (SubscriptionPurchasesRow)
import util from "util" /* 1113 */;
import _modDef2881 from "module_2881" /* 2881 */;
import UserUtilsDefault from "UserUtils" /* 5297 */;
import AlertModal from "AlertModal" /* 5688 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16856 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16860 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/SubscriptionPurchasesRow.tsx");

export default function SubscriptionPurchasesRow(teenId) {
  teenId = teenId.teenId;
  let ParentalControlledSubscriptionPurchasesAllowed = teenId(16856).ParentalControlledSubscriptionPurchasesAllowed;
  const controlledSetting = ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(teenId);
  importDefault = teenId(16937).useSelectedTeenUser();
  let tmp4 = null;
  if (null != controlledSetting) {
    let obj2 = { label: null, subLabel: null, value: null, onValueChange: null };
    let intl = tmp(1113).intl;
    obj2.label = intl.string(_modDef2881.bUeYRf);
    let intl2 = tmp(1113).intl;
    obj2.subLabel = intl2.string(_modDef2881["v4z/im"]);
    obj2.value = controlledSetting;
    obj2.onValueChange = function handleChange(arg0) {
      if (arg0) {
        const obj = { key: "FamilyCenterAllowSubscriptions", title: null, content: null, confirmText: null, cancelText: null, variant: "primary", onConfirm: null };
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
          const ParentalControlledSubscriptionPurchasesAllowed = teenId(16856).ParentalControlledSubscriptionPurchasesAllowed;
          teenId(16860).showToastIfSaveFails(ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(closure_1_0, true));
        };
        tmpResult.showConfirmModal(obj);
      } else {
        let ParentalControlledSubscriptionPurchasesAllowed = ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
        FamilyCenterSaveErrorUtils.showToastIfSaveFails(ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(teenId, false));
        const tmpResult2 = FamilyCenterSaveErrorUtils;
      }
    };
    tmp4 = jsx(tmp(7711).TableSwitchRow, { label: null, subLabel: null, value: null, onValueChange: null });
  }
  return tmp4;
};
export function useShowSubscriptionPurchasesRow(id1) {
  const ParentalControlledSubscriptionPurchasesAllowed = ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
  return null != ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(id1);
}