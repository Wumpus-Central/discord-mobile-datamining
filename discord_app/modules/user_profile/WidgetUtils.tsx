// discord_app/modules/user_profile/WidgetUtils.tsx
import applyDefault from "../../../_runtime/00012_apply.js";
import util from "../../intl/index.native.tsx";
import GameWidgetLimits from "../../../discord_common/js/shared/shared-constants/GameWidgetLimits.tsx";
import utils from "../content_classification/utils.tsx";
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes.tsx";
import UserProfileClipsGalleryWidgetTypes from "UserProfileClipsGalleryWidgetTypes.tsx";
import useGame2 from "../games/hooks/useGame.tsx";
import WidgetGameTag from "../../../discord_common/js/shared/shared-constants/WidgetGameTag.tsx";
import UserWidgetLimits from "../../../discord_common/js/shared/shared-constants/UserWidgetLimits.tsx";
import WidgetActionCreatorsDefault from "WidgetActionCreators.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import UserStore from "../../stores/UserStore.tsx";
import UserProfileStore from "UserProfileStore.tsx";
import WidgetStore from "WidgetStore.tsx";

require = fn;
function getCurrentWidgets() {
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  return widgets;
}
function findGameWidget(widgetType) {
  closure_0 = widgetType;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  const found = widgets.filter(UserProfileGameWidgetTypes.isGameWidget);
  let found1 = found.find((type) => type.type === closure_0);
  if (found1 == null) {
    found1 = null;
  }
  return found1;
}
function replaceWidgetInList(clipsGalleryWidget) {
  let uniqueKey = clipsGalleryWidget;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  const findIndexResult = widgets.findIndex((getUniqueKey) => {
    uniqueKey = getUniqueKey.getUniqueKey();
    return uniqueKey === uniqueKey.getUniqueKey();
  });
  if (-1 === findIndexResult) {
    items = [clipsGalleryWidget];
    HermesBuiltin.arraySpread(tmp8, 1);
    return items;
  } else {
    const items1 = [];
    HermesBuiltin.arraySpread(tmp8, 0);
    items1[findIndexResult] = clipsGalleryWidget;
    return items1;
  }
}
function isWidgetLimitReached() {
  if (found !== undefined) {
    return found.length >= UserWidgetLimits.USER_WIDGETS_MAX_LENGTH;
  } else if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
}
function reorderMovableWidgets(isBoardWidget, dragIndex, dropIndex) {
  const obj = getCurrentWidgets();
  const flatMapResult = obj.flatMap((item, index) => {
    if (isBoardWidget(item)) {
      items = [index];
      let items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  });
  if (dragIndex !== dropIndex) {
    if (dragIndex >= 0) {
      if (dragIndex < flatMapResult.length) {
        if (dropIndex >= 0) {
          if (dropIndex < flatMapResult.length) {
            const mapped = flatMapResult.map((item) => obj[item]);
            mapped.splice(dropIndex, 0, _slicedToArray(mapped.splice(dragIndex, 1), 1)[0]);
            items = [];
            HermesBuiltin.arraySpread(obj, 0);
            const entries = flatMapResult.entries();
            const tmp16 = entries[Symbol.iterator]();
            while (tmp16 !== undefined) {
              let tmp5 = _slicedToArray(tmp2, 2);
              items[tmp5[1]] = mapped[tmp5[0]];
              continue;
            }
            WidgetActionCreatorsDefault.setPendingWidgets(items);
          }
        }
      }
    }
  }
}
const WIDGET_TITLES_BY_TYPE = fn(7753).WIDGET_TITLES_BY_TYPE;
let closure_8 = fn(14705).USER_WIDGET_CLIPS_GALLERY_MAX_LENGTH;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/WidgetUtils.tsx");

export function getWidgetTitle(widget) {
  return WIDGET_TITLES_BY_TYPE[widget.type](widget);
}
export function getGameWidgetSubtitle(games, showEditingControls) {
  if (showEditingControls.showEditingControls) {
    if (games.games.length > 0) {
      if (1 === GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[games.type]) {
        const intl2 = util.intl;
        let stringResult = intl2.string(util.t.wiXdEa);
      } else {
        const intl = util.intl;
        const obj = { numGames: GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[games.type] };
        stringResult = intl.format(util.t["zR1+0/"], obj);
      }
      return stringResult;
    }
  }
}
export function getUniqueWidgetGames(widget) {
  return applyDefault.uniqBy(widget.games, "gameId");
}
export function widgetMaxGames(type) {
  let num = 0;
  if (type in GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE) {
    num = GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[type];
  }
  return num;
}
export function getRandomElement(arg0) {
  return arg0[Math.floor(Math, Math.random(Math) * arg0.length)];
}
export function getRandomElements(arg0, arg1) {
  items = [...arg0];
  const sorted = items.sort(() => 0.5 - Math.random());
  return sorted.slice(0, arg1);
}
export function getSavedWidgets() {
  const currentUser = UserStore.getCurrentUser();
  let userProfile = null;
  if (null != currentUser) {
    userProfile = UserProfileStore.getUserProfile(currentUser.id);
  }
  let widgets;
  if (userProfile != null) {
    widgets = userProfile.widgets;
  }
  if (widgets == null) {
    widgets = [];
  }
  return widgets;
}
export { replaceWidgetInList };
export { isWidgetLimitReached };
export function isNewGameWidgetBlockedByLimit(widgetType) {
  let tmp = null == findGameWidget(widgetType);
  if (tmp) {
    tmp = isWidgetLimitReached();
  }
  return tmp;
}
export function addWidgetToPending(applicationWidget) {
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let flag =
    null ==
    widgets.find((getUniqueKey) => {
      const uniqueKey = getUniqueKey.getUniqueKey();
      return uniqueKey === applicationWidget.getUniqueKey();
    });
  if (flag) {
    flag = !isWidgetLimitReached(widgets);
  }
  if (flag) {
    items = [applicationWidget];
    HermesBuiltin.arraySpread(widgets, 1);
    WidgetActionCreatorsDefault.setPendingWidgets(items);
    flag = true;
  }
  return flag;
}
export function removeWidgetFromPending(profileEditAnalyticsOptions) {
  let uniqueKey = profileEditAnalyticsOptions;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  const found = widgets.filter((getUniqueKey) => {
    uniqueKey = getUniqueKey.getUniqueKey();
    return uniqueKey !== uniqueKey.getUniqueKey();
  });
  WidgetActionCreatorsDefault.setPendingWidgets(found);
}
export function addUploadingClipToClipsGalleryWidget(arg0) {
  const localClipId = arg0;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  let clips;
  if (found != null) {
    clips = found.clips;
  }
  if (clips == null) {
    clips = [];
  }
  if (clips.length >= closure_8) {
    return false;
  } else if (
    clips.some((status) => {
      let tmp = "uploading" === status.status;
      if (tmp) {
        tmp = status.localClipId === localClipId.localClipId;
      }
      return tmp;
    })
  ) {
    return false;
  } else {
    let id;
    if (found != null) {
      id = found.id;
    }
    const obj2 = { id, clips: null };
    items = [];
    items[HermesBuiltin.arraySpread(clips, 0)] = arg0;
    obj2.clips = items;
    const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj2);
    WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
    return true;
  }
}
export function hasUploadingClipInClipsGalleryWidget(arg0) {
  closure_0 = arg0;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  let flag;
  if (found != null) {
    const clips = found.clips;
    flag = clips.some((id) => {
      let tmp = id.id === closure_0;
      if (tmp) {
        tmp = "uploading" === id.status;
      }
      return tmp;
    });
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function updateUnsavedClipThumbnailInClipsGalleryWidget(arg0, thumbnail) {
  closure_0 = arg0;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  let found1;
  if (found != null) {
    const clips1 = found.clips;
    found1 = clips1.find((id) => id.id === closure_0);
  }
  if (null != found) {
    if (null != found1) {
      if ("saved" !== found1.status) {
        const obj4 = { id: null, clips: null };
        ({ id: obj2.id, clips } = found);
        obj4.clips = clips.map((item) => {
          let tmp = item;
          if (item === found1) {
            const obj = {};
            const merged = Object.assign(found1);
            obj.thumbnail = thumbnail;
            tmp = obj;
          }
          return tmp;
        });
        const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj4);
        WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
      }
    }
  }
}
export function commitUploadedClipInClipsGalleryWidget(arg0, uploadFilename) {
  closure_0 = arg0;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  let found1;
  if (found != null) {
    const clips1 = found.clips;
    found1 = clips1.find((id) => id.id === closure_0);
  }
  if (null != found) {
    let status;
    if (found1 != null) {
      status = found1.status;
    }
    if ("uploading" === status) {
      const obj4 = { id: null, clips: null };
      ({ id: obj2.id, clips } = found);
      obj4.clips = clips.map((item) => {
        let tmp = item;
        if (item === found1) {
          const obj = {};
          const merged = Object.assign(found1);
          obj.status = "pending";
          obj.uploadFilename = uploadFilename;
          tmp = obj;
        }
        return tmp;
      });
      const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj4);
      WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
      return true;
    }
  }
  return false;
}
export function updateClipTitleInClipsGalleryWidget(arg0, str) {
  closure_0 = arg0;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    closure_1 = str.trim();
    const obj4 = { id: null, clips: null };
    ({ id: obj2.id, clips } = found);
    obj4.clips = clips.map((id) => {
      let tmp = id;
      if (id.id === closure_0) {
        const obj = {};
        const merged = Object.assign(id);
        let tmp5;
        if ("" !== closure_1) {
          tmp5 = closure_1;
        }
        obj.title = tmp5;
        tmp = obj;
      }
      return tmp;
    });
    const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj4);
    WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
  }
}
export function reorderClipsInClipsGalleryWidget(arg0, arg1) {
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    if (arg0 !== arg1) {
      items = [];
      HermesBuiltin.arraySpread(found.clips, 0);
      if (arg0 >= 0) {
        if (arg0 < items.length) {
          if (arg1 >= 0) {
            if (arg1 < items.length) {
              items.splice(arg1, 0, _slicedToArray(items.splice(arg0, 1), 1)[0]);
              const obj2 = { id: found.id, clips: items };
              const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj2);
              WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
            }
          }
        }
      }
    }
  }
}
export function updateClipTagsInClipsGalleryWidget(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  if (arg1.length <= GameWidgetLimits.USER_WIDGET_GAME_TAGS_MAX_LENGTH) {
    if (WidgetStore.hasPendingChanges()) {
      let pendingWidgets = WidgetStore.getPendingWidgets();
      if (pendingWidgets == null) {
        pendingWidgets = [];
      }
      let widgets = pendingWidgets;
    } else {
      const currentUser = UserStore.getCurrentUser();
      let userProfile = null;
      if (null != currentUser) {
        userProfile = UserProfileStore.getUserProfile(currentUser.id);
      }
      widgets = undefined;
      if (userProfile != null) {
        widgets = userProfile.widgets;
      }
      if (widgets == null) {
        widgets = [];
      }
    }
    let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
    if (found == null) {
      found = null;
    }
    if (null != found) {
      const obj = { id: null, clips: null };
      ({ id: obj.id, clips } = found);
      obj.clips = clips.map((id) => {
        let tmp = id;
        if (id.id === closure_0) {
          const obj = {};
          const merged = Object.assign(id);
          let tmp5;
          if (found2.length > 0) {
            tmp5 = found2;
          }
          obj.tags = tmp5;
          tmp = obj;
        }
        return tmp;
      });
      const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj);
      WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
    }
  }
}
export function removeTagFromClip(arg0, arg1) {
  closure_0 = arg0;
  let found2 = arg1;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    const clips1 = found.clips;
    const found1 = clips1.find((id) => id.id === closure_0);
    let tags;
    if (found1 != null) {
      tags = found1.tags;
    }
    let tmp9 = null != tags;
    if (tmp9) {
      tmp9 = 0 !== found1.tags.length;
    }
    if (tmp9) {
      const tags1 = found1.tags;
      found2 = tags1.filter((item) => item !== found2);
      closure_0 = arg0;
      if (found2.length <= GameWidgetLimits.USER_WIDGET_GAME_TAGS_MAX_LENGTH) {
        if (WidgetStore.hasPendingChanges()) {
          let pendingWidgets1 = WidgetStore.getPendingWidgets();
          if (pendingWidgets1 == null) {
            pendingWidgets1 = [];
          }
          let widgets1 = pendingWidgets1;
        } else {
          const currentUser1 = UserStore.getCurrentUser();
          let userProfile1 = null;
          if (null != currentUser1) {
            userProfile1 = UserProfileStore.getUserProfile(currentUser1.id);
          }
          widgets1 = undefined;
          if (userProfile1 != null) {
            widgets1 = userProfile1.widgets;
          }
          if (widgets1 == null) {
            widgets1 = [];
          }
        }
        let found3 = widgets1.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
        if (found3 == null) {
          found3 = null;
        }
        if (null != found3) {
          const obj4 = { id: null, clips: null };
          ({ id: obj2.id, clips } = found3);
          obj4.clips = clips.map((id) => {
            let tmp = id;
            if (id.id === closure_0) {
              const obj = {};
              const merged = Object.assign(id);
              let tmp5;
              if (found2.length > 0) {
                tmp5 = found2;
              }
              obj.tags = tmp5;
              tmp = obj;
            }
            return tmp;
          });
          const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj4);
          WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
        }
      }
    }
  }
}
export function removeClipFromClipsGalleryWidget(arg0) {
  closure_0 = arg0;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = WidgetStore.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    let widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find((item) => item instanceof closure_0(dependencyMap[12]).ClipsGalleryWidget);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    const clips2 = found.clips;
    if (clips2.some((id) => id.id === closure_0)) {
      const obj4 = { id: null, clips: null };
      ({ id: obj2.id, clips } = found);
      obj4.clips = clips.filter((id) => id.id !== closure_0);
      const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj4);
      WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
    }
  }
}
export function updatePendingGameTags(arr, gameId, tags) {
  closure_0 = gameId;
  if (tags.length <= Object.values(WidgetGameTag.WidgetGameTag).length) {
    const tmp5 = findGameWidget(arr);
    if (null != tmp5) {
      const games = tmp5.games;
      const found = games.find((gameId) => gameId.gameId === closure_0);
      if (null != found) {
        const obj = {};
        const merged = Object.assign(found);
        obj.tags = tags;
        const games1 = tmp5.games;
        const mapped = games1.map((gameId) => {
          let tmp = gameId;
          if (gameId.gameId === closure_0) {
            tmp = obj;
          }
          return tmp;
        });
        const obj2 = {};
        const merged1 = Object.assign(tmp5);
        obj2.games = mapped;
        const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj2);
        const tmp21 = replaceWidgetInList(baseGameWidget);
        WidgetActionCreatorsDefault.setPendingWidgets(tmp21);
      }
    }
  }
}
export function removeTagFromGame(editableTagsWidgetType, gameId, tag) {
  closure_0 = gameId;
  let obj = tag;
  const tmp2 = findGameWidget(editableTagsWidgetType);
  if (null != tmp2) {
    const games = tmp2.games;
    const found = games.find((gameId) => gameId.gameId === closure_0);
    if (null != found) {
      if (null != found.tags) {
        if (0 !== found.tags.length) {
          const tags = found.tags;
          let found1 = tags.filter((item) => item !== obj);
          if (found1.length <= 0) {
            found1 = [];
          }
          closure_0 = gameId;
          const _Object = Object;
          if (found1.length <= Object.values(WidgetGameTag.WidgetGameTag).length) {
            const tmpResult = findGameWidget(tmp2.type);
            if (null != tmpResult) {
              const games1 = tmpResult.games;
              const found2 = games1.find((gameId) => gameId.gameId === closure_0);
              if (null != found2) {
                obj = {};
                const merged = Object.assign(found2);
                obj.tags = found1;
                const games2 = tmpResult.games;
                const mapped = games2.map((gameId) => {
                  let tmp = gameId;
                  if (gameId.gameId === closure_0) {
                    tmp = obj;
                  }
                  return tmp;
                });
                const obj2 = {};
                const merged1 = Object.assign(tmpResult);
                obj2.games = mapped;
                const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj2);
                const tmp22 = replaceWidgetInList(baseGameWidget);
                WidgetActionCreatorsDefault.setPendingWidgets(tmp22);
              }
            }
          }
        }
      }
    }
  }
}
export function updatePendingGameComment(widgetType, gameId, trimmed) {
  closure_0 = gameId;
  let tmp = findGameWidget(widgetType);
  if (null != tmp) {
    const games = tmp.games;
    const found = games.find((gameId) => gameId.gameId === closure_0);
    if (null != found) {
      if (trimmed !== found.comment) {
        const obj = {};
        const merged = Object.assign(found);
        obj.comment = trimmed;
        const games1 = tmp.games;
        const mapped = games1.map((gameId) => {
          let tmp = gameId;
          if (gameId.gameId === closure_0) {
            tmp = obj;
          }
          return tmp;
        });
        const obj2 = {};
        const merged1 = Object.assign(tmp);
        obj2.games = mapped;
        const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj2);
        const tmp19 = replaceWidgetInList(baseGameWidget);
        WidgetActionCreatorsDefault.setPendingWidgets(tmp19);
      }
    }
  }
}
export function addPendingGameToWidget(ignoreMaxGames) {
  ({ widgetType, game } = ignoreMaxGames);
  let flag = ignoreMaxGames.ignoreMaxGames;
  if (flag === undefined) {
    flag = false;
  }
  const tmp2 = findGameWidget(widgetType);
  let num = 0;
  if (widgetType in GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE) {
    num = GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[widgetType];
  }
  if (null != tmp2) {
    const games = tmp2.games;
    let num2;
    if (games != null) {
      num2 = games.length;
    }
    if (num2 == null) {
      num2 = 0;
    }
    if (!flag) {
      if (num2 >= num) {
        return false;
      }
    }
    let games1 = tmp2.games;
    if (games1 == null) {
      games1 = [];
    }
    if (games1.some((gameId) => gameId.gameId === game.gameId)) {
      return false;
    }
  } else {
    let tmp5 = null == findGameWidget(widgetType);
    if (tmp5) {
      tmp5 = isWidgetLimitReached();
    }
    if (tmp5) {
      return false;
    }
  }
  const obj = { gameId: game.gameId, comment: game.comment, tags: game.tags };
  if (null != tmp2) {
    items = [obj];
    let games2 = tmp2.games;
    if (games2 == null) {
      games2 = [];
    }
    HermesBuiltin.arraySpread(games2, 1);
    let items1 = items;
  } else {
    items1 = [obj];
  }
  let tmp11 = tmp2;
  if (tmp2 == null) {
    const obj2 = { type: widgetType };
    tmp11 = obj2;
  }
  const obj3 = {};
  const merged = Object.assign(tmp11);
  obj3.games = items1;
  const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj3);
  const tmp10Result = replaceWidgetInList(baseGameWidget);
  WidgetActionCreatorsDefault.setPendingWidgets(tmp10Result);
  const useGame = useGame2.useGame;
  const items2 = [game.gameId];
  const many = useGame.fetchMany(items2);
  return true;
}
export { reorderMovableWidgets };
export function reorderWidgets(dragIndex, dropIndex) {
  reorderMovableWidgets(() => true, dragIndex, dropIndex);
}
export function reorderGamesInWidget(widgetType, arg1, arg2) {
  const tmp = findGameWidget(widgetType);
  if (null != tmp) {
    if (null != tmp.games) {
      if (arg1 !== arg2) {
        items = [];
        HermesBuiltin.arraySpread(tmp.games, 0);
        if (arg1 >= 0) {
          if (arg1 < items.length) {
            if (arg2 >= 0) {
              if (arg2 < items.length) {
                items.splice(arg2, 0, _slicedToArray(items.splice(arg1, 1), 1)[0]);
                const obj = {};
                const merged = Object.assign(tmp);
                obj.games = items;
                const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj);
                const tmp19 = replaceWidgetInList(baseGameWidget);
                WidgetActionCreatorsDefault.setPendingWidgets(tmp19);
              }
            }
          }
        }
      }
    }
  }
}
export function setGameOrderInWidget(widgetType, items) {
  const tmp = findGameWidget(widgetType);
  if (null != tmp) {
    if (null != tmp.games) {
      const _Map = Map;
      const map = new Map(
        applyDefault.uniqBy(tmp.games, "gameId").map((gameId) => {
          items = [gameId.gameId, gameId];
          return items;
        }),
      );
      const flatMapResult = items.flatMap((item) => {
        items = map.get(item);
        if (items == null) {
          items = [];
        }
        return items;
      });
      if (flatMapResult.length === map.size) {
        const _Set = Set;
        set = new Set(items);
        if (set.size === items.length) {
          const obj = {};
          const merged = Object.assign(tmp);
          obj.games = flatMapResult;
          const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj);
          WidgetActionCreatorsDefault.setPendingWidgets(replaceWidgetInList(baseGameWidget));
          const tmp15Result = WidgetActionCreatorsDefault;
        }
      }
      const uniqByResult = applyDefault.uniqBy(tmp.games, "gameId");
    }
  }
}
export function removePendingGameFromWidget(widgetType, gameId) {
  closure_0 = gameId;
  let merged = findGameWidget(widgetType);
  if (null != merged) {
    const found = null != merged.games ? merged.games : [].filter((gameId) => gameId.gameId !== closure_0);
    const obj = {};
    merged = Object.assign(merged);
    obj.games = found;
    const baseGameWidget = new UserProfileGameWidgetTypes.BaseGameWidget(obj);
    const arr = null != merged.games ? merged.games : [];
    const tmp13 = replaceWidgetInList(baseGameWidget);
    WidgetActionCreatorsDefault.setPendingWidgets(tmp13);
  }
}
export function isGameLimitReached(widget) {
  const type = widget.type;
  let num = 0;
  if (type in GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE) {
    num = GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[type];
  }
  return widget.games.length >= num;
}
export function isGameAllowedInGameWidgets(contentClassification) {
  const result = utils.isAgeRestrictedContentClassification(contentClassification.contentClassification);
  let tmp4 = !result;
  if (!result) {
    const GAME_WIDGET_BANNED_APPLICATION_IDS = GameWidgetLimits.GAME_WIDGET_BANNED_APPLICATION_IDS;
    tmp4 = !GAME_WIDGET_BANNED_APPLICATION_IDS.has(contentClassification.id);
  }
  return tmp4;
}
