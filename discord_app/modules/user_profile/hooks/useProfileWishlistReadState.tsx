// discord_app/modules/user_profile/hooks/useProfileWishlistReadState.tsx
import ProfileReadStateSection from "../../../../discord_common/js/shared/shared-constants/ProfileReadStateSection.tsx";
import ProfileReadStateActionCreators from "../ProfileReadStateActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import WishlistStore from "../../wishlists/WishlistStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/hooks/useProfileWishlistReadState.tsx");

export default function useProfileWishlistReadState(ownerId) {
  ownerId = ownerId.ownerId;
  const wishlistId = ownerId.wishlistId;
  let flag = ownerId.isVisible;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores1;
  closure_4 = undefined;
  items = [UserProfileStore];
  const items1 = [ownerId];
  const stateFromStores = ownerId(wishlistId[4]).useStateFromStores(
    items,
    () => {
      let profileReadStateSectionAckedAt = null;
      if (null != ownerId) {
        profileReadStateSectionAckedAt = UserProfileStore.getProfileReadStateSectionAckedAt(
          tmp,
          ProfileReadStateSection.ProfileReadStateSection.WISHLIST,
        );
      }
      return profileReadStateSectionAckedAt;
    },
    items1,
  );
  let obj = ownerId(wishlistId[4]);
  const obj2 = stateFromStores1;
  let tmp = ownerId;
  const tmp2 = wishlistId;
  [tmp6, tmp7] = flag(stateFromStores1.useState(undefined), 2);
  let tmp8 = flag;
  if (!flag) {
    tmp8 = undefined === tmp6;
  }
  if (!tmp8) {
    tmp7(undefined);
  }
  let tmp10 = flag;
  if (flag) {
    tmp10 = null != ownerId;
  }
  if (tmp10) {
    tmp10 = undefined === tmp6;
  }
  if (tmp10) {
    tmp7(stateFromStores);
  }
  const tmp5 = flag(stateFromStores1.useState(undefined), 2);
  const items2 = [closure_4, UserProfileStore];
  const items3 = [ownerId, wishlistId];
  stateFromStores1 = tmp(tmp2[4]).useStateFromStores(
    items2,
    () => {
      let result = null != ownerId;
      if (result) {
        result = ProfileReadStateActionCreators.canAckProfileWishlist(tmp, wishlistId);
      }
      return result;
    },
    items3,
  );
  closure_4 = tmp14;
  const items4 = [flag, undefined !== tmp6, stateFromStores1, ownerId];
  const effect = obj2.useEffect(() => {
    let tmp = flag;
    if (flag) {
      tmp = closure_4;
    }
    if (tmp) {
      tmp = stateFromStores1;
    }
    if (tmp) {
      tmp = null != ownerId;
    }
    if (tmp) {
      ProfileReadStateActionCreators.ackProfileWishlist(ownerId);
    }
  }, items4);
  return tmp6;
}
