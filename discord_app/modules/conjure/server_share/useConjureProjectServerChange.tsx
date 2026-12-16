// discord_app/modules/conjure/server_share/useConjureProjectServerChange.tsx
import conjureServerProject from "../server_workspace/conjureServerProject.tsx";
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import conjureChangeRows from "conjureChangeRows.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const GuildFeatures = fn(1071).GuildFeatures;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureProjectServerChange.tsx");

export default function useConjureProjectServerChange(id) {
  _require = id;
  items = [ConjureProjectStore];
  const items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(closure_0),
    items1,
  );
  closure_129_0 = id;
  let obj = require("initialize");
  const conjureEligibleGuilds = require("useConjureProjects").useConjureEligibleGuilds("ConjureProjectServerChange");
  closure_129_1 = conjureEligibleGuilds;
  let obj2 = require("useConjureProjects");
  const items2 = [ConjureProjectStore];
  const items3 = [id];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => conjureServerProject.conjureServerProjectGuildId(ConjureProjectStore.getProject(closure_0)),
    items3,
  );
  closure_129_2 = stateFromStores1;
  let obj3 = require("initialize");
  const items4 = [GuildStore];
  const items5 = [stateFromStores1];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => {
      let guild = null;
      if (null != first) {
        guild = GuildStore.getGuild(tmp);
      }
      let hasItem = null;
      if (null != guild) {
        const features = guild.features;
        hasItem = features.has(GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
      }
      return hasItem;
    },
    items5,
  );
  closure_129_3 = stateFromStores2;
  const items6 = [conjureEligibleGuilds, stateFromStores1, stateFromStores2];
  const memo = target.useMemo(
    () =>
      stateFromStores.filter((id) => {
        let tmp = id.id !== moving;
        if (tmp) {
          let tmp4 = null == conjureRemoveTarget;
          if (!tmp4) {
            const features = id.features;
            tmp4 = features.has(found.INTERNAL_EMPLOYEE_ONLY) === tmp2;
          }
          tmp = tmp4;
        }
        return tmp;
      }),
    items6,
  );
  moving = _slicedToArray(
    target.useState(() => {
      let install_scope;
      if (stateFromStores != null) {
        install_scope = stateFromStores.install_scope;
      }
      return "guild" === install_scope;
    }),
    1,
  )[0];
  const first1 = _slicedToArray(target.useState(memo), 1)[0];
  const items7 = [moving, id];
  const effect = target.useEffect(() => {
    if (first) {
      const result = ConjureActionCreators.refreshConjureInstallState(closure_0);
    }
  }, items7);
  let obj4 = require("initialize");
  let tmp9 = null;
  if (moving) {
    tmp9 = id;
  }
  const conjureRemoveTarget = require("conjureRemoveApp").useConjureRemoveTarget(tmp9);
  let obj6 = require("conjureRemoveApp");
  [tmp12, _slicedToArray] = target.useState(null);
  target = conjureRemoveTarget;
  if (null != tmp12) {
    target = tmp12.target;
  }
  const tmp6Result = _slicedToArray(target.useState(null), 2);
  [GuildStore, ConjureProjectStore] = target.useState(null);
  let found = first1.find((id) => id.id === GuildStore);
  if (found == null) {
    found = first1[0];
  }
  if (found == null) {
    found = null;
  }
  const tmp6Result4 = _slicedToArray(target.useState(null), 2);
  [tmp16, closure_9] = target.useState(false);
  const tmp6Result6 = _slicedToArray(target.useState(null), 2);
  closure_10 = tmp6Result6[1];
  let str;
  if (stateFromStores != null) {
    str = stateFromStores.name;
  }
  if (str == null) {
    str = "";
  }
  const items8 = [stateFromStores, found, moving, target];
  const memo1 = obj5.useMemo(() => {
    if (null != stateFromStores) {
      if (null != found) {
        const obj = conjureChangeRows;
        if (first) {
          obj.conjureMoveRows(stateFromStores, target, found.name);
        } else {
          obj.conjureShareRows(stateFromStores, found.name);
        }
      }
      return [];
    }
  }, items8);
  const callback = obj5.useCallback((arg0) => {
    ConjureProjectStore(arg0);
    closure_10(null);
  }, []);
  const items9 = [str, found, conjureRemoveTarget, moving, stateFromStores, id];
  const tmp6Result5 = _slicedToArray(target.useState(false), 2);
  return {
    appName: str,
    moving,
    guilds: first1,
    guild: found,
    pickGuild: callback,
    rows: memo1,
    pending: tmp16,
    error: tmp6Result6[0],
    submit: target.useCallback(
      conjureRemoveTarget(function* () {
        if (c5 === 2) {
          c5 = 3;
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
                id = tmp7;
                closure_128_0 = undefined;
                if (null == found) {
                  c5 = 3;
                  return { value: null, done: true };
                } else {
                  React6(true);
                  closure_10(null);
                  const obj5 = { target: conjureRemoveTarget };
                  _slicedToArray(obj5);
                  const result = id(tmp46[12]).startConjureMoveSettling(id);
                  c3 = 1;
                  const obj8 = id(tmp46[12]);
                  c4 = 2;
                  c5 = 1;
                  const obj6 = { value: id(tmp46[9]).setConjureProjectServer(id, found.id), done: false };
                  return obj6;
                }
              }
            } else if (1 === tmp7) {
              c3 = 0;
              closure_128_1 = tmp46;
              const result1 = id(tmp46[12]).cancelConjureMoveSettling(closure_129_0);
              let message;
              if (closure_128_1 != null) {
                const body = closure_128_1.body;
                if (body != null) {
                  message = body.message;
                }
              }
              closure_128_0 = message;
              if (typeof closure_128_0 === "string") {
                let stringResult = closure_128_0;
              } else {
                const intl2 = id(tmp46[13]).intl;
                const tmp64 = tmp3(tmp46[14]);
                if (closure_129_2) {
                  let qDjkvv = tmp64.mdrXGt;
                } else {
                  qDjkvv = tmp64.qDjkvv;
                }
                stringResult = intl2.string(qDjkvv);
              }
              closure_129_10(stringResult);
              closure_129_4(null);
              closure_129_9(false);
              c5 = 3;
              const obj3 = id(tmp46[12]);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              c3 = 0;
              closure_129_9(false);
              if (null != closure_129_1) {
                str = "added";
                if (closure_129_2) {
                  str = "moved";
                }
                tmp3(tmp46[15])(closure_129_1, str);
                const tmp11 = tmp3(tmp46[15]);
              }
              const intl = id(tmp46[13]).intl;
              let obj = tmp3(tmp46[14]);
              if (closure_129_2) {
                let yHhjsi = obj["B+Xtjy"];
              } else {
                yHhjsi = obj.yHhjsi;
              }
              obj = { app: closure_129_11, server: closure_129_8.name };
              intl.formatToPlainString(yHhjsi, obj);
              c5 = 3;
            }
          } catch (tmp46) {
            if (tmp4 === c3) {
              c5 = tmp2;
              throw tmp46;
            } else {
              c4 = tmp;
            }
          }
        }
      }),
      items9,
    ),
  };
}
export function isConjureStaffOnlyServer(features) {
  features = features.features;
  return features.has(GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
}
export function useConjureProjectServerCandidates(arg0) {
  _require = arg0;
  const conjureEligibleGuilds = require("useConjureProjects").useConjureEligibleGuilds("ConjureProjectServerChange");
  const obj = require("useConjureProjects");
  items = [ConjureProjectStore];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => conjureServerProject.conjureServerProjectGuildId(ConjureProjectStore.getProject(closure_0)),
    items1,
  );
  const obj2 = require("initialize");
  const items2 = [GuildStore];
  const items3 = [stateFromStores];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      let guild = null;
      if (null != first) {
        guild = GuildStore.getGuild(tmp);
      }
      let hasItem = null;
      if (null != guild) {
        const features = guild.features;
        hasItem = features.has(GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
      }
      return hasItem;
    },
    items3,
  );
  const items4 = [conjureEligibleGuilds, stateFromStores, stateFromStores1];
  return noop.useMemo(
    () =>
      stateFromStores.filter((id) => {
        let tmp = id.id !== moving;
        if (tmp) {
          let tmp4 = null == conjureRemoveTarget;
          if (!tmp4) {
            const features = id.features;
            tmp4 = features.has(found.INTERNAL_EMPLOYEE_ONLY) === tmp2;
          }
          tmp = tmp4;
        }
        return tmp;
      }),
    items4,
  );
}
