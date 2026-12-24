// discord_app/modules/conjure/publish/useConjurePublishChannelNames.tsx
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import conjureAppChannelNameDefault from "../views/conjureAppChannelName.tsx";
import conjurePublishChanges from "conjurePublishChanges.tsx";
import conjureViewPlacement from "../views/conjureViewPlacement.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePendingViewPlacementStore from "../views/ConjurePendingViewPlacementStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function computeChannelNames(stateFromStores, views, app_channels, mapped, arg4) {
  dependencyMap = arg4;
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  set = null;
  if (null != app_channels) {
    const _Set = Set;
    app_channels = app_channels.app_channels;
    set = new Set(app_channels.map((name) => dependencyMap(views[13])(name.name)));
  }
  let found;
  if (views != null) {
    const appChannels = views.mounts.appChannels;
    found = appChannels.filter((id) => {
      id = id.id;
      const hasItem = mapped.includes(id);
      if (hasItem) {
        return !hasItem;
      } else if (null != set) {
        let placed = set.has(conjureAppChannelNameDefault(id.name));
      } else {
        placed = views.placed;
        if (!placed) {
          const renamableAppChannelIds = views.renamableAppChannelIds;
          let hasItem1;
          if (renamableAppChannelIds != null) {
            hasItem1 = renamableAppChannelIds.includes(id);
          }
          placed = hasItem1;
        }
      }
    });
  }
  if (found == null) {
    found = [];
  }
  let found1;
  if (stateFromStores != null) {
    found1 = stateFromStores.filter((id) => {
      id = id.id;
      let hasItem;
      if (views != null) {
        const renamableAppChannelIds = views.renamableAppChannelIds;
        if (renamableAppChannelIds != null) {
          hasItem = renamableAppChannelIds.includes(id);
        }
      }
      if (hasItem) {
        hasItem = found.some((id) => id.id === id);
      }
      return hasItem;
    });
  }
  if (found1 == null) {
    found1 = [];
  }
  if (null != stateFromStores) {
    if (null != views) {
      if (0 !== views.views.length) {
        let newAppChannels;
        if (views != null) {
          newAppChannels = views.newAppChannels;
        }
        if (newAppChannels == null) {
          newAppChannels = [];
        }
        let found2 = newAppChannels.filter((item) => {
          let hasItem = null == set;
          if (!hasItem) {
            hasItem = set.has(item);
          }
          return hasItem;
        });
      }
      mapped = found1.map((item) => {
        ({ id, name } = item);
        let str = dependencyMap[id];
        if (str == null) {
          str = name;
        }
        const tmpResult = conjureAppChannelNameDefault(str.trim());
        const entry = { key: id, value: str, slug: tmpResult, changed: str !== name && tmpResult !== name };
        const merged = Object.assign(entry);
        return { id };
      });
      found1 = found2.map((proposedName) => {
        const combined = "added:" + proposedName;
        let str = dependencyMap[combined];
        if (str == null) {
          str = proposedName;
        }
        const tmp2Result = conjureAppChannelNameDefault(str.trim());
        const entry = {
          key: combined,
          value: str,
          slug: tmp2Result,
          changed: str !== proposedName && tmp2Result !== proposedName,
        };
        const merged = Object.assign(entry);
        return { proposedName };
      });
      items = [];
      HermesBuiltin.arraySpread(found1, HermesBuiltin.arraySpread(mapped, 0));
      const found3 = found.filter((id) => {
        id = id.id;
        return !mapped.some((id) => id.id === id);
      });
      const mapped1 = found3.map((name) => dependencyMap(views[13])(name.name));
      const _Map = Map;
      const map = new Map();
      found = items[Symbol.iterator]();
    }
  }
  found2 = [];
}
const isProjectOwner = fn(5552).isProjectOwner;
const Permissions = fn(1071).Permissions;
let closure_14 = {};
const module_560 = fn(560);
let closure_15 = module_560.create(() => ({ editsByProjectId: {} }));
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishChannelNames.tsx");

