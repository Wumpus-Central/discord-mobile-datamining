// discord_app/modules/conjure/plan/allowConjurePlanPermissions.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = fn;
let closure_9 = async function _allowConjurePlanPermissions(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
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
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = closure_0;
          closure_130_1 = bot_permissions;
          closure_130_2 = undefined;
          if (map.has(closure_0)) {
            c7 = 3;
            return { value: false, done: true };
          } else {
            const tmp41 = asyncGeneratorStep(async () => {
              if (c6 === 2) {
                c6 = 3;
                throw new TypeError("Generator functions may not be called on executing generators");
              } else if (tmp6 === 3) {
                if (arg0 === 1) {
                  throw value;
                } else if (arg0 === 2) {
                  let obj2 = { value, done: true };
                  return obj2;
                } else {
                  return { value: "IconComponent", done: "IconComponent" };
                }
              } else {
                try {
                  c6 = 2;
                  if (0 === project) {
                    if (arg0 === 1) {
                      c6 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c6 = 3;
                      let obj5 = { value, done: true };
                      return obj5;
                    } else {
                      closure_1 = tmp7;
                      closure_129_0 = undefined;
                      bot_permissions = bot_permissions.bot_permissions;
                      closure_0 = bot_permissions;
                      if (bot_permissions == null) {
                        closure_0 = [];
                      }
                      if (0 !== closure_0.length) {
                        project = project.getProject(closure_2_0);
                        if (null == project) {
                          if (null == obj3.getIntegrationStatus(closure_2_0)) {
                            c4 = 1;
                            project = 2;
                            c6 = 1;
                            const obj7 = { value: closure_0(tmp3[9]).getProject(closure_2_0), done: false };
                            return obj7;
                          }
                        }
                        obj3 = project;
                      }
                      c6 = 3;
                      c4 = 0;
                      c6 = 3;
                      const obj = { value, done: true };
                      return obj;
                    }
                  } else if (1 === tmp7) {
                    c4 = 0;
                    closure_129_1 = closure_3;
                    logger.warn(
                      "Could not load project integration status before allowing plan permissions",
                      closure_129_1,
                    );
                  } else if (2 === tmp7) {
                    if (arg0 === 1) {
                      c6 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c4 = 0;
                      c6 = 3;
                      const obj8 = { value, done: true };
                      return obj8;
                    } else {
                      c4 = 0;
                    }
                  } else if (3 === tmp7) {
                    c4 = 0;
                    closure_129_2 = closure_3;
                    logger.warn("Could not allow the plan permissions", closure_129_2);
                  } else if (arg0 === 1) {
                    c6 = 3;
                    throw value;
                  } else if (arg0 !== 2) {
                    c4 = 0;
                  }
                  closure_129_0 = (function conjurePlanAllowedPermissions(arg0, bot_permissions) {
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
                              const result = closure_2_0(19368).conjurePlanPermissionFlag(item);
                              let addResult = acc;
                              if (null != result) {
                                addResult = acc;
                                if (!obj2.equals(result, constants.ADMINISTRATOR)) {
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
                              result = tmp9(7846).conjureChangeableBotPermissions(project, guild, str3.toString());
                              const tmp9Result = tmp9(7846);
                            }
                            return result;
                          }
                          obj5 = closure_0(7815);
                          tmp9 = closure_0;
                        }
                      }
                    }
                    return null;
                  })(closure_130_0, closure_130_1);
                  if (null != closure_129_0) {
                    c4 = 2;
                    project = 4;
                    c6 = 1;
                    const obj9 = {
                      value: closure_0(tmp3[9]).approveConjureBotPermissions(closure_130_0, closure_129_0),
                      done: false,
                    };
                    return obj9;
                  }
                } catch (tmp40) {
                  closure_3 = tmp40;
                  if (tmp4 === c4) {
                    c6 = tmp2;
                    throw tmp40;
                  } else if (tmp === tmp42) {
                    project = tmp;
                  } else {
                    project = tmp2;
                  }
                }
              }
            })();
            closure_130_2 = tmp41;
            let result = map.set(closure_0, tmp41);
            c5 = 1;
            c6 = 2;
            c7 = 1;
            const obj4 = { value: tmp41, done: false };
            return obj4;
          }
        }
      } else if (1 === tmp7) {
        c5 = 0;
        if (closure_131_8.get(closure_130_0) === closure_130_2) {
          closure_131_8.delete(closure_130_0);
        }
        throw closure_4;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        if (closure_131_8.get(closure_130_0) === closure_130_2) {
          closure_131_8.delete(closure_130_0);
        }
        c7 = 3;
        let obj = { value, done: true };
        return obj;
      } else {
        c5 = 0;
        if (closure_131_8.get(closure_130_0) === closure_130_2) {
          closure_131_8.delete(closure_130_0);
        }
        c7 = 3;
        return { value: true, done: true };
      }
    } catch (tmp44) {
      closure_4 = tmp44;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp44;
      } else {
        c6 = tmp;
      }
    }
  }
};
const Permissions = fn(1071).Permissions;
const logger = new fn(4).Logger("allowConjurePlanPermissions");
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/plan/allowConjurePlanPermissions.tsx");

export default function allowConjurePlanPermissions() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
