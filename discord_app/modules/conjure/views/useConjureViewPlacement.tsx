// discord_app/modules/conjure/views/useConjureViewPlacement.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureViewsTypes from "ConjureViewsTypes.tsx";
import conjureViewPlacement from "conjureViewPlacement.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/views/useConjureViewPlacement.tsx");

export default function useConjureViewPlacement(install_scope, views) {
  _require = views;
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  importDefault = tmp;
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let flag = obj.asFirstPublish;
  if (flag === undefined) {
    flag = false;
  }
  noop = undefined;
  c5 = undefined;
  let appChannels1;
  closure_7 = undefined;
  let first1;
  closure_10 = undefined;
  c11 = undefined;
  let memo;
  closure_14 = undefined;
  let isMissing;
  let viewChoices;
  let channelErrors;
  let set1;
  let first;
  let views1;
  function applyAppLauncherDefault(appChannels) {
    if (closure_4) {
      return appChannels;
    } else if (0 === appChannels.appChannels.length) {
      let tmp14 = appChannels;
      if (null == appChannels.activity) {
        tmp14 = appChannels;
        if (null == appChannels.voiceChannel) {
          const obj3 = {};
          const merged = Object.assign(appChannels);
          obj3.activity = conjureViewPlacement.conjureViewForSurface("activity", first, views1);
          obj3.voiceChannel = conjureViewPlacement.conjureViewForSurface("voice_channel", first, views1);
          tmp14 = obj3;
        }
      }
      return tmp14;
    } else {
      if (!c11) {
        if (null == c1) {
          appChannels = appChannels.appChannels;
          const everyResult = appChannels.every((item) => true === item.private);
          const obj6 = {};
          const merged1 = Object.assign(appChannels);
          let result = null;
          if (!everyResult) {
            result = conjureViewPlacement.conjureViewForSurface("activity", first, views1);
          }
          obj6.activity = result;
          let result1 = null;
          if (!everyResult) {
            result1 = conjureViewPlacement.conjureViewForSurface("voice_channel", first, views1);
          }
          obj6.voiceChannel = result1;
          return obj6;
        }
      }
      return appChannels;
    }
  }
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  if (views == null) {
    views = null;
  }
  noop = tmp3;
  let isConjureLiveResult = null != views;
  if (isConjureLiveResult) {
    isConjureLiveResult = require("ConjurePublishTypes").isConjureLive(views.publishState);
    let obj2 = require("ConjurePublishTypes");
  }
  c5 = isConjureLiveResult;
  appChannels1 = undefined;
  if (views != null) {
    appChannels1 = views.mounts.appChannels;
  }
  items = [c5];
  let items1 = [appChannels1];
  closure_7 = require("initialize").useStateFromStoresObject(
    items,
    () => {
      items = appChannels1;
      if (appChannels1 == null) {
        items = [];
      }
      return Object.fromEntries(
        items.map((id) => {
          id = id.id;
          items = [id];
          channel = channel.getChannel(id);
          let name;
          if (channel != null) {
            name = channel.name;
          }
          items[1] = name;
          return items;
        }),
      );
    },
    items1,
  );
  const tmp9 = views(
    noop.useState(() => {
      let tmp2 = null;
      if (null != views) {
        const obj2 = { personal, live: null, channelName: null, buildAppChannels: null };
        let tmp7 = !flag;
        if (!flag) {
          tmp7 = c5;
        }
        obj2.live = tmp7;
        obj2.channelName = function channelName(arg0) {
          return closure_1_7[arg0];
        };
        let previewAppChannels;
        if (views != null) {
          previewAppChannels = views.previewAppChannels;
        }
        obj2.buildAppChannels = previewAppChannels;
        const result = conjureViewPlacement.initialConjureViewPlacement(views, obj2);
        let result1 = result;
        if (!personal) {
          result1 = conjureViewPlacement.withConjureNewViewChannels(result, views);
          const tmp3Result = conjureViewPlacement;
        }
        tmp2 = result1;
      }
      return tmp2;
    }),
    2,
  );
  first = tmp9[0];
  let obj3 = require("initialize");
  [tmp12, tmp13] = views(noop.useState(flag), 2);
  let tmp14 = views(
    noop.useState(() => {
      let tmp2 = null;
      if (null != first) {
        let tmp4 = first;
        if (null != _null) {
          const obj = {};
          const merged = Object.assign(first);
          obj.activity = _null.activity;
          let voiceChannel = null;
          if (!closure_4) {
            voiceChannel = _null.voiceChannel;
          }
          obj.voiceChannel = voiceChannel;
          tmp4 = obj;
        }
        tmp2 = tmp4;
      }
      return tmp2;
    }),
    2,
  );
  first1 = tmp14[0];
  closure_10 = tmp16;
  if (null == first1) {
    if (null != views) {
      let obj5 = { personal: tmp3, live: null, channelName: null, buildAppChannels: null };
      let tmp17 = !flag;
      if (!flag) {
        tmp17 = isConjureLiveResult;
      }
      obj5.live = tmp17;
      obj5.channelName = function channelName(arg0) {
        return closure_1_7[arg0];
      };
      let previewAppChannels;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      obj5.buildAppChannels = previewAppChannels;
      let result = tmp7(tmp8[8]).initialConjureViewPlacement(views, obj5);
      let result1 = result;
      if (!tmp3) {
        result1 = tmp7(tmp8[8]).withConjureNewViewChannels(result, views);
        const tmp7Result5 = tmp7(tmp8[8]);
      }
      tmp9[1](result1);
      tmp13(flag);
      let tmp24 = result1;
      if (null != tmp) {
        let obj6 = {};
        let merged = Object.assign(tmp23);
        obj6.activity = tmp.activity;
        let voiceChannel = null;
        if (!tmp3) {
          voiceChannel = tmp.voiceChannel;
        }
        obj6.voiceChannel = voiceChannel;
        tmp24 = obj6;
      }
      tmp16(tmp24);
      const tmp7Result = tmp7(tmp8[8]);
    }
  }
  let tmp30 = !tmp12;
  if (!tmp12) {
    tmp30 = isConjureLiveResult;
  }
  c11 = tmp30;
  views1 = undefined;
  if (views != null) {
    views1 = views.views;
  }
  let items2 = [first1, views1];
  memo = obj4.useMemo(() => {
    let result = null;
    if (null != first1) {
      result = null;
      if (null != views1) {
        result = conjureViewPlacement.checkConjureViewPlacement(tmp, tmp3);
      }
    }
    return result;
  }, items2);
  closure_14 = obj4.useCallback((arg0) => {
    closure_0 = arg0;
    return closure_10((arg0) => {
      let tmp = arg0;
      if (null != arg0) {
        tmp = closure_0(arg0);
      }
      return tmp;
    });
  }, []);
  if (null != first1) {
    if (null != first) {
      if (null != views) {
        if (null != views1) {
          if (null != memo) {
            isMissing = function isMissing(view) {
              let hasItem = null != view;
              if (hasItem) {
                const missingViews = memo.missingViews;
                hasItem = missingViews.includes(view);
              }
              return hasItem;
            };
            viewChoices = function viewChoices(value) {
              if (null != value) {
                if (typeof isMissing === "function") {
                  let hasItem = null != value;
                  if (hasItem) {
                    const missingViews = memo.missingViews;
                    hasItem = missingViews.includes(value);
                  }
                  if (hasItem) {
                    const obj = { value, label: null, missing: true };
                    const intl = util.intl;
                    const obj2 = { view: value };
                    obj.label = intl.formatToPlainString(_modDef4499.qRfT8T, obj2);
                    items = [obj];
                    let items2 = items;
                  }
                  const items1 = [];
                  HermesBuiltin.arraySpread(
                    views1.map((id) => ({ value: id.id, label: id.name, missing: false })),
                    HermesBuiltin.arraySpread(items2, 0),
                  );
                  return items1;
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }
              items2 = [];
            };
            channelErrors = memo.channelErrors;
            let prop = views.viewsWithoutAppChannel;
            if (prop == null) {
              prop = [];
            }
            set = new Set(prop);
            set1 = set;
            const appChannels3 = first.appChannels;
            let appChannels = first1.appChannels;
            if (set.size > 0) {
              let length =
                tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS -
                appChannels3.filter((existing) => null == existing.existing).length +
                tmp38;
            } else {
              length = first1.appChannels.length;
            }
            if (length < tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS) {
              const _Set = Set;
              set1 = new Set();
            }
            const obj7 = {
              views: views1,
              personal: tmp3,
              draft: first1,
              rows: null,
              setLaunchable: null,
              setPinnableInVoice: null,
              surfaceChoices: null,
              channelChoices: null,
              setActivity: null,
              setVoiceChannel: null,
              addAppChannel: null,
              addAppChannelForView: null,
              removeAppChannel: null,
              renameAppChannel: null,
              setAppChannelView: null,
              createdAppChannels: null,
              setAppChannelPrivate: null,
              canAddAppChannel: null,
              hasExistingAppChannel: null,
              appChannelLimitHint: null,
              channelError: null,
              missingNotice: null,
              appChannelsLimitCaption: null,
              isMissing: null,
              blocked: null,
              wire: null,
            };
            let found = views1.filter((id) => {
              let hasItem = set1.has(id.id);
              if (hasItem) {
                const appChannels = first1.appChannels;
                hasItem = !appChannels.some((view) => view.view === id.id);
              }
              return hasItem;
            });
            const tmp7Result6 = tmp7(tmp8[8]);
            let items3 = appChannels1;
            if (appChannels1 == null) {
              items3 = [];
            }
            obj7.rows = tmp7Result6.conjureViewRows(first1, views1, items3, set1);
            obj7.setLaunchable = function setLaunchable(arg0) {
              closure_0 = arg0;
              return closure_14((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                let result = null;
                if (closure_0) {
                  result = conjureViewPlacement.conjureViewForSurface("activity", first, views1);
                }
                obj.activity = result;
                return obj;
              });
            };
            obj7.setPinnableInVoice = function setPinnableInVoice(arg0) {
              closure_0 = arg0;
              return closure_14((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                let result = null;
                if (closure_0) {
                  result = null;
                  if (!closure_4) {
                    result = conjureViewPlacement.conjureViewForSurface("voice_channel", first, views1);
                  }
                }
                obj.voiceChannel = result;
                return obj;
              });
            };
            obj7.surfaceChoices = function surfaceChoices(value) {
              const obj = { value: null, label: null, missing: false };
              const intl = util.intl;
              obj.label = intl.string(_modDef4499.tkc5qm);
              items = [obj, ...viewChoices(value)];
              return items;
            };
            obj7.channelChoices = function channelChoices(view) {
              return viewChoices(view);
            };
            obj7.setActivity = function setActivity(activity) {
              return closure_14((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.activity = activity;
                return obj;
              });
            };
            obj7.setVoiceChannel = function setVoiceChannel(voiceChannel) {
              return closure_14((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.voiceChannel = voiceChannel;
                return obj;
              });
            };
            obj7.addAppChannel = function addAppChannel() {
              return closure_14((appChannels) =>
                applyAppLauncherDefault(closure_0(flag[8]).addConjureViewAppChannel(appChannels, views1)),
              );
            };
            obj7.addAppChannelForView = function addAppChannelForView(arg0) {
              closure_0 = arg0;
              return closure_14((appChannels) =>
                applyAppLauncherDefault(
                  conjureViewPlacement.addConjureViewAppChannelForView(appChannels, views1, closure_0),
                ),
              );
            };
            obj7.removeAppChannel = function removeAppChannel(key) {
              closure_0 = key;
              return closure_14((appChannels) => {
                const f147745 = () => null;
                const obj = {};
                const merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f147748(key);
                    if (items == null) {
                      items = [];
                    }
                    tmp = items;
                  }
                  return tmp;
                });
                return applyAppLauncherDefault(obj);
              });
            };
            obj7.renameAppChannel = function renameAppChannel(key, arg1, arg2) {
              closure_0 = key;
              closure_1 = arg1;
              closure_2 = arg2;
              return closure_14((appChannels) => {
                const f147746 = (originalName) => {
                  const obj = {};
                  const merged = Object.assign(originalName);
                  rememberName = undefined;
                  if (rememberName != null) {
                    rememberName = rememberName.rememberName;
                  }
                  if (rememberName) {
                    let name = originalName.originalName;
                    if (name == null) {
                      name = originalName.name;
                    }
                    const obj2 = { originalName: name };
                    rememberName = obj2;
                  }
                  const merged1 = Object.assign(rememberName);
                  obj.name = f147746;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f147748(key);
                    if (items == null) {
                      items = [];
                    }
                    tmp = items;
                  }
                  return tmp;
                });
                return obj;
              });
            };
            obj7.setAppChannelView = function setAppChannelView(key, arg1) {
              closure_0 = key;
              closure_1 = arg1;
              return closure_14((appChannels) => {
                const f147747 = (arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj.view = f147747;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f147748(key);
                    if (items == null) {
                      items = [];
                    }
                    tmp = items;
                  }
                  return tmp;
                });
                return obj;
              });
            };
            let items4 = appChannels1;
            if (appChannels1 == null) {
              items4 = [];
            }
            obj7.createdAppChannels = tmp7(tmp8[8]).conjureViewPlacementCreatedRows(first1, items4);
            obj7.setAppChannelPrivate = function setAppChannelPrivate(arg0, arg1) {
              closure_0 = arg0;
              closure_1 = arg1;
              return closure_14((appChannels) => {
                const f147748 = (arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj.private = f147748;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f147748(key);
                    if (items == null) {
                      items = [];
                    }
                    tmp = items;
                  }
                  return tmp;
                });
                return applyAppLauncherDefault(obj);
              });
            };
            let tmp46 = !tmp3;
            if (!tmp3) {
              tmp46 = views1.length > 0;
            }
            if (tmp46) {
              tmp46 = length < tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS;
            }
            obj7.canAddAppChannel = tmp46;
            const appChannels2 = first1.appChannels;
            obj7.hasExistingAppChannel = appChannels2.some((existing) => null != existing.existing);
            let intl = tmp7(tmp8[3]).intl;
            const obj8 = { count: tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS };
            obj7.appChannelLimitHint = intl.formatToPlainString(
              require("../intl/ConjureUntranslated.messages.js").K90CLK,
              obj8,
            );
            obj7.channelError = function channelError(key) {
              value = channelErrors.get(key);
              if ("empty" === value) {
                const intl3 = util.intl;
                let stringResult = intl3.string(_modDef4499["6Eeo8t"]);
              } else if ("too_long" === value) {
                const intl2 = util.intl;
                const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
                stringResult = intl2.formatToPlainString(_modDef4499["4dSq3U"], obj);
              } else if ("unusable" === value) {
                const intl = util.intl;
                stringResult = intl.string(_modDef4499.CUlTpp);
              } else {
                stringResult = null;
                if ("duplicate" === value) {
                  const intl4 = util.intl;
                  stringResult = intl4.string(_modDef4499.k4F0ZO);
                }
              }
              return stringResult;
            };
            let formatToPlainStringResult = null;
            if (0 !== memo.missingViews.length) {
              function viewName(item) {
                closure_0 = item;
                const found = views1.find((id) => id.id === closure_0);
                let name;
                if (found != null) {
                  name = found.name;
                }
                if (name == null) {
                  name = item;
                }
                return name;
              }
              let intl2 = tmp7(tmp8[3]).intl;
              const obj9 = { views: null };
              let missingViews = memo.missingViews;
              const mapped = missingViews.map(viewName);
              obj9.views = mapped.join(", ");
              formatToPlainStringResult = intl2.formatToPlainString(tmp47(tmp8[4])["4k/FdZ"], obj9);
            }
            obj7.missingNotice = formatToPlainStringResult;
            let formatToPlainStringResult1 = null;
            if (0 !== found.length) {
              let intl3 = tmp7(tmp8[3]).intl;
              const obj10 = {
                used: tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS,
                limit: tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS,
              };
              formatToPlainStringResult1 = intl3.formatToPlainString(tmp47(tmp8[4]).ksmlIO, obj10);
            }
            obj7.appChannelsLimitCaption = formatToPlainStringResult1;
            obj7.isMissing = isMissing;
            obj7.blocked = memo.blocked;
            const tmp7Result7 = tmp7(tmp8[8]);
            const obj11 = { live: tmp30, placed: views.placed, mounted: null };
            if (appChannels1 == null) {
              appChannels1 = [];
            }
            obj11.mounted = appChannels1;
            obj7.wire = tmp7(tmp8[8]).conjureViewPlacementToSend(first1, first, obj11);
            return obj7;
          }
        }
      }
    }
  }
  return null;
}
export function conjureAppChannelNameErrorMessage(arg0) {
  if ("empty" === arg0) {
    const intl4 = util.intl;
    return intl4.string(_modDef4499["6Eeo8t"]);
  } else if ("too_long" === arg0) {
    const intl3 = util.intl;
    const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
    return intl3.formatToPlainString(_modDef4499["4dSq3U"], obj);
  } else if ("unusable" === arg0) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499.CUlTpp);
  } else if ("duplicate" === arg0) {
    const intl = util.intl;
    return intl.string(_modDef4499.k4F0ZO);
  } else {
    return null;
  }
}
export function conjureViewSettingChoices(surfaceChoices, value) {
  const found = surfaceChoices.surfaceChoices(value).filter((value) => null != value.value);
  items = [...found.map((label) => ({ id: "view-" + label.value, label: label.label, value: label.value }))];
  const obj = { id: "off", label: null, value: null };
  const intl = util.intl;
  obj.label = intl.string(_modDef4499.bcboiR);
  items[tmp] = obj;
  return items;
}