export default function useConjurePublishChannelNames(arg0, views, viewPlacement, mapped) {
  _require = arg0;
  items = [ConjureProjectStore, GuildStore, GuildChannelStore, PermissionStore, UserStore, RelationshipStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      let tmp3 = null;
      if ("guild" === install_scope) {
        tmp3 = null;
        if (null != project.guild_id) {
          const guild = GuildStore.getGuild(project.guild_id);
          let tmp6 = null;
          if (null != guild) {
            let mapped = null;
            if (isProjectOwner(project)) {
              mapped = null;
              if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                const result = conjureAppInServer.findConjureAppChannels(guild.id, project.application_id);
                const found = result.filter((isObfuscated) => {
                  const isObfuscatedResult = isObfuscated.isObfuscated();
                  let canResult = !isObfuscatedResult;
                  if (!isObfuscatedResult) {
                    canResult = closure_1_6.can(constants.VIEW_CHANNEL, isObfuscated);
                  }
                  if (canResult) {
                    canResult = closure_1_6.can(constants.MANAGE_CHANNELS, isObfuscated);
                  }
                  return canResult;
                });
                mapped = found.map((id) => {
                  const obj = {
                    id: id.id,
                    name: closure_1_0(closure_1_2[12]).computeChannelName(id, closure_1_8, closure_1_7),
                  };
                  return obj;
                });
              }
            }
            tmp6 = mapped;
          }
          tmp3 = tmp6;
        }
      }
      return tmp3;
    },
    items1,
    require("apply").isEqual,
  );
  const tmp2 = computeChannelNames(
    stateFromStores,
    views,
    viewPlacement,
    mapped,
    closure_15((arg0) => {
      let tmp = arg0.editsByProjectId[closure_0];
      if (tmp == null) {
        tmp = closure_14;
      }
      return tmp;
    }),
  );
  ({ existing, added, errors: importDefault, renames } = tmp2);
  let obj2 = {
    existing: existing.map((id) => {
      const obj = { id: id.id, input: null };
      const key = id.key;
      const obj2 = { value: id.value, error: null, onChange: null };
      value = closure_1.get(key);
      if (value == null) {
        value = null;
      }
      obj2.error = value;
      obj2.onChange = function onChange(arg0) {
        closure_1 = key;
        closure_2 = arg0;
        state.setState((editsByProjectId) => {
          editsByProjectId = editsByProjectId.editsByProjectId;
          const obj = {};
          const merged = Object.assign(editsByProjectId);
          let tmp3 = editsByProjectId[closure_0];
          if (tmp3 == null) {
            tmp3 = closure_2_14;
          }
          const obj2 = { editsByProjectId: null };
          const obj3 = {};
          const merged1 = Object.assign(tmp3);
          obj3[closure_1] = closure_2;
          obj[closure_0] = obj3;
          obj2.editsByProjectId = obj;
          return obj2;
        });
      };
      obj.input = obj2;
      return obj;
    }),
    added: null,
    blocked: null,
    changed: null,
    viewPlacement: null,
    renames: null,
  };
  let obj = require("initialize");
  obj2.added = new Map(
    added.map((proposedName) => {
      items = [proposedName.proposedName];
      const key = proposedName.key;
      let obj = { value: proposedName.value, error: null, onChange: null };
      value = closure_1.get(key);
      if (value == null) {
        value = null;
      }
      obj.error = value;
      obj.onChange = function onChange(arg0) {
        closure_1 = key;
        closure_2 = arg0;
        state.setState((editsByProjectId) => {
          editsByProjectId = editsByProjectId.editsByProjectId;
          const obj = {};
          const merged = Object.assign(editsByProjectId);
          let tmp3 = editsByProjectId[closure_0];
          if (tmp3 == null) {
            tmp3 = closure_2_14;
          }
          const obj2 = { editsByProjectId: null };
          const obj3 = {};
          const merged1 = Object.assign(tmp3);
          obj3[closure_1] = closure_2;
          obj[closure_0] = obj3;
          obj2.editsByProjectId = obj;
          return obj2;
        });
      };
      items[1] = obj;
      return items;
    }),
  );
  obj2.blocked = tmp2.blocked;
  obj2.changed = null != renames && renames.length > 0;
  obj2.viewPlacement = viewPlacement;
  obj2.renames = renames;
  return obj2;
}
export function setConjurePublishChannelEdit(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  closure_15.setState((editsByProjectId) => {
    editsByProjectId = editsByProjectId.editsByProjectId;
    const obj = {};
    const merged = Object.assign(editsByProjectId);
    let tmp3 = editsByProjectId[closure_0];
    if (tmp3 == null) {
      tmp3 = closure_2_14;
    }
    const obj2 = { editsByProjectId: null };
    const obj3 = {};
    const merged1 = Object.assign(tmp3);
    obj3[closure_1] = closure_2;
    obj[closure_0] = obj3;
    obj2.editsByProjectId = obj;
    return obj2;
  });
}
export function clearConjurePublishChannelEdits(arg0) {
  closure_0 = arg0;
  closure_15.setState((editsByProjectId) => {
    editsByProjectId = editsByProjectId.editsByProjectId;
    const obj = { editsByProjectId: null };
    if (closure_0 in editsByProjectId) {
      const obj2 = {};
      const merged = Object.assign(editsByProjectId);
      delete tmp[tmp2];
      obj.editsByProjectId = obj2;
      return obj;
    } else {
      obj.editsByProjectId = editsByProjectId;
      return obj;
    }
  });
}
export function readConjurePublishChannelRenames(arg0) {
  const tmp = closure_15.getState().editsByProjectId[arg0];
  if (null != tmp) {
    const _Object = Object;
    if (0 !== Object.keys(tmp).length) {
      const project = ConjureProjectStore.getProject(arg0);
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(arg0);
      const pending = ConjurePendingViewPlacementStore.getPending(arg0);
      const result = conjurePublishChanges.conjurePublishChangesPlacement(project, publishStatus, pending);
      let views;
      if (publishStatus != null) {
        views = publishStatus.views;
      }
      const result1 = conjureViewPlacement.conjureViewPlacementForMissingViews(views);
      let mapped;
      if (result1 != null) {
        const appChannels = result1.dropped.appChannels;
        mapped = appChannels.map((id) => id.id);
      }
      if (mapped == null) {
        mapped = [];
      }
      const project1 = ConjureProjectStore.getProject(arg0);
      let install_scope;
      if (project1 != null) {
        install_scope = project1.install_scope;
      }
      let tmp7 = null;
      if ("guild" === install_scope) {
        tmp7 = null;
        if (null != project1.guild_id) {
          const guild = GuildStore.getGuild(project1.guild_id);
          let tmp10 = null;
          if (null != guild) {
            let mapped1 = null;
            if (isProjectOwner(project1)) {
              mapped1 = null;
              if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                const result2 = conjureAppInServer.findConjureAppChannels(guild.id, project1.application_id);
                const found = result2.filter((isObfuscated) => {
                  const isObfuscatedResult = isObfuscated.isObfuscated();
                  let canResult = !isObfuscatedResult;
                  if (!isObfuscatedResult) {
                    canResult = closure_1_6.can(constants.VIEW_CHANNEL, isObfuscated);
                  }
                  if (canResult) {
                    canResult = closure_1_6.can(constants.MANAGE_CHANNELS, isObfuscated);
                  }
                  return canResult;
                });
                mapped1 = found.map((id) => {
                  const obj = {
                    id: id.id,
                    name: closure_1_0(closure_1_2[12]).computeChannelName(id, closure_1_8, closure_1_7),
                  };
                  return obj;
                });
                const tmp27Result = conjureAppInServer;
              }
            }
            tmp10 = mapped1;
          }
          tmp7 = tmp10;
        }
      }
      ({ renames: obj2.renames, blocked: obj2.blocked } = computeChannelNames(
        tmp7,
        publishStatus,
        result,
        mapped,
        tmp,
      ));
      return { renames: null, blocked: null };
    }
  }
  return { renames: "formatToPlainString", blocked: null };
}
export function clearInvalidConjurePublishChannelEdits(arg0) {
  _require = arg0;
  const tmp = closure_15.getState().editsByProjectId[arg0];
  if (null != tmp) {
    let _Object = Object;
    if (0 !== Object.keys(tmp).length) {
      const project = ConjureProjectStore.getProject(arg0);
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(arg0);
      const pending = ConjurePendingViewPlacementStore.getPending(arg0);
      const result = require("conjurePublishChanges").conjurePublishChangesPlacement(project, publishStatus, pending);
      let obj4 = require("conjurePublishChanges");
      const tmp27 = _require;
      let views;
      if (publishStatus != null) {
        views = publishStatus.views;
      }
      const result1 = require("conjureViewPlacement").conjureViewPlacementForMissingViews(views);
      let mapped;
      if (result1 != null) {
        const appChannels = result1.dropped.appChannels;
        mapped = appChannels.map((id) => id.id);
      }
      if (mapped == null) {
        mapped = [];
      }
      const project1 = ConjureProjectStore.getProject(arg0);
      let install_scope;
      if (project1 != null) {
        install_scope = project1.install_scope;
      }
      let tmp7 = null;
      if ("guild" === install_scope) {
        tmp7 = null;
        if (null != project1.guild_id) {
          const guild = GuildStore.getGuild(project1.guild_id);
          let tmp10 = null;
          if (null != guild) {
            let mapped1 = null;
            if (isProjectOwner(project1)) {
              mapped1 = null;
              if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                const result2 = tmp27(8026).findConjureAppChannels(guild.id, project1.application_id);
                const found = result2.filter((isObfuscated) => {
                  const isObfuscatedResult = isObfuscated.isObfuscated();
                  let canResult = !isObfuscatedResult;
                  if (!isObfuscatedResult) {
                    canResult = closure_1_6.can(constants.VIEW_CHANNEL, isObfuscated);
                  }
                  if (canResult) {
                    canResult = closure_1_6.can(constants.MANAGE_CHANNELS, isObfuscated);
                  }
                  return canResult;
                });
                mapped1 = found.map((id) => {
                  const obj = {
                    id: id.id,
                    name: closure_1_0(closure_1_2[12]).computeChannelName(id, closure_1_8, closure_1_7),
                  };
                  return obj;
                });
                const tmp27Result = tmp27(8026);
              }
            }
            tmp10 = mapped1;
          }
          tmp7 = tmp10;
        }
      }
      const errors = computeChannelNames(tmp7, publishStatus, result, mapped, tmp).errors;
      if (0 !== errors.size) {
        closure_15.setState((editsByProjectId) => {
          editsByProjectId = editsByProjectId.editsByProjectId;
          if (null == editsByProjectId[closure_0]) {
            const obj2 = { editsByProjectId };
            return obj2;
          } else {
            const obj3 = {};
            const _Object2 = Object;
            const entries = Object.entries(tmp3);
            const tmp23 = entries[Symbol.iterator]();
            while (tmp23 !== undefined) {
              let tmp8 = _slicedToArray(tmp5, 2);
              [tmp9, tmp11] = tmp8;
              if (!errors.has(tmp9)) {
                obj3[tmp9] = tmp11;
              }
              continue;
            }
            const obj = {};
            const merged = Object.assign(editsByProjectId);
            const _Object = Object;
            if (0 === Object.keys(obj3).length) {
              delete tmp2[tmp];
            } else {
              obj[closure_0] = obj3;
            }
            const obj4 = { editsByProjectId: obj };
            return obj4;
          }
        });
      }
      const obj5 = require("conjureViewPlacement");
    }
  }
}
export function useConjurePublishChannelEditState(arg0) {
  _require = arg0;
  let tmp = closure_15((arg0) => {
    let tmp = arg0.editsByProjectId[closure_0];
    if (tmp == null) {
      tmp = closure_14;
    }
    return tmp;
  });
  closure_1 = tmp;
  items = [ConjureProjectStore, GuildStore, GuildChannelStore, PermissionStore, UserStore, RelationshipStore];
  const items1 = [arg0, tmp];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let tmp = null;
      if (0 !== Object.keys(closure_1).length) {
        const project = ConjureProjectStore.getProject(closure_0);
        let install_scope;
        if (project != null) {
          install_scope = project.install_scope;
        }
        let tmp3 = null;
        if ("guild" === install_scope) {
          tmp3 = null;
          if (null != project.guild_id) {
            const guild = GuildStore.getGuild(project.guild_id);
            let tmp6 = null;
            if (null != guild) {
              let mapped = null;
              if (isProjectOwner(project)) {
                mapped = null;
                if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                  const result = conjureAppInServer.findConjureAppChannels(guild.id, project.application_id);
                  const found = result.filter((isObfuscated) => {
                    const isObfuscatedResult = isObfuscated.isObfuscated();
                    let canResult = !isObfuscatedResult;
                    if (!isObfuscatedResult) {
                      canResult = closure_1_6.can(constants.VIEW_CHANNEL, isObfuscated);
                    }
                    if (canResult) {
                      canResult = closure_1_6.can(constants.MANAGE_CHANNELS, isObfuscated);
                    }
                    return canResult;
                  });
                  mapped = found.map((id) => {
                    const obj = {
                      id: id.id,
                      name: closure_1_0(closure_1_2[12]).computeChannelName(id, closure_1_8, closure_1_7),
                    };
                    return obj;
                  });
                }
              }
              tmp6 = mapped;
            }
            tmp3 = tmp6;
          }
        }
        tmp = tmp3;
      }
      return tmp;
    },
    items1,
    require("apply").isEqual,
  );
  let obj = require("initialize");
  const items2 = [ConjurePublishStatusStore];
  const items3 = [arg0];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjurePublishStatusStore.getPublishStatus(closure_0),
    items3,
  );
  const obj2 = require("initialize");
  const items4 = [ConjureProjectStore];
  const items5 = [arg0];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => ConjureProjectStore.getProject(closure_0),
    items5,
  );
  const obj3 = require("initialize");
  const items6 = [ConjurePendingViewPlacementStore];
  const items7 = [arg0];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items6,
    () => ConjurePendingViewPlacementStore.getPending(closure_0),
    items7,
  );
  if (0 === Object.keys(tmp).length) {
    return { changed: false, blocked: false };
  } else {
    let result = tmp2(19556).conjurePublishChangesPlacement(stateFromStores2, stateFromStores1, stateFromStores3);
    const tmp2Result = tmp2(19556);
    let views;
    if (stateFromStores1 != null) {
      views = stateFromStores1.views;
    }
    const result1 = tmp2(19557).conjureViewPlacementForMissingViews(views);
    let mapped;
    if (result1 != null) {
      const appChannels = result1.dropped.appChannels;
      mapped = appChannels.map((id) => id.id);
    }
    if (mapped == null) {
      mapped = [];
    }
    const tmp17Result = computeChannelNames(stateFromStores, stateFromStores1, result, mapped, tmp);
    const renames = tmp17Result.renames;
    let tmp16 = null != renames;
    if (tmp16) {
      tmp16 = renames.length > 0;
    }
    const obj5 = { changed: tmp16, blocked: tmp17Result.blocked };
    return obj5;
  }
  const obj4 = require("initialize");
}
