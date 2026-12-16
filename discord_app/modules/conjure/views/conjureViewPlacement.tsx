// === Module 19345: conjureViewPlacement ===

// Module 19345 (conjureViewPlacement)
import ConjureViewsTypes from "ConjureViewsTypes" /* 7899 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 19338 */;
import _slicedToArray from "module_32" /* 32 */;

require = fn;
function addConjureViewAppChannelForView(appChannels, views1, id) {
  if (appChannels.appChannels.length >= ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    return appChannels;
  } else {
    const found = views1.find((id) => id.id === closure_0);
    let tmp20 = appChannels;
    if (null != found) {
      const obj = {};
      const merged = Object.assign(appChannels);
      items = [];
      const items1 = [found.name.trim(), found.id];
      let found1 = items1.find((item) => {
        let tmp2 = "" !== conjureAppChannelNameDefault(item);
        if (tmp2) {
          tmp2 = item.length <= id(7899).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
        }
        return tmp2;
      });
      if (null == found1) {
        const tmp30Result = conjureAppChannelNameDefault(found.name.trim());
        const tmp32 = conjureAppChannelNameDefault(found.id);
        let arr = tmp30Result;
        if ("" === tmp30Result) {
          let str = "app";
          if ("" !== tmp32) {
            str = tmp32;
          }
          arr = str;
        }
        const CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH = ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
        let substr = arr;
        if (arr.length > CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
          let diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
          if (CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH > 0) {
            diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
            if (arr.charCodeAt(CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1) >= 55296) {
              diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              if (arr.charCodeAt(CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1) <= 56319) {
                diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1;
              }
            }
          }
          substr = arr.slice(0, diff);
        }
        found1 = substr;
      }
      appChannels = appChannels.appChannels;
      const _Set = Set;
      set = new Set(appChannels.map((item) => {
        ({ name, existing } = item);
        let recordedName;
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name.trim();
        }
        return conjureAppChannelNameDefault(recordedName);
      }));
      let num4 = 2;
      let tmp10 = found1;
      if (set.has(conjureAppChannelNameDefault(found1))) {
        while (true) {
          let _HermesInternal = HermesInternal;
          let combined = " " + num4;
          let _Math = Math;
          let bound = Math.max(1, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - combined.length);
          let substr1 = found1;
          if (found1.length > bound) {
            let diff1 = bound;
            if (bound > 0) {
              diff1 = bound;
              if (found1.charCodeAt(bound - 1) >= 55296) {
                diff1 = bound;
                if (found1.charCodeAt(bound - 1) <= 56319) {
                  diff1 = bound - 1;
                }
              }
            }
            substr1 = found1.slice(0, diff1);
          }
          let _HermesInternal2 = HermesInternal;
          let combined1 = "" + substr1.trimEnd() + combined;
          tmp10 = combined1;
          if (!set.has(conjureAppChannelNameDefault(combined1))) {
            break;
          } else {
            num4 = num4 + 1;
            continue;
          }
        }
      }
      const obj2 = { key: null, name: null, view: null };
      const sum = c4 + 1;
      c4 = sum;
      const _HermesInternal3 = HermesInternal;
      obj2.key = "channel-" + sum;
      obj2.name = tmp10;
      obj2.view = found.id;
      items[HermesBuiltin.arraySpread(appChannels.appChannels, 0)] = obj2;
      obj.appChannels = items;
      tmp20 = obj;
      const arraySpreadResult = HermesBuiltin.arraySpread(appChannels.appChannels, 0);
    }
    return tmp20;
  }
}
function placedViewIds(appChannels) {
  appChannels = appChannels.appChannels;
  set = new Set(appChannels.map((view) => view.view));
  if (null != appChannels.activity) {
    set.add(appChannels.activity);
  }
  if (null != appChannels.voiceChannel) {
    set.add(appChannels.voiceChannel);
  }
  return set;
}
function conjureAppChannelNameError(arg0, set1) {
  if ("" === arg0) {
    return "empty";
  } else if (arg0.length > ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
    return "too_long";
  } else {
    const tmp4 = conjureAppChannelNameDefault(arg0);
    let str = "unusable";
    if ("" !== tmp4) {
      let str2 = null;
      if (set1.has(tmp4)) {
        str2 = "duplicate";
      }
      str = str2;
    }
    return str;
  }
}
function sentName(nextResult) {
  ({ name, existing } = nextResult);
  let recordedName;
  if (existing != null) {
    recordedName = existing.recordedName;
  }
  if (recordedName == null) {
    recordedName = name.trim();
  }
  return recordedName;
}
function conjureViewPlacementForMissingViews(placed) {
  if (null != placed) {
    if (placed.placed) {
      if (0 !== placed.missingViews.length) {
        const _Set = Set;
        set = new Set(placed.missingViews);
        ({ activity, voiceChannel, appChannels } = placed.mounts);
        const found = appChannels.filter((view) => set.has(view.view));
        if (!tmp) {
          if (!tmp2) {
            if (0 === found.length) {
              return null;
            }
          }
          tmp2 = null != voiceChannel && set.has(voiceChannel);
        }
        const first = placed.views[0];
        let id;
        if (first != null) {
          id = first.id;
        }
        if (id == null) {
          id = null;
        }
        tmp = null != activity && set.has(activity);
        let tmp6 = activity;
        if (tmp5) {
          tmp6 = id;
        }
        const obj = { activity: tmp6, voice_channel: null, app_channels: null };
        tmp5 = null != activity && set.has(activity);
        let tmp8 = voiceChannel;
        if (tmp7) {
          tmp8 = id;
        }
        const obj2 = { wire: null, dropped: null };
        obj.voice_channel = tmp8;
        const found1 = appChannels.filter((view) => !set.has(view.view));
        obj.app_channels = found1.map((name) => ({ name: name.name, view: name.view }));
        obj2.wire = obj;
        tmp7 = null != voiceChannel && set.has(voiceChannel);
        let tmp10 = null;
        if (tmp9) {
          tmp10 = null;
          if (null == id) {
            tmp10 = activity;
          }
        }
        const obj3 = { activity: tmp10, voiceChannel: null, appChannels: null };
        tmp9 = null != activity && set.has(activity);
        let tmp12 = null;
        if (tmp11) {
          tmp12 = null;
          if (null == id) {
            tmp12 = voiceChannel;
          }
        }
        obj3.voiceChannel = tmp12;
        obj3.appChannels = found;
        obj2.dropped = obj3;
        return obj2;
      }
    }
  }
  return null;
}
let c4 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/views/conjureViewPlacement.tsx");

