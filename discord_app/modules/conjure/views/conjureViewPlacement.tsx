// === Module 19052: conjureViewPlacement ===

// Module 19052 (conjureViewPlacement)
import ConjureViewsTypes from "ConjureViewsTypes" /* 7827 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 19053 */;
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
          tmp2 = item.length <= id(7827).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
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
            let tmp3 = null;
          }
          return tmp3;
        }
        tmp = null != activity && set.has(activity);
        let tmp5 = null;
        if (!tmp4) {
          tmp5 = activity;
        }
        const obj = { activity: tmp5, voice_channel: null, app_channels: null };
        tmp4 = null != activity && set.has(activity);
        let tmp7 = null;
        if (!tmp6) {
          tmp7 = voiceChannel;
        }
        const obj2 = { wire: null, dropped: null };
        obj.voice_channel = tmp7;
        const found1 = appChannels.filter((view) => !set.has(view.view));
        obj.app_channels = found1.map((name) => ({ name: name.name, view: name.view }));
        obj2.wire = obj;
        tmp6 = null != voiceChannel && set.has(voiceChannel);
        let tmp9 = null;
        if (tmp8) {
          tmp9 = activity;
        }
        const obj3 = { activity: tmp9, voiceChannel: null, appChannels: null };
        tmp8 = null != activity && set.has(activity);
        let tmp11 = null;
        if (tmp10) {
          tmp11 = voiceChannel;
        }
        obj3.voiceChannel = tmp11;
        obj3.appChannels = found;
        obj2.dropped = obj3;
        tmp3 = obj2;
        tmp10 = null != voiceChannel && set.has(voiceChannel);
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
    channelName = function c() {

    };
  }
  buildAppChannels = buildAppChannels.buildAppChannels;
  if (buildAppChannels === undefined) {
    buildAppChannels = [];
  }
  let first = _slicedToArray(views.views, 1)[0];
  if (!views.placed) {
    if (!live) {
      if (null != first) {
        views = views.views;
        set = "activity";
        const first1 = views.filter((suggestedSurfaces) => {
          suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
          return suggestedSurfaces.includes(set);
        })[0];
        let id;
        if (first1 != null) {
          id = first1.id;
        }
        if (id == null) {
          id = null;
        }
        if (personal) {
          let tmp14 = null;
          if (null != id) {
            let obj2 = { activity: id, voiceChannel: null, appChannels: [] };
            tmp14 = obj2;
          }
          let tmp6 = tmp14;
        } else {
          set = "voice_channel";
          const first2 = views.filter((suggestedSurfaces) => {
            suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
            return suggestedSurfaces.includes(set);
          })[0];
          let id1;
          if (first2 != null) {
            id1 = first2.id;
          }
          if (id1 == null) {
            id1 = null;
          }
          set = "app_channel";
          let found = views.filter((suggestedSurfaces) => {
            suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
            return suggestedSurfaces.includes(set);
          });
          if (null == id) {
            if (null == id1) {
              tmp6 = null;
            }
          }
          let obj = { activity: id, voiceChannel: id1, appChannels: null };
          const _Set = Set;
          set = new Set();
          obj.appChannels = found.flatMap((name) => {
            items = [name.name.trim(), name.id];
            const found = items.find((item) => {
              const tmp2 = set(set2[2])(item);
              let tmp3 = "" !== tmp2;
              if (tmp3) {
                tmp3 = item.length <= set(set2[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              }
              if (tmp3) {
                tmp3 = !set.has(tmp2);
              }
              return tmp3;
            });
            if (null == found) {
              let items1 = [];
            } else {
              set.add(conjureAppChannelNameDefault(found));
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
          }).slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS);
          tmp6 = obj;
          const flatMapResult = found.flatMap((name) => {
            items = [name.name.trim(), name.id];
            const found = items.find((item) => {
              const tmp2 = set(set2[2])(item);
              let tmp3 = "" !== tmp2;
              if (tmp3) {
                tmp3 = item.length <= set(set2[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              }
              if (tmp3) {
                tmp3 = !set.has(tmp2);
              }
              return tmp3;
            });
            if (null == found) {
              let items1 = [];
            } else {
              set.add(conjureAppChannelNameDefault(found));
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
        if (tmp6 == null) {
          const obj3 = { activity: null, voiceChannel: null, appChannels: null };
          if (personal) {
            obj3.activity = first.id;
            first = [];
            obj3.appChannels = first;
          } else {
            items = [first];
            const _Set2 = Set;
            const set1 = new Set();
            closure_129_0 = set1;
            obj3.appChannels = items.flatMap((name) => {
              items = [name.name.trim(), name.id];
              const found = items.find((item) => {
                const tmp2 = set(set2[2])(item);
                let tmp3 = "" !== tmp2;
                if (tmp3) {
                  tmp3 = item.length <= set(set2[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
                }
                if (tmp3) {
                  tmp3 = !set.has(tmp2);
                }
                return tmp3;
              });
              if (null == found) {
                let items1 = [];
              } else {
                set.add(conjureAppChannelNameDefault(found));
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
      }
      if (personal) {
        let activity = tmp6.activity;
        if (activity == null) {
          const first3 = tmp6.appChannels[0];
          let view;
          if (first3 != null) {
            view = first3.view;
          }
          activity = view;
        }
        if (activity == null) {
          activity = null;
        }
        const obj4 = { activity, voiceChannel: null, appChannels: [] };
        let tmp22 = obj4;
      } else {
        tmp22 = tmp6;
        if (live) {
          tmp22 = tmp6;
          if (!views.placed) {
            const views1 = views.views;
            closure_131_1 = undefined;
            closure_131_2 = undefined;
            const first4 = _slicedToArray(views1, 1)[0];
            closure_131_0 = first4;
            let tmp25 = tmp6;
            if (null != first4) {
              const _Set3 = Set;
              const set2 = new Set(views1.map((id) => id.id));
              closure_131_1 = set2;
              const _Set4 = Set;
              const appChannels = tmp6.appChannels;
              const set3 = new Set(appChannels.map((item) => {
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
              closure_131_2 = set3;
              const flatMapResult1 = buildAppChannels.flatMap((name) => {
                const tmp = conjureAppChannelNameDefault(name);
                if ("" !== tmp) {
                  if (!set2.has(tmp)) {
                    set2.add(tmp);
                    let id = name;
                    if (!set.has(name)) {
                      id = set.id;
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
              const obj5 = {};
              let merged = Object.assign(tmp6);
              let items1 = [];
              HermesBuiltin.arraySpread(flatMapResult1, HermesBuiltin.arraySpread(tmp6.appChannels, 0));
              obj5.appChannels = items1.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS);
              tmp25 = obj5;
            }
            tmp22 = tmp25;
          }
        }
      }
      return tmp22;
    }
  }
  const mounts = views.mounts;
  closure_130_0 = channelName;
  const obj6 = { activity: mounts.activity, voiceChannel: mounts.voiceChannel, appChannels: null };
  const appChannels1 = mounts.appChannels;
  const substr = appChannels1.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS);
  obj6.appChannels = substr.map((name) => {
    name = name.name;
    let tmp = set(name.id);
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
  tmp6 = obj6;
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
    obj.appChannels = items.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS);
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
    let arr3 = tmp6;
    let tmp9 = conjureAppChannelNameDefault(tmp6);
    if ("" === tmp6) {
      let result = map.set(tmp4.key, "empty");
    } else if (arr3.length > ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
      let result1 = map.set(tmp4.key, "too_long");
    } else if ("" === tmp9) {
      let result2 = map.set(tmp4.key, "unusable");
    } else if (set1.has(tmp9)) {
      let result3 = map.set(tmp4.key, "duplicate");
    } else {
      let addResult = set1.add(tmp9);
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
    if (null != mounted) {
      if (view.private) {
        closure_0 = view;
        const someResult = mounted.some((name) => {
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
        if (!someResult) {
          let obj2 = { name: recordedName, view: view.view, private: true };
        }
        return obj2;
      }
    }
    obj2 = { name: recordedName, view: view.view };
    const obj3 = { name: recordedName, view: view.view };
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
    if (null != mounted) {
      if (view.private) {
        closure_0 = view;
        const someResult = mounted.some((name) => {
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
        if (!someResult) {
          let obj2 = { name: recordedName, view: view.view, private: true };
        }
        return obj2;
      }
    }
    obj2 = { name: recordedName, view: view.view };
    const obj3 = { name: recordedName, view: view.view };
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
          if (null != mounted) {
            if (view.private) {
              closure_0 = view;
              const someResult = mounted.some((name) => {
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
              if (!someResult) {
                let obj2 = { name: recordedName, view: view.view, private: true };
              }
              return obj2;
            }
          }
          obj2 = { name: recordedName, view: view.view };
          const obj3 = { name: recordedName, view: view.view };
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
  if (null != placed) {
    if (placed.placed) {
      const tmp2 = conjureViewPlacementForMissingViews(placed);
      if (null != tmp2) {
        const wire = tmp2.wire;
        const _Set = Set;
        const app_channels = wire.app_channels;
        set = new Set(app_channels.map((view) => view.view));
        let set1 = set;
        let newViewChannels = placed.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        const found = newViewChannels.filter((view) => !set1.has(view.view));
        let tmp18 = wire;
        if (0 !== found.length) {
          const obj2 = {};
          const merged = Object.assign(wire);
          items = [];
          HermesBuiltin.arraySpread(found.map((name) => ({ name: name.name, view: name.view })), HermesBuiltin.arraySpread(wire.app_channels, 0));
          obj2.app_channels = items.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS);
          tmp18 = obj2;
          const arraySpreadResult = HermesBuiltin.arraySpread(wire.app_channels, 0);
        }
        return tmp18;
      } else {
        const obj5 = { activity: null, voice_channel: null, app_channels: null };
        ({ activity: obj3.activity, voiceChannel: obj3.voice_channel, appChannels } = placed.mounts);
        obj5.app_channels = appChannels.map((name) => ({ name: name.name, view: name.view }));
        const _Set2 = Set;
        const app_channels1 = obj5.app_channels;
        set1 = new Set(app_channels1.map((view) => view.view));
        let newViewChannels1 = placed.newViewChannels;
        if (newViewChannels1 == null) {
          newViewChannels1 = [];
        }
        const found1 = newViewChannels1.filter((view) => !set1.has(view.view));
        let tmp3 = obj5;
        if (0 !== found1.length) {
          const obj = {};
          const merged1 = Object.assign(obj5);
          const items1 = [];
          HermesBuiltin.arraySpread(found1.map((name) => ({ name: name.name, view: name.view })), HermesBuiltin.arraySpread(obj5.app_channels, 0));
          obj.app_channels = items1.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS);
          tmp3 = obj;
          const arraySpreadResult5 = HermesBuiltin.arraySpread(obj5.app_channels, 0);
        }
        return tmp3;
      }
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