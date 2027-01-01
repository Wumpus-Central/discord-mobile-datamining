// discord_app/modules/conjure/publish/conjurePublishReview.tsx
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import ConjurePublishTypes from "ConjurePublishTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let items = [ConjureProjectTypes.ConjureSupportedSurface.BOT, _modDef4499.UnoAgo];
let items1 = [items, , , , ,];
let items2 = [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY, _modDef4499["I88/iG"]];
items1[1] = items2;
let items3 = [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL, _modDef4499.skjf5I];
items1[2] = items3;
let items4 = [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET, _modDef4499.gXY1x1];
items1[3] = items4;
const items5 = [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD, _modDef4499.Q9ruoM];
items1[4] = items5;
const items6 = [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY, _modDef4499.KR5R34];
items1[5] = items6;
const items7 = [
  ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL,
  ...items1.map((item) => {
    [tmp] = item;
    return tmp;
  }),
];
let set = new Set(items7);
const items8 = [
  "app_channel",
  ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY,
  ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL,
];
let set1 = new Set(items8);
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishReview.tsx");

export const CONJURE_REVIEW_COMPONENTS = items1;
export function conjureReviewComponents(supported_surfaces) {
  _require = supported_surfaces;
  const found = items1.filter((item) => {
    [tmp] = item;
    return set.includes(tmp);
  });
  let found1 = found;
  if (0 === found.length) {
    found1 = found;
    if (supported_surfaces.includes(require("ConjureProjectTypes").ConjureSupportedSurface.APPLICATION_COMMANDS)) {
      found1 = items1.filter((item) => {
        [tmp] = item;
        return tmp === set(items2[1]).ConjureSupportedSurface.BOT;
      });
    }
  }
  return found1.map((item) => {
    [tmp, tmp2] = item;
    const obj = { surface: tmp, label: null };
    const intl = set(items2[3]).intl;
    obj.label = intl.string(tmp2);
    return obj;
  });
}
export const CONJURE_REVIEW_PERMISSION_LABELS = {
  screen_capture: _modDef4499["8/7kE7"],
  connect_user_to_voice: _modDef4499.uvDWXa,
};
export function conjureAddedSurfaces(project) {
  let supported_surfaces = project.supported_surfaces;
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  set = new Set(supported_surfaces);
  let prop = project.preview_supported_surfaces;
  if (prop == null) {
    prop = [];
  }
  return prop.filter((item) => {
    let hasItem = set.has(item);
    if (hasItem) {
      hasItem = !set.has(item);
    }
    return hasItem;
  });
}
export function conjurePublishReviewReason(project, stateFromStores, stateFromStores2) {
  let tmp = null;
  if (null != stateFromStores) {
    tmp = null;
    if (true !== stateFromStores.safetyHold) {
      let str2 = "first_publish";
      if (obj.isConjureLive(stateFromStores.publishState)) {
        let supported_surfaces = project.supported_surfaces;
        if (supported_surfaces == null) {
          supported_surfaces = [];
        }
        set = new Set(supported_surfaces);
        let prop = project.preview_supported_surfaces;
        if (prop == null) {
          prop = [];
        }
        if (
          prop.filter((item) => {
            let hasItem = set.has(item);
            if (hasItem) {
              hasItem = !set.has(item);
            }
            return hasItem;
          }).length <= 0
        ) {
          let newAppChannels = stateFromStores.newAppChannels;
          if (newAppChannels == null) {
            newAppChannels = [];
          }
          if (newAppChannels.length <= 0) {
            let str = null;
          }
          str2 = str;
        }
        str = "adds_surfaces";
      }
      tmp = str2;
      obj = set(11061);
    }
  }
  return tmp;
}
export function conjureNeedsAutoCoverReview(project, publishStatus, integrationStatus, arg3) {
  let flag = arg3;
  if (arg3 === undefined) {
    flag = false;
  }
  let tmp = !flag;
  if (!flag) {
    tmp = null != publishStatus;
  }
  if (tmp) {
    tmp = true !== publishStatus.safetyHold;
  }
  if (tmp) {
    tmp = true !== publishStatus.coverCleared;
  }
  if (tmp) {
    const isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishStatus.publishState);
    let tmp6 = !isConjureLiveResult;
    if (isConjureLiveResult) {
      tmp6 = !isProjectOwner(project);
    }
    if (tmp6) {
      tmp = !tmp6;
    } else {
      let preview_cover_image;
      if (integrationStatus != null) {
        preview_cover_image = integrationStatus.preview_cover_image;
      }
      if (undefined !== preview_cover_image) {
        let cover_image = integrationStatus.preview_cover_image;
      } else if (integrationStatus != null) {
        cover_image = integrationStatus.cover_image;
      }
    }
  }
  return tmp;
}
export function conjurePlacesViewsAsFirstPublish(install_scope, publishStatus, conjureBotInGuild) {
  let isConjureLiveResult = "guild" === install_scope;
  if (isConjureLiveResult) {
    isConjureLiveResult = null != publishStatus;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishStatus.publishState);
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = false === conjureBotInGuild;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = null != publishStatus.views;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = !publishStatus.views.placed;
  }
  return isConjureLiveResult;
}
export function conjurePublishIncludes(preview_supported_surfaces, stateFromStores, result2) {
  _require = result2;
  let prop = preview_supported_surfaces.preview_supported_surfaces;
  if (prop == null) {
    prop = [];
  }
  items = [...prop];
  let supported_surfaces = preview_supported_surfaces.supported_surfaces;
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  HermesBuiltin.arraySpread(supported_surfaces, tmp);
  items1 = [...new Set(items)];
  if ("adds_surfaces" === result2) {
    let supported_surfaces1 = preview_supported_surfaces.supported_surfaces;
    if (supported_surfaces1 == null) {
      supported_surfaces1 = [];
    }
    set1 = new Set(supported_surfaces1);
    closure_129_0 = set1;
    let prop1 = preview_supported_surfaces.preview_supported_surfaces;
    if (prop1 == null) {
      prop1 = [];
    }
    let found = prop1.filter((item) => {
      let hasItem = set.has(item);
      if (hasItem) {
        hasItem = !set.has(item);
      }
      return hasItem;
    });
  } else {
    found = [];
  }
  if ("adds_surfaces" === result2) {
    let newAppChannels;
    if (stateFromStores != null) {
      newAppChannels = stateFromStores.newAppChannels;
    }
    if (newAppChannels == null) {
      newAppChannels = [];
    }
    let items2 = newAppChannels;
  } else {
    items2 = [];
  }
  closure_3 = tmp10;
  const ConjureSupportedSurface = require("ConjureProjectTypes").ConjureSupportedSurface;
  if ("user" === preview_supported_surfaces.install_scope) {
    let APP_CHANNEL = ConjureSupportedSurface.ACTIVITY;
    let tmp13 = tmp12;
    let tmp14 = tmp11;
    let tmp15 = tmp12;
    let tmp16 = tmp11;
  } else {
    APP_CHANNEL = ConjureSupportedSurface.APP_CHANNEL;
    tmp13 = tmp12;
    tmp14 = tmp11;
    tmp15 = tmp12;
    tmp16 = tmp11;
  }
  let previewAppChannels;
  if (stateFromStores != null) {
    previewAppChannels = stateFromStores.previewAppChannels;
  }
  if (previewAppChannels == null) {
    previewAppChannels = [];
  }
  if (previewAppChannels.length > 0) {
    let mapped = previewAppChannels.map((item) => {
      if (closure_3) {
        let hasItem = found.includes(APP_CHANNEL);
      } else {
        hasItem = items2.includes(item);
      }
      const obj = { key: "channel:" + item, icon: "app_channel", label: "#" + item, isNew: hasItem, creates: null };
      let tmp6 = !closure_3;
      if (!closure_3) {
        tmp6 = "first_publish" === closure_0 || hasItem;
        const tmp8 = "first_publish" === closure_0 || hasItem;
      }
      obj.creates = tmp6;
      return obj;
    });
  } else if (items1.includes(tmp16(tmp15[1]).ConjureSupportedSurface.APP_CHANNEL)) {
    let obj = { key: "channel", icon: "app_channel", label: null, isNew: null, creates: null };
    let intl = tmp16(tmp15[3]).intl;
    obj.label = intl.string(found(tmp15[2]).xI4N6Q);
    obj.isNew = found.includes(APP_CHANNEL);
    let tmp18 = !tmp10;
    if (!tmp10) {
      tmp18 = "first_publish" === result2 || found.includes(APP_CHANNEL);
      const tmp19 = "first_publish" === result2 || found.includes(APP_CHANNEL);
    }
    obj.creates = tmp18;
    const items3 = [obj];
    mapped = items3;
  } else {
    mapped = [];
  }
  let found1 = items1;
  if (mapped.length > 0) {
    found1 = items1;
    if (tmp10) {
      found1 = items1.filter((item) => item !== set(items2[1]).ConjureSupportedSurface.ACTIVITY);
    }
  }
  closure_130_0 = found1;
  const found2 = APP_CHANNEL.filter((item) => {
    [tmp] = item;
    return set.includes(tmp);
  });
  let found3 = found2;
  if (0 === found2.length) {
    found3 = found2;
    if (found1.includes(tmp14(tmp13[1]).ConjureSupportedSurface.APPLICATION_COMMANDS)) {
      found3 = APP_CHANNEL.filter((item) => {
        [tmp] = item;
        return tmp === set(items2[1]).ConjureSupportedSurface.BOT;
      });
    }
  }
  const mapped1 = found3.map((item) => {
    [tmp, tmp2] = item;
    const obj = { surface: tmp, label: null };
    const intl = set(items2[3]).intl;
    obj.label = intl.string(tmp2);
    return obj;
  });
  const mapped2 = mapped1.map((label) => {
    const surface = label.surface;
    return {
      key: "surface:" + surface,
      icon: surface,
      label: label.label,
      isNew: found.includes(surface),
      creates: false,
    };
  });
  const items4 = [...mapped2];
  return items4;
}
export function conjureIncludesBesideViews(arr) {
  return arr.filter((icon) => !set.has(icon.icon));
}
