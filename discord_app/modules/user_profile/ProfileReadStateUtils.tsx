// discord_app/modules/user_profile/ProfileReadStateUtils.tsx
import SnowflakeUtilsDefault from "../../utils/SnowflakeUtils.tsx";
import ProfileReadStateSection from "../../../discord_common/js/shared/shared-constants/ProfileReadStateSection.tsx";
import size from "../../../_runtime/metro/00002__.js";

function parseTimestamp(arg0) {
  if (null == arg0) {
    return null;
  } else {
    const _Date = Date;
    const parsed = Date.parse(arg0);
    const _Number = Number;
    let tmp3 = null;
    if (!Number.isNaN(parsed)) {
      tmp3 = parsed;
    }
    return tmp3;
  }
}
const result = size.fileFinishedImporting("modules/user_profile/ProfileReadStateUtils.tsx");

export function parseProfileReadState(body) {
  if (null != body) {
    const obj = {};
    const _Object = Object;
    const values = Object.values(ProfileReadStateSection.ProfileReadStateSection);
    const iter = values[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp11 = body.sections[nextResult];
      let acked_at;
      let tmp9 = nextResult;
      if (tmp11 != null) {
        acked_at = tmp11.acked_at;
      }
      let tmp10Result = parseTimestamp(acked_at);
      if (null != tmp10Result) {
        obj[tmp9] = tmp14;
      }
      continue;
    }
    return obj;
  }
}
export function getWishlistUpdatedAtTimestamp(updated_at) {
  updated_at = undefined;
  if (updated_at != null) {
    updated_at = updated_at.updated_at;
  }
  let tmp2 = null;
  if (null != updated_at) {
    const _Date = Date;
    const parsed = Date.parse(updated_at);
    const _Number = Number;
    let tmp5 = null;
    if (!Number.isNaN(parsed)) {
      tmp5 = parsed;
    }
    tmp2 = tmp5;
  }
  return tmp2;
}
export function isWishlistItemNew(addedAt, profileReadStateSectionAckedAt) {
  let tmp = null;
  if (null != addedAt) {
    const _Date = Date;
    const parsed = Date.parse(addedAt);
    const _Number = Number;
    let tmp4 = null;
    if (!Number.isNaN(parsed)) {
      tmp4 = parsed;
    }
    tmp = tmp4;
  }
  return null != tmp && null != profileReadStateSectionAckedAt && tmp > profileReadStateSectionAckedAt;
}
export function hasWishlistBeenUpdatedSinceAcked(wishlistSettings, profileReadStateSectionAckedAt) {
  if (null == profileReadStateSectionAckedAt) {
    return false;
  } else {
    let updated_at;
    if (wishlistSettings != null) {
      updated_at = wishlistSettings.updated_at;
    }
    let tmp3 = null;
    if (null != updated_at) {
      const _Date = Date;
      const parsed = Date.parse(updated_at);
      const _Number = Number;
      let tmp6 = null;
      if (!Number.isNaN(parsed)) {
        tmp6 = parsed;
      }
      tmp3 = tmp6;
    }
    return null != tmp3 && tmp3 > profileReadStateSectionAckedAt;
  }
}
export function mergeProfileReadState(profileReadState, ackedAt) {
  let tmp = ackedAt;
  if (null != profileReadState) {
    if (null != tmp) {
      const obj = {};
      const merged = Object.assign(profileReadState);
      const _Object = Object;
      const values = Object.values(ProfileReadStateSection.ProfileReadStateSection);
      for (const item10007 of values) {
        let tmp4 = tmp[item10007];
        let tmp5 = tmp4;
        let tmp6 = null != tmp4;
        if (tmp6) {
          let num = obj[item10007];
          if (num == null) {
            num = 0;
          }
          tmp6 = tmp5 > num;
        }
        if (tmp6) {
          obj[item10007] = tmp5;
        }
        continue;
      }
      return obj;
    }
  }
  if (tmp == null) {
    tmp = profileReadState;
  }
  return tmp;
}
export function shouldAckWishlist(wishlistSettings, profileReadState) {
  if (null == profileReadState) {
    return false;
  } else {
    const tmp11 = profileReadState[ProfileReadStateSection.ProfileReadStateSection.WISHLIST];
    let tmp8 = null == tmp11;
    if (!tmp8) {
      let flag = false;
      if (null != tmp11) {
        let updated_at;
        if (wishlistSettings != null) {
          updated_at = wishlistSettings.updated_at;
        }
        let tmp3 = null;
        if (null != updated_at) {
          const _Date = Date;
          const parsed = Date.parse(updated_at);
          const _Number = Number;
          let tmp6 = null;
          if (!Number.isNaN(parsed)) {
            tmp6 = parsed;
          }
          tmp3 = tmp6;
        }
        flag = null != tmp3 && tmp3 > tmp11;
        const tmp7 = null != tmp3 && tmp3 > tmp11;
      }
      tmp8 = flag;
    }
    return tmp8;
  }
}
export function parseWidgetUpdatedAt(widgets) {
  if (null != widgets) {
    const obj = {};
    const iter = widgets[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp5 = nextResult;
      let tmp7 = parseTimestamp(nextResult.updated_at);
      if (null != tmp7) {
        obj[tmp5.id] = tmp8;
      }
      continue;
    }
    return obj;
  }
}
export function getNewWidgets(widgets, profileReadStateSectionAckedAt) {
  closure_0 = profileReadStateSectionAckedAt;
  if (null != widgets) {
    if (null != profileReadStateSectionAckedAt) {
      const found = widgets.filter((id) => {
        id = id.id;
        let tmp = null != id;
        if (tmp) {
          tmp = SnowflakeUtilsDefault.extractTimestamp(id) > closure_0;
        }
        return tmp;
      });
    }
    return [];
  }
}
export function shouldAckWidgets(widgets, widgetUpdatedAt, profileReadState) {
  let tmp;
  if (profileReadState != null) {
    tmp = profileReadState[ProfileReadStateSection.ProfileReadStateSection.WIDGETS];
  }
  let someResult = null != tmp && null != widgets;
  if (someResult) {
    someResult = 0 !== widgets.length;
  }
  if (someResult) {
    closure_1 = tmp;
    someResult = widgets.some((id) => {
      id = id.id;
      let tmp = null;
      if (null != id) {
        let tmp2;
        if (widgetUpdatedAt != null) {
          tmp2 = widgetUpdatedAt[id];
        }
        tmp = tmp2;
      }
      let tmp3 = null != tmp;
      if (tmp3) {
        tmp3 = tmp > closure_1;
      }
      return tmp3;
    });
  }
  return someResult;
}
