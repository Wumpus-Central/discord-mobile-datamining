// discord_app/modules/conjure/views/conjureViewPlacement.tsx
import apply from "../../../../_runtime/00012_apply.js";
import ConjureViewsTypes from "ConjureViewsTypes.tsx";
import conjureAppChannelNameDefault from "conjureAppChannelName.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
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
        const first = placed.views[0];
        let id;
        if (first != null) {
          id = first.id;
        }
        if (id == null) {
          id = null;
        }
        ({ activity, voiceChannel, appChannels } = placed.mounts);
        let found = appChannels.filter((view) => set.has(view.view));
        if (!tmp2) {
          if (!tmp3) {
            if (0 === found.length) {
              return null;
            }
          }
          tmp3 = null != voiceChannel && set.has(voiceChannel);
        }
        tmp2 = null != activity && set.has(activity);
        const flatMapResult = appChannels.flatMap((view) => {
          if (set.has(view.view)) {
            if (null == id) {
              items = [];
            } else {
              const obj = {};
              const merged = Object.assign(view);
              obj.view = tmp;
              items = [obj];
            }
          } else {
            const items1 = [view];
            return items1;
          }
        });
        let tmp5 = null;
        if (!tmp4) {
          tmp5 = activity;
        }
        let obj = { activity: tmp5, voice_channel: null, app_channels: null };
        tmp4 = null != activity && set.has(activity);
        let tmp7 = null;
        if (!tmp6) {
          tmp7 = voiceChannel;
        }
        const obj2 = { wire: null, moved: null, dropped: null };
        obj.voice_channel = tmp7;
        obj.app_channels = flatMapResult.map((name) => ({ name: name.name, view: name.view }));
        obj2.wire = obj;
        if (null == id) {
          items = [];
        } else {
          items = found.map((item) => {
            const obj = {};
            const merged = Object.assign(item);
            obj.view = id;
            return obj;
          });
        }
        obj2.moved = items;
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
        if (null != id) {
          found = [];
        }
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
    channelName = function s() {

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
          }).slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS);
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
              obj5.appChannels = items1.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS);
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
  const substr = appChannels1.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS);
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
  if (null != appChannels.activity) {
    set.add(appChannels.activity);
  }
  if (null != appChannels.voiceChannel) {
    set.add(appChannels.voiceChannel);
  }
  let newViewChannels = views.newViewChannels;
  if (newViewChannels == null) {
    newViewChannels = [];
  }
  const found = newViewChannels.filter((view) => !set.has(view.view));
  let tmp3 = appChannels;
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
    obj.appChannels = items.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS);
    tmp3 = obj;
    const arraySpreadResult = HermesBuiltin.arraySpread(appChannels.appChannels, 0);
  }
  return tmp3;
}
export function addConjureViewAppChannel(appChannels, arr) {
  if (appChannels.appChannels.length < ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    if (0 !== arr.length) {
      const _Set2 = Set;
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
      const obj = {};
      const merged = Object.assign(appChannels);
      items = [];
      const name = found.name;
      const appChannels1 = appChannels.appChannels;
      const _Set = Set;
      const set1 = new Set(appChannels1.map((item) => {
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
      let num2 = 2;
      let tmp14 = name;
      if (set1.has(conjureAppChannelNameDefault(name))) {
        const _HermesInternal = HermesInternal;
        const combined = "" + name + " " + num2;
        tmp14 = combined;
        while (tmp16(conjureAppChannelNameDefault(combined))) {
          num2 = num2 + 1;
          continue;
        }
      }
      const obj2 = { key: null, name: null, view: null };
      const sum = c4 + 1;
      c4 = sum;
      const _HermesInternal2 = HermesInternal;
      obj2.key = "channel-" + sum;
      obj2.name = tmp14;
      obj2.view = found.id;
      items[HermesBuiltin.arraySpread(appChannels.appChannels, 0)] = obj2;
      obj.appChannels = items;
      return obj;
    }
  }
  return appChannels;
}
export function conjureViewRows(first1, views1, appChannels1) {
  let appChannels = first1;
  closure_1 = appChannels1;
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
  appChannels1 = first1.appChannels;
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
      const obj = {
        view: id,
        name: id.name,
        missing: false,
        channels: found.map((existing) => {
          existing = existing.existing;
          let currentName;
          if (existing != null) {
            currentName = existing.currentName;
          }
          if (currentName == null) {
            currentName = appChannels1(19027)(existing.name);
          }
          return currentName;
        }),
        createsChannel: found.some((item) => {
          closure_0 = item;
          return !appChannels1.some((name) => {
            ({ name, existing } = closure_0);
            let recordedName;
            if (existing != null) {
              recordedName = existing.recordedName;
            }
            if (recordedName == null) {
              recordedName = name.trim();
            }
            return name.name === appChannels1(19027)(recordedName);
          });
        })
      };
      if (set.has(id)) {
        if (0 === found.length) {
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
      return {
        view,
        name: view,
        missing: true,
        channels: found.map((existing) => {
          existing = existing.existing;
          let currentName;
          if (existing != null) {
            currentName = existing.currentName;
          }
          if (currentName == null) {
            currentName = appChannels1(19027)(existing.name);
          }
          return currentName;
        }),
        createsChannel: found.some((item) => {
          closure_0 = item;
          return !appChannels1.some((name) => {
            ({ name, existing } = closure_0);
            let recordedName;
            if (existing != null) {
              recordedName = existing.recordedName;
            }
            if (recordedName == null) {
              recordedName = name.trim();
            }
            return name.name === appChannels1(19027)(recordedName);
          });
        })
      };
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
    return { name: recordedName, view: view.view };
  });
  return obj;
}
export function conjureViewPlacementToSend(first1, arg1, arg2) {
  const obj = { activity: first1.activity, voice_channel: first1.voiceChannel, app_channels: null };
  const appChannels1 = first1.appChannels;
  ({ live, placed } = arg2);
  obj.app_channels = appChannels1.map((view) => {
    ({ name, existing } = view);
    let recordedName;
    if (existing != null) {
      recordedName = existing.recordedName;
    }
    if (recordedName == null) {
      recordedName = name.trim();
    }
    return { name: recordedName, view: view.view };
  });
  if (live) {
    if (!placed) {
      apply;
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
        return { name: recordedName, view: view.view };
      });
      let tmp4 = null;
      const obj4 = { activity: null, voice_channel: null, app_channels: null };
    }
    return tmp4;
  }
  tmp4 = obj;
}
export { conjureViewPlacementForMissingViews };
export function conjureViewPlacementForPublish(placed) {
  if (null != placed) {
    if (placed.placed) {
      const tmp2 = conjureViewPlacementForMissingViews(placed);
      if (null != tmp2) {
        const wire = tmp2.wire;
        const _Set = Set;
        items = [, ];
        ({ activity: arr4[0], voice_channel: arr4[1], app_channels } = wire);
        HermesBuiltin.arraySpread(app_channels.map((view) => view.view), 2);
        set = new Set(items);
        let set1 = set;
        let newViewChannels = placed.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        const found = newViewChannels.filter((view) => !set1.has(view.view));
        let tmp21 = wire;
        if (0 !== found.length) {
          const obj2 = {};
          const merged = Object.assign(wire);
          const items1 = [];
          HermesBuiltin.arraySpread(found.map((name) => ({ name: name.name, view: name.view })), HermesBuiltin.arraySpread(wire.app_channels, 0));
          obj2.app_channels = items1.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS);
          tmp21 = obj2;
          const arraySpreadResult6 = HermesBuiltin.arraySpread(wire.app_channels, 0);
        }
        return tmp21;
      } else {
        const obj5 = { activity: null, voice_channel: null, app_channels: null };
        ({ activity: obj3.activity, voiceChannel: obj3.voice_channel, appChannels } = placed.mounts);
        obj5.app_channels = appChannels.map((name) => ({ name: name.name, view: name.view }));
        const _Set2 = Set;
        const items2 = [, ];
        ({ activity: arr8[0], voice_channel: arr8[1], app_channels: app_channels2 } = obj5);
        HermesBuiltin.arraySpread(app_channels2.map((view) => view.view), 2);
        set1 = new Set(items2);
        let newViewChannels1 = placed.newViewChannels;
        if (newViewChannels1 == null) {
          newViewChannels1 = [];
        }
        const found1 = newViewChannels1.filter((view) => !set1.has(view.view));
        let tmp3 = obj5;
        if (0 !== found1.length) {
          const obj = {};
          const merged1 = Object.assign(obj5);
          const items3 = [];
          HermesBuiltin.arraySpread(found1.map((name) => ({ name: name.name, view: name.view })), HermesBuiltin.arraySpread(obj5.app_channels, 0));
          obj.app_channels = items3.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS);
          tmp3 = obj;
          const arraySpreadResult9 = HermesBuiltin.arraySpread(obj5.app_channels, 0);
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
      return name.name === appChannels1(19027)(recordedName);
    });
  }).length;
}