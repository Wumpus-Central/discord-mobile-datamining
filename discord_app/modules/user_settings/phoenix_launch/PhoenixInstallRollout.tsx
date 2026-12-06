// discord_app/modules/user_settings/phoenix_launch/PhoenixInstallRollout.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixInstallRollout.tsx");

export function isRolloutForced(rollout) {
  return null != rollout.ownerId && null != rollout.client;
}
export function reevaluatedRollout(version, version2) {
  let tmp = null;
  if (null != version2) {
    tmp = null;
    if (version2 > version.version) {
      const obj = { ownerId: null, client: null, version: version2 };
      tmp = obj;
    }
  }
  return tmp;
}
export function shouldStoreRollout(ownerId, arg1, arg2, hasRolloutOwnerLeft) {
  if (ownerId.ownerId === arg1) {
    let tmp2 = ownerId.client !== arg2;
  } else {
    tmp2 = null == ownerId.ownerId;
    if (!tmp2) {
      tmp2 = hasRolloutOwnerLeft(ownerId.ownerId, arg1);
    }
  }
  return tmp2;
}
