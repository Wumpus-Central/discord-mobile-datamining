// discord_app/modules/badges/native/useBadgeDirectoryNuxCoachmarkVariant.tsx
import useBadgeDirectoryNuxPopoverVariant from "../useBadgeDirectoryNuxPopoverVariant.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let closure_4 = { variantProps: null, isPending: false };
let closure_5 = { variantProps: null, isPending: true };
const size = fn(2);
const result = size.fileFinishedImporting("modules/badges/native/useBadgeDirectoryNuxCoachmarkVariant.tsx");

export function useBadgeDirectoryNuxCoachmarkVariant(enabled) {
  enabled = enabled.enabled;
  ({ userId, fetchCatalog } = enabled);
  let tmp = null;
  if (enabled) {
    tmp = userId;
  }
  const badgeDirectoryNuxPopoverState = useBadgeDirectoryNuxPopoverVariant.useBadgeDirectoryNuxPopoverState({
    currentUserId: tmp,
    fetchCatalog,
  });
  ({ variantProps, isPending } = badgeDirectoryNuxPopoverState);
  [tmp4, tmp5] = noop.useState(null);
  if (enabled) {
    if (null != tmp4) {
      return tmp4;
    } else if (isPending) {
      return closure_5;
    } else {
      const obj2 = { variantProps, isPending: false };
      tmp5(obj2);
      return obj2;
    }
  } else {
    if (null != tmp4) {
      tmp5(null);
    }
    return closure_4;
  }
  const tmp3 = _slicedToArray(noop.useState(null), 2);
}
