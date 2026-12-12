// discord_app/modules/safety_hub/hooks/useSafetyHubClassifications.tsx
import SnowflakeUtilsDefault from "../../../utils/SnowflakeUtils.tsx";
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import SafetyHubActionCreatorsAll from "../SafetyHubActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SafetyHubStore from "../SafetyHubStore.tsx";

const require = globalThis.__r;

require = fn;
const ViolationType = fn(8045).ViolationType;
const size = fn(2);
const result = size.fileFinishedImporting("modules/safety_hub/hooks/useSafetyHubClassifications.tsx");

export function useSafetyHubClassifications() {
  items = [SafetyHubStore];
  const stateFromStoresArray = initialize.useStateFromStoresArray(items, () => classifications.getClassifications());
  return stateFromStoresArray.sort((id, id2) => {
    const extractTimestampResult = SnowflakeUtilsDefault.extractTimestamp(id2.id);
    return extractTimestampResult - SnowflakeUtilsDefault.extractTimestamp(id.id);
  });
}
export function useSafetyHubClassification(stateFromStores) {
  _require = stateFromStores;
  items = [SafetyHubStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    let classification = null;
    if (null != closure_0) {
      classification = SafetyHubStore.getClassification(tmp);
    }
    return classification;
  });
  let obj = require("initialize");
  const tmp = _require;
  const items1 = [SafetyHubStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    let classificationRequestState;
    if (null != closure_0) {
      classificationRequestState = SafetyHubStore.getClassificationRequestState(tmp);
    }
    return classificationRequestState;
  });
  const obj2 = require("initialize");
  const items2 = [SafetyHubStore];
  const stateFromStores2 = require("initialize").useStateFromStores(items2, () => SafetyHubStore.getIsDsaEligible());
  const obj3 = require("initialize");
  const items3 = [SafetyHubStore];
  let stateFromStores3 = require("initialize").useStateFromStores(items3, () => SafetyHubStore.getIsAppealEligible());
  const obj4 = require("initialize");
  if (obj5.isGuildClassification(stateFromStores)) {
    let member_type;
    if (stateFromStores != null) {
      const guild_metadata = stateFromStores.guild_metadata;
      if (guild_metadata != null) {
        member_type = guild_metadata.member_type;
      }
    }
    if (member_type === tmp(8046).MemberType.OWNER) {
      let GUILD_MEMBER = ViolationType.GUILD_OWNER;
    } else {
      GUILD_MEMBER = ViolationType.GUILD_MEMBER;
    }
  } else {
    const items4 = [stateFromStores, stateFromStores, stateFromStores1];
    const effect = noop.useEffect(() => {
      let tmp2 = null != closure_0;
      if (tmp2) {
        tmp2 = undefined === stateFromStores;
      }
      if (tmp2) {
        tmp2 = null == stateFromStores1;
      }
      if (tmp2) {
        const safetyHubDataForClassification = SafetyHubActionCreatorsAll.getSafetyHubDataForClassification(closure_0);
      }
    }, items4);
    const obj6 = {
      classification: stateFromStores,
      classificationRequestState: stateFromStores1,
      isDsaEligible: stateFromStores2,
      isAppealEligible: null,
      violationType: null,
    };
    if (stateFromStores3) {
      stateFromStores3 = null != stateFromStores;
    }
    if (stateFromStores3) {
      stateFromStores3 = null == stateFromStores.appeal_status;
    }
    obj6.isAppealEligible = stateFromStores3;
    obj6.violationType = ViolationType.USER;
    return obj6;
  }
  obj5 = require("SafetyHubUtils");
}
export function useActiveSafetyHubClassifications() {
  items = [SafetyHubStore];
  const stateFromStoresArray = initialize.useStateFromStoresArray(items, () => classifications.getClassifications());
  const sorted = stateFromStoresArray.sort((id, id2) => {
    const extractTimestampResult = SnowflakeUtilsDefault.extractTimestamp(id2.id);
    return extractTimestampResult - SnowflakeUtilsDefault.extractTimestamp(id.id);
  });
  let date = new Date();
  return sorted.filter((max_expiration_time) => {
    date = new Date(max_expiration_time.max_expiration_time);
    return date > date;
  });
}
export function useExpiredSafetyHubClassifications() {
  items = [SafetyHubStore];
  const stateFromStoresArray = initialize.useStateFromStoresArray(items, () => classifications.getClassifications());
  const sorted = stateFromStoresArray.sort((id, id2) => {
    const extractTimestampResult = SnowflakeUtilsDefault.extractTimestamp(id2.id);
    return extractTimestampResult - SnowflakeUtilsDefault.extractTimestamp(id.id);
  });
  let date = new Date();
  return sorted.filter((max_expiration_time) => {
    date = new Date(max_expiration_time.max_expiration_time);
    return date <= date;
  });
}
export function useSafetyHubAppealSignal() {
  items = [SafetyHubStore];
  return initialize.useStateFromStores(items, () => appealSignal.getAppealSignal());
}
