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
      return { value: "JSON", done: null };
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
        return { value: "JSON", done: null };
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
        return { value: "JSON", done: null };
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
      return { value: "JSON", done: null };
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
      return { value: "JSON", done: null };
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
      return { value: "JSON", done: null };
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
            return { value: "JSON", done: null };
          }
        }
        c6 = 3;
        return { value: "JSON", done: null };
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
    } else if (tmp28 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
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
              closure_10 = tmp26;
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
              closure_138_14 = undefined;
              function hasJoinedGuild() {
                const guild = closure_8.getGuild(closure_1_1);
                let joinedAt;
                if (guild != null) {
                  joinedAt = guild.joinedAt;
                }
                return null != joinedAt;
              }
              closure_138_3 = hasJoinedGuild;
              closure_138_15 = function canOpenVerification() {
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
              closure_138_4 = tmp690;
              if (!hasJoinedGuild()) {
                if (!set.has(closure_1)) {
                  if (tmp690) {
                    DiscoverJoiningState;
                  }
                  set.add(closure_1);
                  if (tmp690) {
                    const result = DiscoverJoiningState.setDiscoverGuildJoining(closure_1, true);
                  }
                  closure_138_7 = false;
                  id2 = id.getId();
                  closure_138_9 = WaterwheelsDiscoverJoinAttribution.captureDiscoverJoinAttribution(
                    id,
                    () => {},
                    DispatcherDefault,
                  );
                  c11 = 3;
                  const obj7 = { autoNavigate: false };
                  const merged = Object.assign(source);
                  c13 = 4;
                  c14 = 1;
                  const obj8 = { value: GuildActionCreatorsDefault.joinGuild(closure_1, obj7), done: false };
                  return obj8;
                }
              }
              c14 = 3;
              return { value: "JSON", done: null };
            }
            break;
          case 1:
            closure_8 = closure_12;
            closure_138_16 = function report() {
              const self = this;
              const apply = closure_17.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_138_17 = function _report() {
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
                    return { value: "JSON", done: null };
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
              closure_17 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            c11 = 2;
            if (closure_138_4) {
              if (closure_138_9.isValid()) {
                if (null != closure_138_5) {
                  if ("failed" !== closure_138_5.outcome) {
                    if ("succeeded" === closure_138_5.outcome) {
                      const result1 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                        closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                      );
                      const obj68 = closure_137_0(closure_137_2[33]);
                    }
                    const intl20 = closure_137_0(closure_137_2[11]).intl;
                    closure_138_13 = intl20.string(closure_137_1(closure_137_2[12]).o0lCHT);
                    if ("succeeded" === closure_138_5.outcome) {
                      const intl21 = closure_137_0(closure_137_2[11]).intl;
                      closure_138_13 = intl21.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                    } else if ("pending" === closure_138_5.outcome) {
                      const intl29 = closure_137_0(closure_137_2[11]).intl;
                      closure_138_13 = intl29.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                    }
                    const obj12 = { text: closure_138_13 };
                    closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj12);
                    const obj69 = closure_137_1(closure_137_2[9]);
                  }
                }
              }
            }
            c11 = 0;
            closure_138_14 = closure_138_16();
            c11 = 24;
            let tmp678 = closure_138_15();
            if (tmp678) {
              tmp678 = null != closure_138_6;
            }
            if (tmp678) {
              const obj14 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId: closure_138_1, request: closure_138_6 };
              closure_137_1(closure_137_2[15]).dispatch(obj14);
              const obj71 = closure_137_1(closure_137_2[15]);
            }
            c11 = 23;
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result2 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj80 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            c13 = 32;
            c14 = 1;
            const obj16 = { value: closure_138_14, done: false };
            return obj16;
          case 2:
            c11 = 0;
            break;
          case 3:
            c11 = 1;
            closure_138_18 = closure_12;
            let tmp559 = closure_138_18 instanceof closure_137_0(closure_137_2[21]).JoinGuildRefusedError;
            if (tmp559) {
              tmp559 = null == closure_138_18.cause;
            }
            if (!tmp559) {
              const obj19 = {
                outcome: "failed",
                reason: closure_137_0(closure_137_2[32]).classifyWaterwheelsJoinFailure(closure_138_18),
              };
              closure_138_5 = obj19;
              const obj60 = closure_137_0(closure_137_2[32]);
            }
            let isValidResult = closure_138_9.isValid();
            if (isValidResult) {
              isValidResult = !(function isJoinFailureAlreadyShown(body) {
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
              })(closure_138_18);
            }
            if (isValidResult) {
              const intl17 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl17.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            closure_138_16 = function report() {
              const self = this;
              const apply = closure_17.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_138_17 = function _report() {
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
                    return { value: "JSON", done: null };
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
              closure_17 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            c11 = 20;
            if (closure_138_4) {
              if (closure_138_9.isValid()) {
                if (null != closure_138_5) {
                  if ("failed" !== closure_138_5.outcome) {
                    if ("succeeded" === closure_138_5.outcome) {
                      const result3 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                        closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                      );
                      const obj61 = closure_137_0(closure_137_2[33]);
                    }
                    const intl18 = closure_137_0(closure_137_2[11]).intl;
                    closure_138_13 = intl18.string(closure_137_1(closure_137_2[12]).o0lCHT);
                    if ("succeeded" === closure_138_5.outcome) {
                      const intl19 = closure_137_0(closure_137_2[11]).intl;
                      closure_138_13 = intl19.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                    } else if ("pending" === closure_138_5.outcome) {
                      const intl28 = closure_137_0(closure_137_2[11]).intl;
                      closure_138_13 = intl28.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                    }
                    const obj21 = { text: closure_138_13 };
                    closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj21);
                    const obj62 = closure_137_1(closure_137_2[9]);
                  }
                }
              }
            }
            c11 = 0;
            closure_138_14 = closure_138_16();
            c11 = 22;
            let tmp615 = closure_138_15();
            if (tmp615) {
              tmp615 = null != closure_138_6;
            }
            if (tmp615) {
              const obj23 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId: closure_138_1, request: closure_138_6 };
              closure_137_1(closure_137_2[15]).dispatch(obj23);
              const obj64 = closure_137_1(closure_137_2[15]);
            }
            c11 = 21;
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result4 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj66 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            c13 = 29;
            c14 = 1;
            const obj24 = { value: closure_138_14, done: false };
            return obj24;
          case 4:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else {
              value2 = value;
              if (arg0 === 2) {
                closure_138_16 = function report() {
                  const self = this;
                  const apply = closure_17.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                closure_138_17 = function _report() {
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
                        return { value: "JSON", done: null };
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
                  closure_17 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                c11 = 4;
                if (closure_138_4) {
                  if (closure_138_9.isValid()) {
                    if (null != closure_138_5) {
                      if ("failed" !== closure_138_5.outcome) {
                        if ("succeeded" === closure_138_5.outcome) {
                          const result5 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                            closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                          );
                          const obj52 = closure_137_0(closure_137_2[33]);
                        }
                        const intl15 = closure_137_0(closure_137_2[11]).intl;
                        closure_138_13 = intl15.string(closure_137_1(closure_137_2[12]).o0lCHT);
                        if ("succeeded" === closure_138_5.outcome) {
                          const intl16 = closure_137_0(closure_137_2[11]).intl;
                          closure_138_13 = intl16.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                        } else if ("pending" === closure_138_5.outcome) {
                          const intl27 = closure_137_0(closure_137_2[11]).intl;
                          closure_138_13 = intl27.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                        }
                        const obj25 = { text: closure_138_13 };
                        closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj25);
                        const obj53 = closure_137_1(closure_137_2[9]);
                      }
                    }
                  }
                }
                c11 = 0;
                closure_138_14 = closure_138_16();
                c11 = 6;
                let tmp527 = closure_138_15();
                if (tmp527) {
                  tmp527 = null != closure_138_6;
                }
                if (tmp527) {
                  const obj27 = {
                    type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                    guildId: closure_138_1,
                    request: closure_138_6,
                  };
                  closure_137_1(closure_137_2[15]).dispatch(obj27);
                  const obj55 = closure_137_1(closure_137_2[15]);
                }
                c11 = 5;
                c11 = 0;
                closure_138_0.delete(closure_138_1);
                if (closure_138_4) {
                  const result6 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                  const obj57 = closure_137_0(closure_137_2[29]);
                }
                closure_138_9.dispose();
                c13 = 7;
                c14 = 1;
                const obj29 = { value: closure_138_14, done: false };
                return obj29;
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
                    const obj30 = { type: "DISCOVER_GUILD_VERIFICATION_REQUIRED", guildId: closure_138_1 };
                    closure_137_1(closure_137_2[15]).dispatch(obj30);
                    const obj39 = closure_137_1(closure_137_2[15]);
                  }
                  if (closure_138_3()) {
                    if (tmp396.show_verification_form) {
                      if (obj43.shouldShowMembershipVerificationGate(closure_138_1)) {
                        let obj34 = { outcome: "verification_required" };
                      }
                      closure_138_5 = obj34;
                      value3 = undefined;
                      closure_138_16 = function report() {
                        const self = this;
                        const apply = closure_17.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                      closure_138_17 = function _report() {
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
                              return { value: "JSON", done: null };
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
                        closure_17 = tmp;
                        const apply = tmp.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      };
                      c11 = 10;
                      if (closure_138_4) {
                        if (closure_138_9.isValid()) {
                          if (null != closure_138_5) {
                            if ("failed" !== closure_138_5.outcome) {
                              if ("succeeded" === closure_138_5.outcome) {
                                const result7 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                                  closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                                );
                                const obj45 = closure_137_0(closure_137_2[33]);
                              }
                              const intl13 = closure_137_0(closure_137_2[11]).intl;
                              closure_138_13 = intl13.string(closure_137_1(closure_137_2[12]).o0lCHT);
                              if ("succeeded" === closure_138_5.outcome) {
                                const intl14 = closure_137_0(closure_137_2[11]).intl;
                                closure_138_13 = intl14.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                              } else if ("pending" === closure_138_5.outcome) {
                                const intl26 = closure_137_0(closure_137_2[11]).intl;
                                closure_138_13 = intl26.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                              }
                              const obj36 = { text: closure_138_13 };
                              closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj36);
                              const obj46 = closure_137_1(closure_137_2[9]);
                            }
                          }
                        }
                      }
                      c11 = 0;
                      closure_138_14 = closure_138_16();
                      c11 = 12;
                      let tmp466 = closure_138_15();
                      if (tmp466) {
                        tmp466 = null != closure_138_6;
                      }
                      if (tmp466) {
                        const obj38 = {
                          type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                          guildId: closure_138_1,
                          request: closure_138_6,
                        };
                        closure_137_1(closure_137_2[15]).dispatch(obj38);
                        const obj48 = closure_137_1(closure_137_2[15]);
                      }
                      c11 = 11;
                      c11 = 0;
                      closure_138_0.delete(closure_138_1);
                      if (closure_138_4) {
                        const result8 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                        const obj50 = closure_137_0(closure_137_2[29]);
                      }
                      closure_138_9.dispose();
                      c13 = 15;
                      c14 = 1;
                      const obj40 = { value: closure_138_14, done: false };
                      return obj40;
                    }
                    obj34 = { outcome: "succeeded" };
                  } else {
                    const join_request = tmp396.join_request;
                    let application_status;
                    if (join_request != null) {
                      application_status = join_request.application_status;
                    }
                    application_status2 = application_status;
                    if (closure_138_11.show_verification_form) {
                      if (closure_138_9.isValid()) {
                        c11 = 13;
                        c13 = 18;
                        c14 = 1;
                        const obj41 = { value: closure_137_22(closure_138_1, id2), done: false };
                        return obj41;
                      }
                    }
                    if (closure_138_3()) {
                      let obj42 = { outcome: "succeeded" };
                    } else if (closure_138_7) {
                      obj42 = { outcome: "verification_required" };
                    } else if (
                      application_status2 ===
                      closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.APPROVED
                    ) {
                      obj42 = { outcome: "succeeded" };
                    } else if (
                      application_status2 ===
                      closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.SUBMITTED
                    ) {
                      obj42 = { outcome: "pending" };
                    } else {
                      if (!closure_138_11.show_verification_form) {
                        if (null == closure_138_11.join_request) {
                          obj42 = { outcome: "succeeded" };
                        }
                      }
                      obj42 = { outcome: "verification_required" };
                    }
                    closure_138_5 = obj42;
                    c11 = 1;
                  }
                } else {
                  closure_138_16 = function report() {
                    const self = this;
                    const apply = closure_17.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  };
                  closure_138_17 = function _report() {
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
                          return { value: "JSON", done: null };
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
                    closure_17 = tmp;
                    const apply = tmp.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  };
                  c11 = 7;
                  if (closure_138_4) {
                    if (closure_138_9.isValid()) {
                      if (null != closure_138_5) {
                        if ("failed" !== closure_138_5.outcome) {
                          if ("succeeded" === closure_138_5.outcome) {
                            const result9 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                              closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                            );
                            const obj32 = closure_137_0(closure_137_2[33]);
                          }
                          const intl11 = closure_137_0(closure_137_2[11]).intl;
                          closure_138_13 = intl11.string(closure_137_1(closure_137_2[12]).o0lCHT);
                          if ("succeeded" === closure_138_5.outcome) {
                            const intl12 = closure_137_0(closure_137_2[11]).intl;
                            closure_138_13 = intl12.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                          } else if ("pending" === closure_138_5.outcome) {
                            const intl25 = closure_137_0(closure_137_2[11]).intl;
                            closure_138_13 = intl25.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                          }
                          const obj44 = { text: closure_138_13 };
                          closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj44);
                          const obj33 = closure_137_1(closure_137_2[9]);
                        }
                      }
                    }
                  }
                  c11 = 0;
                  closure_138_14 = closure_138_16();
                  c11 = 9;
                  let tmp358 = closure_138_15();
                  if (tmp358) {
                    tmp358 = null != closure_138_6;
                  }
                  if (tmp358) {
                    const obj47 = {
                      type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                      guildId: closure_138_1,
                      request: closure_138_6,
                    };
                    closure_137_1(closure_137_2[15]).dispatch(obj47);
                    const obj35 = closure_137_1(closure_137_2[15]);
                  }
                  c11 = 8;
                  c11 = 0;
                  closure_138_0.delete(closure_138_1);
                  if (closure_138_4) {
                    const result10 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                    const obj37 = closure_137_0(closure_137_2[29]);
                  }
                  closure_138_9.dispose();
                  c13 = 11;
                  c14 = 1;
                  const obj49 = { value: closure_138_14, done: false };
                  return obj49;
                }
              }
            }
            break;
          case 5:
            c11 = 0;
            break;
          case 6:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result11 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj31 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 7:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj51 = { value, done: true };
              return obj51;
            } else {
              c14 = 3;
              const obj54 = { value: value2, done: true };
              return obj54;
            }
            break;
          case 8:
            c11 = 5;
            if (closure_138_15()) {
              const intl10 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl10.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 9:
            c11 = 0;
            break;
          case 10:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result12 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj28 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 11:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj56 = { value, done: true };
              return obj56;
            } else {
              c14 = 3;
              return { value: "JSON", done: null };
            }
            break;
          case 12:
            c11 = 8;
            if (closure_138_15()) {
              const intl9 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl9.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 13:
            c11 = 0;
            break;
          case 14:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result13 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj26 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 15:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj58 = { value, done: true };
              return obj58;
            } else {
              c14 = 3;
              const obj59 = { value: value3, done: true };
              return obj59;
            }
            break;
          case 16:
            c11 = 11;
            if (closure_138_15()) {
              const intl8 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl8.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 17:
            c11 = 3;
            closure_138_7 = true;
            break;
          case 18:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              closure_138_16 = function report() {
                const self = this;
                const apply = closure_17.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              };
              closure_138_17 = function _report() {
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
                      return { value: "JSON", done: null };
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
                closure_17 = tmp;
                const apply = tmp.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              };
              c11 = 14;
              if (closure_138_4) {
                if (closure_138_9.isValid()) {
                  if (null != closure_138_5) {
                    if ("failed" !== closure_138_5.outcome) {
                      if ("succeeded" === closure_138_5.outcome) {
                        const result14 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                          closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                        );
                        const obj17 = closure_137_0(closure_137_2[33]);
                      }
                      const intl6 = closure_137_0(closure_137_2[11]).intl;
                      closure_138_13 = intl6.string(closure_137_1(closure_137_2[12]).o0lCHT);
                      if ("succeeded" === closure_138_5.outcome) {
                        const intl7 = closure_137_0(closure_137_2[11]).intl;
                        closure_138_13 = intl7.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                      } else if ("pending" === closure_138_5.outcome) {
                        const intl24 = closure_137_0(closure_137_2[11]).intl;
                        closure_138_13 = intl24.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                      }
                      const obj63 = { text: closure_138_13 };
                      closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj63);
                      const obj18 = closure_137_1(closure_137_2[9]);
                    }
                  }
                }
              }
              c11 = 0;
              closure_138_14 = closure_138_16();
              c11 = 16;
              let tmp220 = closure_138_15();
              if (tmp220) {
                tmp220 = null != closure_138_6;
              }
              if (tmp220) {
                const obj65 = {
                  type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                  guildId: closure_138_1,
                  request: closure_138_6,
                };
                closure_137_1(closure_137_2[15]).dispatch(obj65);
                const obj20 = closure_137_1(closure_137_2[15]);
              }
              c11 = 15;
              c11 = 0;
              closure_138_0.delete(closure_138_1);
              if (closure_138_4) {
                const result15 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                const obj22 = closure_137_0(closure_137_2[29]);
              }
              closure_138_9.dispose();
              c13 = 21;
              c14 = 1;
              const obj67 = { value: closure_138_14, done: false };
              return obj67;
            } else {
              closure_138_6 = value;
              if (closure_138_9.isValid()) {
                application_status2 = closure_138_6.application_status;
                c11 = 3;
              } else {
                closure_138_16 = function report() {
                  const self = this;
                  const apply = closure_17.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                closure_138_17 = function _report() {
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
                        return { value: "JSON", done: null };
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
                  closure_17 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                c11 = 17;
                if (closure_138_4) {
                  if (closure_138_9.isValid()) {
                    if (null != closure_138_5) {
                      if ("failed" !== closure_138_5.outcome) {
                        if ("succeeded" === closure_138_5.outcome) {
                          const result16 = closure_137_0(closure_137_2[33]).triggerHapticFeedback(
                            closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS,
                          );
                          const obj10 = closure_137_0(closure_137_2[33]);
                        }
                        const intl4 = closure_137_0(closure_137_2[11]).intl;
                        closure_138_13 = intl4.string(closure_137_1(closure_137_2[12]).o0lCHT);
                        if ("succeeded" === closure_138_5.outcome) {
                          const intl5 = closure_137_0(closure_137_2[11]).intl;
                          closure_138_13 = intl5.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                        } else if ("pending" === closure_138_5.outcome) {
                          const intl23 = closure_137_0(closure_137_2[11]).intl;
                          closure_138_13 = intl23.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                        }
                        const obj70 = { text: closure_138_13 };
                        closure_137_1(closure_137_2[9]).open("waterwheels-join-confirmation", obj70);
                        const obj11 = closure_137_1(closure_137_2[9]);
                      }
                    }
                  }
                }
                c11 = 0;
                closure_138_14 = closure_138_16();
                c11 = 19;
                let tmp158 = closure_138_15();
                if (tmp158) {
                  tmp158 = null != closure_138_6;
                }
                if (tmp158) {
                  const obj72 = {
                    type: "USER_GUILD_JOIN_REQUEST_UPDATE",
                    guildId: closure_138_1,
                    request: closure_138_6,
                  };
                  closure_137_1(closure_137_2[15]).dispatch(obj72);
                  const obj13 = closure_137_1(closure_137_2[15]);
                }
                c11 = 18;
                c11 = 0;
                closure_138_0.delete(closure_138_1);
                if (closure_138_4) {
                  const result17 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
                  const obj15 = closure_137_0(closure_137_2[29]);
                }
                closure_138_9.dispose();
                c13 = 25;
                c14 = 1;
                const obj77 = { value: closure_138_14, done: false };
                return obj77;
              }
            }
            break;
          case 19:
            c11 = 0;
            break;
          case 20:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result18 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj9 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 21:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj78 = { value, done: true };
              return obj78;
            } else {
              c14 = 3;
              const obj79 = { value, done: true };
              return obj79;
            }
            break;
          case 22:
            c11 = 15;
            if (closure_138_15()) {
              const intl3 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl3.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 23:
            c11 = 0;
            break;
          case 24:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result19 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              const obj6 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 25:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj81 = { value, done: true };
              return obj81;
            } else {
              c14 = 3;
              return { value: "JSON", done: null };
            }
            break;
          case 26:
            c11 = 18;
            if (closure_138_15()) {
              const intl2 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl2.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
            break;
          case 27:
            c11 = 0;
            break;
          case 28:
            c11 = 0;
            closure_138_0.delete(closure_138_1);
            if (closure_138_4) {
              const result20 = closure_137_0(closure_137_2[29]).setDiscoverGuildJoining(closure_138_1, false);
              let obj4 = closure_137_0(closure_137_2[29]);
            }
            closure_138_9.dispose();
            throw closure_12;
          case 29:
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c14 = 3;
              const obj82 = { value, done: true };
              return obj82;
            }
            break;
          case 30:
            c11 = 21;
            if (closure_138_15()) {
              const intl = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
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
            if (closure_138_15()) {
              const intl22 = closure_137_0(closure_137_2[11]).intl;
              closure_137_16(intl22.string(closure_137_1(closure_137_2[12]).grYfmA));
            }
        }
      } catch (tmp731) {
        closure_12 = tmp731;
        switch (c11) {
          case 0:
            c14 = tmp25;
            throw tmp732;
          case 1:
            c13 = tmp2;
            break;
          case 2:
            c13 = tmp;
            break;
          case 3:
            c13 = tmp25;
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
            c13 = tmp24;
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
let closure_12 = fn(6553).NotificationAuthorizationStatus;
let items = [, ,];
({
  USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED: arr[0],
  TOO_MANY_USER_GUILDS: arr[1],
  GUILD_AT_CAPACITY: arr[2],
} = AbortCodes);
const set = new Set(items);
const set1 = new Set(Object.values(PlatformTypes));
const waterwheels = "waterwheels";
const set2 = new Set(Object.values(fn(5254).GuildJoinRequestApplicationStatuses));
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
          return intl.string(closure_1_1(2712).d6U01J);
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
          return intl.string(closure_1_1(2712)["rdTp+3"]);
        },
      );
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_URI === type) {
      return runGuarded(
        () => type(7946).handleClick({ href: type.value.url }),
        () => {
          const intl = type(1113).intl;
          return intl.string(closure_1_1(2712)["4a9Wgk"]);
        },
      );
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_NUDGE === type) {
      return runGuarded(requestNotifications, () => {
        const intl = type(1113).intl;
        return intl.string(closure_1_1(2712)["4BoMhv"]);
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
