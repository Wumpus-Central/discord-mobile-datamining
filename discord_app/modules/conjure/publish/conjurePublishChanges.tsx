// discord_app/modules/conjure/publish/conjurePublishChanges.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import ConjurePublishTypes from "ConjurePublishTypes.tsx";
import conjurePendingViewPlacement from "../views/conjurePendingViewPlacement.tsx";
import conjureViewPlacement from "../views/conjureViewPlacement.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePendingViewPlacementStore from "../views/ConjurePendingViewPlacementStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function conjurePublishChanges(removedAppChannels) {
  ({ project, status } = removedAppChannels);
  ({ pendingBotPermissions, removedBotPermissions, pendingPlacement } = removedAppChannels);
  let views1;
  if (status != null) {
    views1 = status.views;
  }
  let tmp3 = null;
  if (null != views1) {
    tmp3 = null;
    if (null != pendingPlacement) {
      const obj2 = { personal: "user" === tmp2 };
      tmp3 = null;
      if (obj.conjurePendingViewPlacementDiffers(views1, pendingPlacement, obj2)) {
        if (pendingPlacement.activity !== views1.mounts.activity) {
          const obj3 = { activity: pendingPlacement.activity };
          let obj4 = obj3;
        } else {
          obj4 = {};
        }
        const obj5 = {};
        const merged = Object.assign(obj4);
        if (!tmp4) {
          if (pendingPlacement.voiceChannel !== views1.mounts.voiceChannel) {
            let obj6 = { voiceChannel: pendingPlacement.voiceChannel };
          }
          const merged1 = Object.assign(obj6);
        }
        obj6 = {};
      }
      obj = status(mapped[17]);
    }
  }
  let newAppChannels;
  if (status != null) {
    newAppChannels = status.newAppChannels;
  }
  if (newAppChannels == null) {
    newAppChannels = [];
  }
  let intl = status(mapped[15]).intl;
  importDefault = intl.string(require("../intl/ConjureUntranslated.messages.js").xI4N6Q);
  mapped = newAppChannels.map((label) => ({
    key: "added:channel:" + label,
    group: "added",
    icon: "app_channel",
    label,
    detail,
  }));
  const conjureAddedSurfacesResult = status(mapped[14]).conjureAddedSurfaces(project);
  let views3;
  if (status != null) {
    views3 = status.views;
  }
  let found = conjureAddedSurfacesResult;
  if (null != views3) {
    found = conjureAddedSurfacesResult.filter((item) => !set.has(item));
  }
  closure_129_0 = found;
  closure_129_1 = "added";
  if (found.includes(status(mapped[13]).ConjureSupportedSurface.APP_CHANNEL)) {
    const obj8 = { key: null, group: null, icon: "app_channel", label: null, detail: null };
    let _HermesInternal = HermesInternal;
    obj8.key = "" + "added" + ":surface:" + tmp14(tmp15[13]).ConjureSupportedSurface.APP_CHANNEL;
    obj8.group = "added";
    const intl2 = tmp14(tmp15[15]).intl;
    obj8.label = intl2.string(tmp16(tmp15[16]).xI4N6Q);
    items = [obj8];
    let items1 = items;
  } else {
    items1 = [];
  }
  let items2 = [...items1];
  let prop = tmp14(tmp15[14]).CONJURE_REVIEW_COMPONENTS;
  const found1 = prop.filter((item) => {
    [tmp] = item;
    return items1.includes(tmp);
  });
  HermesBuiltin.arraySpread(
    found1.map((item) => {
      [tmp, tmp2] = item;
      const obj = { key: "" + str2 + ":surface:" + tmp, group: str2, icon: tmp, label: null, detail: null };
      const intl = status(mapped[15]).intl;
      obj.label = intl.string(tmp2);
      return obj;
    }),
    tmp20,
  );
  const found2 = items2.filter((icon) => {
    let tmp = 0 === mapped.length;
    if (!tmp) {
      tmp = "app_channel" !== icon.icon;
    }
    return tmp;
  });
  const intl3 = tmp14(tmp15[15]).intl;
  const detail2 = intl3.string(tmp16(tmp15[16]).wf2TdZ);
  if (null == pendingBotPermissions) {
    let items3 = [];
  } else {
    items3 = tmp14(tmp15[19]).conjureBotPermissionNames(pendingBotPermissions);
    const tmp14Result = tmp14(tmp15[19]);
  }
  const mapped1 = items3.map((label) => ({
    key: "modified:permission:" + label,
    group: "modified",
    icon: "permission",
    label,
    detail: detail2,
  }));
  const intl4 = tmp14(tmp15[15]).intl;
  const detail3 = intl4.string(tmp16(tmp15[16]).TRWWIX);
  let result = null;
  if (null != removedBotPermissions) {
    result = tmp14(tmp15[19]).conjureBotPermissionsWithout(removedBotPermissions, pendingBotPermissions);
    const tmp14Result7 = tmp14(tmp15[19]);
  }
  if (null == result) {
    let items4 = [];
  } else {
    items4 = tmp14(tmp15[19]).conjureBotPermissionNames(result);
    const tmp14Result8 = tmp14(tmp15[19]);
  }
  const mapped2 = items4.map((label) => ({
    key: "modified:permission-removed:" + label,
    group: "modified",
    icon: "permission",
    label,
    detail: detail3,
  }));
  ({ liveCoverImage, previewCoverImage, liveApplication, previewApplication, project: project2 } = removedAppChannels);
  const obj7 = status(mapped[14]);
  if (tmp14Result9.usesPreviewApp(project2)) {
    const intl5 = tmp14(tmp15[15]).intl;
    const stringResult = intl5.string(tmp16(tmp15[16]).cNoEi9);
    if (undefined !== liveCoverImage) {
      if (undefined !== previewCoverImage) {
        if (liveCoverImage === previewCoverImage) {
          let items5 = [];
        } else if (null == previewCoverImage) {
          const obj9 = { key: "removed:cover", group: "removed", icon: "cover", label: stringResult, detail: null };
          const items6 = [obj9];
          items5 = items6;
        } else {
          const obj10 = { key: null, group: "modified", icon: "cover", label: null, detail: null };
          const _HermesInternal2 = HermesInternal;
          obj10.key = "modified:" + "cover";
          obj10.label = stringResult;
          items5 = [obj10];
        }
      }
    }
    if (null != liveApplication) {
      if (null != previewApplication) {
        let coverImage = previewApplication.coverImage;
        if (coverImage == null) {
          coverImage = null;
        }
        let coverImage1 = liveApplication.coverImage;
        if (coverImage1 == null) {
          coverImage1 = null;
        }
        if (coverImage !== coverImage1) {
          const obj11 = { key: null, group: "modified", icon: "cover", label: null, detail: null };
          const _HermesInternal3 = HermesInternal;
          obj11.key = "modified:" + "cover";
          obj11.label = stringResult;
          const items7 = [obj11];
          let items8 = items7;
        } else {
          items8 = [];
        }
      }
    }
    items8 = [];
  } else {
    const items9 = [];
    const items10 = [];
    const arraySpreadResult17 = HermesBuiltin.arraySpread(found2, HermesBuiltin.arraySpread(mapped, 0));
    ({
      project: project3,
      liveApplication: liveApplication2,
      previewApplication: previewApplication2,
    } = removedAppChannels);
    if (null != liveApplication2) {
      if (null != previewApplication2) {
        if (tmp14Result10.usesPreviewApp(project3)) {
          const items11 = [];
          if (liveApplication2.name !== project3.name) {
            const intl6 = tmp14(tmp15[15]).intl;
            const obj12 = { key: null, group: "modified", icon: "name", label: null, detail: null };
            const _HermesInternal4 = HermesInternal;
            obj12.key = "modified:" + "name";
            obj12.label = intl6.string(tmp16(tmp15[16]).knevPu);
            items11.push(obj12);
            const stringResult1 = intl6.string(tmp16(tmp15[16]).knevPu);
          }
          let icon = previewApplication2.icon;
          if (icon == null) {
            icon = null;
          }
          let icon1 = liveApplication2.icon;
          if (icon1 == null) {
            icon1 = null;
          }
          if (icon === icon1) {
            let str12 = previewApplication2.description;
            if (str12 == null) {
              str12 = "";
            }
            const substr = Array.from(str12.trim()).slice(0, tmp14(tmp15[13]).MAX_APP_DESCRIPTION_LENGTH);
            const arr2 = Array.from(str12.trim());
            let str15 = liveApplication2.description;
            const trimmed = substr.join("").trim();
            if (str15 == null) {
              str15 = "";
            }
            let items27 = items11;
            if (trimmed !== str15) {
              const intl7 = tmp14(tmp15[15]).intl;
              const obj13 = { key: null, group: "modified", icon: "description", label: null, detail: null };
              const _HermesInternal6 = HermesInternal;
              obj13.key = "modified:" + "description";
              obj13.label = intl7.string(tmp16(tmp15[16]).ynaGa1);
              items11.push(obj13);
              items27 = items11;
              const stringResult2 = intl7.string(tmp16(tmp15[16]).ynaGa1);
            }
            const str14 = substr.join("");
          } else {
            const intl10 = tmp14(tmp15[15]).intl;
            const stringResult3 = intl10.string(tmp16(tmp15[16]).H14A8i);
            if (null == previewApplication2.icon) {
              const obj14 = { key: "removed:icon", group: "removed", icon: "icon", label: stringResult3, detail: null };
              let obj15 = obj14;
            } else {
              obj15 = { key: null, group: "modified", icon: "icon", label: null, detail: null };
              const _HermesInternal5 = HermesInternal;
              obj15.key = "modified:" + "icon";
              obj15.label = stringResult3;
            }
            items11.push(obj15);
          }
        }
        tmp14Result10 = tmp14(tmp15[13]);
        const arraySpreadResult19 = HermesBuiltin.arraySpread(
          mapped2,
          HermesBuiltin.arraySpread(
            mapped1,
            HermesBuiltin.arraySpread(
              items9.filter((group) => "modified" === group.group),
              HermesBuiltin.arraySpread(items27, arraySpreadResult17),
            ),
          ),
        );
        let mounts;
        if (status != null) {
          let views = status.views;
          if (views != null) {
            mounts = views.mounts;
          }
        }
        if (null != mounts) {
          if (null != tmp3) {
            const items12 = [tmp14(tmp15[13]).ConjureSupportedSurface.ACTIVITY, mounts.activity, tmp3.activity];
            const items13 = [items12];
            const items14 = [
              tmp14(tmp15[13]).ConjureSupportedSurface.VOICE_CHANNEL,
              mounts.voiceChannel,
              tmp3.voiceChannel,
            ];
            items13[1] = items14;
            let flatMapResult = items13.flatMap((item) => {
              [tmp, tmp2, tmp3] = item;
              if (undefined === tmp3) {
                items = [];
              } else {
                const items1 = [tmp];
                let str2 = "added";
                if (null != tmp2) {
                  let str = "modified";
                  if (null == tmp3) {
                    str = "removed";
                  }
                  str2 = str;
                }
                if (items1.includes(items1(mapped[13]).ConjureSupportedSurface.APP_CHANNEL)) {
                  let obj = { key: null, group: null, icon: "app_channel", label: null, detail: null };
                  const _HermesInternal = HermesInternal;
                  obj.key = "" + str2 + ":surface:" + tmp4(mapped[13]).ConjureSupportedSurface.APP_CHANNEL;
                  obj.group = str2;
                  let intl = tmp4(mapped[15]).intl;
                  obj.label = intl.string(str2(mapped[16]).xI4N6Q);
                  const items2 = [obj];
                  let items3 = items2;
                } else {
                  items3 = [];
                }
                items = [];
                const prop = tmp4(mapped[14]).CONJURE_REVIEW_COMPONENTS;
                const found = prop.filter((item) => {
                  [tmp] = item;
                  return items1.includes(tmp);
                });
                HermesBuiltin.arraySpread(
                  found.map((item) => {
                    [tmp, tmp2] = item;
                    const obj = {
                      key: "" + str2 + ":surface:" + tmp,
                      group: str2,
                      icon: tmp,
                      label: null,
                      detail: null,
                    };
                    const intl = status(mapped[15]).intl;
                    obj.label = intl.string(tmp2);
                    return obj;
                  }),
                  HermesBuiltin.arraySpread(items3, 0),
                );
                const arraySpreadResult = HermesBuiltin.arraySpread(items3, 0);
              }
              return items;
            });
          }
          const arraySpreadResult20 = HermesBuiltin.arraySpread(flatMapResult, arraySpreadResult19);
          removedAppChannels = removedAppChannels.removedAppChannels;
          let views4;
          if (status != null) {
            views4 = status.views;
          }
          const result1 = tmp14(tmp15[18]).conjureViewPlacementForMissingViews(views4);
          let dropped;
          if (result1 != null) {
            dropped = result1.dropped;
          }
          if (null == dropped) {
            let items15 = [];
          } else {
            if (null != dropped.activity) {
              let activity;
              if (tmp3 != null) {
                activity = tmp3.activity;
              }
              if (undefined === activity) {
                const items16 = [tmp14(tmp15[13]).ConjureSupportedSurface.ACTIVITY];
                let items23 = items16;
              }
              const items17 = [];
              const arraySpreadResult21 = HermesBuiltin.arraySpread(items23, 0);
              if (null != dropped.voiceChannel) {
                let voiceChannel;
                if (tmp3 != null) {
                  voiceChannel = tmp3.voiceChannel;
                }
                if (undefined === voiceChannel) {
                  const items18 = [tmp14(tmp15[13]).ConjureSupportedSurface.VOICE_CHANNEL];
                  let items22 = items18;
                }
                HermesBuiltin.arraySpread(items22, arraySpreadResult21);
                const appChannels = dropped.appChannels;
                items15 = [];
                const arraySpreadResult23 = HermesBuiltin.arraySpread(
                  appChannels.map((id) => {
                    let tmp2;
                    if (status != null) {
                      tmp2 = tmp[id.id];
                    }
                    const obj = {
                      key: "removed:channel:" + id.id,
                      group: "removed",
                      icon: "app_channel",
                      label: null,
                      detail: null,
                    };
                    const intl = util.intl;
                    let deletable;
                    if (tmp2 != null) {
                      deletable = tmp2.deletable;
                    }
                    if (true === deletable) {
                      let kHmH4q = _modDef4499.KinYZh;
                    } else {
                      kHmH4q = _modDef4499.kHmH4q;
                    }
                    let name;
                    if (tmp2 != null) {
                      name = tmp2.name;
                    }
                    if (name == null) {
                      name = id.name;
                    }
                    obj.label = intl.formatToPlainString(kHmH4q, { channel: name });
                    return obj;
                  }),
                  0,
                );
                closure_131_0 = items17;
                closure_131_1 = "removed";
                if (items17.includes(tmp14(tmp15[13]).ConjureSupportedSurface.APP_CHANNEL)) {
                  const obj16 = { key: null, group: null, icon: "app_channel", label: null, detail: null };
                  const _HermesInternal7 = HermesInternal;
                  obj16.key = "" + "removed" + ":surface:" + tmp14(tmp15[13]).ConjureSupportedSurface.APP_CHANNEL;
                  obj16.group = "removed";
                  const intl8 = tmp14(tmp15[15]).intl;
                  obj16.label = intl8.string(tmp16(tmp15[16]).xI4N6Q);
                  const items19 = [obj16];
                  let items20 = items19;
                } else {
                  items20 = [];
                }
                const items21 = [];
                const prop1 = tmp14(tmp15[14]).CONJURE_REVIEW_COMPONENTS;
                const found3 = prop1.filter((item) => {
                  [tmp] = item;
                  return items1.includes(tmp);
                });
                HermesBuiltin.arraySpread(
                  found3.map((item) => {
                    [tmp, tmp2] = item;
                    const obj = {
                      key: "" + str2 + ":surface:" + tmp,
                      group: str2,
                      icon: tmp,
                      label: null,
                      detail: null,
                    };
                    const intl = status(mapped[15]).intl;
                    obj.label = intl.string(tmp2);
                    return obj;
                  }),
                  HermesBuiltin.arraySpread(items20, 0),
                );
                HermesBuiltin.arraySpread(items21, arraySpreadResult23);
                const arraySpreadResult24 = HermesBuiltin.arraySpread(items20, 0);
              }
              items22 = [];
            }
            items23 = [];
          }
          const arraySpreadResult27 = HermesBuiltin.arraySpread(items15, arraySpreadResult20);
          closure_132_0 = status;
          const preview_supported_surfaces = project.preview_supported_surfaces;
          closure_132_1 = preview_supported_surfaces;
          let publishState;
          if (status != null) {
            publishState = status.publishState;
          }
          if ("live_outdated" === publishState) {
            if (null != preview_supported_surfaces) {
              if (tmp14Result12.usesPreviewApp(project)) {
                let supported_surfaces = project.supported_surfaces;
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                let found4 = supported_surfaces.filter((item) => {
                  let hasItem = set1.has(item);
                  if (!hasItem) {
                    let hasItem1 = null == status.views;
                    if (hasItem1) {
                      hasItem1 = set2.has(item);
                    }
                    hasItem = hasItem1;
                  }
                  if (hasItem) {
                    hasItem = !detail.includes(item);
                  }
                  return hasItem;
                });
              }
              closure_133_0 = found4;
              closure_133_1 = "removed";
              if (found4.includes(tmp14(tmp15[13]).ConjureSupportedSurface.APP_CHANNEL)) {
                const obj17 = { key: null, group: null, icon: "app_channel", label: null, detail: null };
                const _HermesInternal8 = HermesInternal;
                obj17.key = "" + "removed" + ":surface:" + tmp14(tmp15[13]).ConjureSupportedSurface.APP_CHANNEL;
                obj17.group = "removed";
                const intl9 = tmp14(tmp15[15]).intl;
                obj17.label = intl9.string(tmp16(tmp15[16]).xI4N6Q);
                const items24 = [obj17];
                let items25 = items24;
              } else {
                items25 = [];
              }
              const items26 = [];
              tmp14Result12 = tmp14(tmp15[13]);
              const prop2 = tmp14(tmp15[14]).CONJURE_REVIEW_COMPONENTS;
              const found5 = prop2.filter((item) => {
                [tmp] = item;
                return items1.includes(tmp);
              });
              HermesBuiltin.arraySpread(
                found5.map((item) => {
                  [tmp, tmp2] = item;
                  const obj = { key: "" + str2 + ":surface:" + tmp, group: str2, icon: tmp, label: null, detail: null };
                  const intl = status(mapped[15]).intl;
                  obj.label = intl.string(tmp2);
                  return obj;
                }),
                HermesBuiltin.arraySpread(items25, 0),
              );
              const arraySpreadResult28 = HermesBuiltin.arraySpread(items25, 0);
              const arraySpreadResult31 = HermesBuiltin.arraySpread(
                items9.filter((group) => "removed" === group.group),
                HermesBuiltin.arraySpread(items26, arraySpreadResult27),
              );
              let prop3;
              if (status != null) {
                const views2 = status.views;
                if (views2 != null) {
                  prop3 = views2.viewsWithoutAppChannel;
                }
              }
              if (prop3 == null) {
                prop3 = [];
              }
              HermesBuiltin.arraySpread(
                prop3.map((item) => {
                  closure_0 = item;
                  const obj = {
                    key: "cant-add-app-channel:" + item,
                    group: "cant_add",
                    icon: "app_channel",
                    label: null,
                    detail: null,
                  };
                  let name;
                  if (status != null) {
                    const views = status.views;
                    if (views != null) {
                      const views1 = views.views;
                      const found = views1.find((id) => id.id === closure_0);
                      if (found != null) {
                        name = found.name;
                      }
                    }
                  }
                  if (name == null) {
                    name = item;
                  }
                  obj.label = name;
                  obj.detail = detail;
                  return obj;
                }),
                arraySpreadResult31,
              );
              return items10;
            }
          }
          found4 = [];
          const tmp14Result11 = tmp14(tmp15[18]);
        }
        flatMapResult = [];
        const arraySpreadResult18 = HermesBuiltin.arraySpread(items27, arraySpreadResult17);
      }
    }
    items27 = [];
  }
}
let closure_21 = async function _loadApplication(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp4;
          closure_1 = tmp8;
          closure_129_0 = closure_0;
          c4 = 2;
          c5 = 3;
          c6 = 1;
          const obj5 = { value: require("ConjureActionCreators").fetchConjureApplication(closure_0), done: false };
          return obj5;
        }
      } else if (1 === tmp8) {
        c4 = 0;
        closure_130_20.delete(closure_129_0);
        throw closure_3;
      } else {
        if (2 === tmp8) {
          c4 = 1;
          c4 = 0;
          closure_130_20.delete(closure_129_0);
          c6 = 3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c4 = 1;
        }
        c4 = 0;
        closure_130_20.delete(closure_129_0);
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp29) {
      closure_3 = tmp29;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp29;
      } else if (tmp2 === tmp31) {
        c5 = tmp2;
      } else {
        c5 = tmp;
      }
    }
  }
};
function hydrateApplication(application_id) {
  if (null != application_id) {
    if (!ApplicationStore.isHydrated(application_id)) {
      value = map.get(application_id);
      if (null != value) {
        return value;
      } else {
        const tmp3 = (function loadApplication() {
          const self = this;
          const apply = closure_1_21.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(application_id);
        const result = map.set(application_id, tmp3);
        return tmp3;
      }
    }
  }
  return Promise.resolve();
}
function hydrateConjurePublishApplications() {
  const self = this;
  const apply = closure_24.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_24 = async function _hydrateConjurePublishApplications(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          project = project.getProject(closure_0);
          let usesPreviewAppResult = null != project;
          if (usesPreviewAppResult) {
            usesPreviewAppResult = require("ConjureProjectTypes").usesPreviewApp(project);
            const obj2 = require("ConjureProjectTypes");
          }
          if (usesPreviewAppResult) {
            items = [hydrateApplication(project.application_id), hydrateApplication(project.preview_application_id)];
            c2 = 1;
            c1 = 1;
            const obj5 = { value: Promise.all(items), done: false };
            return obj5;
          }
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "JSON", done: null };
    } catch (tmp10) {
      c1 = tmp;
      throw tmp10;
    }
  }
};
function readConjurePublishChangesInput(arg0) {
  let project = null;
  if (null != arg0) {
    project = ConjureProjectStore.getProject(arg0);
  }
  if (null == project) {
    return null;
  } else {
    const integrationStatus = ConjureProjectStore.getIntegrationStatus(project.id);
    const obj4 = {
      project,
      status: ConjurePublishStatusStore.getPublishStatus(project.id),
      liveApplication: null,
      previewApplication: null,
      pendingBotPermissions: null,
      liveCoverImage: null,
      previewCoverImage: null,
      removedBotPermissions: null,
    };
    application_id = project.application_id;
    let tmp3 = null;
    if (null != application_id) {
      tmp3 = null;
      if (ApplicationStore.isHydrated(application_id)) {
        let application = ApplicationStore.getApplication(application_id);
        if (application == null) {
          application = null;
        }
        tmp3 = application;
      }
    }
    obj4.liveApplication = tmp3;
    const preview_application_id = project.preview_application_id;
    let tmp5 = null;
    if (null != preview_application_id) {
      tmp5 = null;
      if (ApplicationStore.isHydrated(preview_application_id)) {
        let application1 = ApplicationStore.getApplication(preview_application_id);
        if (application1 == null) {
          application1 = null;
        }
        tmp5 = application1;
      }
    }
    obj4.previewApplication = tmp5;
    let result = null;
    if ("guild" === project.install_scope) {
      let guild = null;
      if (null != project.guild_id) {
        guild = GuildStore.getGuild(project.guild_id);
      }
      result = conjureAppInServer.conjureAllowableBotPermissions(project, guild, integrationStatus);
    }
    obj4.pendingBotPermissions = result;
    let cover_image;
    if (integrationStatus != null) {
      cover_image = integrationStatus.cover_image;
    }
    obj4.liveCoverImage = cover_image;
    let preview_cover_image;
    if (integrationStatus != null) {
      preview_cover_image = integrationStatus.preview_cover_image;
    }
    obj4.previewCoverImage = preview_cover_image;
    let tmp14 = null;
    if ("guild" === project.install_scope) {
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.removed_bot_permissions;
      }
      if (prop == null) {
        prop = null;
      }
      tmp14 = prop;
    }
    obj4.removedBotPermissions = tmp14;
    return obj4;
  }
}
function conjurePublishChangesPlacement(project, publishStatus, pending) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let views;
  if (publishStatus != null) {
    views = publishStatus.views;
  }
  const result = conjureViewPlacement.conjureViewPlacementForPublish(views, { personal: tmp5 });
  let tmp7 = null;
  if (null != project) {
    let views1;
    if (publishStatus != null) {
      views1 = publishStatus.views;
    }
    let tmp10 = null;
    if (null != views1) {
      tmp10 = null;
      if (null != pending) {
        const obj2 = { personal: "user" === tmp9 };
        tmp10 = null;
        if (tmp2Result.conjurePendingViewPlacementDiffers(views1, pending, obj2)) {
          if (pending.activity !== views1.mounts.activity) {
            const obj3 = { activity: pending.activity };
            let obj4 = obj3;
          } else {
            obj4 = {};
          }
          const obj5 = {};
          const merged = Object.assign(obj4);
          if (!tmp12) {
            if (pending.voiceChannel !== views1.mounts.voiceChannel) {
              let obj6 = { voiceChannel: pending.voiceChannel };
            }
            const merged1 = Object.assign(obj6);
          }
          obj6 = {};
        }
        tmp2Result = conjurePendingViewPlacement;
      }
    }
    tmp7 = tmp10;
  }
  if (null != tmp7) {
    let views2;
    if (publishStatus != null) {
      views2 = publishStatus.views;
    }
    if (null != views2) {
      const obj7 = { personal: tmp5, live: true, buildAppChannels: publishStatus.previewAppChannels };
      const result1 = conjureViewPlacement.initialConjureViewPlacement(publishStatus.views, obj7);
      let result3 = result;
      if (result == null) {
        let result2 = result1;
        if (!tmp5) {
          result2 = conjureViewPlacement.withConjureNewViewChannels(result1, publishStatus.views);
          const tmp2Result6 = conjureViewPlacement;
        }
        result3 = conjureViewPlacement.conjureViewPlacementWire(result2);
        const tmp2Result5 = conjureViewPlacement;
      }
      let activity = tmp7.activity;
      if (undefined === activity) {
        activity = result3.activity;
      }
      let voice_channel = tmp7.voiceChannel;
      if (undefined === voice_channel) {
        voice_channel = result3.voice_channel;
      }
      const obj8 = {};
      const merged2 = Object.assign(result3);
      obj8.activity = activity;
      obj8.voice_channel = voice_channel;
      return obj8;
    }
  }
  return result;
}
const Permissions = fn(1071).Permissions;
let items = [
  fn(5553).ConjureSupportedSurface.APP_CHANNEL,
  fn(5553).ConjureSupportedSurface.VOICE_CHANNEL,
  fn(5553).ConjureSupportedSurface.ACTIVITY,
];
const set = new Set(items);
let items1 = [
  fn(5553).ConjureSupportedSurface.BOT,
  fn(5553).ConjureSupportedSurface.AUTOMOD,
  fn(5553).ConjureSupportedSurface.OVERLAY,
];
const set1 = new Set(items1);
let items2 = [fn(5553).ConjureSupportedSurface.ACTIVITY, fn(5553).ConjureSupportedSurface.VOICE_CHANNEL];
const set2 = new Set(items2);
const map = new Map();
let closure_27 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishChanges.tsx");

