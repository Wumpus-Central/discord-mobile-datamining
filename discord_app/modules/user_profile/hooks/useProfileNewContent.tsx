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
  shouldLogExposure: false,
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
  let profileReadStateConfigPeek;
  profileReadStateConfigPeek = require("ProfileReadStateExperiment").useProfileReadStateConfigPeek();
  const obj2 = require("ProfileReadStateExperiment");
  const profileWidgetReadStateConfigPeek =
    require("ProfileWidgetReadStateExperiment").useProfileWidgetReadStateConfigPeek();
  const tmp3 = isItemShown(profileReadStateConfigPeek[5])(id);
  let currentUser = tmp3;
  const obj3 = require("ProfileWidgetReadStateExperiment");
  items = [UserProfileStore, currentUser];
  let items1 = [id, profileReadStateConfigPeek];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      if (null != profileReadStateConfigPeek) {
        currentUser = UserStore.getCurrentUser();
        id = undefined;
        if (currentUser != null) {
          id = currentUser.id;
        }
        if (id.id !== id) {
          const firstWishlistId = UserProfileStore.getFirstWishlistId(tmp7.id);
          if (null == firstWishlistId) {
            return null;
          } else {
            const wishlistSettings = UserProfileStore.getWishlistSettings(tmp7.id, firstWishlistId);
            profileReadStateSectionAckedAt = UserProfileStore.getProfileReadStateSectionAckedAt(
              tmp7.id,
              ProfileReadStateSection.ProfileReadStateSection.WISHLIST,
            );
            let tmp6 = null;
            if (obj.hasWishlistBeenUpdatedSinceAcked(wishlistSettings, profileReadStateSectionAckedAt)) {
              tmp6 = firstWishlistId;
            }
            return tmp6;
          }
        }
      }
      return null;
    },
    items1,
  );
  const obj4 = require("initialize");
  const fetchWishlist = require("useWishlistHooks").useFetchWishlist({ wishlistId: stateFromStores, userId: id.id });
  const obj5 = require("useWishlistHooks");
  const obj6 = { wishlistId: stateFromStores, userId: id.id };
  const items2 = [UserProfileStore, currentUser, profileWidgetReadStateConfigPeek];
  const items3 = [id, profileReadStateConfigPeek, profileWidgetReadStateConfigPeek, tmp3, isItemShown];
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
          id(profileReadStateConfigPeek[7]).ProfileReadStateSection.WISHLIST,
        );
        let num = 0;
        if (null != profileReadStateConfigPeek) {
          num = 0;
          if (null != profileReadStateSectionAckedAt) {
            let firstWishlistId = null;
            if (currentUser) {
              firstWishlistId = obj3.getFirstWishlistId(tmp.id);
            }
            if (null != firstWishlistId) {
              const wishlist = profileWidgetReadStateConfigPeek.getWishlist(firstWishlistId);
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
        let num2 = 0;
        if (null != profileWidgetReadStateConfigPeek) {
          const widgets = obj3.getWidgets(tmp.id);
          num2 = tmp14(profileReadStateConfigPeek[8]).getNewWidgets(
            widgets,
            obj3.getProfileReadStateSectionAckedAt(
              tmp.id,
              tmp14(profileReadStateConfigPeek[7]).ProfileReadStateSection.WIDGETS,
            ),
          ).length;
          const tmp14Result = tmp14(profileReadStateConfigPeek[8]);
        }
        let enabled;
        if (profileReadStateConfigPeek != null) {
          enabled = profileReadStateConfigPeek.enabled;
        }
        let obj = {
          hasNewWishlistItems: true === enabled && num > 0,
          newWishlistItemCount: num,
          shouldLogExposure: num > 0,
          hasNewWidgets: null,
          shouldLogWidgetExposure: null,
        };
        let enabled1;
        if (profileWidgetReadStateConfigPeek != null) {
          enabled1 = profileWidgetReadStateConfigPeek.enabled;
        }
        obj.hasNewWidgets = true === enabled1 && num2 > 0;
        obj.shouldLogWidgetExposure = num2 > 0;
        return obj;
      }
    },
    items3,
  );
}
