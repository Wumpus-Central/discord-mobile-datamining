// discord_app/modules/conjure/views/useConjureViewPlacement.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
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
  _slicedToArray = undefined;
  noop = undefined;
  let appChannels1;
  closure_6 = undefined;
  let first;
  first1 = undefined;
  closure_9 = undefined;
  let views1;
  let memo;
  closure_12 = undefined;
  let isMissing;
  let viewChoices;
  let channelErrors;
  let set1;
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  if (views == null) {
    views = null;
  }
  _slicedToArray = tmp3;
  let isConjureLiveResult = null != views;
  if (isConjureLiveResult) {
    isConjureLiveResult = require("ConjurePublishTypes").isConjureLive(views.publishState);
    let obj = require("ConjurePublishTypes");
  }
  noop = isConjureLiveResult;
  appChannels1 = undefined;
  if (views != null) {
    appChannels1 = views.mounts.appChannels;
  }
  items = [appChannels1];
  let items1 = [appChannels1];
  closure_6 = require("initialize").useStateFromStoresObject(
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
  const tmp9 = _slicedToArray(
    noop.useState(() => {
      let tmp2 = null;
      if (null != views) {
        const obj2 = {
          personal,
          live,
          channelName(arg0) {
            return closure_1_6[arg0];
          },
          buildAppChannels: null,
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
  [first1] = noop.useState(() => {
    let tmp2 = null;
    if (null != first) {
      let tmp4 = first;
      if (null != _null) {
        const obj = {};
        const merged = Object.assign(first);
        obj.activity = _null.activity;
        let voiceChannel = null;
        if (!closure_3) {
          voiceChannel = _null.voiceChannel;
        }
        obj.voiceChannel = voiceChannel;
        tmp4 = obj;
      }
      tmp2 = tmp4;
    }
    return tmp2;
  });
  closure_9 = tmp13;
  if (null == first1) {
    if (null != views) {
      const obj4 = {
        personal: tmp3,
        live: isConjureLiveResult,
        channelName(arg0) {
          return closure_1_6[arg0];
        },
        buildAppChannels: null,
      };
      let previewAppChannels;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      obj4.buildAppChannels = previewAppChannels;
      let result = tmp7(tmp8[8]).initialConjureViewPlacement(views, obj4);
      let result1 = result;
      if (!tmp3) {
        result1 = tmp7(tmp8[8]).withConjureNewViewChannels(result, views);
        const tmp7Result5 = tmp7(tmp8[8]);
      }
      tmp9[1](result1);
      let tmp19 = result1;
      if (null != tmp) {
        const obj5 = {};
        let merged = Object.assign(tmp18);
        obj5.activity = tmp.activity;
        let voiceChannel = null;
        if (!tmp3) {
          voiceChannel = tmp.voiceChannel;
        }
        obj5.voiceChannel = voiceChannel;
        tmp19 = obj5;
      }
      tmp13(tmp19);
      const tmp7Result = tmp7(tmp8[8]);
    }
  }
  views1 = undefined;
  if (views != null) {
    views1 = views.views;
  }
  let items2 = [first1, views1];
  memo = obj3.useMemo(() => {
    let result = null;
    if (null != first1) {
      result = null;
      if (null != views1) {
        result = conjureViewPlacement.checkConjureViewPlacement(tmp, tmp3);
      }
    }
    return result;
  }, items2);
  closure_12 = obj3.useCallback((arg0) => {
    closure_0 = arg0;
    return closure_9((arg0) => {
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
                    obj.label = intl.formatToPlainString(_modDef4451.qRfT8T, obj2);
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
                tmp32;
            } else {
              length = first1.appChannels.length;
            }
            if (length < tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS) {
              const _Set = Set;
              set1 = new Set();
            }
            const obj6 = {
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
            obj6.rows = tmp7Result6.conjureViewRows(first1, views1, items3, set1);
            obj6.setLaunchable = function setLaunchable(arg0) {
              closure_0 = arg0;
              return closure_12((arg0) => {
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
            obj6.setPinnableInVoice = function setPinnableInVoice(arg0) {
              closure_0 = arg0;
              return closure_12((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                let result = null;
                if (closure_0) {
                  result = null;
                  if (!closure_3) {
                    result = conjureViewPlacement.conjureViewForSurface("voice_channel", first, views1);
                  }
                }
                obj.voiceChannel = result;
                return obj;
              });
            };
            obj6.surfaceChoices = function surfaceChoices(value) {
              const obj = { value: null, label: null, missing: false };
              const intl = util.intl;
              obj.label = intl.string(_modDef4451.tkc5qm);
              items = [obj, ...viewChoices(value)];
              return items;
            };
            obj6.channelChoices = function channelChoices(view) {
              return viewChoices(view);
            };
            obj6.setActivity = function setActivity(activity) {
              return closure_12((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.activity = activity;
                return obj;
              });
            };
            obj6.setVoiceChannel = function setVoiceChannel(voiceChannel) {
              return closure_12((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.voiceChannel = voiceChannel;
                return obj;
              });
            };
            obj6.addAppChannel = function addAppChannel() {
              return closure_12((appChannels) => closure_0(views[8]).addConjureViewAppChannel(appChannels, views1));
            };
            obj6.addAppChannelForView = function addAppChannelForView(arg0) {
              closure_0 = arg0;
              return closure_12((appChannels) =>
                conjureViewPlacement.addConjureViewAppChannelForView(appChannels, views1, closure_0),
              );
            };
            obj6.removeAppChannel = function removeAppChannel(key) {
              closure_0 = key;
              return closure_12((appChannels) => {
                const f145058 = () => null;
                const obj = {};
                const merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f145061(key);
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
            obj6.renameAppChannel = function renameAppChannel(key, arg1, arg2) {
              closure_0 = key;
              closure_1 = arg1;
              closure_2 = arg2;
              return closure_12((appChannels) => {
                const f145059 = (originalName) => {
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
                  obj.name = f145059;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f145061(key);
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
            obj6.setAppChannelView = function setAppChannelView(key, arg1) {
              closure_0 = key;
              closure_1 = arg1;
              return closure_12((appChannels) => {
                const f145060 = (arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj.view = f145060;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f145061(key);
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
            obj6.createdAppChannels = tmp7(tmp8[8]).conjureViewPlacementCreatedRows(first1, items4);
            obj6.setAppChannelPrivate = function setAppChannelPrivate(arg0, arg1) {
              closure_0 = arg0;
              closure_1 = arg1;
              return closure_12((appChannels) => {
                const f145061 = (arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj.private = f145061;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f145061(key);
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
            let tmp40 = !tmp3;
            if (!tmp3) {
              tmp40 = views1.length > 0;
            }
            if (tmp40) {
              tmp40 = length < tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS;
            }
            obj6.canAddAppChannel = tmp40;
            const appChannels2 = first1.appChannels;
            obj6.hasExistingAppChannel = appChannels2.some((existing) => null != existing.existing);
            let intl = tmp7(tmp8[3]).intl;
            const obj7 = { count: tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS };
            obj6.appChannelLimitHint = intl.formatToPlainString(
              require("../intl/ConjureUntranslated.messages.js").K90CLK,
              obj7,
            );
            obj6.channelError = function channelError(key) {
              value = channelErrors.get(key);
              if ("empty" === value) {
                const intl3 = util.intl;
                let stringResult = intl3.string(_modDef4451["6Eeo8t"]);
              } else if ("too_long" === value) {
                const intl2 = util.intl;
                const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
                stringResult = intl2.formatToPlainString(_modDef4451["4dSq3U"], obj);
              } else if ("unusable" === value) {
                const intl = util.intl;
                stringResult = intl.string(_modDef4451.CUlTpp);
              } else {
                stringResult = null;
                if ("duplicate" === value) {
                  const intl4 = util.intl;
                  stringResult = intl4.string(_modDef4451.k4F0ZO);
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
              const obj8 = { views: null };
              let missingViews = memo.missingViews;
              const mapped = missingViews.map(viewName);
              obj8.views = mapped.join(", ");
              formatToPlainStringResult = intl2.formatToPlainString(tmp41(tmp8[4])["4k/FdZ"], obj8);
            }
            obj6.missingNotice = formatToPlainStringResult;
            let formatToPlainStringResult1 = null;
            if (0 !== found.length) {
              let intl3 = tmp7(tmp8[3]).intl;
              const obj9 = {
                used: tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS,
                limit: tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS,
              };
              formatToPlainStringResult1 = intl3.formatToPlainString(tmp41(tmp8[4]).ksmlIO, obj9);
            }
            obj6.appChannelsLimitCaption = formatToPlainStringResult1;
            obj6.isMissing = isMissing;
            obj6.blocked = memo.blocked;
            const tmp7Result7 = tmp7(tmp8[8]);
            const obj10 = { live: isConjureLiveResult, placed: views.placed, mounted: null };
            if (appChannels1 == null) {
              appChannels1 = [];
            }
            obj10.mounted = appChannels1;
            obj6.wire = tmp7(tmp8[8]).conjureViewPlacementToSend(first1, first, obj10);
            return obj6;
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
    return intl4.string(_modDef4451["6Eeo8t"]);
  } else if ("too_long" === arg0) {
    const intl3 = util.intl;
    const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
    return intl3.formatToPlainString(_modDef4451["4dSq3U"], obj);
  } else if ("unusable" === arg0) {
    const intl2 = util.intl;
    return intl2.string(_modDef4451.CUlTpp);
  } else if ("duplicate" === arg0) {
    const intl = util.intl;
    return intl.string(_modDef4451.k4F0ZO);
  } else {
    return null;
  }
}
export function conjureViewSettingChoices(surfaceChoices, value) {
  const found = surfaceChoices.surfaceChoices(value).filter((value) => null != value.value);
  items = [...found.map((label) => ({ id: "view-" + label.value, label: label.label, value: label.value }))];
  const obj = { id: "off", label: null, value: null };
  const intl = util.intl;
  obj.label = intl.string(_modDef4451.bcboiR);
  items[tmp] = obj;
  return items;
}
