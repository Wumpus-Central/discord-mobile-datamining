// discord_app/modules/collectibles/avatar_decorations/native/AvatarDecorationUtils.tsx
import native from "../../../../design/void/native.tsx";
import AvatarDecorationConstants from "../AvatarDecorationConstants.tsx";
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

let closure_3 = AvatarDecorationConstants.DECORATION_TO_AVATAR_RATIO;
let result = size.fileFinishedImporting("modules/collectibles/avatar_decorations/native/AvatarDecorationUtils.tsx");

export function getDecorationSizeForAvatarSize(NORMAL) {
  if (typeof NORMAL !== "number") {
    let result = native.AVATAR_SIZE_MAP[NORMAL] * closure_3;
  } else {
    result = NORMAL * closure_3;
  }
  return result;
}
export function getDecorationCutoutForAvatarCutout(cutout, arg1) {
  closure_0 = arg1;
  let tmp = cutout;
  if (null != cutout) {
    let obj = { direction: null, radius: null, inset: null, imageType: null, nativeCutouts: null };
    ({ direction: obj.direction, radius: obj.radius, inset } = cutout);
    if (inset == null) {
      inset = 0;
    }
    obj.inset = inset + arg1;
    obj.imageType = native.CutoutType.RECTANGULAR;
    const nativeCutouts = cutout.nativeCutouts;
    let mapped;
    if (nativeCutouts != null) {
      mapped = nativeCutouts.map((item) => {
        const obj = {};
        const merged = Object.assign(item);
        obj.x = item.x + closure_0;
        obj.y = item.y + closure_0;
        return obj;
      });
    }
    obj.nativeCutouts = mapped;
    tmp = obj;
  }
  return tmp;
}
export function openAvatarDecorationActionSheet(currentAvatarDecoration) {
  ({ user, guildId, isTryItOut, analyticsLocations, isUserProfileEditingRefresh } = currentAvatarDecoration);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  ActionSheetActionCreatorsDefault.hideActionSheet();
  if (isUserProfileEditingRefresh) {
    if (!isTryItOut) {
      const obj2 = { user, guildId, analyticsLocations };
      ActionSheetActionCreatorsDefault.openLazy(
        asyncRequireImpl(8893, dependencyMap.paths),
        "Edit Avatar Decoration",
        obj2,
      );
      const tmpResult = ActionSheetActionCreatorsDefault;
    }
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15287, dependencyMap.paths), "Edit Avatar Decoration", {
    user,
    guildId,
    currentAvatarDecoration: currentAvatarDecoration.currentAvatarDecoration,
    isTryItOut,
    analyticsLocations,
  });
  const tmpResult2 = ActionSheetActionCreatorsDefault;
}