export function initialConjureViewPlacement(views, buildAppChannels) {
  ({ personal, live, channelName } = buildAppChannels);
  if (channelName === undefined) {
    channelName = function u() {

    };
  }
  buildAppChannels = buildAppChannels.buildAppChannels;
  if (buildAppChannels === undefined) {
    buildAppChannels = [];
  }
  if (!views.placed) {
    if (!live) {
      if (0 !== views.views.length) {
        const views1 = views.views;
        const first = _slicedToArray(views1, 1)[0];
        if (null == first) {
          const obj3 = { activity: null, voiceChannel: null, appChannels: [] };
          let obj = obj3;
        } else if (personal) {
          const obj4 = { activity: first.id, voiceChannel: null, appChannels: [] };
          obj = obj4;
        } else {
          let found = views1.filter((suggestedSurfaces) => {
            suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
            return suggestedSurfaces.includes("app_channel");
          });
          obj = { activity: null, voiceChannel: null, appChannels: null };
          ({ id: obj.activity, id: obj.voiceChannel } = first);
          let obj2 = found;
          if (!views1.some((suggestedSurfaces) => suggestedSurfaces.suggestedSurfaces.length > 0)) {
            items = [first];
            obj2 = items;
          }
          const _Set = Set;
          set = new Set();
          let id2 = set;
          obj.appChannels = obj2.flatMap((name) => {
            items = [name.name.trim(), name.id];
            const found = items.find((item) => {
              const tmp2 = set(set2[2])(item);
              let tmp3 = "" !== tmp2;
              if (tmp3) {
                tmp3 = item.length <= id2(set2[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              }
              if (tmp3) {
                tmp3 = !set.has(tmp2);
              }
              return tmp3;
            });
            if (null == found) {
              let items1 = [];
            } else {
              id2.add(conjureAppChannelNameDefault(found));
              const obj = { key: null, name: null, view: null };
              const sum = c4 + 1;
              c4 = sum;
              const _HermesInternal = HermesInternal;
              obj.key = "channel-" + sum;
              obj.name = found;
              obj.view = name.id;
              items1 = [obj];
            }
            return items1;
          }).slice(0, id2(7899).CONJURE_MAX_VIEW_APP_CHANNELS);
          const flatMapResult = obj2.flatMap((name) => {
            items = [name.name.trim(), name.id];
            const found = items.find((item) => {
              const tmp2 = set(set2[2])(item);
              let tmp3 = "" !== tmp2;
              if (tmp3) {
                tmp3 = item.length <= id2(set2[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              }
              if (tmp3) {
                tmp3 = !set.has(tmp2);
              }
              return tmp3;
            });
            if (null == found) {
              let items1 = [];
            } else {
              id2.add(conjureAppChannelNameDefault(found));
              const obj = { key: null, name: null, view: null };
              const sum = c4 + 1;
              c4 = sum;
              const _HermesInternal = HermesInternal;
              obj.key = "channel-" + sum;
              obj.name = found;
              obj.view = name.id;
              items1 = [obj];
            }
            return items1;
          });
        }
      }
      if (personal) {
        let activity = obj.activity;
        if (activity == null) {
          const first1 = obj.appChannels[0];
          let view;
          if (first1 != null) {
            view = first1.view;
          }
          activity = view;
        }
        if (activity == null) {
          activity = null;
        }
        const views3 = views.views;
        id2 = activity;
        const first2 = _slicedToArray(views3, 1)[0];
        let tmp27 = null;
        if (null != first2) {
          if (null == activity) {
            activity = first2.id;
          }
          tmp27 = activity;
        }
        const obj5 = { activity: tmp27, voiceChannel: null, appChannels: [] };
        return obj5;
      } else {
        const obj6 = {};
        let merged = Object.assign(obj);
        let id = obj.activity;
        views = views.views;
        id2 = id;
        const first3 = _slicedToArray(views, 1)[0];
        let tmp15 = null;
        if (null != first3) {
          if (null == id) {
            id = first3.id;
          }
          tmp15 = id;
        }
        obj6.activity = tmp15;
        id2 = obj.voiceChannel;
        const views2 = views.views;
        const first4 = _slicedToArray(views2, 1)[0];
        let tmp17 = null;
        if (null != first4) {
          if (null == id2) {
            id2 = first4.id;
          }
          tmp17 = id2;
        }
        obj6.voiceChannel = tmp17;
        let tmp18 = obj6;
        if (live) {
          tmp18 = obj6;
          if (!views.placed) {
            const views4 = views.views;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            const first5 = _slicedToArray(views4, 1)[0];
            closure_130_0 = first5;
            let tmp20 = obj6;
            if (null != first5) {
              const _Set2 = Set;
              const set1 = new Set(views4.map((id) => id.id));
              closure_130_1 = set1;
              const _Set3 = Set;
              const appChannels = obj6.appChannels;
              const set2 = new Set(appChannels.map((item) => {
                ({ name, existing } = item);
                let recordedName;
                if (existing != null) {
                  recordedName = existing.recordedName;
                }
                if (recordedName == null) {
                  recordedName = name.trim();
                }
                return set(set2[2])(recordedName);
              }));
              closure_130_2 = set2;
              const flatMapResult1 = buildAppChannels.flatMap((name) => {
                const tmp = conjureAppChannelNameDefault(name);
                if ("" !== tmp) {
                  if (!set2.has(tmp)) {
                    set2.add(tmp);
                    let id = name;
                    if (!set.has(name)) {
                      id = id2.id;
                    }
                    const obj = { key: null, name: null, view: null };
                    const sum = c4 + 1;
                    c4 = sum;
                    const _HermesInternal = HermesInternal;
                    obj.key = "channel-" + sum;
                    obj.name = name;
                    obj.view = id;
                    items = [obj];
                  }
                  return items;
                }
                items = [];
              });
              const obj7 = {};
              const merged1 = Object.assign(obj6);
              let items1 = [];
              HermesBuiltin.arraySpread(flatMapResult1, HermesBuiltin.arraySpread(obj6.appChannels, 0));
              obj7.appChannels = items1.slice(0, id2(7899).CONJURE_MAX_VIEW_APP_CHANNELS);
              tmp20 = obj7;
            }
            tmp18 = tmp20;
          }
        }
        return tmp18;
      }
    }
  }
  const mounts = views.mounts;
  closure_129_0 = channelName;
  const obj8 = { activity: mounts.activity, voiceChannel: mounts.voiceChannel, appChannels: null };
  const appChannels1 = mounts.appChannels;
  const substr = appChannels1.slice(0, id2(7899).CONJURE_MAX_VIEW_APP_CHANNELS);
  obj8.appChannels = substr.map((name) => {
    name = name.name;
    let tmp = id2(name.id);
    if (tmp == null) {
      tmp = name;
    }
    const obj = {};
    const obj2 = { key: null, name: tmp, view: name.view };
    const sum = c4 + 1;
    c4 = sum;
    obj2.key = "channel-" + sum;
    const merged = Object.assign(obj2);
    obj.existing = { currentName: tmp, recordedName: name };
    return obj;
  });
  obj = obj8;
}
export function withConjureNewViewChannels(appChannels, views) {
  appChannels = appChannels.appChannels;
  set = new Set(appChannels.map((view) => view.view));
  let newViewChannels = views.newViewChannels;
  if (newViewChannels == null) {
    newViewChannels = [];
  }
  const found = newViewChannels.filter((view) => !set.has(view.view));
  let tmp2 = appChannels;
  if (0 !== found.length) {
    let obj = {};
    const merged = Object.assign(appChannels);
    items = [];
    HermesBuiltin.arraySpread(found.map((item) => {
      const obj = { key: null, name, view };
      sum = sum + 1;
      ({ name, view } = item);
      obj.key = "channel-" + sum;
      return obj;
    }), HermesBuiltin.arraySpread(appChannels.appChannels, 0));
    obj.appChannels = items.slice(0, set(7899).CONJURE_MAX_VIEW_APP_CHANNELS);
    tmp2 = obj;
    const arraySpreadResult = HermesBuiltin.arraySpread(appChannels.appChannels, 0);
  }
  return tmp2;
}
export function addConjureViewAppChannel(appChannels, arr) {
  if (appChannels.appChannels.length < ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    if (0 !== arr.length) {
      const _Set = Set;
      appChannels = appChannels.appChannels;
      set = new Set(appChannels.map((view) => view.view));
      if (null != appChannels.activity) {
        set.add(appChannels.activity);
      }
      if (null != appChannels.voiceChannel) {
        set.add(appChannels.voiceChannel);
      }
      let found = arr.find((id) => !set.has(id.id));
      if (found == null) {
        found = arr[0];
      }
      return addConjureViewAppChannelForView(appChannels, arr, found.id);
    }
  }
  return appChannels;
}
export { addConjureViewAppChannelForView };
export function conjureViewRows(first1, views1, items3) {
  let appChannels = first1;
  closure_1 = items3;
  set = set1;
  if (set1 === undefined) {
    const _Set = Set;
    set = new Set();
  }
  let set2;
  appChannels = first1.appChannels;
  set1 = new Set(appChannels.map((view) => view.view));
  if (null != first1.activity) {
    set1.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set1.add(first1.voiceChannel);
  }
  set2 = new Set(views1.map((id) => id.id));
  const appChannels1 = first1.appChannels;
  const set3 = new Set(appChannels1.map((view) => view.view));
  if (null != first1.activity) {
    set3.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set3.add(first1.voiceChannel);
  }
  items = [...set3];
  let found = items.filter((item) => !set2.has(item));
  const items1 = [
    ...views1.map((id) => {
      id = id.id;
      appChannels = id.appChannels;
      const found = appChannels.filter((view) => view.view === closure_0);
      const mapped = found.map((key) => {
        const obj = { key: key.key, name: null, creates: null };
        const existing = key.existing;
        let currentName;
        if (existing != null) {
          currentName = existing.currentName;
        }
        if (currentName == null) {
          currentName = closure_1(set[2])(key.name);
        }
        obj.name = currentName;
        closure_0 = key;
        obj.creates = !items3.some((name) => {
          ({ name, existing } = closure_0);
          let recordedName;
          if (existing != null) {
            recordedName = existing.recordedName;
          }
          if (recordedName == null) {
            recordedName = name.trim();
          }
          return name.name === items3(set[2])(recordedName);
        });
        return obj;
      });
      const obj = { view: id, name: id.name, missing: false, channels: mapped.map((name) => name.name), createsChannel: mapped.some((creates) => creates.creates), appChannels: mapped };
      if (set.has(id)) {
        if (0 === mapped.length) {
          obj.status = "cant_add";
        }
        return obj;
      }
      if (!set1.has(id)) {
        obj.status = "unplaced";
      }
    }),
    ...found.map((view) => {
      appChannels = view;
      appChannels = appChannels.appChannels;
      const found = appChannels.filter((view) => view.view === closure_0);
      const mapped = found.map((key) => {
        const obj = { key: key.key, name: null, creates: null };
        const existing = key.existing;
        let currentName;
        if (existing != null) {
          currentName = existing.currentName;
        }
        if (currentName == null) {
          currentName = closure_1(set[2])(key.name);
        }
        obj.name = currentName;
        closure_0 = key;
        obj.creates = !items3.some((name) => {
          ({ name, existing } = closure_0);
          let recordedName;
          if (existing != null) {
            recordedName = existing.recordedName;
          }
          if (recordedName == null) {
            recordedName = name.trim();
          }
          return name.name === items3(set[2])(recordedName);
        });
        return obj;
      });
      return { view, name: view, missing: true, channels: mapped.map((name) => name.name), createsChannel: mapped.some((creates) => creates.creates), appChannels: mapped };
    })
  ];
  return items1;
}
export function conjureViewForSurface(activity, activity, views1) {
  closure_0 = activity;
  let tmp = "activity" === activity ? activity.activity : activity.voiceChannel;
  closure_1 = tmp;
  if (null == tmp) {
    let found = views1.find((suggestedSurfaces) => {
      suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
      return suggestedSurfaces.includes(closure_0);
    });
    if (found == null) {
      found = views1[0];
    }
    let id;
    if (found != null) {
      id = found.id;
    }
    if (id == null) {
      id = null;
    }
    tmp = id;
  }
  return tmp;
}
export { conjureAppChannelNameError };
export function checkConjureViewPlacement(appChannels, arr) {
  new Set(arr.map((id) => id.id));
  const tmp2 = placedViewIds(appChannels);
  items = [...tmp2];
  const found = items.filter((item) => !set.has(item));
  const map = new Map();
  const set1 = new Set();
  const iter = appChannels.appChannels[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = nextResult;
    let tmp6 = sentName(nextResult);
    let tmp7 = tmp6;
    let tmp9 = conjureAppChannelNameError(tmp6, set1);
    if (null != tmp9) {
      let result = map.set(tmp4.key, tmp10);
    } else {
      let addResult = set1.add(conjureAppChannelNameDefault(tmp7));
    }
    continue;
  }
  return { channelErrors: map, missingViews: found, unplacedViews: arr.filter((id) => !set.has(id.id)), blocked: map.size > 0 || found.length > 0 };
}
export function conjureViewPlacementWire(activity) {
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = null;
  }
  c0 = tmp;
  const obj = { activity: activity.activity, voice_channel: activity.voiceChannel, app_channels: null };
  const appChannels = activity.appChannels;
  obj.app_channels = appChannels.map((view) => {
    ({ name, existing } = view);
    let recordedName;
    if (existing != null) {
      recordedName = existing.recordedName;
    }
    if (recordedName == null) {
      recordedName = name.trim();
    }
    let obj3 = null != mounted;
    if (obj3) {
      closure_0 = view;
      obj3 = !mounted.some((name) => {
        ({ name, existing } = closure_0);
        let recordedName;
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name.trim();
        }
        return name.name === items3(set[2])(recordedName);
      });
    }
    let _private = obj3;
    if (obj3) {
      _private = view.private;
    }
    if (_private) {
      _private = { private: true };
    }
    const merged = Object.assign(_private);
    if (obj3) {
      obj3 = null != view.originalName;
    }
    if (obj3) {
      obj3 = conjureAppChannelNameDefault(view.originalName) !== conjureAppChannelNameDefault(recordedName);
      const tmp5 = conjureAppChannelNameDefault(view.originalName);
    }
    if (obj3) {
      obj3 = { custom_name: true };
    }
    const merged1 = Object.assign(obj3);
    return { name: recordedName, view: view.view };
  });
  return obj;
}
export function conjureViewPlacementToSend(first1, arg1, mounted) {
  mounted = undefined;
  ({ live, placed } = mounted);
  if (mounted === undefined) {
    mounted = null;
  }
  const obj = { activity: first1.activity, voice_channel: first1.voiceChannel, app_channels: null };
  const appChannels1 = first1.appChannels;
  obj.app_channels = appChannels1.map((view) => {
    ({ name, existing } = view);
    let recordedName;
    if (existing != null) {
      recordedName = existing.recordedName;
    }
    if (recordedName == null) {
      recordedName = name.trim();
    }
    let obj3 = null != mounted;
    if (obj3) {
      closure_0 = view;
      obj3 = !mounted.some((name) => {
        ({ name, existing } = closure_0);
        let recordedName;
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name.trim();
        }
        return name.name === items3(set[2])(recordedName);
      });
    }
    let _private = obj3;
    if (obj3) {
      _private = view.private;
    }
    if (_private) {
      _private = { private: true };
    }
    const merged = Object.assign(_private);
    if (obj3) {
      obj3 = null != view.originalName;
    }
    if (obj3) {
      obj3 = conjureAppChannelNameDefault(view.originalName) !== conjureAppChannelNameDefault(recordedName);
      const tmp5 = conjureAppChannelNameDefault(view.originalName);
    }
    if (obj3) {
      obj3 = { custom_name: true };
    }
    const merged1 = Object.assign(obj3);
    return { name: recordedName, view: view.view };
  });
  const app_channels = obj.app_channels;
  if (live) {
    if (!placed) {
      if (!app_channels.some((item) => item.private)) {
        mounted(12);
        let tmp5 = null;
        closure_129_0 = null;
        ({ activity: obj3.activity, voiceChannel: obj3.voice_channel, appChannels } = arg1);
        { activity: null, voice_channel: null, app_channels: null }.app_channels = appChannels.map((view) => {
          ({ name, existing } = view);
          let recordedName;
          if (existing != null) {
            recordedName = existing.recordedName;
          }
          if (recordedName == null) {
            recordedName = name.trim();
          }
          let obj3 = null != mounted;
          if (obj3) {
            closure_0 = view;
            obj3 = !mounted.some((name) => {
              ({ name, existing } = closure_0);
              let recordedName;
              if (existing != null) {
                recordedName = existing.recordedName;
              }
              if (recordedName == null) {
                recordedName = name.trim();
              }
              return name.name === items3(set[2])(recordedName);
            });
          }
          let _private = obj3;
          if (obj3) {
            _private = view.private;
          }
          if (_private) {
            _private = { private: true };
          }
          const merged = Object.assign(_private);
          if (obj3) {
            obj3 = null != view.originalName;
          }
          if (obj3) {
            obj3 = conjureAppChannelNameDefault(view.originalName) !== conjureAppChannelNameDefault(recordedName);
            const tmp5 = conjureAppChannelNameDefault(view.originalName);
          }
          if (obj3) {
            obj3 = { custom_name: true };
          }
          const merged1 = Object.assign(obj3);
          return { name: recordedName, view: view.view };
        });
        const obj4 = { activity: null, voice_channel: null, app_channels: null };
      }
      return tmp5;
    }
  }
  tmp5 = obj;
}
export { conjureViewPlacementForMissingViews };
export function conjureViewPlacementForPublish(placed) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  if (null != placed) {
    if (placed.placed) {
      const first = placed.views[0];
      let id;
      if (first != null) {
        id = first.id;
      }
      if (id == null) {
        id = null;
      }
      const tmp4 = conjureViewPlacementForMissingViews(placed);
      if (null != tmp4) {
        let wire = tmp4.wire;
      } else {
        wire = { activity: placed.mounts.activity, voice_channel: placed.mounts.voiceChannel, app_channels: null };
        const appChannels = placed.mounts.appChannels;
        wire.app_channels = appChannels.map((name) => ({ name: name.name, view: name.view }));
      }
      if (flag) {
        let activity1 = wire.activity;
        if (activity1 == null) {
          const first1 = placed.mounts.appChannels[0];
          let view;
          if (first1 != null) {
            view = first1.view;
          }
          activity1 = view;
        }
        if (activity1 == null) {
          activity1 = null;
        }
        const views = placed.views;
        set = activity1;
        const first2 = _slicedToArray(views, 1)[0];
        let tmp28 = null;
        if (null != first2) {
          if (null == activity1) {
            activity1 = first2.id;
          }
          tmp28 = activity1;
        }
        const obj2 = { activity: tmp28, voice_channel: null, app_channels: [] };
        let tmp13 = obj2;
      } else {
        const obj3 = {};
        const merged = Object.assign(wire);
        let activity = wire.activity;
        if (activity == null) {
          activity = id;
        }
        obj3.activity = activity;
        let voice_channel = wire.voice_channel;
        if (voice_channel == null) {
          voice_channel = id;
        }
        obj3.voice_channel = voice_channel;
        const _Set = Set;
        const app_channels = obj3.app_channels;
        set = new Set(app_channels.map((view) => view.view));
        let newViewChannels = placed.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        const found = newViewChannels.filter((view) => !set.has(view.view));
        tmp13 = obj3;
        if (0 !== found.length) {
          const obj4 = {};
          const merged1 = Object.assign(obj3);
          items = [];
          HermesBuiltin.arraySpread(found.map((name) => ({ name: name.name, view: name.view })), HermesBuiltin.arraySpread(obj3.app_channels, 0));
          obj4.app_channels = items.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS);
          tmp13 = obj4;
          const arraySpreadResult = HermesBuiltin.arraySpread(obj3.app_channels, 0);
        }
      }
      return tmp13;
    }
  }
  return null;
}
export function conjureViewPlacementNeeded(views) {
  let tmp = null != views;
  if (tmp) {
    const placed = views.placed;
    let tmp2 = !placed;
    if (placed) {
      tmp2 = views.missingViews.length > 0;
    }
    tmp = tmp2;
  }
  return tmp;
}
export function conjureViewPlacementCreatedChannels(draft, appChannels) {
  appChannels = draft.appChannels;
  return appChannels.filter((item) => {
    appChannels = item;
    return !appChannels.some((name) => {
      ({ name, existing } = closure_0);
      let recordedName;
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name.trim();
      }
      return name.name === items3(set[2])(recordedName);
    });
  }).length;
}
export function conjureViewPlacementCreatedRows(first1, items4) {
  const appChannels = first1.appChannels;
  const found = appChannels.filter((item) => {
    items4 = item;
    return !items4.some((name) => {
      ({ name, existing } = closure_0);
      let recordedName;
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name.trim();
      }
      return name.name === items3(set[2])(recordedName);
    });
  });
  return found.map((key) => {
    const obj = { key: key.key, label: "#" + conjureAppChannelNameDefault(key.name), isPrivate: null };
    let flag = key.private;
    if (flag == null) {
      flag = false;
    }
    obj.isPrivate = flag;
    return obj;
  });
}