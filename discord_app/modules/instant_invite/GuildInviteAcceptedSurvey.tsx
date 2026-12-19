// discord_app/modules/instant_invite/GuildInviteAcceptedSurvey.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

const require = fn;
let closure_6 = async function _fireGuildInviteAcceptedSurvey(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "+95" };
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
          closure_3 = tmp4;
          closure_2 = tmp8;
          closure_130_0 = undefined;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          ({
            isMobile: closure_130_0,
            guildId: closure_130_1,
            userId: closure_130_2,
            invite: closure_130_3,
          } = closure_0);
          closure_130_4 = undefined;
          closure_130_5 = undefined;
          let member;
          c6 = 1;
          c7 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else {
        if (1 === tmp8) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            if (!closure_130_0) {
              if (null != closure_130_1) {
                if (null != closure_130_2) {
                  if (true === closure_130_3.new_member) {
                    const flags = closure_130_3.flags;
                    c1 = flags;
                    if (flags == null) {
                      c1 = 0;
                    }
                    if (!obj10.hasFlag(c1, closure_131_0(closure_131_1[5]).GuildInviteFlags.IS_GUEST_INVITE)) {
                      if (!closure_130_3.show_verification_form) {
                        c5 = 2;
                        items = [closure_131_0(closure_131_1[6]).waitForGuild(closure_130_1)];
                        const promise = new Promise((arg0) => {
                          closure_0 = arg0;
                          const timeout = setTimeout(() => closure_0(null), 60000);
                        });
                        items[1] = promise;
                        c6 = 4;
                        c7 = 1;
                        const obj7 = { value: Promise.race(items), done: false };
                        return obj7;
                      }
                    }
                    obj10 = closure_131_0(closure_131_1[4]);
                  }
                }
              }
            }
            c7 = 3;
          }
        } else if (2 !== tmp8) {
          if (3 === tmp8) {
            c5 = 1;
          } else {
            if (4 === tmp8) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 0;
                const _clearTimeout2 = clearTimeout;
                clearTimeout(closure_130_4);
                c7 = 3;
                const obj8 = { value, done: true };
                return obj8;
              } else {
                closure_130_5 = value;
                if (null != closure_130_5) {
                  const currentUser = closure_131_4.getCurrentUser();
                  let id;
                  if (currentUser != null) {
                    id = currentUser.id;
                  }
                  if (id === closure_130_2) {
                    member = closure_131_3.getMember(closure_130_1, closure_130_2);
                    const features = closure_130_5.features;
                    let hasItem = features.has(closure_131_5.GUILD_ONBOARDING);
                    if (!hasItem) {
                      hasItem = null == member;
                    }
                    if (!hasItem) {
                      hasItem = true === member.isPending;
                    }
                    if (!hasItem) {
                      c6 = 5;
                      c7 = 1;
                      const obj9 = {
                        value: closure_131_0(closure_131_1[7]).fireSurveyAction(
                          closure_131_0(closure_131_1[8]).SurveyActionTypes.GUILD_INVITE_ACCEPTED,
                        ),
                        done: false,
                      };
                      return obj9;
                    }
                  }
                }
                c5 = 0;
                const _clearTimeout = clearTimeout;
                clearTimeout(closure_130_4);
                c7 = 3;
                return { value: "JSON", done: "+95" };
              }
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              const _clearTimeout5 = clearTimeout;
              clearTimeout(closure_130_4);
              c7 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c5 = 1;
          }
          c5 = 0;
          const _clearTimeout3 = clearTimeout;
          clearTimeout(closure_130_4);
        }
        c5 = 0;
        const _clearTimeout4 = clearTimeout;
        clearTimeout(closure_130_4);
        throw closure_4;
      }
    } catch (tmp53) {
      closure_4 = tmp53;
      if (tmp5 === c5) {
        c7 = tmp3;
        throw tmp53;
      } else if (tmp2 === tmp55) {
        c6 = tmp;
      } else {
        c6 = tmp3;
      }
    }
  }
};
const GuildFeatures = fn(1071).GuildFeatures;
const size = fn(2);
const result = size.fileFinishedImporting("modules/instant_invite/GuildInviteAcceptedSurvey.tsx");

export function fireGuildInviteAcceptedSurvey() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
