// discord_app/modules/waterwheels/actions/native/useWaterwheelsActions.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import openPrivacySettingsDefault from "../../../native_permissions/mobile/openPrivacySettings.native.tsx";
import GuildActionCreatorsDefault from "../../../../actions/GuildActionCreators.tsx";
import authorizeConnectionDefault from "../../../connections/authorizeConnection.native.tsx";
import WaterwheelsCardTypes from "../../cards/WaterwheelsCardTypes.tsx";
import DiscoverRequestDeadline from "../../../icymi/DiscoverRequestDeadline.tsx";
import GuildDiscoveryUtils from "../../../../utils/GuildDiscoveryUtils.tsx";
import GameActionCreators from "../../../games/GameActionCreators.tsx";
import NotificationUtilsDefault from "../../../../utils/native/NotificationUtils.tsx";
import WaterwheelsDiscoverJoinAttribution from "../../discover/WaterwheelsDiscoverJoinAttribution.tsx";
import DiscoverJoiningState from "../../discover/native/DiscoverJoiningState.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameStore from "../../../games/GameStore.tsx";
import UserGuildJoinRequestStore from "../../../guild_member_verification/UserGuildJoinRequestStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import PushNotificationPermissionStore from "../../../../stores/native/PushNotificationPermissionStore.tsx";

