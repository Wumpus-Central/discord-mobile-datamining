// discord_app/modules/conjure/publish/conjureBotPermissions.tsx
import Constants from "../../../Constants.tsx";
import BigFlagUtilsAll from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import permissions from "../../oauth2/permissions.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const Permissions = Constants.Permissions;
let result = size.fileFinishedImporting("modules/conjure/publish/conjureBotPermissions.tsx");

export function approvesConjureProjectPermissions(integrationStatus) {
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.pending_bot_permissions;
  }
  return null != prop;
}
export function conjurePendingBotPermissions(integrationStatus) {
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.pending_bot_permissions;
  }
  let tmp2 = null;
  if (null != prop) {
    tmp2 = null;
    if ("0" !== prop) {
      tmp2 = prop;
    }
  }
  return tmp2;
}
export function conjureBotPermissionsWithin(result, turnedOffBotPermissions) {
  const deserializer = BigFlagUtilsAll;
  const arr = BigFlagUtilsAll;
  const deserializer2 = BigFlagUtilsAll;
  const str = arr.filter(deserializer.deserialize(result), deserializer2.deserialize(turnedOffBotPermissions));
  const deserializeResult = deserializer.deserialize(result);
  let str1 = null;
  if (!obj.equals(str, BigFlagUtilsAll.EMPTY_FLAG)) {
    str1 = str.toString();
  }
  return str1;
}
export function conjureBotPermissionsWithout(removedBotPermissions, pendingBotPermissions) {
  let str = pendingBotPermissions;
  const deserializer = BigFlagUtilsAll;
  const obj = BigFlagUtilsAll;
  const deserializer2 = BigFlagUtilsAll;
  if (pendingBotPermissions == null) {
    str = "0";
  }
  const str2 = obj.remove(deserializer.deserialize(removedBotPermissions), deserializer2.deserialize(str));
  const deserializeResult = deserializer.deserialize(removedBotPermissions);
  let str1 = null;
  if (!tmpResult.equals(str2, BigFlagUtilsAll.EMPTY_FLAG)) {
    str1 = str2.toString();
  }
  return str1;
}
export function conjureBotPermissionEntries(arg0) {
  const deserializer = BigFlagUtilsAll;
  const map = new Map();
  const values = Object.values(Permissions);
  for (const item10023 of values) {
    let obj2 = BigFlagUtilsAll;
    if (obj2.has(deserializeResult, item10023)) {
      let str1 = item10023.toString();
      let obj3 = permissions;
      let result = map.set(str1, obj3.getPermissionName(item10023));
    }
    continue;
  }
  items = [...map];
  return items.map((item) => {
    [tmp, tmp2] = item;
    return { permission, name };
  });
}
export function conjureBotPermissionNames(allowableBotPermissions) {
  const deserializer = BigFlagUtilsAll;
  _require = deserializer.deserialize(allowableBotPermissions);
  const values = Object.values(Permissions);
  const found = values.filter((item) => BigFlagUtilsAll.has(closure_0, item));
  items = [...new Set(found.map(require("permissions").getPermissionName))];
  return items;
}
