// discord_app/modules/conjure/plan/allowConjurePlanPermissions.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = fn;
let closure_8 = async function _allowConjurePlanPermissions(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp3;
          dependencyMap = tmp7;
          const tmp17 = (function conjurePlanAllowedPermissions(arg0, bot_permissions) {
            bot_permissions = bot_permissions.bot_permissions;
            if (bot_permissions == null) {
              bot_permissions = [];
            }
            project = project.getProject(arg0);
            let guild_id;
            if (project != null) {
              guild_id = project.guild_id;
            }
            guild = null;
            if (null != guild_id) {
              guild = guild.getGuild(project.guild_id);
            }
            const integrationStatus = project.getIntegrationStatus(arg0);
            if (0 !== bot_permissions.length) {
              if (null != project) {
                if (null != guild) {
                  if (obj5.approvesConjureProjectPermissions(integrationStatus)) {
                    const deserializer = closure_1(1083);
                    let str;
                    if (integrationStatus != null) {
                      str = integrationStatus.approved_bot_permissions;
                    }
                    if (str == null) {
                      str = "0";
                    }
                    let obj2 = closure_1(1083);
                    const deserializer2 = closure_1(1083);
                    let str2;
                    if (integrationStatus != null) {
                      str2 = integrationStatus.pending_bot_permissions;
                    }
                    if (str2 == null) {
                      str2 = "0";
                    }
                    closure_0 = obj2.add(deserializer.deserialize(str), deserializer2.deserialize(str2));
                    const str3 = bot_permissions.reduce((acc, item) => {
                      const result = closure_2_0(19181).conjurePlanPermissionFlag(item);
                      let addResult = acc;
                      if (null != result) {
                        addResult = acc;
                        if (!obj2.hasAny(closure_2_6, result)) {
                          addResult = acc;
                          if (!tmp4Result.hasAny(closure_0, result)) {
                            addResult = closure_2_1(1083).add(acc, result);
                            const tmp4Result2 = closure_2_1(1083);
                          }
                          tmp4Result = closure_2_1(1083);
                        }
                        obj2 = closure_2_1(1083);
                      }
                      return addResult;
                    }, closure_1(1083).EMPTY_FLAG);
                    const deserializeResult = deserializer.deserialize(str);
                    let result = null;
                    if (!tmp6Result.equals(str3, closure_1(1083).EMPTY_FLAG)) {
                      result = tmp9(7785).conjureChangeableBotPermissions(project, guild, str3.toString());
                      const tmp9Result = tmp9(7785);
                    }
                    return result;
                  }
                  obj5 = closure_0(7797);
                  tmp9 = closure_0;
                }
              }
            }
            return null;
          })(closure_0, closure_1);
          if (null != tmp17) {
            c5 = 1;
            c6 = 2;
            c7 = 1;
            let obj5 = {
              value: require("ConjureActionCreators").approveConjureBotPermissions(closure_0, tmp17),
              done: false,
            };
            return obj5;
          }
        }
      } else {
        if (1 === tmp7) {
          c5 = 0;
          closure_130_0 = guild;
          closure_131_7.warn("Could not allow the plan permissions", closure_130_0);
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c5 = 0;
        }
        c5 = 0;
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c7 = 3;
    } catch (tmp20) {
      guild = tmp20;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp20;
      } else {
        c6 = tmp;
      }
    }
  }
};
const ElevatedPermissions = fn(1071).ElevatedPermissions;
const logger = new fn(4).Logger("allowConjurePlanPermissions");
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/plan/allowConjurePlanPermissions.tsx");

export default function allowConjurePlanPermissions() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
