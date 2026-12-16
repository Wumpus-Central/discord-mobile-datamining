// discord_app/modules/conjure/publish/ConjureInstallTarget.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_3 = async function _claimConjureInstallGuild(arg0) {
  let install_scope = arg0;
  c3 = 0;
  c2 = 0;
  return (async (arg0, value) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let tmp6 = "guild" === install_scope.install_scope;
            if (tmp6) {
              tmp6 = null == install_scope.guild_id;
            }
            if (tmp6) {
              const obj5 = { guild_id };
              c3 = 1;
              c2 = 1;
              const obj6 = { value: ConjureActionCreators.updateProjectSettings(install_scope.id, obj5), done: false };
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c2 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp9) {
        c2 = tmp;
        throw tmp9;
      }
    }
  })();
};
let closure_4 = async function _repairConjureGuildHints(arg0) {
  let install_scope = arg0;
  c3 = 0;
  c2 = 0;
  return (async (arg0, value) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let tmp5 = "guild" === install_scope.install_scope;
            if (tmp5) {
              tmp5 = install_scope.preview_guild_id !== preview_guild_id;
            }
            if (tmp5) {
              const obj5 = { preview_guild_id };
              c3 = 1;
              c2 = 1;
              const obj6 = { value: ConjureActionCreators.updateProjectSettings(install_scope.id, obj5), done: false };
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c2 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp8) {
        c2 = tmp;
        throw tmp8;
      }
    }
  })();
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/ConjureInstallTarget.tsx");

export function conjureInstallGuildId(project, arg1) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let guild_id = arg1;
  if ("guild" === install_scope) {
    guild_id = arg1;
    if (null != project.guild_id) {
      guild_id = project.guild_id;
    }
  }
  return guild_id;
}
export function claimConjureInstallGuild() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function repairConjureGuildHints() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
