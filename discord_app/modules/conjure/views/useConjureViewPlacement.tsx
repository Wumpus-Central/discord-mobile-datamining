// discord_app/modules/conjure/views/useConjureViewPlacement.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4370 from "../intl/ConjureUntranslated.messages.js";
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
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  if (views == null) {
    views = null;
  }
  dependencyMap = tmp2;
  let isConjureLiveResult = null != views;
  if (isConjureLiveResult) {
    isConjureLiveResult = require("ConjurePublishTypes").isConjureLive(views.publishState);
    let obj = require("ConjurePublishTypes");
  }
  _slicedToArray = isConjureLiveResult;
  let appChannels1;
  if (views != null) {
    appChannels1 = views.mounts.appChannels;
  }
  items = [closure_5];
  let items1 = [appChannels1];
  closure_5 = require("initialize").useStateFromStoresObject(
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
  [draft] = appChannels1.useState(() => {
    let result = null;
    if (null != views) {
      const obj2 = {
        personal,
        live: isConjureLiveResult,
        channelName(arg0) {
          return closure_1_5[arg0];
        },
        buildAppChannels: null,
      };
      let previewAppChannels;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      obj2.buildAppChannels = previewAppChannels;
      result = conjureViewPlacement.initialConjureViewPlacement(tmp, obj2);
    }
    return result;
  });
  closure_7 = tmp10;
  let obj2 = require("initialize");
  const first1 = _slicedToArray(appChannels1.useState(draft), 2)[0];
  if (null == draft) {
    if (null != views) {
      const obj4 = {
        personal: tmp2,
        live: isConjureLiveResult,
        channelName(arg0) {
          return closure_1_5[arg0];
        },
        buildAppChannels: null,
      };
      let previewAppChannels;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      obj4.buildAppChannels = previewAppChannels;
      let result = tmp6(19100).initialConjureViewPlacement(views, obj4);
      tmp10(result);
      tmp13(result);
      const tmp6Result = tmp6(19100);
    }
  }
  let views1;
  if (views != null) {
    views1 = views.views;
  }
  let items2 = [draft, views1];
  const memo = obj3.useMemo(() => {
    let result = null;
    if (null != first) {
      result = null;
      if (null != views1) {
        result = conjureViewPlacement.checkConjureViewPlacement(tmp, tmp3);
      }
    }
    return result;
  }, items2);
  closure_11 = obj3.useCallback((arg0) => {
    closure_0 = arg0;
    return closure_7((arg0) => {
      let tmp = arg0;
      if (null != arg0) {
        tmp = closure_0(arg0);
      }
      return tmp;
    });
  }, []);
  if (null != draft) {
    if (null != first1) {
      if (null != views) {
        if (null != views1) {
          if (null != memo) {
            function isMissing(activity) {
              let hasItem = null != activity;
              if (hasItem) {
                const missingViews = memo.missingViews;
                hasItem = missingViews.includes(activity);
              }
              return hasItem;
            }
            function viewChoices(value) {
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
                    obj.label = intl.formatToPlainString(_modDef4370.qRfT8T, obj2);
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
            }
            const channelErrors = memo.channelErrors;
            const obj5 = {
              views: views1,
              personal: tmp2,
              draft,
              rows: null,
              setLaunchable: null,
              setPinnableInVoice: null,
              surfaceChoices: null,
              channelChoices: null,
              setActivity: null,
              setVoiceChannel: null,
              addAppChannel: null,
              removeAppChannel: null,
              renameAppChannel: null,
              setAppChannelView: null,
              canAddAppChannel: null,
              hasExistingAppChannel: null,
              appChannelLimitHint: null,
              channelError: null,
              missingNotice: null,
              unplacedNotice: null,
              isMissing: null,
              blocked: null,
              wire: null,
            };
            if (appChannels1 == null) {
              appChannels1 = [];
            }
            obj5.rows = tmp6(19100).conjureViewRows(draft, views1, appChannels1);
            obj5.setLaunchable = function setLaunchable(arg0) {
              closure_0 = arg0;
              return closure_11((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                let result = null;
                if (closure_0) {
                  result = conjureViewPlacement.conjureViewForSurface("activity", first1, views1);
                }
                obj.activity = result;
                return obj;
              });
            };
            obj5.setPinnableInVoice = function setPinnableInVoice(arg0) {
              closure_0 = arg0;
              return closure_11((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                let result = null;
                if (closure_0) {
                  result = null;
                  if (!closure_2) {
                    result = conjureViewPlacement.conjureViewForSurface("voice_channel", first1, views1);
                  }
                }
                obj.voiceChannel = result;
                return obj;
              });
            };
            obj5.surfaceChoices = function surfaceChoices(activity) {
              const obj = { value: null, label: null, missing: false };
              const intl = util.intl;
              obj.label = intl.string(_modDef4370.tkc5qm);
              items = [obj, ...viewChoices(activity)];
              return items;
            };
            obj5.channelChoices = function channelChoices(view) {
              return viewChoices(view);
            };
            obj5.setActivity = function setActivity(activity) {
              return closure_11((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.activity = activity;
                return obj;
              });
            };
            obj5.setVoiceChannel = function setVoiceChannel(voiceChannel) {
              return closure_11((arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.voiceChannel = voiceChannel;
                return obj;
              });
            };
            obj5.addAppChannel = function addAppChannel() {
              return closure_11((appChannels) => closure_0(closure_2[5]).addConjureViewAppChannel(appChannels, views1));
            };
            obj5.removeAppChannel = function removeAppChannel(key) {
              closure_0 = key;
              return closure_11((appChannels) => {
                const f143722 = () => null;
                const obj = {};
                const merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f143724(key);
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
            obj5.renameAppChannel = function renameAppChannel(key, arg1) {
              closure_0 = key;
              closure_1 = arg1;
              return closure_11((appChannels) => {
                const f143723 = (arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj.name = f143723;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f143724(key);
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
            obj5.setAppChannelView = function setAppChannelView(key, arg1) {
              closure_0 = key;
              closure_1 = arg1;
              return closure_11((appChannels) => {
                const f143724 = (arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj.view = f143724;
                  return obj;
                };
                let obj = {};
                let merged = Object.assign(appChannels);
                appChannels = appChannels.appChannels;
                obj.appChannels = appChannels.flatMap((key) => {
                  let tmp = key;
                  if (key.key === closure_0) {
                    items = f143724(key);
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
            let tmp20 = !tmp2;
            if (!tmp2) {
              tmp20 = views1.length > 0;
            }
            if (tmp20) {
              tmp20 = draft.appChannels.length < tmp6(7795).CONJURE_MAX_VIEW_APP_CHANNELS;
            }
            obj5.canAddAppChannel = tmp20;
            let appChannels = draft.appChannels;
            obj5.hasExistingAppChannel = appChannels.some((existing) => null != existing.existing);
            let intl = tmp6(1113).intl;
            const obj6 = { count: tmp6(7795).CONJURE_MAX_VIEW_APP_CHANNELS };
            obj5.appChannelLimitHint = intl.formatToPlainString(views(4370).K90CLK, obj6);
            obj5.channelError = function channelError(key) {
              value = channelErrors.get(key);
              if ("empty" === value) {
                const intl4 = util.intl;
                return intl4.string(_modDef4370["6Eeo8t"]);
              } else if ("too_long" === value) {
                const intl3 = util.intl;
                const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
                return intl3.formatToPlainString(_modDef4370["4dSq3U"], obj);
              } else if ("unusable" === value) {
                const intl2 = util.intl;
                return intl2.string(_modDef4370.CUlTpp);
              } else if ("duplicate" === value) {
                const intl = util.intl;
                return intl.string(_modDef4370.k4F0ZO);
              } else {
                return null;
              }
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
              let intl2 = tmp6(1113).intl;
              const obj7 = { views: null };
              let missingViews = memo.missingViews;
              const mapped = missingViews.map(viewName);
              obj7.views = mapped.join(", ");
              formatToPlainStringResult = intl2.formatToPlainString(tmp21(4370)["4k/FdZ"], obj7);
            }
            obj5.missingNotice = formatToPlainStringResult;
            let formatToPlainStringResult1 = null;
            if (0 !== memo.unplacedViews.length) {
              let intl3 = tmp6(1113).intl;
              const obj8 = { views: null };
              const unplacedViews = memo.unplacedViews;
              const mapped1 = unplacedViews.map((name) => name.name);
              obj8.views = mapped1.join(", ");
              formatToPlainStringResult1 = intl3.formatToPlainString(tmp21(4370)["9G0FW8"], obj8);
            }
            obj5.unplacedNotice = formatToPlainStringResult1;
            obj5.isMissing = isMissing;
            obj5.blocked = memo.blocked;
            const tmp6Result3 = tmp6(19100);
            const obj9 = { live: isConjureLiveResult, placed: views.placed };
            obj5.wire = tmp6(19100).conjureViewPlacementToSend(draft, first1, obj9);
            return obj5;
          }
        }
      }
    }
  }
  return null;
}
