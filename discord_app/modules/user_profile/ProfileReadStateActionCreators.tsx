// discord_app/modules/user_profile/ProfileReadStateActionCreators.tsx
import LoggerDefault from "../debug/Logger.tsx";
import ProfileReadStateUtils from "ProfileReadStateUtils.tsx";
import ProfileReadStateSection from "../../../discord_common/js/shared/shared-constants/ProfileReadStateSection.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import WishlistStore from "../wishlists/WishlistStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import UserProfileStore from "UserProfileStore.tsx";

const require = globalThis.__r;

require = fn;
function canTrackProfile(arg0, arg1) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (arg0 === id) {
    return tmp3;
  } else {
    let obj = require;
    let profileReadStateConfigPeek = dependencyMap;
    if (ProfileReadStateSection.ProfileReadStateSection.WISHLIST === arg1) {
      obj = obj(16027);
      profileReadStateConfigPeek = obj.getProfileReadStateConfigPeek();
      let tmp6 = null != profileReadStateConfigPeek;
    } else if (obj(7932).ProfileReadStateSection.WIDGETS === arg1) {
      tmp6 = null != obj(16057).getProfileWidgetReadStateConfigPeek();
      const objResult = obj(16057);
    }
  }
}
function ackProfileSection() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _ackProfileSection(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp5;
          closure_131_0 = undefined;
          currentUser = currentUser.getCurrentUser();
          let id;
          if (currentUser != null) {
            id = currentUser.id;
          }
          if (null != id) {
            if (canTrackProfile(closure_0, closure_1)) {
              const _HermesInternal = HermesInternal;
              const combined = "" + id + ":" + closure_0 + ":" + closure_1;
              closure_131_0 = combined;
              value = map.get(combined);
              if (null != value) {
                c8 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else if (dependencyMap()) {
                const tmp34 = (function sendAck() {
                  const self = this;
                  const apply = closure_1_12.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })(closure_0, id, closure_1);
                const result = map.set(combined, tmp34);
                c6 = 1;
                c7 = 2;
                c8 = 1;
                const obj5 = { value: tmp34, done: false };
                return obj5;
              }
            }
          }
          c8 = 3;
        }
      } else if (1 === tmp8) {
        c6 = 0;
        closure_132_8.delete(closure_131_0);
        throw closure_5;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c6 = 0;
        closure_132_8.delete(closure_131_0);
      }
      c6 = 0;
      closure_132_8.delete(closure_131_0);
      c8 = 3;
      const obj = { value, done: true };
      return obj;
    } catch (tmp37) {
      closure_5 = tmp37;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp37;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_12 = async function _sendAck(arg0) {
  closure_5 = tmp3;
  closure_132_0 = closure_0;
  closure_132_1 = closure_1;
  closure_132_2 = closure_2;
  const HTTP = require("HTTPUtils").HTTP;
  const request = { url: null, body: null, rejectWithError: true };
  const ProfileReadStateEndpoints = require("ProfileReadStateEndpoints").ProfileReadStateEndpoints;
  request.url = ProfileReadStateEndpoints.PROFILE_READ_STATE(closure_0);
  const obj4 = { sections: null };
  items = [closure_2];
  obj4.sections = items;
  request.body = obj4;
  await HTTP.put(request);
  if (1 === tmp7) {
    c7 = 0;
    closure_132_4 = closure_6;
    const _HermesInternal = HermesInternal;
    closure_133_7.warn("Failed to ack profile " + closure_132_2, closure_132_4);
    c9 = 3;
  } else if (2 === tmp7) {
    if (arg0 === 1) {
      c9 = 3;
      throw value;
    } else if (arg0 === 2) {
      c7 = 0;
      c9 = 3;
      return { value, done: true };
    } else {
      closure_132_3 = value;
      const currentUser = closure_133_5.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (id !== closure_132_1) {
        c7 = 0;
        c9 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } else {
        const obj8 = { type: "PROFILE_READ_STATE_ACK", ownerId: closure_132_0, ackedAt: null };
        const result = closure_133_0(closure_133_2[8]).parseProfileReadState(closure_132_3.body);
        let ackedAt = result;
        if (result == null) {
          ackedAt = {};
        }
        obj8.ackedAt = ackedAt;
        c8 = 3;
        c9 = 1;
        closure_133_1(closure_133_2[11]);
        return { value: closure_133_1(closure_133_2[11]).dispatch(obj8), done: false };
      }
    }
  } else if (arg0 === 1) {
    c9 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c7 = 0;
  }
  return value;
};
let closure_7 = new LoggerDefault("ProfileReadStateActionCreators");
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/ProfileReadStateActionCreators.tsx");

export function canAckProfileWishlist(id, wishlistId) {
  if (null != wishlistId) {
    if (null != WishlistStore.getWishlist(wishlistId)) {
      if (!WishlistStore.isFetching(wishlistId)) {
        if (null == WishlistStore.getError(wishlistId)) {
          const wishlistSettings = UserProfileStore.getWishlistSettings(id, wishlistId);
          let updated_at;
          if (wishlistSettings != null) {
            updated_at = wishlistSettings.updated_at;
          }
          let shouldAckWishlistResult = null == updated_at || WishlistStore.getUpdatedAt(wishlistId) === updated_at;
          if (shouldAckWishlistResult) {
            shouldAckWishlistResult = ProfileReadStateUtils.shouldAckWishlist(
              wishlistSettings,
              UserProfileStore.getProfileReadState(id),
            );
          }
          return shouldAckWishlistResult;
        }
      }
    }
  }
  return false;
}
export function ackProfileWishlist(ownerId) {
  _require = ownerId;
  return ackProfileSection(ownerId, require("ProfileReadStateSection").ProfileReadStateSection.WISHLIST, () => {
    const firstWishlistId = UserProfileStore.getFirstWishlistId(closure_0);
    let flag = false;
    if (null != firstWishlistId) {
      flag = false;
      if (null != WishlistStore.getWishlist(firstWishlistId)) {
        flag = false;
        if (!WishlistStore.isFetching(firstWishlistId)) {
          flag = false;
          if (null == WishlistStore.getError(firstWishlistId)) {
            const wishlistSettings = UserProfileStore.getWishlistSettings(closure_0, firstWishlistId);
            let updated_at;
            if (wishlistSettings != null) {
              updated_at = wishlistSettings.updated_at;
            }
            let shouldAckWishlistResult =
              null == updated_at || WishlistStore.getUpdatedAt(firstWishlistId) === updated_at;
            if (shouldAckWishlistResult) {
              shouldAckWishlistResult = ProfileReadStateUtils.shouldAckWishlist(
                wishlistSettings,
                UserProfileStore.getProfileReadState(closure_0),
              );
            }
            flag = shouldAckWishlistResult;
          }
        }
      }
    }
    return flag;
  });
}
export function ackProfileWidgets(ownerId) {
  _require = ownerId;
  return ackProfileSection(ownerId, require("ProfileReadStateSection").ProfileReadStateSection.WIDGETS, () => {
    const userProfile = UserProfileStore.getUserProfile(closure_0);
    let fetchError;
    if (userProfile != null) {
      fetchError = userProfile.fetchError;
    }
    let shouldAckWidgetsResult = null == fetchError;
    if (shouldAckWidgetsResult) {
      const widgets = UserProfileStore.getWidgets(closure_0);
      const widgetUpdatedAt = UserProfileStore.getWidgetUpdatedAt(closure_0);
      shouldAckWidgetsResult = ProfileReadStateUtils.shouldAckWidgets(
        widgets,
        widgetUpdatedAt,
        UserProfileStore.getProfileReadState(closure_0),
      );
    }
    return shouldAckWidgetsResult;
  });
}
