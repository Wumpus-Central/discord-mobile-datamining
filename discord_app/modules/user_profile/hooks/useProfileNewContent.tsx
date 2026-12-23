// discord_app/modules/user_profile/hooks/useProfileNewContent.tsx
import ProfileReadStateUtils from "../ProfileReadStateUtils.tsx";
import ProfileReadStateSection from "../../../../discord_common/js/shared/shared-constants/ProfileReadStateSection.tsx";
import WishlistStore from "../../wishlists/WishlistStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_6 = {
  hasNewWishlistItems: false,
  newWishlistItemCount: 0,
  hasNewWidgets: false,
  shouldLogWidgetExposure: false,
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/hooks/useProfileNewContent.tsx");

export default function useProfileNewContent(id) {
  _require = id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const isItemShown = obj.isItemShown;
  let profileWidgetReadStateConfigPeek;
  profileWidgetReadStateConfigPeek = require("ProfileWidgetReadStateExperiment").useProfileWidgetReadStateConfigPeek();
  const tmp2 = isItemShown(profileWidgetReadStateConfigPeek[4])(id);
  let wishlist = tmp2;
  const obj2 = require("ProfileWidgetReadStateExperiment");
  items = [UserProfileStore, UserStore];
  let items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (id.id === id) {
        return null;
      } else {
        const firstWishlistId = UserProfileStore.getFirstWishlistId(tmp.id);
        if (null == firstWishlistId) {
          return null;
        } else {
          const wishlistSettings = UserProfileStore.getWishlistSettings(tmp.id, firstWishlistId);
          profileReadStateSectionAckedAt = UserProfileStore.getProfileReadStateSectionAckedAt(
            tmp.id,
            ProfileReadStateSection.ProfileReadStateSection.WISHLIST,
          );
          let tmp8 = null;
          if (obj.hasWishlistBeenUpdatedSinceAcked(wishlistSettings, profileReadStateSectionAckedAt)) {
            tmp8 = firstWishlistId;
          }
          return tmp8;
        }
      }
    },
    items1,
  );
  const obj3 = require("initialize");
  const fetchWishlist = require("useWishlistHooks").useFetchWishlist({ wishlistId: stateFromStores, userId: id.id });
  const obj4 = require("useWishlistHooks");
  const obj5 = { wishlistId: stateFromStores, userId: id.id };
  const items2 = [UserProfileStore, UserStore, wishlist];
  const items3 = [id, profileWidgetReadStateConfigPeek, tmp2, isItemShown];
  return require("initialize").useStateFromStoresObject(
    items2,
    () => {
      currentUser = currentUser.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (profileReadStateSectionAckedAt.id === id) {
        return closure_1_6;
      } else {
        profileReadStateSectionAckedAt = profileReadStateSectionAckedAt.getProfileReadStateSectionAckedAt(
          tmp.id,
          id(profileWidgetReadStateConfigPeek[6]).ProfileReadStateSection.WISHLIST,
        );
        if (null == profileReadStateSectionAckedAt) {
          let num = 0;
          if (null != profileWidgetReadStateConfigPeek) {
            const widgets = obj3.getWidgets(tmp.id);
            num = tmp12(profileWidgetReadStateConfigPeek[7]).getNewWidgets(
              widgets,
              obj3.getProfileReadStateSectionAckedAt(
                tmp.id,
                tmp12(profileWidgetReadStateConfigPeek[6]).ProfileReadStateSection.WIDGETS,
              ),
            ).length;
            const tmp12Result = tmp12(profileWidgetReadStateConfigPeek[7]);
          }
          let obj = {
            hasNewWishlistItems: 0 > 0,
            newWishlistItemCount: 0,
            hasNewWidgets: null,
            shouldLogWidgetExposure: null,
          };
          let enabled;
          if (profileWidgetReadStateConfigPeek != null) {
            enabled = profileWidgetReadStateConfigPeek.enabled;
          }
          obj.hasNewWidgets = true === enabled && num > 0;
          obj.shouldLogWidgetExposure = num > 0;
          return obj;
        } else {
          let firstWishlistId = null;
          if (wishlist) {
            firstWishlistId = obj3.getFirstWishlistId(tmp.id);
          }
          if (null != firstWishlistId) {
            wishlist = wishlist.getWishlist(firstWishlistId);
            items = undefined;
            if (wishlist != null) {
              items = wishlist.items;
            }
            if (items == null) {
              items = [];
            }
            let items1 = items;
          } else {
            items1 = [];
          }
          items1.filter((addedAt) => {
            let flag;
            if (isItemShown != null) {
              flag = isItemShown(addedAt);
            }
            if (flag == null) {
              flag = true;
            }
            if (flag) {
              flag = ProfileReadStateUtils.isWishlistItemNew(addedAt.addedAt, profileReadStateSectionAckedAt);
            }
            return flag;
          }).length;
        }
      }
    },
    items3,
  );
}
