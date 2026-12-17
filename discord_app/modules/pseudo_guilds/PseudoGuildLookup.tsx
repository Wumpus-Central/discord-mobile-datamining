// discord_app/modules/pseudo_guilds/PseudoGuildLookup.tsx
import size from "../../../_runtime/metro/00002__.js";

let obj = { list: Object.freeze([]), byId: new Map() };
let closure_0 = Object.freeze(obj);
let global = null;
let closure_2 = null;
let result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildLookup.tsx");

export function setPseudoGuildLoader(getPseudoGuildRegistry) {
  global = getPseudoGuildRegistry;
  closure_2 = null;
}
export function getReservedPseudoGuild(guildId) {
  if (null != guildId) {
    if (null != closure_2) {
      let tmp4 = closure_2;
    } else if (null == global) {
      tmp4 = closure_0;
    } else {
      tmp4 = (function loadPseudoGuilds(global) {
        const tmp = global();
        const map = new Map();
        const iter = tmp[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          items = [nextResult.identity.id];
          let tmp3 = nextResult;
          let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
          for (const item10029 of items) {
            if (map.has(item10029)) {
              let _Error = Error;
              let _HermesInternal = HermesInternal;
              let str = " is registered by more than one view.";
              let str2 = "Pseudo-guild ID ";
              let tmp13 = new.target;
              let tmp14 = new.target;
              let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
              throw error;
            } else {
              let result = map.set(item10029, tmp3);
              continue;
            }
          }
          continue;
        }
        const obj = { list: null, byId: map };
        const items1 = [...tmp];
        obj.list = Object.freeze(items1);
        return obj;
      })(global);
      closure_2 = tmp4;
    }
    const byId = tmp4.byId;
    return byId.get(guildId);
  }
}
export function getPseudoGuild(guildId) {
  if (null == guildId) {
    if (null != undefined) {
      const availability = undefined.availability;
    }
  } else {
    if (null != closure_2) {
      let tmp4 = closure_2;
    } else if (null == global) {
      tmp4 = closure_0;
    } else {
      tmp4 = (function loadPseudoGuilds(global) {
        const tmp = global();
        const map = new Map();
        const iter = tmp[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          items = [nextResult.identity.id];
          let tmp3 = nextResult;
          let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
          for (const item10029 of items) {
            if (map.has(item10029)) {
              let _Error = Error;
              let _HermesInternal = HermesInternal;
              let str = " is registered by more than one view.";
              let str2 = "Pseudo-guild ID ";
              let tmp13 = new.target;
              let tmp14 = new.target;
              let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
              throw error;
            } else {
              let result = map.set(item10029, tmp3);
              continue;
            }
          }
          continue;
        }
        const obj = { list: null, byId: map };
        const items1 = [...tmp];
        obj.list = Object.freeze(items1);
        return obj;
      })(global);
      closure_2 = tmp4;
    }
    const byId = tmp4.byId;
    value = byId.get(guildId);
  }
}
export function isPseudoGuildViewId(id) {
  if (null == id) {
    return null != undefined;
  } else {
    if (null != closure_2) {
      let tmp4 = closure_2;
    } else if (null == global) {
      tmp4 = closure_0;
    } else {
      tmp4 = (function loadPseudoGuilds(global) {
        const tmp = global();
        const map = new Map();
        const iter = tmp[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          items = [nextResult.identity.id];
          let tmp3 = nextResult;
          let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
          for (const item10029 of items) {
            if (map.has(item10029)) {
              let _Error = Error;
              let _HermesInternal = HermesInternal;
              let str = " is registered by more than one view.";
              let str2 = "Pseudo-guild ID ";
              let tmp13 = new.target;
              let tmp14 = new.target;
              let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
              throw error;
            } else {
              let result = map.set(item10029, tmp3);
              continue;
            }
          }
          continue;
        }
        const obj = { list: null, byId: map };
        const items1 = [...tmp];
        obj.list = Object.freeze(items1);
        return obj;
      })(global);
      closure_2 = tmp4;
    }
    const byId = tmp4.byId;
    value = byId.get(id);
  }
}
export function getPseudoGuilds() {
  if (null != closure_2) {
    let tmp3 = closure_2;
  } else if (null == global) {
    tmp3 = closure_0;
  } else {
    tmp3 = (function loadPseudoGuilds(global) {
      const tmp = global();
      const map = new Map();
      const iter = tmp[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        items = [nextResult.identity.id];
        let tmp3 = nextResult;
        let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
        for (const item10029 of items) {
          if (map.has(item10029)) {
            let _Error = Error;
            let _HermesInternal = HermesInternal;
            let str = " is registered by more than one view.";
            let str2 = "Pseudo-guild ID ";
            let tmp13 = new.target;
            let tmp14 = new.target;
            let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
            throw error;
          } else {
            let result = map.set(item10029, tmp3);
            continue;
          }
        }
        continue;
      }
      const obj = { list: null, byId: map };
      const items1 = [...tmp];
      obj.list = Object.freeze(items1);
      return obj;
    })(global);
    closure_2 = tmp3;
  }
  return tmp3.list;
}
export function getPseudoGuildStores() {
  if (null != closure_2) {
    let tmp3 = closure_2;
  } else if (null == global) {
    tmp3 = closure_0;
  } else {
    tmp3 = (function loadPseudoGuilds(global) {
      const tmp = global();
      const map = new Map();
      const iter = tmp[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        items = [nextResult.identity.id];
        let tmp3 = nextResult;
        let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
        for (const item10029 of items) {
          if (map.has(item10029)) {
            let _Error = Error;
            let _HermesInternal = HermesInternal;
            let str = " is registered by more than one view.";
            let str2 = "Pseudo-guild ID ";
            let tmp13 = new.target;
            let tmp14 = new.target;
            let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
            throw error;
          } else {
            let result = map.set(item10029, tmp3);
            continue;
          }
        }
        continue;
      }
      const obj = { list: null, byId: map };
      const items1 = [...tmp];
      obj.list = Object.freeze(items1);
      return obj;
    })(global);
    closure_2 = tmp3;
  }
  const list = tmp3.list;
  return Array.from(
    new Set(
      list.flatMap((availability) => {
        items = [...availability.availability.stores];
        return items;
      }),
    ),
  );
}
export function getPseudoGuildAvailabilityStores() {
  if (null != closure_2) {
    let tmp3 = closure_2;
  } else if (null == global) {
    tmp3 = closure_0;
  } else {
    tmp3 = (function loadPseudoGuilds(global) {
      const tmp = global();
      const map = new Map();
      const iter = tmp[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        items = [nextResult.identity.id];
        let tmp3 = nextResult;
        let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
        for (const item10029 of items) {
          if (map.has(item10029)) {
            let _Error = Error;
            let _HermesInternal = HermesInternal;
            let str = " is registered by more than one view.";
            let str2 = "Pseudo-guild ID ";
            let tmp13 = new.target;
            let tmp14 = new.target;
            let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
            throw error;
          } else {
            let result = map.set(item10029, tmp3);
            continue;
          }
        }
        continue;
      }
      const obj = { list: null, byId: map };
      const items1 = [...tmp];
      obj.list = Object.freeze(items1);
      return obj;
    })(global);
    closure_2 = tmp3;
  }
  const list = tmp3.list;
  return Array.from(new Set(list.flatMap((availability) => availability.availability.stores)));
}
export function getGuildDisplayName(guild) {
  if (null != guild) {
    const id = guild.id;
    if (null == id) {
      if (null != undefined) {
        const availability = undefined.availability;
      }
      let displayName;
      if (undefined != null) {
        const identity = tmp6.identity;
        displayName = identity.getDisplayName();
      }
      if (displayName == null) {
        displayName = guild.name;
      }
      return displayName;
    } else {
      if (null != closure_2) {
        let tmp4 = closure_2;
      } else if (null == global) {
        tmp4 = closure_0;
      } else {
        tmp4 = (function loadPseudoGuilds(global) {
          const tmp = global();
          const map = new Map();
          const iter = tmp[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            items = [nextResult.identity.id];
            let tmp3 = nextResult;
            let arraySpreadResult = HermesBuiltin.arraySpread(nextResult.identity.aliases, 1);
            for (const item10029 of items) {
              if (map.has(item10029)) {
                let _Error = Error;
                let _HermesInternal = HermesInternal;
                let str = " is registered by more than one view.";
                let str2 = "Pseudo-guild ID ";
                let tmp13 = new.target;
                let tmp14 = new.target;
                let error = new Error("Pseudo-guild ID " + item10029 + " is registered by more than one view.");
                throw error;
              } else {
                let result = map.set(item10029, tmp3);
                continue;
              }
            }
            continue;
          }
          const obj = { list: null, byId: map };
          const items1 = [...tmp];
          obj.list = Object.freeze(items1);
          return obj;
        })(global);
        closure_2 = tmp4;
      }
      const byId = tmp4.byId;
      value = byId.get(id);
    }
  }
}
