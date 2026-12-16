// discord_app/modules/conjure/settings/useConjureDatabaseLastBackups.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = fn;
function loadLastBackup() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _loadLastBackup(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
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
      c5 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          let obj4 = { value, done: true };
          return obj4;
        } else {
          c4 = 1;
          function newestBackup(value) {
            let num = -Infinity;
            let createdAt = null;
            const iter = value[Symbol.iterator]();
            const nextResult = iter.next();
            while (iter !== undefined) {
              let tmp3 = nextResult;
              if (!nextResult.expired) {
                let obj = closure_1_0(19269);
                let parseTimestampMsResult = obj.parseTimestampMs(tmp3.createdAt);
                let tmp9 = null != parseTimestampMsResult;
                if (tmp9) {
                  tmp9 = tmp8 > num;
                }
                if (tmp9) {
                  num = parseTimestampMsResult;
                  createdAt = tmp3.createdAt;
                }
              }
              continue;
            }
            if (null == createdAt) {
              return null;
            } else {
              const formatAuthoredAtResult = closure_1_0(19269).formatAuthoredAt(createdAt);
              let tmp16 = null;
              if (null != formatAuthoredAtResult.relative) {
                ({ relative: obj3.relative, absolute: obj3.absolute } = formatAuthoredAtResult);
                tmp16 = { relative: null, absolute: null };
                const obj4 = { relative: null, absolute: null };
              }
              return tmp16;
            }
          }
          c3 = 2;
          c5 = 1;
          const obj5 = {
            value: require("conjureHistoryRequests").fetchDatabaseRestorePoints(closure_0, dependencyMap),
            done: false,
          };
          return obj5;
        }
      } else if (1 === tmp6) {
        c4 = 0;
        c5 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c5 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        c4 = 0;
        c5 = 3;
        let obj = { value: newestBackup(value), done: true };
        return obj;
      }
    } catch (tmp12) {
      if (tmp3 === c4) {
        c5 = tmp2;
        throw tmp12;
      } else {
        c3 = tmp;
      }
    }
  }
};
let backups = { preview: null, live: null };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/useConjureDatabaseLastBackups.tsx");

export default function useConjureDatabaseLastBackups(projectId, arg1, arg2) {
  closure_0 = projectId;
  closure_1 = arg1;
  _slicedToArray = arg2;
  [tmp2, asyncGeneratorStep] = noop.useState({ projectId, backups });
  items = [projectId, arg1, arg2];
  const effect = noop.useEffect(() => {
    closure_1 = async function _load() {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
          v3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp2;
              projectId = tmp5;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              closure_128_2 = undefined;
              closure_128_3 = undefined;
              if (closure_1) {
                let resolved = loadLastBackup(projectId, "preview");
              } else {
                resolved = Promise.resolve(null);
              }
              items = [resolved];
              if (tmp35) {
                if (!c2) {
                  let resolved1 = Promise.resolve(null);
                }
                items[1] = resolved1;
                items = Promise.all(items);
                c2 = 1;
                v3 = 1;
              }
              resolved1 = loadLastBackup(projectId, "stable");
              tmp35 = closure_1;
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_128_0 = value;
            closure_128_1 = closure_2_2(closure_128_0, 2);
            closure_128_2 = closure_128_1[0];
            closure_128_3 = closure_128_1[1];
            if (closure_129_0) {
              const obj = { projectId, backups: null };
              const obj5 = { preview: closure_128_2, live: closure_128_3 };
              obj.backups = obj5;
              v3(obj);
            }
            v3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp22) {
          v3 = tmp;
          throw tmp22;
        }
      }
    };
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
  }, items);
  if (tmp2.projectId === projectId) {
    backups = tmp2.backups;
  }
  return backups;
}