export { conjurePublishChanges };
export function conjurePublishChangesListed(safetyHold) {
  let isConjureLiveResult = null != safetyHold;
  if (isConjureLiveResult) {
    isConjureLiveResult = true !== safetyHold.safetyHold;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = ConjurePublishTypes.isConjureLive(safetyHold.publishState);
  }
  return isConjureLiveResult;
}
export function conjurePublishIdentityKnown(arg0) {
  ({ project, liveApplication, previewApplication } = arg0);
  const usesPreviewAppResult = ConjureProjectTypes.usesPreviewApp(project);
  let tmp2 = !usesPreviewAppResult;
  if (usesPreviewAppResult) {
    tmp2 = null != liveApplication && null != previewApplication;
    const tmp4 = null != liveApplication && null != previewApplication;
  }
  return tmp2;
}
export { hydrateConjurePublishApplications };
export { readConjurePublishChangesInput };
export function readConjureRemovedAppChannels(views, arg1, arg2, arg3, arg4) {
  _require = arg1;
  closure_1 = arg2;
  dependencyMap = arg3;
  closure_3 = arg4;
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  const result = require("conjureViewPlacement").conjureViewPlacementForMissingViews(views);
  let appChannels;
  if (result != null) {
    appChannels = result.dropped.appChannels;
  }
  if (appChannels == null) {
    appChannels = [];
  }
  return Object.fromEntries(
    appChannels.flatMap((id) => {
      id = id.id;
      channel = channel.getChannel(id);
      if (null == channel) {
        items = [];
      } else {
        const items1 = [id];
        const obj = {
          name: channel(status[23]).computeChannelName(channel, closure_2, closure_3),
          deletable: closure_1.can(constants.MANAGE_CHANNELS, channel),
        };
        items1[1] = obj;
        items = [items1];
        const obj2 = channel(status[23]);
      }
      return items;
    }),
  );
}
export { conjurePublishChangesPlacement };
export function useConjurePublishChanges(id) {
  _require = id;
  items = [
    ConjureProjectStore,
    ConjurePublishStatusStore,
    pendingBotPermissions,
    removedBotPermissions,
    previewCoverImage,
    stateFromStores,
  ];
  let items1 = [id];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      let obj = readConjurePublishChangesInput(closure_0);
      if (obj == null) {
        obj = {
          project: null,
          status: null,
          liveApplication: null,
          previewApplication: null,
          pendingBotPermissions: null,
          liveCoverImage: "t",
          previewCoverImage: "JSON",
          removedBotPermissions: "/assets/design/components/Icon/native/redesign/generated/images",
        };
      }
      return obj;
    },
    items1,
  );
  const project = stateFromStoresObject.project;
  status = stateFromStoresObject.status;
  const liveApplication = stateFromStoresObject.liveApplication;
  const previewApplication = stateFromStoresObject.previewApplication;
  pendingBotPermissions = stateFromStoresObject.pendingBotPermissions;
  const liveCoverImage = stateFromStoresObject.liveCoverImage;
  previewCoverImage = stateFromStoresObject.previewCoverImage;
  removedBotPermissions = stateFromStoresObject.removedBotPermissions;
  let obj = require("initialize");
  const items2 = [ConjurePendingViewPlacementStore];
  const items3 = [id];
  stateFromStores = require("initialize").useStateFromStores(
    items2,
    () => {
      let pending = null;
      if (null != closure_0) {
        pending = ConjurePendingViewPlacementStore.getPending(tmp);
      }
      return pending;
    },
    items3,
  );
  let obj2 = require("initialize");
  const items4 = [liveCoverImage, stateFromStores, closure_11, stateFromStores1];
  const items5 = [status];
  stateFromStores1 = require("initialize").useStateFromStores(
    items4,
    () => {
      let channel = ChannelStore;
      closure_1 = PermissionStore;
      closure_2 = UserStore;
      closure_3 = RelationshipStore;
      let views;
      if (status != null) {
        views = status.views;
      }
      const result = conjureViewPlacement.conjureViewPlacementForMissingViews(views);
      let appChannels;
      if (result != null) {
        appChannels = result.dropped.appChannels;
      }
      if (appChannels == null) {
        appChannels = [];
      }
      return Object.fromEntries(
        appChannels.flatMap((id) => {
          id = id.id;
          channel = channel.getChannel(id);
          if (null == channel) {
            items = [];
          } else {
            const items1 = [id];
            const obj = {
              name: channel(status[23]).computeChannelName(channel, closure_2, closure_3),
              deletable: closure_1.can(constants.MANAGE_CHANNELS, channel),
            };
            items1[1] = obj;
            items = [items1];
            const obj2 = channel(status[23]);
          }
          return items;
        }),
      );
    },
    items5,
    require("apply").isEqual,
  );
  const items6 = [
    project,
    status,
    liveApplication,
    previewApplication,
    pendingBotPermissions,
    liveCoverImage,
    previewCoverImage,
    removedBotPermissions,
    stateFromStores,
    stateFromStores1,
  ];
  const items7 = [status];
  const memo = previewApplication.useMemo(() => {
    if (null == project) {
      items = [];
    } else {
      const obj = {
        project: tmp,
        status,
        liveApplication,
        previewApplication,
        pendingBotPermissions,
        liveCoverImage,
        previewCoverImage,
        removedBotPermissions,
        pendingPlacement: stateFromStores,
        removedAppChannels: stateFromStores1,
      };
      items = conjurePublishChanges(obj);
    }
    return items;
  }, items6);
  const items8 = [project, status, stateFromStores];
  const memo1 = previewApplication.useMemo(() => {
    let views;
    if (status != null) {
      views = status.views;
    }
    const result = conjureViewPlacement.conjureViewPlacementForMissingViews(views);
    let mapped;
    if (result != null) {
      const appChannels = result.dropped.appChannels;
      mapped = appChannels.map((id) => id.id);
    }
    if (mapped == null) {
      mapped = [];
    }
    return mapped;
  }, items7);
  let tmp9 = null != project;
  const memo2 = previewApplication.useMemo(
    () => conjurePublishChangesPlacement(project, status, stateFromStores),
    items8,
  );
  if (tmp9) {
    const usesPreviewAppResult = tmp(tmp2[13]).usesPreviewApp(project);
    let tmp11 = !usesPreviewAppResult;
    if (usesPreviewAppResult) {
      tmp11 = null != liveApplication && null != previewApplication;
      const tmp12 = null != liveApplication && null != previewApplication;
    }
    tmp9 = tmp11;
    const tmpResult = tmp(tmp2[13]);
  }
  closure_11 = tmp9;
  let tmp13 = null != project;
  if (tmp13) {
    let isConjureLiveResult = null != status;
    if (isConjureLiveResult) {
      isConjureLiveResult = true !== status.safetyHold;
    }
    if (isConjureLiveResult) {
      isConjureLiveResult = tmp(tmp2[20]).isConjureLive(status.publishState);
      const tmpResult2 = tmp(tmp2[20]);
    }
    tmp13 = isConjureLiveResult;
  }
  ConjureProjectStore = tmp13;
  const items9 = [id, tmp13, tmp9];
  const effect = previewApplication.useEffect(() => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = isConjureLiveResult;
    }
    if (tmp2) {
      tmp2 = !closure_11;
    }
    if (tmp2) {
      hydrateConjurePublishApplications(closure_0);
    }
  }, items9);
  let prop;
  if (status != null) {
    let views = status.views;
    if (views != null) {
      prop = views.viewsWithoutAppChannel;
    }
  }
  if (prop == null) {
    prop = [];
  }
  let formatToPlainStringResult = null;
  if (0 !== prop.length) {
    const intl = tmp(tmp2[15]).intl;
    const obj5 = {
      used: tmp(tmp2[26]).CONJURE_MAX_VIEW_APP_CHANNELS,
      limit: tmp(tmp2[26]).CONJURE_MAX_VIEW_APP_CHANNELS,
    };
    formatToPlainStringResult = intl.formatToPlainString(project(tmp2[16]).ksmlIO, obj5);
  }
  let prop1;
  if (status != null) {
    prop1 = status.pendingChangesSummary;
  }
  if (prop1 == null) {
    prop1 = closure_27;
  }
  const obj6 = {
    changes: memo,
    summaryItems: prop1,
    summaryLoading: null,
    listed: null,
    pendingBotPermissions: null,
    viewPlacement: null,
    appChannelsLimitCaption: null,
    removedAppChannelIds: null,
  };
  let prop2;
  if (status != null) {
    prop2 = status.pendingChangesSummaryLoading;
  }
  obj6.summaryLoading = true === prop2 && 0 === prop1.length;
  obj6.listed = tmp13;
  obj6.pendingBotPermissions = pendingBotPermissions;
  obj6.viewPlacement = memo2;
  obj6.appChannelsLimitCaption = formatToPlainStringResult;
  obj6.removedAppChannelIds = memo1;
  return obj6;
}
