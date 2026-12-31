// discord_app/modules/conjure/views/conjureViewsStatus.tsx
import ConjureViewsTypes from "ConjureViewsTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function isViewSurface(str) {
  let hasItem = typeof str === "string";
  if (typeof str === "string") {
    const CONJURE_VIEW_SURFACES = ConjureViewsTypes.CONJURE_VIEW_SURFACES;
    hasItem = CONJURE_VIEW_SURFACES.includes(str);
  }
  return hasItem;
}
const result = size.fileFinishedImporting("modules/conjure/views/conjureViewsStatus.tsx");

export function parseConjureViewsStatus(views) {
  if (Array.isArray(views.views)) {
    const _Set = Set;
    set = new Set();
    views = views.views;
    const flatMapResult = views.flatMap((item) => {
      let tmp = null;
      if (null != item) {
        tmp = null;
        if (typeof item === "object") {
          ({ id, name, suggested_surfaces } = item);
          let tmp2 = null;
          if (typeof id === "string") {
            tmp2 = null;
            if ("" !== id) {
              tmp2 = null;
              if (typeof name === "string") {
                const obj2 = { id, name: null, suggestedSurfaces: null };
                if ("" === name.trim()) {
                  name = id;
                }
                obj2.name = name;
                const _Array = Array;
                if (Array.isArray(suggested_surfaces)) {
                  let found = suggested_surfaces.filter(isViewSurface);
                } else {
                  found = [];
                }
                obj2.suggestedSurfaces = found;
              }
            }
          }
          tmp = tmp2;
        }
      }
      if (null != tmp) {
        if (!set.has(tmp.id)) {
          set.add(tmp.id);
          items = [tmp];
        }
        return items;
      }
      items = [];
    });
    const missing_views = views.missing_views;
    let _Array = Array;
    if (Array.isArray(missing_views)) {
      let found = missing_views.filter((item) => typeof item === "string");
    } else {
      found = [];
    }
    if (0 === flatMapResult.length) {
      if (0 === found.length) {
        return null;
      }
    }
    const _Array2 = Array;
    if (Array.isArray(views.new_view_app_channels)) {
      const new_view_app_channels = views.new_view_app_channels;
      let flatMapResult1 = new_view_app_channels.flatMap((item) => {
        items = null;
        if (null != item) {
          items = null;
          if (typeof item === "object") {
            ({ name, view } = item);
            let tmp = null;
            if (typeof name === "string") {
              tmp = null;
              if ("" !== name) {
                tmp = null;
                if (typeof view === "string") {
                  tmp = null;
                  if ("" !== view) {
                    const obj = { name, view };
                    tmp = obj;
                  }
                }
              }
            }
            items = tmp;
          }
        }
        if (items == null) {
          items = [];
        }
        return items;
      });
    } else {
      flatMapResult1 = [];
    }
    const prop = views.views_without_app_channel;
    const _Array3 = Array;
    if (Array.isArray(prop)) {
      let found1 = prop.filter((item) => typeof item === "string");
    } else {
      found1 = [];
    }
    let obj = { views: flatMapResult, mounts: null, placed: null, missingViews: null };
    let view_mounts = views.view_mounts;
    if (null == view_mounts) {
      view_mounts = {};
    }
    const activity = view_mounts.activity;
    let tmp7 = null;
    if (typeof activity === "string") {
      tmp7 = null;
      if ("" !== activity) {
        tmp7 = activity;
      }
    }
    let obj2 = { activity: tmp7, voiceChannel: null, appChannels: null };
    const voice_channel = view_mounts.voice_channel;
    let tmp8 = null;
    if (typeof voice_channel === "string") {
      tmp8 = null;
      if ("" !== voice_channel) {
        tmp8 = voice_channel;
      }
    }
    obj2.voiceChannel = tmp8;
    const _Array4 = Array;
    if (Array.isArray(view_mounts.app_channels)) {
      const app_channels = view_mounts.app_channels;
      let flatMapResult2 = app_channels.flatMap((item) => {
        items = null;
        if (null != item) {
          items = null;
          if (typeof item === "object") {
            ({ id, name, view } = item);
            let tmp = null;
            if (typeof id === "string") {
              tmp = null;
              if (typeof name === "string") {
                tmp = null;
                if (typeof view === "string") {
                  const obj = { id, name, view };
                  tmp = obj;
                }
              }
            }
            items = tmp;
          }
        }
        if (items == null) {
          items = [];
        }
        return items;
      });
    } else {
      flatMapResult2 = [];
    }
    obj2.appChannels = flatMapResult2;
    obj.mounts = obj2;
    obj.placed = true === views.view_mounts_placed;
    obj.missingViews = found;
    const _Array5 = Array;
    const isArray = Array.isArray(views.renamable_app_channel_ids);
    if (!isArray) {
      const merged = Object.assign(isArray);
      if (flatMapResult1.length > 0) {
        const obj3 = { newViewChannels: flatMapResult1 };
        let obj4 = obj3;
      } else {
        obj4 = {};
      }
      const merged1 = Object.assign(obj4);
      if (found1.length > 0) {
        const obj5 = { viewsWithoutAppChannel: found1 };
        let obj6 = obj5;
      } else {
        obj6 = {};
      }
      const merged2 = Object.assign(obj6);
      if (typeof views.requested_app_launcher === "boolean") {
        const obj7 = { requestedAppLauncher: views.requested_app_launcher };
        let obj8 = obj7;
      } else {
        obj8 = {};
      }
      const merged3 = Object.assign(obj8);
      return obj;
    } else {
      const prop1 = views.renamable_app_channel_ids;
      const _Array6 = Array;
      if (Array.isArray(prop1)) {
        let found2 = prop1.filter((item) => typeof item === "string");
      } else {
        found2 = [];
      }
      const obj9 = { renamableAppChannelIds: found2 };
    }
  } else {
    return null;
  }
}
export function sameConjureViewsStatus(views1, views) {
  let prop3 = views;
  if (null != views1) {
    if (null != views) {
      let isEqualResult = views1.placed === views.placed && views1.requestedAppLauncher === views.requestedAppLauncher;
      if (isEqualResult) {
        const missingViews = views1.missingViews;
        const missingViews1 = views.missingViews;
        prop3 = missingViews1;
        isEqualResult =
          missingViews.length === missingViews1.length &&
          missingViews.every((item, index) => item === suggestedSurfaces1[index]);
        let tmp2 =
          missingViews.length === missingViews1.length &&
          missingViews.every((item, index) => item === suggestedSurfaces1[index]);
      }
      if (isEqualResult) {
        let prop = views1.renamableAppChannelIds;
        if (prop == null) {
          prop = [];
        }
        let prop1 = views.renamableAppChannelIds;
        if (prop1 == null) {
          prop1 = [];
        }
        prop3 = prop1;
        isEqualResult = prop.length === prop1.length && prop.every((item, index) => item === suggestedSurfaces1[index]);
        let tmp3 = prop.length === prop1.length && prop.every((item, index) => item === suggestedSurfaces1[index]);
      }
      if (isEqualResult) {
        let prop2 = views1.viewsWithoutAppChannel;
        if (prop2 == null) {
          prop2 = [];
        }
        prop3 = views.viewsWithoutAppChannel;
        if (prop3 == null) {
          prop3 = [];
        }
        isEqualResult =
          prop2.length === prop3.length && prop2.every((item, index) => item === suggestedSurfaces1[index]);
        const tmp4 = prop2.length === prop3.length && prop2.every((item, index) => item === suggestedSurfaces1[index]);
      }
      if (isEqualResult) {
        let newViewChannels = views1.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        let newViewChannels1 = views.newViewChannels;
        if (newViewChannels1 == null) {
          newViewChannels1 = [];
        }
        isEqualResult = prop3(12).isEqual(newViewChannels, newViewChannels1);
        const obj = prop3(12);
      }
      if (isEqualResult) {
        isEqualResult = views1.views.length === views.views.length;
      }
      if (isEqualResult) {
        views = views1.views;
        isEqualResult = views.every((id, index) => {
          let tmp2 = id.id === prop3.views[index].id && id.name === prop3.views[index].name;
          if (tmp2) {
            const suggestedSurfaces = id.suggestedSurfaces;
            const suggestedSurfaces1 = prop3.views[index].suggestedSurfaces;
            tmp2 =
              suggestedSurfaces.length === suggestedSurfaces1.length &&
              suggestedSurfaces.every((item, index) => item === suggestedSurfaces1[index]);
            const tmp3 =
              suggestedSurfaces.length === suggestedSurfaces1.length &&
              suggestedSurfaces.every((item, index) => item === suggestedSurfaces1[index]);
          }
          return tmp2;
        });
      }
      if (isEqualResult) {
        isEqualResult = views1.mounts.activity === views.mounts.activity;
      }
      if (isEqualResult) {
        isEqualResult = views1.mounts.voiceChannel === views.mounts.voiceChannel;
      }
      if (isEqualResult) {
        isEqualResult = views1.mounts.appChannels.length === views.mounts.appChannels.length;
      }
      if (isEqualResult) {
        const appChannels = views1.mounts.appChannels;
        isEqualResult = appChannels.every(
          (id, index) =>
            id.id === prop3.mounts.appChannels[index].id &&
            id.name === prop3.mounts.appChannels[index].name &&
            id.view === prop3.mounts.appChannels[index].view,
        );
      }
    }
    return isEqualResult;
  }
  isEqualResult = views1 === views;
}
