// discord_app/modules/conjure/linked_apps/useConjureLinkedApps.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_7 = [];
let closure_8 = [];
let closure_9 = { live: false, hasPreview: true };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/linked_apps/useConjureLinkedApps.tsx");

export default function useConjureLinkedApps(projectId, arg1) {
  _require = projectId;
  importDefault = arg1;
  [tmp2, tmp3] = first1(noop.useState(projectId), 2);
  const tmp5 = first1(noop.useState(closure_7), 2);
  const callers = tmp5[0];
  asyncGeneratorStep = tmp7;
  const tmp9 = first1(noop.useState(closure_8), 2);
  first1 = tmp9[0];
  noop = tmp11;
  let tmp = first1(noop.useState(projectId), 2);
  const tmp12 = stateFromStores;
  const tmp4 = closure_7;
  const tmp8 = closure_8;
  [tmp14, tmp15] = first1(noop.useState(stateFromStores), 2);
  ConjureProjectStore = tmp15;
  const tmp16 = first1(noop.useState(false), 2);
  closure_7 = tmp17;
  const tmp18 = first1(noop.useState(false), 2);
  closure_8 = tmp19;
  if (tmp2 !== projectId) {
    tmp3(projectId);
    tmp7(tmp4);
    tmp11(tmp8);
    tmp15(tmp12);
    tmp17(false);
    tmp19(false);
  }
  const tmp13 = first1(noop.useState(stateFromStores), 2);
  const tmp26 = _require;
  items = [ConjureProjectStore];
  let items1 = [projectId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let guild_id;
      if (project != null) {
        guild_id = project.guild_id;
      }
      if (guild_id == null) {
        guild_id = null;
      }
      return guild_id;
    },
    items1,
  );
  const items2 = [arg1, stateFromStores];
  const effect = obj.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = null != stateFromStores;
    }
    if (tmp) {
      tmp = "unattempted" === ConjureProjectStore.getGuildProjectsFetchState(stateFromStores);
    }
    if (tmp) {
      ConjureActionCreators.listGuildProjects(stateFromStores);
    }
  }, items2);
  closure_10 = obj.useRef(projectId);
  const items3 = [projectId];
  const effect1 = obj.useEffect(() => {
    closure_10.current = current;
  }, items3);
  let obj2 = require("initialize");
  const items4 = [ConjureProjectStore];
  const items5 = [projectId];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items4,
    () => {
      items = [
        ...ConjureProjectStore.getOwnedProjects(),
        ...ConjureProjectStore.getSharedWithMeProjects(),
        ...ConjureProjectStore.getRailProjects(),
      ];
      const items1 = [...new Set(items.map((id) => id.id))];
      const found = items1.filter((item) => item !== current);
      return found.sort();
    },
    items5,
  );
  const items6 = [projectId, arg1];
  const effect2 = obj.useEffect(() => {
    closure_1 = async function _load() {
      closure_1 = tmp3;
      await closure_2_0(closure_2_2[6]).fetchLinkedApps(closure_0);
      if (1 === tmp7) {
        c2 = 0;
        c4 = 3;
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_128_0 = value;
        if (closure_129_0) {
          v2(closure_128_0.callers);
          closure_1_6({ live: true === closure_128_0.live, hasPreview: closure_128_0.has_preview });
          c2 = 0;
        } else {
          c2 = 0;
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      }
      return value;
    };
    if (closure_1) {
      c0 = true;
      (function load() {
        const self = this;
        const apply = closure_1.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      return () => {
        c0 = false;
      };
    }
  }, items6);
  const items7 = [projectId, arg1, stateFromStoresArray];
  const effect3 = obj.useEffect(() => {
    closure_1 = async function _loadTargets() {
      closure_1 = tmp3;
      await closure_2_0(closure_2_2[6]).fetchLinkedAppTargets(closure_0, closure_1_11);
      if (1 === tmp7) {
        c2 = 0;
        c4 = 3;
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_128_0 = value;
        if (closure_129_0) {
          closure_1_5(closure_128_0.targets);
        }
        c2 = 0;
      }
      return value;
    };
    if (closure_1) {
      if (0 !== stateFromStoresArray.length) {
        c0 = true;
        (function loadTargets() {
          const self = this;
          const apply = closure_1.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
        return () => {
          c0 = false;
        };
      }
    }
  }, items7);
  let obj3 = require("initialize");
  const items8 = [ConjureProjectStore];
  const items9 = [projectId];
  let stateFromStores1 = require("initialize").useStateFromStores(
    items8,
    () => ConjureProjectStore.getProject(closure_0),
    items9,
  );
  let obj4 = require("initialize");
  const items10 = [ConjureProjectStore];
  const items11 = [callers, first1];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items10,
    () => {
      items = [...first1];
      return Object.fromEntries(
        items.map((project_id) => {
          project_id = project_id.project_id;
          items = [project_id, project.getProject(project_id)];
          return items;
        }),
      );
    },
    items11,
  );
  const items12 = [callers, stateFromStoresObject, first1];
  const memo = obj.useMemo(() => {
    items = [...first1];
    return Object.fromEntries(
      items.map((project_id) => {
        project_id = project_id.project_id;
        items = [project_id];
        let name;
        if (stateFromStoresObject[project_id] != null) {
          name = tmp.name;
        }
        if (name == null) {
          const intl = closure_0(first[7]).intl;
          const obj = { projectId: project_id };
          name = intl.formatToPlainString(closure_1(first[8]).HHCa93, obj);
        }
        items[1] = name;
        return items;
      }),
    );
  }, items12);
  asyncGeneratorStep(async (arg0, build) => {
    closure_0 = arg0;
    c5 = 0;
    c6 = 0;
    c4 = 0;
    return (async (arg0, value) => {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp7;
              closure_130_0 = closure_0;
              closure_130_1 = build;
              closure_1_7(false);
              closure_1_8(false);
              c4 = 1;
              const obj4 = { build };
              c5 = 2;
              c6 = 1;
              const obj6 = { value: closure_0(first[6]).linkConjureApp(closure_0, closure_0, obj4), done: false };
              return obj6;
            }
          } else if (1 === tmp7) {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_7(true);
            }
            c6 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_8(true);
              tmp3((arr) =>
                arr.map((project_id) => {
                  let tmp = project_id;
                  if (project_id.project_id === closure_1_0) {
                    const obj = {};
                    const merged = Object.assign(project_id);
                    obj.build = build;
                    tmp = obj;
                  }
                  return tmp;
                }),
              );
            }
            c6 = 3;
            return { value: true, done: true };
          }
        } catch (tmp23) {
          if (tmp4 === c4) {
            c6 = tmp2;
            throw tmp23;
          } else {
            c5 = tmp;
          }
        }
      }
    })();
  });
  const items13 = [projectId];
  const callback = obj.useCallback(function (arg0, arg1) {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items13);
  asyncGeneratorStep(async (arg0) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = current;
            closure_1_7(false);
            closure_1_8(false);
            let v0 = 1;
            c4 = 2;
            c5 = 1;
            const obj5 = { value: current(first[6]).unlinkConjureApp(current, current), done: false };
            return obj5;
          }
        } else if (1 === tmp7) {
          v0 = 0;
          if (ref.current === current) {
            closure_1_7(true);
          }
          c5 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          v0 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          v0 = 0;
          if (ref.current === current) {
            closure_1_8(true);
            v0((arr) => arr.filter((project_id) => project_id.project_id !== closure_1_0));
          }
          c5 = 3;
          return { value: true, done: true };
        }
      } catch (tmp31) {
        if (tmp4 === v0) {
          c5 = tmp2;
          throw tmp31;
        } else {
          c4 = tmp;
        }
      }
    }
  });
  const items14 = [projectId];
  const callback1 = obj.useCallback(function (arg0) {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items14);
  asyncGeneratorStep(async (arg0, build) => {
    closure_0 = arg0;
    c5 = 0;
    c6 = 0;
    c4 = 0;
    return (async (arg0, value) => {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === v2) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_3 = tmp3;
              closure_2 = tmp7;
              closure_130_0 = closure_0;
              closure_130_1 = build;
              closure_1_7(false);
              closure_1_8(false);
              c4 = 1;
              const obj4 = { build };
              v2 = 2;
              c6 = 1;
              const obj6 = { value: closure_0(first[6]).linkConjureApp(closure_0, closure_0, obj4), done: false };
              return obj6;
            }
          } else if (1 === tmp7) {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_7(true);
            }
            c6 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            if (ref.current === closure_0) {
              closure_1_8(true);
              v2((arr) =>
                arr.map((project_id) => {
                  let tmp = project_id;
                  if (project_id.project_id === closure_1_0) {
                    const obj = {};
                    const merged = Object.assign(project_id);
                    obj.build = build;
                    tmp = obj;
                  }
                  return tmp;
                }),
              );
            }
            c6 = 3;
            return { value: true, done: true };
          }
        } catch (tmp23) {
          if (tmp4 === c4) {
            c6 = tmp2;
            throw tmp23;
          } else {
            v2 = tmp;
          }
        }
      }
    })();
  });
  const items15 = [projectId];
  const callback2 = obj.useCallback(function (arg0, arg1) {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items15);
  _require = asyncGeneratorStep(async (arg0) => {
    if (v3 === 2) {
      v3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        v3 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = current;
            closure_1_7(false);
            closure_1_8(false);
            c3 = 1;
            c4 = 2;
            v3 = 1;
            const obj5 = { value: current(first[6]).unlinkConjureApp(current, current), done: false };
            return obj5;
          }
        } else if (1 === tmp7) {
          c3 = 0;
          if (ref.current === current) {
            closure_1_7(true);
          }
          v3 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          v3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          v3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          if (ref.current === current) {
            closure_1_8(true);
            v3((arr) => arr.filter((project_id) => project_id.project_id !== closure_1_0));
          }
          v3 = 3;
          return { value: true, done: true };
        }
      } catch (tmp31) {
        if (tmp4 === c3) {
          v3 = tmp2;
          throw tmp31;
        } else {
          c4 = tmp;
        }
      }
    }
  });
  const items16 = [projectId];
  let name;
  const callback3 = obj.useCallback(function (arg0) {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items16);
  if (stateFromStores1 != null) {
    name = stateFromStores1.name;
  }
  if (name == null) {
    let intl = tmp26(tmp27[7]).intl;
    let obj6 = { projectId };
    name = intl.formatToPlainString(require("../intl/ConjureUntranslated.messages.js").HHCa93, obj6);
  }
  const obj9 = {
    name,
    project: null,
    live: null,
    hasPreview: null,
    callers: null,
    targets: null,
    projects: null,
    names: null,
    failed: null,
    saved: null,
    setBuild: null,
    remove: null,
    setTargetBuild: null,
    removeTarget: null,
  };
  if (stateFromStores1 == null) {
    stateFromStores1 = null;
  }
  obj9.project = stateFromStores1;
  ({ live: obj7.live, hasPreview: obj7.hasPreview } = tmp14);
  obj9.callers = callers;
  obj9.targets = first1;
  obj9.projects = stateFromStoresObject;
  obj9.names = memo;
  obj9.failed = tmp16[0];
  obj9.saved = tmp18[0];
  obj9.setBuild = callback;
  obj9.remove = callback1;
  obj9.setTargetBuild = callback2;
  obj9.removeTarget = callback3;
  return obj9;
}
