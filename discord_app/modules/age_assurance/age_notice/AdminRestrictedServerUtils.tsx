// discord_app/modules/age_assurance/age_notice/AdminRestrictedServerUtils.tsx
import Constants from "../../../Constants.tsx";
import _modDef3596 from "intl/AgeNotice.messages.js";
import GuildRecord from "../../../records/GuildRecord.tsx";
import AgeVerificationAnalyticsUtils from "../AgeVerificationAnalyticsUtils.tsx";
import AgeGroup from "../AgeGroup.tsx";
import AgeVerificationActionCreatorsDefault from "../AgeVerificationActionCreators.native.tsx";
import useUserIsTeen from "../../self_mod/hooks/useUserIsTeen.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import AgeNoticeConstants from "AgeNoticeConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const util = format(1113);
const AgeNoticeExperiment = format(5857);
function handleOpenRestrictedServerTicket() {
  AgeVerificationActionCreatorsDefault.openUrl(timestampProducer);
}
function handleConfirmAgeForRestrictedServer() {
  const obj = AgeVerificationActionCreatorsDefault;
  const result = obj.showAgeVerificationGetStartedModal({
    entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.NSFW_GUILD,
  });
}
let closure_3 = GuildRecord.isGuildAgeRestrictedByDiscord;
({ AGE_NOTICE_RESTRICTED_SERVER_SETTING_LOCATION: hasOwnProperty, AGE_NOTICE_RESTRICTED_SERVER_TICKET_URL: closure_6 } =
  AgeNoticeConstants);
const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/age_assurance/age_notice/AdminRestrictedServerUtils.tsx");

export { handleOpenRestrictedServerTicket };
export { handleConfirmAgeForRestrictedServer };
export function useAdminRestrictedServerGate(stateFromStores, arg1) {
  _require = stateFromStores;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  const ageGroup = require("AgeGroup").useAgeGroup();
  require("initialize");
  [][0] = PermissionStore;
  if (flag) {
    const obj2 = { guild: stateFromStores, ageGroup, isAdmin: tmp5 };
    const adminRestrictedServerGateAgeGroup = tmp(5879).getAdminRestrictedServerGateAgeGroup(obj2);
    if (null == adminRestrictedServerGateAgeGroup) {
      return null;
    } else {
      const obj3 = {
        title: null,
        description: null,
        agreement: null,
        disagreement: null,
        modalType: null,
        onAgree: null,
        onDisagree: null,
      };
      const intl = tmp(1113).intl;
      obj3.title = intl.string(_modDef3596["Zu/c2d"]);
      let intl2 = tmp(1113).intl;
      let string = intl2.string;
      if (adminRestrictedServerGateAgeGroup === tmp(5880).AgeGroup.TEEN) {
        let F1bZkG = _modDef3596.JtvMPB;
      } else {
        F1bZkG = _modDef3596.F1bZkG;
      }
      obj3.description = string(F1bZkG);
      const intl3 = tmp(1113).intl;
      obj3.agreement = intl3.string(tmp(1113).t.FDSSia);
      intl2 = tmp(1113).intl;
      string = intl2.string;
      obj3.disagreement = string(_modDef3596.UThTzx);
      obj3.modalType = tmp(5847).NsfwSpaceWarningModalType.GUILD_ADMIN_AGE_RESTRICTED;
      obj3.onAgree = handleConfirmAgeForRestrictedServer;
      obj3.onDisagree = handleOpenRestrictedServerTicket;
    }
    const tmpResult = tmp(5879);
  } else {
    return null;
  }
  const obj = require("AgeGroup");
}
export function useRestrictedServerSettingNotice(stateFromStores) {
  let format = require;
  let obj = dependencyMap;
  const ageGroup = AgeGroup.useAgeGroup();
  let tmp2 = null;
  if (closure_3(stateFromStores)) {
    tmp2 = null;
    if (formatResult.isAgeNoticeEnabled(hasOwnProperty)) {
      if (ageGroup === AgeGroup.AgeGroup.ADULT) {
        const intl2 = util.intl;
        format = intl2.format;
        obj = { handleOnSubmitTicketHook: handleOpenRestrictedServerTicket };
        let formatResult1 = format(_modDef3596.OHS3mC, obj);
      } else {
        const intl = util.intl;
        const obj3 = {
          handleOnSubmitTicketHook: handleOpenRestrictedServerTicket,
          handleOnConfirmAgeHook: handleConfirmAgeForRestrictedServer,
        };
        formatResult1 = intl.format(_modDef3596.dA3UoS, obj3);
      }
    }
    formatResult = AgeNoticeExperiment;
  }
  return tmp2;
}
export function useIsAgeRestrictedServerSettingVisible(stateFromStores) {
  const userIsTeen = useUserIsTeen.useUserIsTeen();
  let tmp4 = !userIsTeen;
  if (userIsTeen) {
    let isAgeNoticeEnabledResult = closure_3(stateFromStores);
    if (isAgeNoticeEnabledResult) {
      isAgeNoticeEnabledResult = AgeNoticeExperiment.isAgeNoticeEnabled(hasOwnProperty);
      const tmpResult = AgeNoticeExperiment;
    }
    tmp4 = isAgeNoticeEnabledResult;
  }
  return tmp4;
}