require = fn;
function openErrorToast(text) {
  ToastActionCreatorsDefault.open("waterwheels-action-error", { text });
}
function openWaterwheelsGame() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_18 = async function _openWaterwheelsGame(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp11 === 3) {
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
          closure_2 = tmp12;
          closure_130_0 = closure_0;
          closure_130_1 = closure_1;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          closure_130_2 = WaterwheelsDiscoverJoinAttribution.captureDiscoverJoinAttribution(
            AuthenticationStore,
            () => {},
            DispatcherDefault,
          );
          closure_130_3 = false;
          c5 = 3;
          if (null == game.getGame(closure_0)) {
            items = [closure_0];
            c6 = 4;
            c7 = 1;
            const obj6 = { value: GameActionCreators.fetchGamesWithSupplementalData(items), done: false };
            return obj6;
          }
        }
      } else if (1 === tmp12) {
        c5 = 2;
        let isValidResult = closure_130_3;
        if (closure_130_3) {
          isValidResult = closure_130_2.isValid();
        }
        if (isValidResult) {
          const intl2 = closure_131_0(closure_131_2[11]).intl;
          closure_131_16(intl2.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
        }
        c5 = 0;
        closure_130_2.dispose();
        throw closure_4;
      } else if (2 === tmp12) {
        c5 = 0;
        closure_130_2.dispose();
        throw closure_4;
      } else if (3 === tmp12) {
        c5 = 1;
        closure_130_3 = true;
        c5 = 6;
        let isValidResult1 = closure_130_3;
        if (closure_130_3) {
          isValidResult1 = closure_130_2.isValid();
        }
        if (isValidResult1) {
          const intl4 = closure_131_0(closure_131_2[11]).intl;
          closure_131_16(intl4.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
        }
        c5 = 0;
        closure_130_2.dispose();
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } else if (4 === tmp12) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 4;
          let isValidResult2 = closure_130_3;
          if (closure_130_3) {
            isValidResult2 = closure_130_2.isValid();
          }
          if (isValidResult2) {
            const intl = closure_131_0(closure_131_2[11]).intl;
            closure_131_16(intl.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
          }
          c5 = 0;
          closure_130_2.dispose();
          c7 = 3;
          let obj = { value, done: true };
          return obj;
        }
      } else if (5 === tmp12) {
        c5 = 0;
        closure_130_2.dispose();
        throw closure_4;
      } else if (6 === tmp12) {
        c5 = 0;
        closure_130_2.dispose();
        throw closure_4;
      } else {
        c5 = 0;
        closure_130_2.dispose();
        throw closure_4;
      }
      if (closure_130_2.isValid()) {
        closure_130_4 = (function isOpenable() {
          game = game.getGame(closure_1_0);
          let tmp2 = null != game;
          if (tmp2) {
            tmp2 = !closure_0(dependencyMap[16]).isGameDisabled(game);
            const obj = closure_0(dependencyMap[16]);
          }
          return tmp2;
        })();
        if (closure_130_4) {
          const obj7 = { gameId: closure_130_0, gameProfileModalChecks: null, source: null, presentation: null };
          const obj8 = { gameId: closure_130_0, shouldOpenGameProfile: closure_130_4 };
          obj7.gameProfileModalChecks = obj8;
          obj7.source = closure_131_0(closure_131_2[19]).GameProfileSources.GameSheet;
          obj7.presentation = closure_130_1;
          closure_131_1(closure_131_2[18]).openGameProfileModal(obj7);
          const obj2 = closure_131_1(closure_131_2[18]);
        } else {
          closure_130_3 = true;
        }
        c5 = 1;
      } else {
        c5 = 5;
        let isValidResult3 = closure_130_3;
        if (closure_130_3) {
          isValidResult3 = closure_130_2.isValid();
        }
        if (isValidResult3) {
          const intl3 = closure_131_0(closure_131_2[11]).intl;
          closure_131_16(intl3.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
        }
        c5 = 0;
        closure_130_2.dispose();
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp103) {
      closure_4 = tmp103;
      if (tmp5 === c5) {
        c7 = tmp3;
        throw tmp103;
      } else if (tmp2 === tmp105) {
        c6 = tmp2;
      } else if (tmp === tmp105) {
        c6 = tmp;
      } else if (tmp3 === tmp105) {
        c6 = tmp3;
      } else if (tmp6 === tmp105) {
        c6 = tmp9;
      } else if (tmp9 === tmp105) {
        c6 = tmp8;
      } else {
        c6 = tmp7;
      }
    }
  }
};
function requestNotifications() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_20 = async function _requestNotifications() {
  if (c0 === 2) {
    c0 = 3;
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
      c0 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else if (authorizationStatus.authorizationStatus !== constants.DENIED) {
          c1 = 1;
          c0 = 1;
          const obj5 = { value: NotificationUtilsDefault.requestPermission(), done: false };
          return obj5;
        } else {
          openPrivacySettingsDefault();
        }
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else if (arg0 === 2) {
        c0 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c0 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    } catch (tmp10) {
      c0 = tmp;
      throw tmp10;
    }
  }
};
function fetchJoinRequest() {
  const self = this;
  const apply = closure_23.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_23 = async function _fetchJoinRequest() {
  closure_3 = tmp2;
  closure_131_0 = closure_0;
  closure_131_1 = closure_1;
  const _AbortController = AbortController;
  const abortController = new AbortController();
  closure_131_2 = abortController;
  function parseJoinRequest(body, arg1, arg2) {
    if (null != body) {
      if (typeof body === "object") {
        const _Array2 = Array;
        if (!Array.isArray(body)) {
          if (set.has(body.application_status)) {
            if (body.guild_id === arg1) {
              if (null != arg2) {
                if (body.user_id === arg2) {
                  if (typeof body.join_request_id === "string") {
                    if (0 !== body.join_request_id.length) {
                      if (body.id === body.join_request_id) {
                        if (typeof body.created_at === "string") {
                          if (0 !== body.created_at.length) {
                            if ("last_seen" in body) {
                              if (null === body.last_seen) {
                                if ("rejection_reason" in body) {
                                  if (null === body.rejection_reason) {
                                    if (null != body.form_responses) {
                                      const _Array = Array;
                                    }
                                    const obj = {};
                                    const merged = Object.assign(body);
                                    let form_responses = body.form_responses;
                                    if (form_responses == null) {
                                      form_responses = [];
                                    }
                                    obj.form_responses = form_responses;
                                    let str2 = body.rejection_reason;
                                    if (str2 == null) {
                                      str2 = "";
                                    }
                                    obj.rejection_reason = str2;
                                    return obj;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          const _Error = Error;
          const error = new Error("Invalid join request response");
          throw error;
        }
      }
    }
    const error1 = new Error("Invalid join request response");
    throw error1;
  }
  await DiscoverRequestDeadline.withDiscoverRequestDeadline(abortController, () => {
    const HTTP = closure_0(parseJoinRequest[26]).HTTP;
    const obj = {
      url: closure_2_10.GUILD_MEMBER_REQUEST_TO_JOIN(closure_1_0),
      rejectWithError: closure_0(parseJoinRequest[26]).rejectWithMigratedError(),
      signal: signal.signal,
      timeout: null,
    };
    const obj2 = closure_0(parseJoinRequest[26]);
    obj.timeout = { deadline: closure_0(parseJoinRequest[25]).DISCOVER_REQUEST_DEADLINE_MS };
    return HTTP.get(obj);
  });
  return parseJoinRequest(value.body, closure_131_0, closure_131_1);
};
let closure_24 = async function _openWaterwheelsGuild(arg0) {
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
          closure_2 = tmp2;
          closure_1 = tmp4;
          closure_129_0 = closure_0;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          guild = guild.getGuild(closure_0);
          let joinedAt;
          if (guild != null) {
            joinedAt = guild.joinedAt;
          }
          if (null == joinedAt) {
            if (null == request.getRequest(closure_0)) {
              if (!request.isDiscoverVerificationRequired(closure_0)) {
                c5 = 2;
                c6 = 1;
                const obj4 = { value: GuildDiscoveryUtils.startLurking(closure_0, {}), done: false };
                return obj4;
              }
            }
            if (null == request.getRequest(closure_0)) {
              closure_129_1 = WaterwheelsDiscoverJoinAttribution.captureDiscoverJoinAttribution(
                id,
                () => {},
                DispatcherDefault,
              );
              c4 = 1;
              c5 = 4;
              c6 = 1;
              const obj5 = { value: fetchJoinRequest(closure_0, id.getId()), done: false };
              return obj5;
            } else {
              const result = closure_130_0(closure_130_2[28]).transitionToMemberVerification(closure_129_0);
              const obj11 = closure_130_0(closure_130_2[28]);
            }
          } else {
            c5 = 1;
            c6 = 1;
            const obj7 = { value: GuildDiscoveryUtils.startLurking(closure_0, {}), done: false };
            return obj7;
          }
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj10 = { value, done: true };
            return obj10;
          }
        } else if (2 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj13 = { value, done: true };
            return obj13;
          }
        } else if (3 === tmp7) {
          c4 = 0;
          closure_129_1.dispose();
          throw closure_3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_129_2 = value;
          if (closure_129_1.isValid()) {
            const obj14 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId: closure_129_0, request: closure_129_2 };
            closure_130_1(closure_130_2[15]).dispatch(obj14);
            c4 = 0;
            closure_129_1.dispose();
            const obj = closure_130_1(closure_130_2[15]);
          } else {
            c4 = 0;
            closure_129_1.dispose();
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
      c4 = 0;
      closure_129_1.dispose();
      c6 = 3;
      const obj15 = { value, done: true };
      return obj15;
    } catch (tmp46) {
      closure_3 = tmp46;
      if (tmp3 === c4) {
        c6 = tmp;
        throw tmp46;
      } else {
        c5 = tmp;
      }
    }
  }
};
function joinWaterwheelsGuild() {
  const self = this;
  const apply = closure_26.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_26 = async function _joinWaterwheelsGuild() {
  closure_1 = value;
  closure_2 = arg2;
  let source = arg3;
  c13 = 0;
  c14 = 0;
  c11 = 0;
  return (async (arg0, value, arg2, arg3) => {
    if (c14 === 2) {
      c14 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp29 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c14 = 2;
        switch (c13) {
          case 0:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const assert = tmp3;
              closure_10 = tmp27;
              closure_138_0 = set;
              closure_138_1 = closure_1;
              closure_138_2 = closure_2;
              closure_138_4 = undefined;
              closure_138_5 = undefined;
              closure_138_6 = undefined;
              closure_138_7 = undefined;
              let id2;
              closure_138_9 = undefined;
              closure_138_10 = undefined;
              closure_138_11 = undefined;
              let application_status2;
              closure_138_13 = undefined;
              function hasJoinedGuild() {
                const guild = closure_8.getGuild(closure_1_1);
                let joinedAt;
                if (guild != null) {
                  joinedAt = guild.joinedAt;
                }
                return null != joinedAt;
              }
              closure_138_3 = hasJoinedGuild;
              closure_138_14 = function canOpenVerification() {
                let isValidResult = assert.isValid();
                if (isValidResult) {
                  const guild = closure_8.getGuild(closure_1_1);
                  let joinedAt;
                  if (guild != null) {
                    joinedAt = guild.joinedAt;
                  }
                  isValidResult = null == joinedAt;
                }
                return isValidResult;
              };
              source = undefined;
              if (source != null) {
                source = source.source;
              }
              closure_138_4 = tmp660;
              if (!hasJoinedGuild()) {
                if (!set.has(closure_1)) {
                  if (tmp660) {
                    DiscoverJoiningState;
                  }
                  set.add(closure_1);
                  if (tmp660) {
                    const result = DiscoverJoiningState.setDiscoverGuildJoining(closure_1, true);
                  }
                  closure_138_7 = false;
                  id2 = id.getId();
                  closure_138_9 = WaterwheelsDiscoverJoinAttribution.captureDiscoverJoinAttribution(
                    id,
                    () => {},
                    DispatcherDefault,
                  );
                  c11 = 2;
                  const obj7 = { autoNavigate: false };
                  const merged = Object.assign(source);
                  c13 = 3;
                  c14 = 1;
                  const obj8 = { value: GuildActionCreatorsDefault.joinGuild(closure_1, obj7), done: false };
                  return obj8;
                }
              }
              c14 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
            break;
          case 1:
            closure_8 = closure_12;
            c11 = 0;
            closure_138_15 = function report() {
              const self = this;
              const apply = closure_16.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_138_16 = function _report() {
              const self = this;
              const tmp = closure_3(function* () {
                if (c0 === 2) {
                  c0 = 3;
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
                    c0 = 2;
                    if (0 === c1) {
                      if (arg0 === 1) {
                        c0 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c0 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        c2 = 1;
                        let isValidResult = null != closure_2_5;
                        if (isValidResult) {
                          isValidResult = assert.isValid();
                        }
                        if (isValidResult) {
                          let tmp10Result;
                          if (closure_2_2 != null) {
                            tmp10Result = tmp10(closure_2_5);
                          }
                          c1 = 2;
                          c0 = 1;
                          const obj4 = { value: tmp10Result, done: false };
                          return obj4;
                        } else {
                          c2 = 0;
                        }
                      }
                    } else if (1 === tmp6) {
                      c2 = 0;
                    } else if (arg0 === 1) {
                      c0 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c2 = 0;
                      c0 = 3;
                      const obj = { value, done: true };
                      return obj;
                    }
                    c0 = 3;
                  } catch (tmp13) {
                    if (tmp3 === c2) {
                      c0 = tmp2;
                      throw tmp13;
                    } else {
                      c1 = tmp;
                    }
                  }
                }
              });
              closure_16 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            let isValidResult = closure_138_4;
            if (closure_138_4) {
              isValidResult = closure_138_9.isValid();
            }
            if (isValidResult) {
              let outcome;
              if (closure_138_5 != null) {
                outcome = closure_138_5.outcome;
              }
              isValidResult = "succeeded" === outcome;
            }
            if (isValidResult) {
              closure_137_1(closure_137_2[33]).recordDiscoverJoin();
              const obj74 = closure_137_1(closure_137_2[33]);
            }
            c11 = 22;
            let isValidResult1 = closure_138_4;
            if (closure_138_4) {
              isValidResult1 = closure_138_9.isValid();
            }
            if (isValidResult1) {
              let outcome1;
              if (closure_138_5 != null) {
                outcome1 = closure_138_5.outcome;
              }
              isValidResult1 = "succeeded" === outcome1;
            }
            if (isValidResult1) {
              const result1 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
              );
              const obj75 = closure_137_0(closure_137_2[34]);
              const obj13 = { text: null, variant: "success" };
              const intl14 = closure_137_0(closure_137_2[11]).intl;
              obj13.text = intl14.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
              closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj13);
              const obj76 = closure_137_1(closure_137_2[9]);
            }
            c11 = 0;
            closure_138_13 = closure_138_15();
            c11 = 24;
            let tmp648 = closure_138_14();
            if (tmp648) {
              tmp648 = null != closure_138_6;
            }
            if (tmp648) {
              const obj15 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId: closure_138_1, request: closure_138_6 };
              closure_137_1(closure_137_2[15]).dispatch(obj15);
              const obj78 = closure_137_1(closure_137_2[15]);
            }
            c11 = 23;
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result2 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj87 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            c13 = 32;
            c14 = 1;
            const obj17 = { value: closure_138_13, done: false };
            return obj17;
          case 2:
            c11 = 1;
            closure_138_17 = closure_12;
            let tmp539 = closure_138_17 instanceof closure_137_0(closure_137_2[21]).JoinGuildRefusedError;
            if (tmp539) {
              tmp539 = null == closure_138_17.cause;
            }
            if (!tmp539) {
              const obj21 = {
                outcome: "failed",
                reason: closure_137_0(closure_137_2[32]).classifyWaterwheelsJoinFailure(closure_138_17),
              };
              closure_138_5 = obj21;
              const obj65 = closure_137_0(closure_137_2[32]);
            }
            let isValidResult2 = closure_138_9.isValid();
            if (isValidResult2) {
              isValidResult2 = !(function isJoinFailureAlreadyShown(body) {
                if (body instanceof closure_1_0(closure_1_2[21]).JoinGuildRefusedError) {
                  return true;
                } else {
                  let code;
                  if (body != null) {
                    body = body.body;
                    if (body != null) {
                      code = body.code;
                    }
                  }
                  let hasItem = null != code;
                  if (hasItem) {
                    hasItem = set.has(code);
                  }
                  return hasItem;
                }
              })(closure_138_17);
            }
            if (isValidResult2) {
              const intl12 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl12.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            c11 = 0;
            closure_138_15 = function report() {
              const self = this;
              const apply = closure_16.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_138_16 = function _report() {
              const self = this;
              const tmp = closure_3(function* () {
                if (c0 === 2) {
                  c0 = 3;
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
                    c0 = 2;
                    if (0 === c1) {
                      if (arg0 === 1) {
                        c0 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c0 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        c2 = 1;
                        let isValidResult = null != closure_2_5;
                        if (isValidResult) {
                          isValidResult = assert.isValid();
                        }
                        if (isValidResult) {
                          let tmp10Result;
                          if (closure_2_2 != null) {
                            tmp10Result = tmp10(closure_2_5);
                          }
                          c1 = 2;
                          c0 = 1;
                          const obj4 = { value: tmp10Result, done: false };
                          return obj4;
                        } else {
                          c2 = 0;
                        }
                      }
                    } else if (1 === tmp6) {
                      c2 = 0;
                    } else if (arg0 === 1) {
                      c0 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c2 = 0;
                      c0 = 3;
                      const obj = { value, done: true };
                      return obj;
                    }
                    c0 = 3;
                  } catch (tmp13) {
                    if (tmp3 === c2) {
                      c0 = tmp2;
                      throw tmp13;
                    } else {
                      c1 = tmp;
                    }
                  }
                }
              });
              closure_16 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            let isValidResult3 = closure_138_4;
            if (closure_138_4) {
              isValidResult3 = closure_138_9.isValid();
            }
            if (isValidResult3) {
              let outcome2;
              if (closure_138_5 != null) {
                outcome2 = closure_138_5.outcome;
              }
              isValidResult3 = "succeeded" === outcome2;
            }
            if (isValidResult3) {
              closure_137_1(closure_137_2[33]).recordDiscoverJoin();
              const obj66 = closure_137_1(closure_137_2[33]);
            }
            c11 = 19;
            let isValidResult4 = closure_138_4;
            if (closure_138_4) {
              isValidResult4 = closure_138_9.isValid();
            }
            if (isValidResult4) {
              let outcome3;
              if (closure_138_5 != null) {
                outcome3 = closure_138_5.outcome;
              }
              isValidResult4 = "succeeded" === outcome3;
            }
            if (isValidResult4) {
              const result3 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
              );
              const obj67 = closure_137_0(closure_137_2[34]);
              const obj23 = { text: null, variant: "success" };
              const intl13 = closure_137_0(closure_137_2[11]).intl;
              obj23.text = intl13.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
              closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj23);
              const obj68 = closure_137_1(closure_137_2[9]);
            }
            c11 = 0;
            closure_138_13 = closure_138_15();
            c11 = 21;
            let tmp590 = closure_138_14();
            if (tmp590) {
              tmp590 = null != closure_138_6;
            }
            if (tmp590) {
              const obj25 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId: closure_138_1, request: closure_138_6 };
              closure_137_1(closure_137_2[15]).dispatch(obj25);
              const obj70 = closure_137_1(closure_137_2[15]);
            }
            c11 = 20;
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result4 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj72 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            c13 = 28;
            c14 = 1;
            const obj26 = { value: closure_138_13, done: false };
            return obj26;
          case 3:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else {
              value2 = value;
              if (arg0 === 2) {
                c11 = 0;
                closure_138_15 = function report() {
                  const self = this;
                  const apply = closure_16.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                closure_138_16 = function _report() {
                  const self = this;
                  const tmp = closure_3(function* () {
                    if (c0 === 2) {
                      c0 = 3;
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
                        c0 = 2;
                        if (0 === c1) {
                          if (arg0 === 1) {
                            c0 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c0 = 3;
                            const obj3 = { value, done: true };
                            return obj3;
                          } else {
                            c2 = 1;
                            let isValidResult = null != closure_2_5;
                            if (isValidResult) {
                              isValidResult = assert.isValid();
                            }
                            if (isValidResult) {
                              let tmp10Result;
                              if (closure_2_2 != null) {
                                tmp10Result = tmp10(closure_2_5);
                              }
                              c1 = 2;
                              c0 = 1;
                              const obj4 = { value: tmp10Result, done: false };
                              return obj4;
                            } else {
                              c2 = 0;
                            }
                          }
                        } else if (1 === tmp6) {
                          c2 = 0;
                        } else if (arg0 === 1) {
                          c0 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c2 = 0;
                          c0 = 3;
                          const obj = { value, done: true };
                          return obj;
                        }
                        c0 = 3;
                      } catch (tmp13) {
                        if (tmp3 === c2) {
                          c0 = tmp2;
                          throw tmp13;
                        } else {
                          c1 = tmp;
                        }
                      }
                    }
                  });
                  closure_16 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                let isValidResult5 = closure_138_4;
                if (closure_138_4) {
                  isValidResult5 = closure_138_9.isValid();
                }
                if (isValidResult5) {
                  let outcome4;
                  if (closure_138_5 != null) {
                    outcome4 = closure_138_5.outcome;
                  }
                  isValidResult5 = "succeeded" === outcome4;
                }
                if (isValidResult5) {
                  closure_137_1(closure_137_2[33]).recordDiscoverJoin();
                  const obj56 = closure_137_1(closure_137_2[33]);
                }
                c11 = 3;
                let isValidResult6 = closure_138_4;
                if (closure_138_4) {
                  isValidResult6 = closure_138_9.isValid();
                }
                if (isValidResult6) {
                  let outcome5;
                  if (closure_138_5 != null) {
                    outcome5 = closure_138_5.outcome;
                  }
                  isValidResult6 = "succeeded" === outcome5;
                }
                if (isValidResult6) {
                  const result5 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                    closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                  );
                  const obj57 = closure_137_0(closure_137_2[34]);
                  const obj27 = { text: null, variant: "success" };
                  const intl11 = closure_137_0(closure_137_2[11]).intl;
                  obj27.text = intl11.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                  closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj27);
                  const obj58 = closure_137_1(closure_137_2[9]);
                }
                c11 = 0;
                closure_138_13 = closure_138_15();
                c11 = 5;
                let tmp507 = closure_138_14();
                if (tmp507) {
                  tmp507 = null != closure_138_6;
                }
                if (tmp507) {
                  const obj29 = {
                    type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                    guildId: closure_138_1,
                    request: closure_138_6,
                  };
                  closure_137_1(closure_137_2[15]).dispatch(obj29);
                  const obj60 = closure_137_1(closure_137_2[15]);
                }
                c11 = 4;
                c11 = 0;
                closure_138_0.delete(closure_138_1);
                if (closure_138_4) {
                  const result6 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                  const obj62 = closure_137_0(closure_137_2[29]);
                }
                closure_138_9.dispose();
                c13 = 6;
                c14 = 1;
                const obj31 = { value: closure_138_13, done: false };
                return obj31;
              } else {
                closure_138_10 = value;
                if (closure_138_9.isValid()) {
                  let body = closure_138_10.body;
                  closure_4 = body;
                  if (body == null) {
                    closure_4 = {};
                  }
                  closure_138_11 = closure_4;
                  if (closure_138_11.show_verification_form) {
                    const obj32 = { type: "DISCOVER_GUILD_VERIFICATION_REQUIRED", guildId: closure_138_1 };
                    closure_137_1(closure_137_2[15]).dispatch(obj32);
                    const obj42 = closure_137_1(closure_137_2[15]);
                  }
                  if (closure_138_3()) {
                    if (tmp386.show_verification_form) {
                      if (obj46.shouldShowMembershipVerificationGate(closure_138_1)) {
                        let obj37 = { outcome: "verification_required" };
                      }
                      closure_138_5 = obj37;
                      value3 = undefined;
                      c11 = 0;
                      closure_138_15 = function report() {
                        const self = this;
                        const apply = closure_16.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                      closure_138_16 = function _report() {
                        const self = this;
                        const tmp = closure_3(function* () {
                          if (c0 === 2) {
                            c0 = 3;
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
                              c0 = 2;
                              if (0 === c1) {
                                if (arg0 === 1) {
                                  c0 = 3;
                                  throw value;
                                } else if (arg0 === 2) {
                                  c0 = 3;
                                  const obj3 = { value, done: true };
                                  return obj3;
                                } else {
                                  c2 = 1;
                                  let isValidResult = null != closure_2_5;
                                  if (isValidResult) {
                                    isValidResult = assert.isValid();
                                  }
                                  if (isValidResult) {
                                    let tmp10Result;
                                    if (closure_2_2 != null) {
                                      tmp10Result = tmp10(closure_2_5);
                                    }
                                    c1 = 2;
                                    c0 = 1;
                                    const obj4 = { value: tmp10Result, done: false };
                                    return obj4;
                                  } else {
                                    c2 = 0;
                                  }
                                }
                              } else if (1 === tmp6) {
                                c2 = 0;
                              } else if (arg0 === 1) {
                                c0 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c2 = 0;
                                c0 = 3;
                                const obj = { value, done: true };
                                return obj;
                              }
                              c0 = 3;
                            } catch (tmp13) {
                              if (tmp3 === c2) {
                                c0 = tmp2;
                                throw tmp13;
                              } else {
                                c1 = tmp;
                              }
                            }
                          }
                        });
                        closure_16 = tmp;
                        const apply = tmp.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                      let isValidResult7 = closure_138_4;
                      if (closure_138_4) {
                        isValidResult7 = closure_138_9.isValid();
                      }
                      if (isValidResult7) {
                        let outcome6;
                        if (closure_138_5 != null) {
                          outcome6 = closure_138_5.outcome;
                        }
                        isValidResult7 = "succeeded" === outcome6;
                      }
                      if (isValidResult7) {
                        closure_137_1(closure_137_2[33]).recordDiscoverJoin();
                        const obj48 = closure_137_1(closure_137_2[33]);
                      }
                      c11 = 9;
                      let isValidResult8 = closure_138_4;
                      if (closure_138_4) {
                        isValidResult8 = closure_138_9.isValid();
                      }
                      if (isValidResult8) {
                        let outcome7;
                        if (closure_138_5 != null) {
                          outcome7 = closure_138_5.outcome;
                        }
                        isValidResult8 = "succeeded" === outcome7;
                      }
                      if (isValidResult8) {
                        const result7 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                          closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                        );
                        const obj49 = closure_137_0(closure_137_2[34]);
                        const obj39 = { text: null, variant: "success" };
                        const intl10 = closure_137_0(closure_137_2[11]).intl;
                        obj39.text = intl10.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                        closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj39);
                        const obj50 = closure_137_1(closure_137_2[9]);
                      }
                      c11 = 0;
                      closure_138_13 = closure_138_15();
                      c11 = 11;
                      let tmp451 = closure_138_14();
                      if (tmp451) {
                        tmp451 = null != closure_138_6;
                      }
                      if (tmp451) {
                        const obj41 = {
                          type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                          guildId: closure_138_1,
                          request: closure_138_6,
                        };
                        closure_137_1(closure_137_2[15]).dispatch(obj41);
                        const obj52 = closure_137_1(closure_137_2[15]);
                      }
                      c11 = 10;
                      c11 = 0;
                      closure_138_0.delete(closure_138_1);
                      if (closure_138_4) {
                        const result8 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                        const obj54 = closure_137_0(closure_137_2[29]);
                      }
                      closure_138_9.dispose();
                      c13 = 14;
                      c14 = 1;
                      const obj43 = { value: closure_138_13, done: false };
                      return obj43;
                    }
                    obj37 = { outcome: "succeeded" };
                  } else {
                    const join_request = tmp386.join_request;
                    let application_status;
                    if (join_request != null) {
                      application_status = join_request.application_status;
                    }
                    application_status2 = application_status;
                    if (closure_138_11.show_verification_form) {
                      if (closure_138_9.isValid()) {
                        c11 = 12;
                        c13 = 17;
                        c14 = 1;
                        const obj44 = { value: closure_137_22(closure_138_1, id2), done: false };
                        return obj44;
                      }
                    }
                    if (closure_138_3()) {
                      let obj45 = { outcome: "succeeded" };
                    } else if (closure_138_7) {
                      obj45 = { outcome: "verification_required" };
                    } else if (
                      application_status2 ===
                      closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.APPROVED
                    ) {
                      obj45 = { outcome: "succeeded" };
                    } else if (
                      application_status2 ===
                      closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.SUBMITTED
                    ) {
                      obj45 = { outcome: "pending" };
                    } else {
                      if (!closure_138_11.show_verification_form) {
                        if (null == closure_138_11.join_request) {
                          obj45 = { outcome: "succeeded" };
                        }
                      }
                      obj45 = { outcome: "verification_required" };
                    }
                    closure_138_5 = obj45;
                    c11 = 1;
                  }
                } else {
                  c11 = 0;
                  closure_138_15 = function report() {
                    const self = this;
                    const apply = closure_16.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  };
                  closure_138_16 = function _report() {
                    const self = this;
                    const tmp = closure_3(function* () {
                      if (c0 === 2) {
                        c0 = 3;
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
                          c0 = 2;
                          if (0 === c1) {
                            if (arg0 === 1) {
                              c0 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c0 = 3;
                              const obj3 = { value, done: true };
                              return obj3;
                            } else {
                              c2 = 1;
                              let isValidResult = null != closure_2_5;
                              if (isValidResult) {
                                isValidResult = assert.isValid();
                              }
                              if (isValidResult) {
                                let tmp10Result;
                                if (closure_2_2 != null) {
                                  tmp10Result = tmp10(closure_2_5);
                                }
                                c1 = 2;
                                c0 = 1;
                                const obj4 = { value: tmp10Result, done: false };
                                return obj4;
                              } else {
                                c2 = 0;
                              }
                            }
                          } else if (1 === tmp6) {
                            c2 = 0;
                          } else if (arg0 === 1) {
                            c0 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c2 = 0;
                            c0 = 3;
                            const obj = { value, done: true };
                            return obj;
                          }
                          c0 = 3;
                        } catch (tmp13) {
                          if (tmp3 === c2) {
                            c0 = tmp2;
                            throw tmp13;
                          } else {
                            c1 = tmp;
                          }
                        }
                      }
                    });
                    closure_16 = tmp;
                    const apply = tmp.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  };
                  let isValidResult9 = closure_138_4;
                  if (closure_138_4) {
                    isValidResult9 = closure_138_9.isValid();
                  }
                  if (isValidResult9) {
                    let outcome8;
                    if (closure_138_5 != null) {
                      outcome8 = closure_138_5.outcome;
                    }
                    isValidResult9 = "succeeded" === outcome8;
                  }
                  if (isValidResult9) {
                    closure_137_1(closure_137_2[33]).recordDiscoverJoin();
                    const obj34 = closure_137_1(closure_137_2[33]);
                  }
                  c11 = 6;
                  let isValidResult10 = closure_138_4;
                  if (closure_138_4) {
                    isValidResult10 = closure_138_9.isValid();
                  }
                  if (isValidResult10) {
                    let outcome9;
                    if (closure_138_5 != null) {
                      outcome9 = closure_138_5.outcome;
                    }
                    isValidResult10 = "succeeded" === outcome9;
                  }
                  if (isValidResult10) {
                    const result9 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                      closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                    );
                    const obj35 = closure_137_0(closure_137_2[34]);
                    const obj47 = { text: null, variant: "success" };
                    const intl9 = closure_137_0(closure_137_2[11]).intl;
                    obj47.text = intl9.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                    closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj47);
                    const obj36 = closure_137_1(closure_137_2[9]);
                  }
                  c11 = 0;
                  closure_138_13 = closure_138_15();
                  c11 = 8;
                  let tmp347 = closure_138_14();
                  if (tmp347) {
                    tmp347 = null != closure_138_6;
                  }
                  if (tmp347) {
                    const obj51 = {
                      type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                      guildId: closure_138_1,
                      request: closure_138_6,
                    };
                    closure_137_1(closure_137_2[15]).dispatch(obj51);
                    const obj38 = closure_137_1(closure_137_2[15]);
                  }
                  c11 = 7;
                  c11 = 0;
                  closure_138_0.delete(closure_138_1);
                  if (closure_138_4) {
                    const result10 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                    const obj40 = closure_137_0(closure_137_2[29]);
                  }
                  closure_138_9.dispose();
                  c13 = 10;
                  c14 = 1;
                  const obj53 = { value: closure_138_13, done: false };
                  return obj53;
                }
              }
            }
            break;
          case 4:
            c11 = 0;
            break;
          case 5:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result11 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj33 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 6:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj55 = { value, done: true };
              return obj55;
            } else {
              c14 = 3;
              const obj59 = { value: value2, done: true };
              return obj59;
            }
            break;
          case 7:
            c11 = 4;
            if (closure_138_14()) {
              const intl8 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl8.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 8:
            c11 = 0;
            break;
          case 9:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result12 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj30 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 10:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj61 = { value, done: true };
              return obj61;
            } else {
              c14 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
            break;
          case 11:
            c11 = 7;
            if (closure_138_14()) {
              const intl7 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl7.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 12:
            c11 = 0;
            break;
          case 13:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result13 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj28 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 14:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj63 = { value, done: true };
              return obj63;
            } else {
              c14 = 3;
              const obj64 = { value: value3, done: true };
              return obj64;
            }
            break;
          case 15:
            c11 = 10;
            if (closure_138_14()) {
              const intl6 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl6.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 16:
            c11 = 2;
            closure_138_7 = true;
            break;
          case 17:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 0;
              closure_138_15 = function report() {
                const self = this;
                const apply = closure_16.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              };
              closure_138_16 = function _report() {
                const self = this;
                const tmp = closure_3(function* () {
                  if (c0 === 2) {
                    c0 = 3;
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
                      c0 = 2;
                      if (0 === c1) {
                        if (arg0 === 1) {
                          c0 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c0 = 3;
                          const obj3 = { value, done: true };
                          return obj3;
                        } else {
                          c2 = 1;
                          let isValidResult = null != closure_2_5;
                          if (isValidResult) {
                            isValidResult = assert.isValid();
                          }
                          if (isValidResult) {
                            let tmp10Result;
                            if (closure_2_2 != null) {
                              tmp10Result = tmp10(closure_2_5);
                            }
                            c1 = 2;
                            c0 = 1;
                            const obj4 = { value: tmp10Result, done: false };
                            return obj4;
                          } else {
                            c2 = 0;
                          }
                        }
                      } else if (1 === tmp6) {
                        c2 = 0;
                      } else if (arg0 === 1) {
                        c0 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c2 = 0;
                        c0 = 3;
                        const obj = { value, done: true };
                        return obj;
                      }
                      c0 = 3;
                    } catch (tmp13) {
                      if (tmp3 === c2) {
                        c0 = tmp2;
                        throw tmp13;
                      } else {
                        c1 = tmp;
                      }
                    }
                  }
                });
                closure_16 = tmp;
                const apply = tmp.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              };
              let isValidResult11 = closure_138_4;
              if (closure_138_4) {
                isValidResult11 = closure_138_9.isValid();
              }
              if (isValidResult11) {
                let outcome10;
                if (closure_138_5 != null) {
                  outcome10 = closure_138_5.outcome;
                }
                isValidResult11 = "succeeded" === outcome10;
              }
              if (isValidResult11) {
                closure_137_1(closure_137_2[33]).recordDiscoverJoin();
                const obj18 = closure_137_1(closure_137_2[33]);
              }
              c11 = 13;
              let isValidResult12 = closure_138_4;
              if (closure_138_4) {
                isValidResult12 = closure_138_9.isValid();
              }
              if (isValidResult12) {
                let outcome11;
                if (closure_138_5 != null) {
                  outcome11 = closure_138_5.outcome;
                }
                isValidResult12 = "succeeded" === outcome11;
              }
              if (isValidResult12) {
                const result14 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                  closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                );
                const obj19 = closure_137_0(closure_137_2[34]);
                const obj69 = { text: null, variant: "success" };
                const intl5 = closure_137_0(closure_137_2[11]).intl;
                obj69.text = intl5.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj69);
                const obj20 = closure_137_1(closure_137_2[9]);
              }
              c11 = 0;
              closure_138_13 = closure_138_15();
              c11 = 15;
              let tmp213 = closure_138_14();
              if (tmp213) {
                tmp213 = null != closure_138_6;
              }
              if (tmp213) {
                const obj71 = {
                  type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                  guildId: closure_138_1,
                  request: closure_138_6,
                };
                closure_137_1(closure_137_2[15]).dispatch(obj71);
                const obj22 = closure_137_1(closure_137_2[15]);
              }
              c11 = 14;
              c11 = 0;
              closure_138_0.delete(closure_138_1);
              if (closure_138_4) {
                const result15 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                const obj24 = closure_137_0(closure_137_2[29]);
              }
              closure_138_9.dispose();
              c13 = 20;
              c14 = 1;
              const obj73 = { value: closure_138_13, done: false };
              return obj73;
            } else {
              closure_138_6 = value;
              if (closure_138_9.isValid()) {
                application_status2 = closure_138_6.application_status;
                c11 = 2;
              } else {
                c11 = 0;
                closure_138_15 = function report() {
                  const self = this;
                  const apply = closure_16.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                closure_138_16 = function _report() {
                  const self = this;
                  const tmp = closure_3(function* () {
                    if (c0 === 2) {
                      c0 = 3;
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
                        c0 = 2;
                        if (0 === c1) {
                          if (arg0 === 1) {
                            c0 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c0 = 3;
                            const obj3 = { value, done: true };
                            return obj3;
                          } else {
                            c2 = 1;
                            let isValidResult = null != closure_2_5;
                            if (isValidResult) {
                              isValidResult = assert.isValid();
                            }
                            if (isValidResult) {
                              let tmp10Result;
                              if (closure_2_2 != null) {
                                tmp10Result = tmp10(closure_2_5);
                              }
                              c1 = 2;
                              c0 = 1;
                              const obj4 = { value: tmp10Result, done: false };
                              return obj4;
                            } else {
                              c2 = 0;
                            }
                          }
                        } else if (1 === tmp6) {
                          c2 = 0;
                        } else if (arg0 === 1) {
                          c0 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c2 = 0;
                          c0 = 3;
                          const obj = { value, done: true };
                          return obj;
                        }
                        c0 = 3;
                      } catch (tmp13) {
                        if (tmp3 === c2) {
                          c0 = tmp2;
                          throw tmp13;
                        } else {
                          c1 = tmp;
                        }
                      }
                    }
                  });
                  closure_16 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                let isValidResult13 = closure_138_4;
                if (closure_138_4) {
                  isValidResult13 = closure_138_9.isValid();
                }
                if (isValidResult13) {
                  let outcome12;
                  if (closure_138_5 != null) {
                    outcome12 = closure_138_5.outcome;
                  }
                  isValidResult13 = "succeeded" === outcome12;
                }
                if (isValidResult13) {
                  closure_137_1(closure_137_2[33]).recordDiscoverJoin();
                  const obj10 = closure_137_1(closure_137_2[33]);
                }
                c11 = 16;
                let isValidResult14 = closure_138_4;
                if (closure_138_4) {
                  isValidResult14 = closure_138_9.isValid();
                }
                if (isValidResult14) {
                  let outcome13;
                  if (closure_138_5 != null) {
                    outcome13 = closure_138_5.outcome;
                  }
                  isValidResult14 = "succeeded" === outcome13;
                }
                if (isValidResult14) {
                  const result16 = closure_137_0(closure_137_2[34]).triggerHapticFeedback(
                    closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                  );
                  const obj11 = closure_137_0(closure_137_2[34]);
                  const obj77 = { text: null, variant: "success" };
                  const intl4 = closure_137_0(closure_137_2[11]).intl;
                  obj77.text = intl4.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                  closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj77);
                  const obj12 = closure_137_1(closure_137_2[9]);
                }
                c11 = 0;
                closure_138_13 = closure_138_15();
                c11 = 18;
                let tmp155 = closure_138_14();
                if (tmp155) {
                  tmp155 = null != closure_138_6;
                }
                if (tmp155) {
                  const obj79 = {
                    type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                    guildId: closure_138_1,
                    request: closure_138_6,
                  };
                  closure_137_1(closure_137_2[15]).dispatch(obj79);
                  const obj14 = closure_137_1(closure_137_2[15]);
                }
                c11 = 17;
                c11 = 0;
                closure_138_0.delete(closure_138_1);
                if (closure_138_4) {
                  const result17 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                  const obj16 = closure_137_0(closure_137_2[29]);
                }
                closure_138_9.dispose();
                c13 = 24;
                c14 = 1;
                const obj84 = { value: closure_138_13, done: false };
                return obj84;
              }
            }
            break;
          case 18:
            c11 = 0;
            break;
          case 19:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result18 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj9 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 20:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj85 = { value, done: true };
              return obj85;
            } else {
              c14 = 3;
              const obj86 = { value, done: true };
              return obj86;
            }
            break;
          case 21:
            c11 = 14;
            if (closure_138_14()) {
              const intl3 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl3.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 22:
            c11 = 0;
            break;
          case 23:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result19 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj6 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 24:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj88 = { value, done: true };
              return obj88;
            } else {
              c14 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
            break;
          case 25:
            c11 = 17;
            if (closure_138_14()) {
              const intl2 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl2.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 26:
            c11 = 0;
            break;
          case 27:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result20 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              let obj4 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 28:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj89 = { value, done: true };
              return obj89;
            }
            break;
          case 29:
            c11 = 20;
            if (closure_138_14()) {
              const intl = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 30:
            c11 = 0;
            break;
          case 31:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result21 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              let obj2 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 32:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              let obj = { value, done: true };
              return obj;
            } else {
              throw closure_8;
            }
            break;
          default:
            c11 = 23;
            if (closure_138_14()) {
              const intl15 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl15.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
        }
      } catch (tmp701) {
        closure_12 = tmp701;
        switch (c11) {
          case 0:
            c14 = tmp26;
            throw tmp702;
          case 1:
            c13 = tmp2;
            break;
          case 2:
            c13 = tmp;
            break;
          case 3:
            c13 = tmp24;
            break;
          case 4:
            c13 = tmp23;
            break;
          case 5:
            c13 = tmp22;
            break;
          case 6:
            c13 = tmp21;
            break;
          case 7:
            c13 = tmp20;
            break;
          case 8:
            c13 = tmp19;
            break;
          case 9:
            c13 = tmp18;
            break;
          case 10:
            c13 = tmp17;
            break;
          case 11:
            c13 = tmp16;
            break;
          case 12:
            c13 = tmp15;
            break;
          case 13:
            c13 = tmp14;
            break;
          case 14:
            c13 = tmp13;
            break;
          case 15:
            c13 = tmp12;
            break;
          case 16:
            c13 = tmp11;
            break;
          case 17:
            c13 = tmp10;
            break;
          case 18:
            c13 = tmp9;
            break;
          case 19:
            c13 = tmp8;
            break;
          case 20:
            c13 = tmp7;
            break;
          case 21:
            c13 = tmp6;
            break;
          case 22:
            c13 = tmp5;
            break;
          case 23:
            c13 = tmp4;
            break;
          default:
            c13 = tmp25;
        }
      }
    }
  })();
};
function runGuarded(requestNotifications, arg1) {
  const self = this;
  const apply = closure_28.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_28 = async function _runGuarded(arg0) {
  closure_3 = tmp3;
  closure_2 = tmp5;
  closure_130_0 = closure_1;
  await closure_0();
  if (1 === tmp8) {
    c4 = 0;
    closure_131_16(closure_130_0());
    c6 = 3;
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c4 = 0;
  }
  return value;
};
const Constants = fn(1071);
({ AbortCodes, Endpoints: closure_10, JoinGuildSources: closure_11, PlatformTypes } = Constants);
let closure_12 = fn(6581).NotificationAuthorizationStatus;
let items = [, ,];
({
  USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED: arr[0],
  TOO_MANY_USER_GUILDS: arr[1],
  GUILD_AT_CAPACITY: arr[2],
} = AbortCodes);
const set = new Set(items);
const set1 = new Set(Object.values(PlatformTypes));
const waterwheels = "waterwheels";
const set2 = new Set(Object.values(fn(5277).GuildJoinRequestApplicationStatuses));
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/actions/native/useWaterwheelsActions.tsx");

export function useWaterwheelsActions() {
  noop.useRef(new Set());
  return noop.useCallback((type, arg1, arg2) => {
    type = type.type;
    if (WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD === type) {
      return joinWaterwheelsGuild(ref.current, type.value.guild_id, arg1, arg2);
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD === type) {
      return runGuarded(
        () =>
          (function openWaterwheelsGuild() {
            const self = this;
            const apply = closure_1_24.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(type.value.guild_id),
        () => {
          const intl = type(1113).intl;
          return intl.string(closure_1_1(2689).d6U01J);
        },
      );
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_CONNECTION === type) {
      return runGuarded(
        () => {
          const provider = type.value.provider;
          if (set.has(provider)) {
            const obj = { platformType: provider, location: _location };
            authorizeConnectionDefault(obj);
          }
        },
        () => {
          const intl = type(1113).intl;
          return intl.string(closure_1_1(2689)["rdTp+3"]);
        },
      );
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_URI === type) {
      return runGuarded(
        () => type(7975).handleClick({ href: type.value.url }),
        () => {
          const intl = type(1113).intl;
          return intl.string(closure_1_1(2689)["4a9Wgk"]);
        },
      );
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_NUDGE === type) {
      return runGuarded(requestNotifications, () => {
        const intl = type(1113).intl;
        return intl.string(closure_1_1(2689)["4BoMhv"]);
      });
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME === type) {
      return openWaterwheelsGame(type.value.game_id);
    } else {
      return Promise.resolve(type);
    }
  }, []);
}
export { openWaterwheelsGame };
export { joinWaterwheelsGuild };
