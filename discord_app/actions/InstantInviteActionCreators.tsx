// discord_app/actions/InstantInviteActionCreators.tsx
import DispatcherDefault from "../Dispatcher.tsx";
import router_utils from "../modules/routing/router_utils.tsx";
import AnalyticsUtilsDefault from "../utils/AnalyticsUtils.tsx";
import HTTPUtils from "../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import FlagUtils from "../../discord_common/js/shared/utils/FlagUtils.tsx";
import errors_V6OrEarlierAPIErrorDefault from "../errors/V6OrEarlierAPIError.tsx";
import _modDef5609 from "../../_runtime/metro/05609__.js";
import InviteCodeUtils from "../modules/instant_invite/InviteCodeUtils.tsx";
import InviteTargetTypes from "../../discord_common/js/shared/shared-constants/InviteTargetTypes.tsx";
import AgeGateModalActionCreators from "../modules/age_gate/AgeGateModalActionCreators.tsx";
import SharedCaptchaUtils from "../modules/captcha/SharedCaptchaUtils.tsx";
import GuildActionCreatorsDefault from "GuildActionCreators.tsx";
import openQuarantineModeInfoModalDefault from "../modules/quarantine/openQuarantineModeInfoModal.native.tsx";
import showNSFWGuildJoinGate from "../modules/age_gate/showNSFWGuildJoinGate.native.tsx";
import GuildInviteFlags from "../../discord_common/js/shared/shared-constants/GuildInviteFlags.tsx";
import CodedLinkActionCreatorsDefault from "../modules/coded_links/web/CodedLinkActionCreators.tsx";
import InviteErrorUtils from "../utils/InviteErrorUtils.tsx";
import generateDynamicLinkDefault from "../../discord_common/js/packages/dynamic-links/generateDynamicLink.tsx";
import ProtocolUtilsDefault from "../utils/web/ProtocolUtils.tsx";
import _objectWithoutProperties from "../../_runtime/metro/00109__objectWithoutProperties.js";
import asyncGeneratorStep from "../../_runtime/00005_asyncGeneratorStep.js";
import GuildScheduledEventStore from "../modules/guild_scheduled_events/GuildScheduledEventStore.tsx";
import AuthenticationStore from "../stores/AuthenticationStore.tsx";
import ChannelStore from "../stores/ChannelStore.tsx";
import GuildChannelStore from "../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../stores/GuildMemberStore.tsx";
import GuildStore from "../stores/GuildStore.tsx";
import InstantInviteStore from "../stores/InstantInviteStore.tsx";
import InviteStore from "../stores/InviteStore.tsx";
import PermissionStore from "../stores/PermissionStore.tsx";
import RelationshipStore from "../stores/RelationshipStore.tsx";
import SelectedGuildStore from "../stores/SelectedGuildStore.tsx";
import UserStore from "../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
function generateAcceptInviteOptions(target_type) {
  const obj = {};
  target_type = target_type.target_type;
  if (InviteTargetTypes.InviteTargetTypes.STREAM === target_type) {
    ({ target_type: obj.targetType, target_user } = target_type);
    let id;
    if (target_user != null) {
      id = target_user.id;
    }
    obj.targetUserId = id;
  } else if (InviteTargetTypes.InviteTargetTypes.EMBEDDED_APPLICATION === target_type) {
    ({ target_type: obj.targetType, target_application } = target_type);
    let id1;
    if (target_application != null) {
      id1 = target_application.id;
    }
    obj.targetApplicationId = id1;
  } else if (InviteTargetTypes.InviteTargetTypes.ROLE_SUBSCRIPTIONS_PURCHASE === target_type) {
    obj.targetType = target_type.target_type;
  }
  const guild = target_type.guild;
  let id2;
  if (guild != null) {
    id2 = guild.id;
  }
  const tmp9 = null == GuildStore.getGuild(id2) || target_type.new_member;
  let tmp10 = tmp9;
  if (tmp9) {
    tmp10 = null != target_type.channel;
  }
  if (tmp10) {
    tmp10 = refs(target_type.channel.type);
  }
  if (tmp10) {
    obj.welcomeModalChannelId = target_type.channel.id;
  }
  if (null != target_type.guild_scheduled_event) {
    obj.guildScheduledEvent = target_type.guild_scheduled_event;
  }
  let num = target_type.flags;
  if (num == null) {
    num = 0;
  }
  obj.isGuestInvite = FlagUtils.hasFlag(num, GuildInviteFlags.GuildInviteFlags.IS_GUEST_INVITE);
  const tmpResult = FlagUtils;
  let num2 = target_type.flags;
  if (num2 == null) {
    num2 = 0;
  }
  obj.isApplicationBypassInvite = FlagUtils.hasFlag(num2, GuildInviteFlags.GuildInviteFlags.IS_APPLICATION_BYPASS);
  const inviter = target_type.inviter;
  let id3;
  if (inviter != null) {
    id3 = inviter.id;
  }
  obj.inviterUserId = id3;
  if (!tmp9) {
    obj.forceTransition = true;
  }
  if (null != target_type.target_channel_id) {
    obj.targetChannelId = target_type.target_channel_id;
    if (null != target_type.target_message_id) {
      obj.targetMessageId = target_type.target_message_id;
    }
  }
  return obj;
}
function transitionToInviteChannelSync(channel_id, arg1) {
  closure_0 = channel_id;
  items = [];
  const result = ChannelStore.addConditionalChangeListener(() => {
    channel = channel.getChannel(id);
    currentUser = currentUser.getCurrentUser();
    if (null != channel) {
      if (null != currentUser) {
        let isGuildVocalOrThreadResult = channel.isGuildVocalOrThread();
        let result = isGuildVocalOrThreadResult;
        if (isGuildVocalOrThreadResult) {
          result = require("AgeGateUtils").maybeOpenAgeGateForVoiceChannel(tmp);
          let obj3 = require("AgeGateUtils");
        }
        if (!result) {
          if (isGuildVocalOrThreadResult) {
            isGuildVocalOrThreadResult = require("maybeOpenSpoilerGateForVoiceChannel").maybeOpenSpoilerGateForVoiceChannel(tmp);
            let obj4 = require("maybeOpenSpoilerGateForVoiceChannel");
          }
          result = isGuildVocalOrThreadResult;
        }
        if (!result) {
          result = channel.nsfw && !currentUser.nsfwAllowed;
          const tmp9 = channel.nsfw && !currentUser.nsfwAllowed;
        }
        let flag = !result;
        if (!result) {
          let guildScheduledEvent1;
          if (obj != null) {
            guildScheduledEvent1 = tmp10.guildScheduledEvent;
          }
          if (null != guildScheduledEvent1) {
            const guildScheduledEvent2 = tmp10.guildScheduledEvent;
            guildId = guildScheduledEvent2;
            channel = tmp10.welcomeModalChannelId;
            flag = false;
            if (null != guildScheduledEvent2) {
              addPostConnectionCallback(() => {
                obj = { guildScheduledEventId: guildId.id };
                if (null != channel) {
                  obj.welcomeModalChannelId = channel;
                }
                const result = id(paths[39]).transitionToEventDetailsFromInvite(guildId, obj);
                const obj2 = id(paths[39]);
              });
              flag = false;
            }
          } else {
            guildId = channel.getGuildId();
            if (guildId == null) {
              guildId = closure_2_30;
            }
            closure_2 = tmp10;
            if (items === undefined) {
              items = [];
            }
            c4 = undefined;
            targetType = undefined;
            let targetApplicationId;
            let isGuestInvite;
            let GUILD_HOME;
            closure_9 = undefined;
            c10 = undefined;
            guild = guild.getGuild(guildId);
            if (guild != null) {
              const features = guild.features;
              const hasItem = features.has(constants2.MEMBER_VERIFICATION_MANUAL_APPROVAL);
            }
            let obj2 = tmp10;
            if (tmp10 == null) {
              obj2 = {};
            }
            ({ targetUserId: c4, targetType } = obj2);
            targetApplicationId = obj2.targetApplicationId;
            isGuestInvite = obj2.isGuestInvite;
            if (!isGuestInvite) {
              if (!obj2.isApplicationBypassInvite) {
                let forceTransition;
                if (tmp10 != null) {
                  forceTransition = tmp10.forceTransition;
                }
                if (!forceTransition) {
                  if (hasItem) {
                    flag = false;
                  }
                }
              }
            }
            const type = channel.type;
            let targetChannelId;
            const channel1 = obj.getChannel(channel.id);
            if (tmp10 != null) {
              targetChannelId = tmp10.targetChannelId;
            }
            if (null != targetChannelId) {
              const channel2 = obj.getChannel(targetChannelId);
              if (null != channel2) {
                GUILD_HOME = targetChannelId;
              }
              closure_9 = type === constants.GUILD_STAGE_VOICE;
              let targetChannelId1;
              if (tmp10 != null) {
                targetChannelId1 = tmp10.targetChannelId;
              }
              let tmp40;
              if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
                let targetMessageId;
                if (tmp10 != null) {
                  targetMessageId = tmp10.targetMessageId;
                }
                tmp40 = targetMessageId;
              }
              const CHANNELResult = closure_2_29.CHANNEL(guildId, GUILD_HOME, tmp40);
              c10 = CHANNELResult;
              if (GUILD_HOME === channel.id) {
                if (closure_2_11(type)) {
                  autoJoin = undefined;
                  if (tmp10 != null) {
                    autoJoin = tmp10.autoJoin;
                  }
                  if (false !== autoJoin) {
                    addPostConnectionCallback(() => {
                      items = [id(paths[28])(paths[27], paths.paths), id(paths[28])(paths[29], paths.paths)];
                      Promise.all(items).then((result) => {
                        const iter = result[Symbol.iterator]();
                        let nextResult;
                        if (iter !== undefined) {
                          nextResult = iter.next();
                        }
                        let nextResult1;
                        let tmp4 = tmp;
                        if (iter !== undefined) {
                          tmp4 = tmp6;
                          if (iter !== undefined) {
                            nextResult1 = iter.next();
                            tmp4 = tmp6;
                          }
                        }
                        nextResult1 = nextResult1.default;
                        if (!tmp4) {
                          iter.return();
                        }
                        function connect() {
                          if (closure_2_9) {
                            if (closure_2_1 instanceof closure_3_13) {
                              let tmp46 = closure_2_1;
                            } else {
                              tmp46 = closure_3_12(closure_2_1);
                            }
                            guildId(items[30]).connectAndOpen(tmp46);
                            const obj5 = guildId(items[30]);
                            guildId(items[26]).transitionTo(closure_2_10);
                            const obj6 = guildId(items[26]);
                          } else {
                            let prop;
                            if (closure_2_2 != null) {
                              prop = closure_2_2.muteOnJoinVoiceChannel;
                            }
                            if (prop) {
                              nextResult1.setSelfMute(guildId(items[31]).MediaEngineContextTypes.DEFAULT, true);
                            }
                            const voiceChannel = nextResult.selectVoiceChannel(GUILD_HOME);
                            let tmp14 = targetType === guildId(items[21]).InviteTargetTypes.STREAM;
                            if (tmp14) {
                              tmp14 = null != ownerId;
                            }
                            if (tmp14) {
                              const obj2 = { streamType: constants.GUILD, ownerId, guildId, channelId: GUILD_HOME };
                              const result = closure_2(items[32]).watchStreamAndTransitionToStream(obj2);
                              obj = closure_2(items[32]);
                            }
                            let tmp24 = targetType === guildId(items[21]).InviteTargetTypes.EMBEDDED_APPLICATION;
                            if (tmp24) {
                              tmp24 = null != applicationId;
                            }
                            if (tmp24) {
                              let tmp29 = guildId;
                              if (guildId == null) {
                                tmp29 = closure_3_30;
                              }
                              guildId(items[26]).transitionTo(closure_3_29.CHANNEL(tmp29, GUILD_HOME));
                              const obj4 = { channelId: GUILD_HOME, applicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                              let intent;
                              const obj3 = guildId(items[26]);
                              if (closure_2_2 != null) {
                                intent = closure_2_2.intent;
                              }
                              obj4.intent = intent;
                              let inviterUserId;
                              if (closure_2_2 != null) {
                                inviterUserId = closure_2_2.inviterUserId;
                              }
                              obj4.inviterUserId = inviterUserId;
                              obj4.analyticsLocations = analyticsLocations;
                              obj4.commandOrigin = guildId(items[34]).CommandOrigin.CHAT;
                              channel(items[33])(obj4);
                              const tmp33 = channel(items[33]);
                            }
                          }
                        }
                        if (!closure_7) {
                          items = [closure_1_19, closure_1_25, closure_1_18];
                          if (obj.shouldShowMembershipVerificationGate(nextResult2, items)) {
                            result = guildId(analyticsLocations[36]).openMemberVerificationModal(tmp10, connect);
                            const tmp8Result = guildId(analyticsLocations[36]);
                          }
                          obj = guildId(analyticsLocations[35]);
                          tmp10 = nextResult2;
                        }
                        connect();
                      });
                    });
                  }
                  if (tmp39) {
                    if (guildId !== closure_2_30) {
                      function runDeepLinkJump() {
                        obj = closure_2;
                        if (closure_2 == null) {
                          obj = {};
                        }
                        ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj);
                        const obj2 = { source: obj(paths[25]).INVITE_ACCEPT, navigationReplace: true, openChannel: true };
                        if (null != welcomeModalChannelId) {
                          obj2.welcomeModalChannelId = welcomeModalChannelId;
                        }
                        if (channel.type === constants.GUILD_STAGE_VOICE) {
                          const obj3 = { stageInviteKey };
                          obj2.state = obj3;
                        }
                        if (null != guildScheduledEvent) {
                          obj2.guildScheduledEventId = guildScheduledEvent.id;
                        }
                        if (null != transitionTo) {
                          let transitionToResult = transitionTo(c10, obj2);
                        } else {
                          transitionToResult = id(paths[26]).transitionTo(c10, obj2);
                          const obj4 = id(paths[26]);
                        }
                        return transitionToResult;
                      }
                      const promise = require("asyncRequireImpl")(paths[38], paths.paths);
                      require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId })).then(runDeepLinkJump, runDeepLinkJump);
                      flag = false;
                      const nextPromise = require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId }));
                    }
                  }
                  let obj5 = tmp10;
                  if (tmp10 == null) {
                    obj5 = {};
                  }
                  ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj5);
                  const obj9 = { source: require("RoutingSources").INVITE_ACCEPT, navigationReplace: true };
                  if (tmp39) {
                    obj9.openChannel = true;
                  }
                  if (null != welcomeModalChannelId) {
                    obj9.welcomeModalChannelId = welcomeModalChannelId;
                  }
                  if (channel.type === constants.GUILD_STAGE_VOICE) {
                    const obj10 = { stageInviteKey };
                    obj9.state = obj10;
                  }
                  if (null != guildScheduledEvent) {
                    obj9.guildScheduledEventId = guildScheduledEvent.id;
                  }
                  if (null != transitionTo) {
                    transitionTo(CHANNELResult, obj9);
                    flag = false;
                  } else {
                    require("router_utils").transitionTo(CHANNELResult, obj9);
                    flag = false;
                    const obj14 = require("router_utils");
                  }
                }
              }
              const obj8 = require("ActivitiesInTextUtils");
              if (tmp47) {
                let tmp48 = guildId;
                if (guildId == null) {
                  tmp48 = closure_2_30;
                }
                require("router_utils").transitionTo(closure_2_29.CHANNEL(tmp48, GUILD_HOME));
                const obj11 = { channelId: GUILD_HOME, applicationId: targetApplicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                let intent;
                const tmp45Result = require("router_utils");
                if (tmp10 != null) {
                  intent = tmp10.intent;
                }
                obj11.intent = intent;
                let inviterUserId;
                if (tmp10 != null) {
                  inviterUserId = tmp10.inviterUserId;
                }
                obj11.inviterUserId = inviterUserId;
                obj11.analyticsLocations = items;
                obj11.commandOrigin = require("ApplicationCommandTypes").CommandOrigin.CHAT;
                require("deferJoinActivityInChannel")(obj11);
                const tmp51 = require("deferJoinActivityInChannel");
              }
              tmp47 = require("ActivitiesInTextUtils").isActivityInTextSupportedForChannel(channel1) && targetType === require("InviteTargetTypes").InviteTargetTypes.EMBEDDED_APPLICATION && null != targetApplicationId;
            }
            let targetType1;
            if (tmp10 != null) {
              targetType1 = tmp10.targetType;
            }
            if (null == targetType1) {
              if (!closure_2_11(channel.type)) {
                if (obj6.canSeeOnboardingHome(guildId)) {
                  GUILD_HOME = constants4.GUILD_HOME;
                }
                obj6 = require("OnboardingHomeUtils");
              }
            }
            const channel3 = obj.getChannel(channel.id);
            if (PermissionStore.can(closure_2_14(channel.type), channel3)) {
              id = channel.id;
            } else {
              defaultChannel = defaultChannel.getDefaultChannel(guildId, true, constants3.CREATE_INSTANT_INVITE);
              id = undefined;
              if (defaultChannel != null) {
                id = defaultChannel.id;
              }
              if (id == null) {
                id = channel.id;
              }
            }
          }
        }
        return flag;
      }
    }
    return true;
  });
}
let closure_46 = async function _transitionToGuildFromEventInvite(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          const channel_id = _require.channel_id;
          if (inviteCode(_require)) {
            if (null != channel_id) {
              transitionToInviteChannelSync(channel_id);
            }
          }
          c2 = 1;
          c1 = 1;
          const obj5 = { value: GuildActionCreatorsDefault.transitionToGuildSync(_require.guild_id), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "JSON", done: "+95" };
    } catch (tmp12) {
      c1 = tmp;
      throw tmp12;
    }
  }
};
function trackInviteServerClicked(id3, accept, items1) {
  let tmp = items1;
  const obj2 = { guild_id: id3, action: accept, location_stack: null };
  if (items1 == null) {
    tmp = null;
  }
  obj2.location_stack = tmp;
  AnalyticsUtilsDefault.track(constants4.INVITE_SERVER_CLICKED, obj2);
}
let closure_4 = ["invite_instance_id"];
fn(5880).addPostConnectionCallback;
const inviteCode = fn(5938).isGuildScheduledEventActive;
const ChannelRecord = fn(5154);
({ isGuildTextChannelType: closure_10, isGuildVocalChannelOrVocalThreadType: closure_11, createChannelRecord: closure_12, ChannelRecordBase: map1, getAccessPermissions: closure_14 } = ChannelRecord);
const Constants = fn(1071);
({ Endpoints: closure_26, InviteStates: closure_27, ChannelTypes: closure_28, Routes: closure_29, ME: closure_30, RPCCommands: closure_31, GuildFeatures: closure_32, AnalyticEvents: items, UserFlags: closure_34, Permissions: closure_35, AbortCodes: closure_36 } = Constants);
const AgeGateSource = fn(1096).AgeGateSource;
const StaticChannelRoute = fn(5157).StaticChannelRoute;
const StreamTypes = fn(5885).StreamTypes;
const STAGE_INVITE_STATE_KEY = fn(6144).STAGE_INVITE_STATE_KEY;
let invite = "invite";
let c42 = null;
const prototype = function InviteAcceptQuarantinedError() {
  return HermesBuiltin.applyArguments(new.target, new.target);
}.prototype;
class prototype extends Error {
}
const size = fn(2);
let result = size.fileFinishedImporting("actions/InstantInviteActionCreators.tsx");

export default {
  resolveInvite(code, arg1, arg2) {
    closure_0 = code;
    importDefault = arg1;
    closure_2 = arg2;
    if (obj.isDispatching()) {
      const resolved = Promise.resolve();
      return resolved.then(() => {
        closure_0 = closure_1_0;
        closure_1 = closure_1_1;
        closure_2 = closure_1_2;
        if (obj.isDispatching()) {
          let resolved = Promise.resolve();
          let nextPromise = resolved.then(() => {
            closure_0 = closure_1_0;
            closure_1 = closure_1_1;
            closure_2 = closure_1_2;
            if (obj.isDispatching()) {
              let resolved = Promise.resolve();
              let nextPromise = resolved.then(() => {
                closure_0 = closure_1_0;
                closure_1 = closure_1_1;
                closure_2 = closure_1_2;
                if (obj.isDispatching()) {
                  let resolved = Promise.resolve();
                  let nextPromise = resolved.then(() => {
                    closure_0 = closure_1_0;
                    closure_1 = closure_1_1;
                    closure_2 = closure_1_2;
                    if (obj.isDispatching()) {
                      let resolved = Promise.resolve();
                      let nextPromise = resolved.then(/* F95455 */ function() { ... });
                    } else {
                      let obj2 = { type: "INVITE_RESOLVE", code: closure_1_0 };
                      closure_2_1(closure_2_3[40]).dispatch(obj2);
                      let invite = closure_2_21.getInvite(closure_1_0);
                      let tmp4Result = closure_2_1(closure_2_3[40]);
                      nextPromise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2).then(/* F95456 */ function() { ... });
                      let promise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2);
                    }
                    return nextPromise;
                  });
                } else {
                  let obj2 = { type: "INVITE_RESOLVE", code: closure_1_0 };
                  closure_2_1(closure_2_3[40]).dispatch(obj2);
                  let invite = closure_2_21.getInvite(closure_1_0);
                  let tmp4Result = closure_2_1(closure_2_3[40]);
                  nextPromise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2).then((result) => {
                    ({ invite, code, cancelled, status, rateLimitedLocally } = result);
                    if (cancelled) {
                      if (closure_2_21.getInvite(code) === closure_3) {
                        const obj2 = { type: "INVITE_RESOLVE_FAILURE", code, cancelled: true };
                        closure_2_1(closure_2_3[40]).dispatch(obj2);
                        const obj5 = closure_2_1(closure_2_3[40]);
                      }
                    } else if (null != invite) {
                      const obj4 = { type: "INVITE_RESOLVE_SUCCESS", invite, code };
                      closure_2_1(closure_2_3[40]).dispatch(obj4);
                      const obj3 = closure_2_1(closure_2_3[40]);
                    } else {
                      const obj6 = { type: "INVITE_RESOLVE_FAILURE", code, banned: tmp, transient: tmp2 };
                      closure_2_1(closure_2_3[40]).dispatch(obj6);
                      const obj = closure_2_1(closure_2_3[40]);
                    }
                    return { invite, code, status, rateLimitedLocally, cancelled };
                  });
                  let promise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2);
                }
                return nextPromise;
              });
            } else {
              let obj2 = { type: "INVITE_RESOLVE", code: closure_1_0 };
              closure_2_1(closure_2_3[40]).dispatch(obj2);
              let invite = closure_2_21.getInvite(closure_1_0);
              let tmp4Result = closure_2_1(closure_2_3[40]);
              nextPromise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2).then((result) => {
                ({ invite, code, cancelled, status, rateLimitedLocally } = result);
                if (cancelled) {
                  if (closure_2_21.getInvite(code) === closure_3) {
                    const obj2 = { type: "INVITE_RESOLVE_FAILURE", code, cancelled: true };
                    closure_2_1(closure_2_3[40]).dispatch(obj2);
                    const obj5 = closure_2_1(closure_2_3[40]);
                  }
                } else if (null != invite) {
                  const obj4 = { type: "INVITE_RESOLVE_SUCCESS", invite, code };
                  closure_2_1(closure_2_3[40]).dispatch(obj4);
                  const obj3 = closure_2_1(closure_2_3[40]);
                } else {
                  const obj6 = { type: "INVITE_RESOLVE_FAILURE", code, banned: tmp, transient: tmp2 };
                  closure_2_1(closure_2_3[40]).dispatch(obj6);
                  const obj = closure_2_1(closure_2_3[40]);
                }
                return { invite, code, status, rateLimitedLocally, cancelled };
              });
              let promise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2);
            }
            return nextPromise;
          });
        } else {
          let obj2 = { type: "INVITE_RESOLVE", code: closure_1_0 };
          closure_2_1(closure_2_3[40]).dispatch(obj2);
          let invite = closure_2_21.getInvite(closure_1_0);
          let tmp4Result = closure_2_1(closure_2_3[40]);
          nextPromise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2).then((result) => {
            ({ invite, code, cancelled, status, rateLimitedLocally } = result);
            if (cancelled) {
              if (closure_2_21.getInvite(code) === closure_3) {
                const obj2 = { type: "INVITE_RESOLVE_FAILURE", code, cancelled: true };
                closure_2_1(closure_2_3[40]).dispatch(obj2);
                const obj5 = closure_2_1(closure_2_3[40]);
              }
            } else if (null != invite) {
              const obj4 = { type: "INVITE_RESOLVE_SUCCESS", invite, code };
              closure_2_1(closure_2_3[40]).dispatch(obj4);
              const obj3 = closure_2_1(closure_2_3[40]);
            } else {
              const obj6 = { type: "INVITE_RESOLVE_FAILURE", code, banned: tmp, transient: tmp2 };
              closure_2_1(closure_2_3[40]).dispatch(obj6);
              const obj = closure_2_1(closure_2_3[40]);
            }
            return { invite, code, status, rateLimitedLocally, cancelled };
          });
          let promise = closure_2_1(closure_2_3[41])(closure_1_0, closure_1_1, closure_1_2);
        }
        return nextPromise;
      });
    } else {
      const obj2 = { type: "INVITE_RESOLVE", code };
      tmp(572).dispatch(obj2);
      dependencyMap = InviteStore.getInvite(code);
      const tmpResult = tmp(572);
      return tmp(15373)(code, arg1, arg2).then((result) => {
        ({ invite, code, cancelled, status, rateLimitedLocally } = result);
        if (cancelled) {
          if (closure_2_21.getInvite(code) === closure_3) {
            const obj2 = { type: "INVITE_RESOLVE_FAILURE", code, cancelled: true };
            closure_2_1(closure_2_3[40]).dispatch(obj2);
            const obj5 = closure_2_1(closure_2_3[40]);
          }
        } else if (null != invite) {
          const obj4 = { type: "INVITE_RESOLVE_SUCCESS", invite, code };
          closure_2_1(closure_2_3[40]).dispatch(obj4);
          const obj3 = closure_2_1(closure_2_3[40]);
        } else {
          const obj6 = { type: "INVITE_RESOLVE_FAILURE", code, banned: tmp, transient: tmp2 };
          closure_2_1(closure_2_3[40]).dispatch(obj6);
          const obj = closure_2_1(closure_2_3[40]);
        }
        return { invite, code, status, rateLimitedLocally, cancelled };
      });
    }
    obj = DispatcherDefault;
  },
  getInviteContext(location, guild) {
    const obj = { location, location_guild_id: null, location_channel_id: null, location_channel_type: null };
    guild = undefined;
    if (guild != null) {
      guild = guild.guild;
    }
    let id;
    if (null != guild) {
      id = guild.guild.id;
    }
    obj.location_guild_id = id;
    let channel;
    if (guild != null) {
      channel = guild.channel;
    }
    let id1;
    if (null != channel) {
      id1 = guild.channel.id;
    }
    obj.location_channel_id = id1;
    let channel1;
    if (guild != null) {
      channel1 = guild.channel;
    }
    let type;
    if (null != channel1) {
      type = guild.channel.type;
    }
    obj.location_channel_type = type;
    return obj;
  },
  createInvite(arg0) {
    closure_0 = arg0;
    if (arg1 === undefined) {
      let obj = {};
    }
    closure_2 = arg2;
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp8 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp9;
              let body;
              dependencyMap = 1;
              const obj4 = {};
              const merged = Object.assign(obj);
              const role_ids = obj4.role_ids;
              let length;
              if (role_ids != null) {
                length = role_ids.length;
              }
              if (0 === length) {
                delete tmp6[tmp4];
              }
              const HTTP = closure_0(1288).HTTP;
              const request = { url: closure_1_26.INSTANT_INVITES(closure_0), body: obj4, context: null, rejectWithError: true };
              const obj6 = { location: _location };
              request.context = obj6;
              c4 = 2;
              c5 = 1;
              const obj7 = { value: HTTP.post(request), done: false };
              return obj7;
            }
          } else if (1 === tmp9) {
            dependencyMap = 0;
            closure_128_1 = _location;
            const obj8 = { type: "INSTANT_INVITE_CREATE_FAILURE", channelId: closure_129_0 };
            tmp3(572).dispatch(obj8);
            const tmp30 = new tmp3(5981)(closure_128_1);
            throw tmp30;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 0;
            c5 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            body = value.body;
            obj = tmp3(572);
            const obj10 = { type: "INSTANT_INVITE_CREATE_SUCCESS", channelId: closure_129_0, invite: body };
            obj.dispatch(obj10);
            dependencyMap = 0;
            c5 = 3;
            const obj11 = { value: body, done: true };
            return obj11;
          }
        } catch (tmp38) {
          _location = tmp38;
          if (tmp5 === dependencyMap) {
            c5 = tmp2;
            throw tmp38;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  mobileCreateInvite(c4, GROUP_DM) {
    closure_0 = c4;
    closure_1 = GROUP_DM;
    const self = this;
    return (async () => {
      invite = invite.getInvite(tmp2.id);
      if (null != invite) {
        if (!invite.isExpired()) {
          c2 = 3;
          return { value: invite.code, done: true };
        }
      }
      const invite1 = self.createInvite(tmp2.id, { max_age: v1(dependencyMap[48]).Seconds.DAY }, closure_1);
      await invite1.catch(() => v1(closure_1_3[40]).dispatch({ type: "NATIVE_APP_INSTANT_INVITE_GDM_SHARE_FAILED" }));
      closure_128_0 = value;
      if (closure_128_0 != null) {
        const code = closure_128_0.code;
      }
      return code;
    })();
  },
  getAllFriendInvites(arg0) {
    closure_0 = arg0;
    return (async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const _location = tmp2;
              let body;
              if (friendInvitesFetching.getFriendInvitesFetching()) {
                if (null != value) {
                  value.then((body) => body.body);
                } else {
                  const _Error = Error;
                  const error = new Error("Invalid friend invite fetch request");
                  Promise.reject(error);
                }
                dependencyMap = 3;
              } else {
                const HTTP = _location(1288).HTTP;
                const obj4 = { url: constants.FRIEND_INVITES, context: null, rejectWithError: null };
                const obj7 = { location: _location };
                obj4.context = obj7;
                obj4.rejectWithError = _location(1288).rejectWithMigratedError();
                value = HTTP.get(obj4);
                const obj5 = _location(1288);
                const obj8 = { type: "FRIEND_INVITES_FETCH_REQUEST", requestedAt: null };
                const _Date = Date;
                const date = new Date();
                obj8.requestedAt = date;
                tmp3(572).dispatch(obj8);
                c2 = 1;
                dependencyMap = 1;
                const obj9 = { value, done: false };
                return obj9;
              }
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            body = value.body;
            value = null;
            const obj12 = { type: "FRIEND_INVITES_FETCH_RESPONSE", receivedAt: null, invites: null };
            const _Date2 = Date;
            const date1 = new Date();
            obj12.receivedAt = date1;
            obj12.invites = body;
            tmp3(572).dispatch(obj12);
            dependencyMap = 3;
            const obj = { value: body, done: true };
            return obj;
          }
        } catch (tmp30) {
          dependencyMap = tmp;
          throw tmp30;
        }
      }
    })();
  },
  createFriendInvite(arg0, location) {
    let obj = arg0;
    DispatcherDefault.dispatch({ type: "FRIEND_INVITE_CREATE_REQUEST" });
    const HTTP = HTTPUtils.HTTP;
    const request = { url: closure_1_26.FRIEND_INVITES, body: null, context: null, rejectWithError: null };
    if (arg0 == null) {
      obj = {};
    }
    request.body = obj;
    request.context = { location };
    request.rejectWithError = HTTPUtils.rejectWithMigratedError();
    const tmp3Result = HTTPUtils;
    return HTTP.post(request).then((body) => {
      body = body.body;
      DispatcherDefault.dispatch({ type: "FRIEND_INVITE_CREATE_SUCCESS", invite: body });
      return body;
    }, (error) => {
      DispatcherDefault.dispatch({ type: "FRIEND_INVITE_CREATE_FAILURE", error });
      throw error;
    });
  },
  revokeFriendInvites() {
    DispatcherDefault.dispatch({ type: "FRIEND_INVITE_REVOKE_REQUEST" });
    const HTTP = HTTPUtils.HTTP;
    const obj2 = { url: closure_1_26.FRIEND_INVITES, context: { location: location }, rejectWithError: null };
    const obj3 = { location: location };
    obj2.rejectWithError = HTTPUtils.rejectWithMigratedError();
    return HTTP.del(obj2).then((invites) => {
      DispatcherDefault.dispatch({ type: "FRIEND_INVITE_REVOKE_SUCCESS", invites: invites.body });
    });
  },
  revokeFriendInvite(arg0) {
    const HTTP = HTTPUtils.HTTP;
    const obj = { url: closure_1_26.INVITE(arg0), rejectWithError: HTTPUtils.rejectWithMigratedError() };
    return HTTP.del(obj);
  },
  fetchFriendMembers(arg0) {
    closure_0 = arg0;
    return (async () => {
      await tmp3(5674).get({
        url: closure_1_26.INVITE_FRIEND_MEMBERS(code),
        trackedActionData: {
          event: code(1267).NetworkActionNames.INVITE_FRIEND_MEMBERS_FETCH,
          properties(body) {
            const obj2 = { code, friend_count: null };
            let num;
            if (body != null) {
              body = body.body;
              if (body != null) {
                const friend_member_ids = body.friend_member_ids;
                if (friend_member_ids != null) {
                  num = friend_member_ids.length;
                }
              }
            }
            if (num == null) {
              num = 0;
            }
            obj2.friend_count = num;
            return code(c3[51]).exact(obj2);
          }
        },
        rejectWithError: true
      });
      if (1 === tmp7) {
        dependencyMap = 0;
        tmp3(572).dispatch({ type: "INVITE_FRIEND_MEMBERS_FETCH_FAILURE", code: closure_129_0 });
        c5 = 3;
        tmp3(572);
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        let body = value.body;
        tmp3(572).dispatch({ type: "INVITE_FRIEND_MEMBERS_FETCH_SUCCESS", code: closure_129_0, friendMemberIds: body.friend_member_ids });
        dependencyMap = 0;
        tmp3(572);
      }
      return value;
    })();
  },
  clearInviteFromStore(channelId) {
    DispatcherDefault.dispatch({ type: "INSTANT_INVITE_CLEAR", channelId });
  },
  revokeInvite(invite) {
    const code = invite.code;
    const channel = invite.channel;
    const obj2 = { url: closure_26.INVITE(code), oldFormErrors: true, trackedActionData: null, rejectWithError: null };
    const obj = channel(5674);
    obj2.trackedActionData = { event: code(1267).NetworkActionNames.INVITE_REVOKE, properties: { uses: invite.uses, max_uses: invite.maxUses, max_age: invite.maxAge, invite_type: invite.type } };
    const obj3 = { event: code(1267).NetworkActionNames.INVITE_REVOKE, properties: { uses: invite.uses, max_uses: invite.maxUses, max_age: invite.maxAge, invite_type: invite.type } };
    obj2.rejectWithError = code(1288).rejectWithMigratedError();
    const obj4 = code(1288);
    return obj.delete(obj2).then(() => {
      DispatcherDefault.dispatch({ type: "INSTANT_INVITE_REVOKE_SUCCESS", code, channelId: channel.id });
    });
  },
  acceptInvite(inviteKey) {
    inviteKey = inviteKey.inviteKey;
    _require = inviteKey;
    ({ context, callback: importDefault, skipOnboarding: importAll, preserveResolvedInviteOnTransientFailure: dependencyMap } = inviteKey);
    let guild_scheduled_event;
    target_channel_id = undefined;
    target_message_id = undefined;
    let guildScheduledEventId;
    let currentUser;
    let self = this;
    let result = require("InviteCodeUtils").parseInviteCodeFromInviteKey(inviteKey);
    c9 = result;
    const sessionId = AuthenticationStore.getSessionId();
    const receivedInstallationIdForInviteCode = InstantInviteStore.getReceivedInstallationIdForInviteCode(result);
    invite = InviteStore.getInvite(inviteKey);
    if (null != invite) {
      guild_scheduled_event = invite.guild_scheduled_event;
      let id;
      if (guild_scheduled_event != null) {
        id = guild_scheduled_event.id;
      }
      guildScheduledEventId = id;
      target_channel_id = invite.target_channel_id;
      target_message_id = invite.target_message_id;
      const tmp8 = id;
    } else {
      let result1 = tmp(5927).parseExtraDataFromInviteKey(inviteKey);
      guildScheduledEventId = result1.guildScheduledEventId;
      ({ targetChannelId: target_channel_id, targetMessageId: target_message_id } = result1);
      const tmpResult = tmp(5927);
    }
    let obj2 = {};
    let merged = Object.assign(target_channel_id(context, guild_scheduled_event));
    obj2.invite_guild_scheduled_event_id = tmp8;
    currentUser = UserStore.getCurrentUser();
    let hasFlagResult;
    if (currentUser != null) {
      hasFlagResult = currentUser.hasFlag(constants5.QUARANTINED);
    }
    if (hasFlagResult) {
      openQuarantineModeInfoModalDefault();
      let rejectResult = Promise.reject(new prototype());
    } else {
      let obj3 = { type: "INVITE_ACCEPT", code: inviteKey };
      DispatcherDefault.dispatch(obj3);
      const HTTP = tmp(1288).HTTP;
      const request = { url: closure_26.INVITE(result), context: obj2, oldFormErrors: true, body: null, rejectWithError: null };
      let obj4 = { session_id: sessionId, invite_instance_id: context.invite_instance_id, received_installation_id: receivedInstallationIdForInviteCode };
      request.body = obj4;
      const tmp13Result = DispatcherDefault;
      request.rejectWithError = tmp(1288).rejectWithMigratedError();
      const tmpResult2 = tmp(1288);
      _require = target_message_id((code) => {
        c8 = 0;
        c9 = 0;
        return (function*(arg0) {
          if (c9 === 2) {
            c9 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp4 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "JSON", done: "+95" };
            }
          } else {
            try {
              c9 = 2;
              if (0 === c8) {
                if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c9 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_7 = tmp5;
                  closure_6 = tmp2;
                  closure_134_0 = code;
                  closure_134_1 = undefined;
                  closure_134_2 = undefined;
                  closure_134_3 = undefined;
                  if (null != receivedInstallationIdForInviteCode) {
                    const result = c8.clearReceivedInstallationIdForInviteCode(c9);
                  }
                  const obj4 = { type: "INVITE_ACCEPT_SUCCESS", invite: code.body, code };
                  DispatcherDefault.dispatch(obj4);
                  guild_scheduled_event = id;
                  if (id == null) {
                    guild_scheduled_event = self.getGuildScheduledEvent(closure_7);
                  }
                  const obj6 = {};
                  const merged = Object.assign(code.body);
                  obj6.guild_scheduled_event = guild_scheduled_event;
                  target_channel_id = code.body.target_channel_id;
                  if (target_channel_id == null) {
                    target_channel_id = c5;
                  }
                  obj6.target_channel_id = target_channel_id;
                  target_message_id = code.body.target_message_id;
                  if (target_message_id == null) {
                    target_message_id = closure_6;
                  }
                  obj6.target_message_id = target_message_id;
                  closure_134_1 = obj6;
                  const guild_id = obj6.guild_id;
                  id = guild_id;
                  if (guild_id == null) {
                    const guild = obj6.guild;
                    id = undefined;
                    if (guild != null) {
                      id = guild.id;
                    }
                  }
                  closure_134_2 = id;
                  const flags = obj6.flags;
                  c5 = flags;
                  if (flags == null) {
                    c5 = 0;
                  }
                  const obj8 = code(dependencyMap[22]);
                  const hasFlagResult = code(dependencyMap[22]).hasFlag(c5, code(dependencyMap[23]).GuildInviteFlags.IS_GUEST_INVITE);
                  const obj7 = { isMobile: true, guildId: id, invite: obj6, userId: null };
                  let id1;
                  if (id != null) {
                    id1 = id.id;
                  }
                  obj7.userId = id1;
                  const result1 = code(dependencyMap[54]).fireGuildInviteAcceptedSurvey(obj7);
                  if (!target_channel_id) {
                    if (!hasFlagResult) {
                      if (null != tmp27) {
                        if (obj6.new_member) {
                          if (!obj6.show_verification_form) {
                            c8 = 1;
                            c9 = 1;
                            const obj9 = { value: code(dependencyMap[28])(dependencyMap[38], dependencyMap.paths), done: false };
                            return obj9;
                          }
                        }
                      }
                    }
                  }
                  const tmp28Result = code(dependencyMap[54]);
                }
              } else if (1 === tmp5) {
                if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c9 = 3;
                  const obj10 = { value, done: true };
                  return obj10;
                } else {
                  closure_134_3 = value.default;
                  const obj11 = { guildId: closure_134_2 };
                  c8 = 2;
                  c9 = 1;
                  const obj12 = { value: closure_134_3(obj11), done: false };
                  return obj12;
                }
              } else if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 3;
                const obj = { value, done: true };
                return obj;
              }
              if (guild_scheduled_event != null) {
                tmp35(closure_134_1);
              }
              c9 = 3;
              const obj13 = { value: closure_134_0.body, done: true };
              return obj13;
            } catch (tmp42) {
              c9 = tmp;
              throw tmp42;
            }
          }
        })();
      });
      rejectResult = HTTP.post(request).then(function() {
        self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      }, (body) => {
        body = body.body;
        code = undefined;
        if (body != null) {
          code = body.code;
        }
        if (code === constants6.USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED) {
          AgeGateModalActionCreators.openAgeGateModal(AgeGateSource.JOIN_LARGE_GUILD_UNDERAGE);
        }
        const body2 = body.body;
        let code1;
        if (body2 != null) {
          code1 = body2.code;
        }
        if (code1 === constants6.USER_GUILD_JOIN_AGE_RESTRICTED_IOS_DISALLOWED) {
          let id;
          if (invite != null) {
            const guild = invite.guild;
            if (guild != null) {
              id = guild.id;
            }
          }
          const result = showNSFWGuildJoinGate.showNSFWGuildJoinGate(id);
        }
        let result1 = true === dependencyMap;
        if (result1) {
          state = undefined;
          if (invite != null) {
            state = invite.state;
          }
          result1 = state === constants.RESOLVED;
        }
        let tmp15 = result1;
        if (result1) {
          tmp15 = body instanceof SharedCaptchaUtils.CaptchaCancelError;
        }
        if (result1) {
          result1 = !tmp15;
        }
        if (result1) {
          result1 = InviteErrorUtils.isTransientInviteError(body.status);
        }
        const obj5 = { type: "INVITE_ACCEPT_FAILURE", code };
        if (tmp15) {
          const obj6 = { cancelled: tmp15 };
          let obj7 = obj6;
        } else {
          obj7 = {};
        }
        const merged = Object.assign(obj7);
        const body3 = body.body;
        let message;
        if (body3 != null) {
          message = body3.message;
        }
        const obj8 = { message, code: null };
        const body4 = body.body;
        let code2;
        if (body4 != null) {
          code2 = body4.code;
        }
        obj8.code = code2;
        if (result1) {
          const obj9 = { transient: result1 };
          let obj10 = obj9;
        } else {
          obj10 = {};
        }
        const merged1 = Object.assign(obj10);
        obj5.error = obj8;
        DispatcherDefault.dispatch(obj5);
        throw new errors_V6OrEarlierAPIErrorDefault(body);
      });
      const postResult = HTTP.post(request);
    }
    return rejectResult;
  },
  acceptInviteAndTransitionToInviteChannel(inviteKey) {
    ({ analyticsLocations: require, callback: importDefault, autoJoin: importAll } = inviteKey);
    return this.acceptInvite({
      inviteKey: inviteKey.inviteKey,
      context: inviteKey.context,
      skipOnboarding: inviteKey.skipOnboarding,
      callback(channel) {
        if (null != channel.channel) {
          let obj = {};
          const merged = Object.assign(generateAcceptInviteOptions(channel));
          obj.autoJoin = autoJoin;
          items = _require;
          if (_require == null) {
            items = [];
          }
          let id = channel.channel.id;
          if (items === undefined) {
            items = [];
          }
          let result = ChannelStore.addConditionalChangeListener(() => {
            channel = channel.getChannel(id);
            currentUser = currentUser.getCurrentUser();
            if (null != channel) {
              if (null != currentUser) {
                let isGuildVocalOrThreadResult = channel.isGuildVocalOrThread();
                let result = isGuildVocalOrThreadResult;
                if (isGuildVocalOrThreadResult) {
                  result = require("AgeGateUtils").maybeOpenAgeGateForVoiceChannel(tmp);
                  let obj3 = require("AgeGateUtils");
                }
                if (!result) {
                  if (isGuildVocalOrThreadResult) {
                    isGuildVocalOrThreadResult = require("maybeOpenSpoilerGateForVoiceChannel").maybeOpenSpoilerGateForVoiceChannel(tmp);
                    let obj4 = require("maybeOpenSpoilerGateForVoiceChannel");
                  }
                  result = isGuildVocalOrThreadResult;
                }
                if (!result) {
                  result = channel.nsfw && !currentUser.nsfwAllowed;
                  const tmp9 = channel.nsfw && !currentUser.nsfwAllowed;
                }
                let flag = !result;
                if (!result) {
                  let guildScheduledEvent1;
                  if (obj != null) {
                    guildScheduledEvent1 = tmp10.guildScheduledEvent;
                  }
                  if (null != guildScheduledEvent1) {
                    const guildScheduledEvent2 = tmp10.guildScheduledEvent;
                    guildId = guildScheduledEvent2;
                    channel = tmp10.welcomeModalChannelId;
                    flag = false;
                    if (null != guildScheduledEvent2) {
                      addPostConnectionCallback(() => {
                        obj = { guildScheduledEventId: guildId.id };
                        if (null != channel) {
                          obj.welcomeModalChannelId = channel;
                        }
                        const result = id(paths[39]).transitionToEventDetailsFromInvite(guildId, obj);
                        const obj2 = id(paths[39]);
                      });
                      flag = false;
                    }
                  } else {
                    guildId = channel.getGuildId();
                    if (guildId == null) {
                      guildId = closure_2_30;
                    }
                    closure_2 = tmp10;
                    if (items === undefined) {
                      items = [];
                    }
                    c4 = undefined;
                    targetType = undefined;
                    let targetApplicationId;
                    let isGuestInvite;
                    let GUILD_HOME;
                    closure_9 = undefined;
                    c10 = undefined;
                    guild = guild.getGuild(guildId);
                    if (guild != null) {
                      const features = guild.features;
                      const hasItem = features.has(constants2.MEMBER_VERIFICATION_MANUAL_APPROVAL);
                    }
                    let obj2 = tmp10;
                    if (tmp10 == null) {
                      obj2 = {};
                    }
                    ({ targetUserId: c4, targetType } = obj2);
                    targetApplicationId = obj2.targetApplicationId;
                    isGuestInvite = obj2.isGuestInvite;
                    if (!isGuestInvite) {
                      if (!obj2.isApplicationBypassInvite) {
                        let forceTransition;
                        if (tmp10 != null) {
                          forceTransition = tmp10.forceTransition;
                        }
                        if (!forceTransition) {
                          if (hasItem) {
                            flag = false;
                          }
                        }
                      }
                    }
                    const type = channel.type;
                    let targetChannelId;
                    const channel1 = obj.getChannel(channel.id);
                    if (tmp10 != null) {
                      targetChannelId = tmp10.targetChannelId;
                    }
                    if (null != targetChannelId) {
                      const channel2 = obj.getChannel(targetChannelId);
                      if (null != channel2) {
                        GUILD_HOME = targetChannelId;
                      }
                      closure_9 = type === constants.GUILD_STAGE_VOICE;
                      let targetChannelId1;
                      if (tmp10 != null) {
                        targetChannelId1 = tmp10.targetChannelId;
                      }
                      let tmp40;
                      if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
                        let targetMessageId;
                        if (tmp10 != null) {
                          targetMessageId = tmp10.targetMessageId;
                        }
                        tmp40 = targetMessageId;
                      }
                      const CHANNELResult = closure_2_29.CHANNEL(guildId, GUILD_HOME, tmp40);
                      c10 = CHANNELResult;
                      if (GUILD_HOME === channel.id) {
                        if (closure_2_11(type)) {
                          autoJoin = undefined;
                          if (tmp10 != null) {
                            autoJoin = tmp10.autoJoin;
                          }
                          if (false !== autoJoin) {
                            addPostConnectionCallback(() => {
                              items = [id(paths[28])(paths[27], paths.paths), id(paths[28])(paths[29], paths.paths)];
                              Promise.all(items).then((result) => {
                                const iter = result[Symbol.iterator]();
                                let nextResult;
                                if (iter !== undefined) {
                                  nextResult = iter.next();
                                }
                                let nextResult1;
                                let tmp4 = tmp;
                                if (iter !== undefined) {
                                  tmp4 = tmp6;
                                  if (iter !== undefined) {
                                    nextResult1 = iter.next();
                                    tmp4 = tmp6;
                                  }
                                }
                                nextResult1 = nextResult1.default;
                                if (!tmp4) {
                                  iter.return();
                                }
                                function connect() { ... }
                                if (!closure_7) {
                                  items = [closure_1_19, closure_1_25, closure_1_18];
                                  if (obj.shouldShowMembershipVerificationGate(nextResult2, items)) {
                                    result = guildId(analyticsLocations[36]).openMemberVerificationModal(tmp10, connect);
                                    const tmp8Result = guildId(analyticsLocations[36]);
                                  }
                                  obj = guildId(analyticsLocations[35]);
                                  tmp10 = nextResult2;
                                }
                                connect();
                              });
                            });
                          }
                          if (tmp39) {
                            if (guildId !== closure_2_30) {
                              function runDeepLinkJump() {
                                obj = closure_2;
                                if (closure_2 == null) {
                                  obj = {};
                                }
                                ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj);
                                const obj2 = { source: obj(paths[25]).INVITE_ACCEPT, navigationReplace: true, openChannel: true };
                                if (null != welcomeModalChannelId) {
                                  obj2.welcomeModalChannelId = welcomeModalChannelId;
                                }
                                if (channel.type === constants.GUILD_STAGE_VOICE) {
                                  const obj3 = { stageInviteKey };
                                  obj2.state = obj3;
                                }
                                if (null != guildScheduledEvent) {
                                  obj2.guildScheduledEventId = guildScheduledEvent.id;
                                }
                                if (null != transitionTo) {
                                  let transitionToResult = transitionTo(c10, obj2);
                                } else {
                                  transitionToResult = id(paths[26]).transitionTo(c10, obj2);
                                  const obj4 = id(paths[26]);
                                }
                                return transitionToResult;
                              }
                              const promise = require("asyncRequireImpl")(paths[38], paths.paths);
                              require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId })).then(runDeepLinkJump, runDeepLinkJump);
                              flag = false;
                              const nextPromise = require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId }));
                            }
                          }
                          let obj5 = tmp10;
                          if (tmp10 == null) {
                            obj5 = {};
                          }
                          ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj5);
                          const obj9 = { source: require("RoutingSources").INVITE_ACCEPT, navigationReplace: true };
                          if (tmp39) {
                            obj9.openChannel = true;
                          }
                          if (null != welcomeModalChannelId) {
                            obj9.welcomeModalChannelId = welcomeModalChannelId;
                          }
                          if (channel.type === constants.GUILD_STAGE_VOICE) {
                            const obj10 = { stageInviteKey };
                            obj9.state = obj10;
                          }
                          if (null != guildScheduledEvent) {
                            obj9.guildScheduledEventId = guildScheduledEvent.id;
                          }
                          if (null != transitionTo) {
                            transitionTo(CHANNELResult, obj9);
                            flag = false;
                          } else {
                            require("router_utils").transitionTo(CHANNELResult, obj9);
                            flag = false;
                            const obj14 = require("router_utils");
                          }
                        }
                      }
                      const obj8 = require("ActivitiesInTextUtils");
                      if (tmp47) {
                        let tmp48 = guildId;
                        if (guildId == null) {
                          tmp48 = closure_2_30;
                        }
                        require("router_utils").transitionTo(closure_2_29.CHANNEL(tmp48, GUILD_HOME));
                        const obj11 = { channelId: GUILD_HOME, applicationId: targetApplicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                        let intent;
                        const tmp45Result = require("router_utils");
                        if (tmp10 != null) {
                          intent = tmp10.intent;
                        }
                        obj11.intent = intent;
                        let inviterUserId;
                        if (tmp10 != null) {
                          inviterUserId = tmp10.inviterUserId;
                        }
                        obj11.inviterUserId = inviterUserId;
                        obj11.analyticsLocations = items;
                        obj11.commandOrigin = require("ApplicationCommandTypes").CommandOrigin.CHAT;
                        require("deferJoinActivityInChannel")(obj11);
                        const tmp51 = require("deferJoinActivityInChannel");
                      }
                      tmp47 = require("ActivitiesInTextUtils").isActivityInTextSupportedForChannel(channel1) && targetType === require("InviteTargetTypes").InviteTargetTypes.EMBEDDED_APPLICATION && null != targetApplicationId;
                    }
                    let targetType1;
                    if (tmp10 != null) {
                      targetType1 = tmp10.targetType;
                    }
                    if (null == targetType1) {
                      if (!closure_2_11(channel.type)) {
                        if (obj6.canSeeOnboardingHome(guildId)) {
                          GUILD_HOME = constants4.GUILD_HOME;
                        }
                        obj6 = require("OnboardingHomeUtils");
                      }
                    }
                    const channel3 = obj.getChannel(channel.id);
                    if (PermissionStore.can(closure_2_14(channel.type), channel3)) {
                      id = channel.id;
                    } else {
                      defaultChannel = defaultChannel.getDefaultChannel(guildId, true, constants3.CREATE_INSTANT_INVITE);
                      id = undefined;
                      if (defaultChannel != null) {
                        id = defaultChannel.id;
                      }
                      if (id == null) {
                        id = channel.id;
                      }
                    }
                  }
                }
                return flag;
              }
            }
            return true;
          });
        }
        if (null != importDefault) {
          tmp7(channel);
        }
      }
    });
  },
  transitionToInvite(flags, arg1) {
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    ({ transitionTo, muteOnJoinVoiceChannel, intent, forceTransition } = obj);
    ({ channel, guild, inviter } = flags);
    if (null == channel) {
      if (null == guild) {
        if (null != inviter) {
          let dMFromUserId = null;
          if (RelationshipStore.isFriend(inviter.id)) {
            dMFromUserId = ChannelStore.getDMFromUserId(inviter.id);
          }
          if (null != dMFromUserId) {
            closure_2 = [];
            const result = ChannelStore.addConditionalChangeListener(() => {
              channel = channel.getChannel(id);
              currentUser = currentUser.getCurrentUser();
              if (null != channel) {
                if (null != currentUser) {
                  let isGuildVocalOrThreadResult = channel.isGuildVocalOrThread();
                  let result = isGuildVocalOrThreadResult;
                  if (isGuildVocalOrThreadResult) {
                    result = require("AgeGateUtils").maybeOpenAgeGateForVoiceChannel(tmp);
                    let obj3 = require("AgeGateUtils");
                  }
                  if (!result) {
                    if (isGuildVocalOrThreadResult) {
                      isGuildVocalOrThreadResult = require("maybeOpenSpoilerGateForVoiceChannel").maybeOpenSpoilerGateForVoiceChannel(tmp);
                      let obj4 = require("maybeOpenSpoilerGateForVoiceChannel");
                    }
                    result = isGuildVocalOrThreadResult;
                  }
                  if (!result) {
                    result = channel.nsfw && !currentUser.nsfwAllowed;
                    const tmp9 = channel.nsfw && !currentUser.nsfwAllowed;
                  }
                  let flag = !result;
                  if (!result) {
                    let guildScheduledEvent1;
                    if (obj != null) {
                      guildScheduledEvent1 = tmp10.guildScheduledEvent;
                    }
                    if (null != guildScheduledEvent1) {
                      const guildScheduledEvent2 = tmp10.guildScheduledEvent;
                      guildId = guildScheduledEvent2;
                      channel = tmp10.welcomeModalChannelId;
                      flag = false;
                      if (null != guildScheduledEvent2) {
                        addPostConnectionCallback(() => {
                          obj = { guildScheduledEventId: guildId.id };
                          if (null != channel) {
                            obj.welcomeModalChannelId = channel;
                          }
                          const result = id(paths[39]).transitionToEventDetailsFromInvite(guildId, obj);
                          const obj2 = id(paths[39]);
                        });
                        flag = false;
                      }
                    } else {
                      guildId = channel.getGuildId();
                      if (guildId == null) {
                        guildId = closure_2_30;
                      }
                      closure_2 = tmp10;
                      if (items === undefined) {
                        items = [];
                      }
                      c4 = undefined;
                      targetType = undefined;
                      let targetApplicationId;
                      let isGuestInvite;
                      let GUILD_HOME;
                      closure_9 = undefined;
                      c10 = undefined;
                      guild = guild.getGuild(guildId);
                      if (guild != null) {
                        const features = guild.features;
                        const hasItem = features.has(constants2.MEMBER_VERIFICATION_MANUAL_APPROVAL);
                      }
                      let obj2 = tmp10;
                      if (tmp10 == null) {
                        obj2 = {};
                      }
                      ({ targetUserId: c4, targetType } = obj2);
                      targetApplicationId = obj2.targetApplicationId;
                      isGuestInvite = obj2.isGuestInvite;
                      if (!isGuestInvite) {
                        if (!obj2.isApplicationBypassInvite) {
                          let forceTransition;
                          if (tmp10 != null) {
                            forceTransition = tmp10.forceTransition;
                          }
                          if (!forceTransition) {
                            if (hasItem) {
                              flag = false;
                            }
                          }
                        }
                      }
                      const type = channel.type;
                      let targetChannelId;
                      const channel1 = obj.getChannel(channel.id);
                      if (tmp10 != null) {
                        targetChannelId = tmp10.targetChannelId;
                      }
                      if (null != targetChannelId) {
                        const channel2 = obj.getChannel(targetChannelId);
                        if (null != channel2) {
                          GUILD_HOME = targetChannelId;
                        }
                        closure_9 = type === constants.GUILD_STAGE_VOICE;
                        let targetChannelId1;
                        if (tmp10 != null) {
                          targetChannelId1 = tmp10.targetChannelId;
                        }
                        let tmp40;
                        if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
                          let targetMessageId;
                          if (tmp10 != null) {
                            targetMessageId = tmp10.targetMessageId;
                          }
                          tmp40 = targetMessageId;
                        }
                        const CHANNELResult = closure_2_29.CHANNEL(guildId, GUILD_HOME, tmp40);
                        c10 = CHANNELResult;
                        if (GUILD_HOME === channel.id) {
                          if (closure_2_11(type)) {
                            autoJoin = undefined;
                            if (tmp10 != null) {
                              autoJoin = tmp10.autoJoin;
                            }
                            if (false !== autoJoin) {
                              addPostConnectionCallback(() => {
                                items = [id(paths[28])(paths[27], paths.paths), id(paths[28])(paths[29], paths.paths)];
                                Promise.all(items).then((result) => {
                                  const iter = result[Symbol.iterator]();
                                  let nextResult;
                                  if (iter !== undefined) {
                                    nextResult = iter.next();
                                  }
                                  let nextResult1;
                                  let tmp4 = tmp;
                                  if (iter !== undefined) {
                                    tmp4 = tmp6;
                                    if (iter !== undefined) {
                                      nextResult1 = iter.next();
                                      tmp4 = tmp6;
                                    }
                                  }
                                  nextResult1 = nextResult1.default;
                                  if (!tmp4) {
                                    iter.return();
                                  }
                                  function connect() {
                                    if (closure_2_9) {
                                      if (closure_2_1 instanceof closure_3_13) {
                                        let tmp46 = closure_2_1;
                                      } else {
                                        tmp46 = closure_3_12(closure_2_1);
                                      }
                                      guildId(items[30]).connectAndOpen(tmp46);
                                      const obj5 = guildId(items[30]);
                                      guildId(items[26]).transitionTo(closure_2_10);
                                      const obj6 = guildId(items[26]);
                                    } else {
                                      let prop;
                                      if (closure_2_2 != null) {
                                        prop = closure_2_2.muteOnJoinVoiceChannel;
                                      }
                                      if (prop) {
                                        nextResult1.setSelfMute(guildId(items[31]).MediaEngineContextTypes.DEFAULT, true);
                                      }
                                      const voiceChannel = nextResult.selectVoiceChannel(GUILD_HOME);
                                      let tmp14 = targetType === guildId(items[21]).InviteTargetTypes.STREAM;
                                      if (tmp14) {
                                        tmp14 = null != ownerId;
                                      }
                                      if (tmp14) {
                                        const obj2 = { streamType: constants.GUILD, ownerId, guildId, channelId: GUILD_HOME };
                                        const result = closure_2(items[32]).watchStreamAndTransitionToStream(obj2);
                                        obj = closure_2(items[32]);
                                      }
                                      let tmp24 = targetType === guildId(items[21]).InviteTargetTypes.EMBEDDED_APPLICATION;
                                      if (tmp24) {
                                        tmp24 = null != applicationId;
                                      }
                                      if (tmp24) {
                                        let tmp29 = guildId;
                                        if (guildId == null) {
                                          tmp29 = closure_3_30;
                                        }
                                        guildId(items[26]).transitionTo(closure_3_29.CHANNEL(tmp29, GUILD_HOME));
                                        const obj4 = { channelId: GUILD_HOME, applicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                                        let intent;
                                        const obj3 = guildId(items[26]);
                                        if (closure_2_2 != null) {
                                          intent = closure_2_2.intent;
                                        }
                                        obj4.intent = intent;
                                        let inviterUserId;
                                        if (closure_2_2 != null) {
                                          inviterUserId = closure_2_2.inviterUserId;
                                        }
                                        obj4.inviterUserId = inviterUserId;
                                        obj4.analyticsLocations = analyticsLocations;
                                        obj4.commandOrigin = guildId(items[34]).CommandOrigin.CHAT;
                                        channel(items[33])(obj4);
                                        const tmp33 = channel(items[33]);
                                      }
                                    }
                                  }
                                  if (!closure_7) {
                                    items = [closure_1_19, closure_1_25, closure_1_18];
                                    if (obj.shouldShowMembershipVerificationGate(nextResult2, items)) {
                                      result = guildId(analyticsLocations[36]).openMemberVerificationModal(tmp10, connect);
                                      const tmp8Result = guildId(analyticsLocations[36]);
                                    }
                                    obj = guildId(analyticsLocations[35]);
                                    tmp10 = nextResult2;
                                  }
                                  connect();
                                });
                              });
                            }
                            if (tmp39) {
                              if (guildId !== closure_2_30) {
                                function runDeepLinkJump() {
                                  obj = closure_2;
                                  if (closure_2 == null) {
                                    obj = {};
                                  }
                                  ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj);
                                  const obj2 = { source: obj(paths[25]).INVITE_ACCEPT, navigationReplace: true, openChannel: true };
                                  if (null != welcomeModalChannelId) {
                                    obj2.welcomeModalChannelId = welcomeModalChannelId;
                                  }
                                  if (channel.type === constants.GUILD_STAGE_VOICE) {
                                    const obj3 = { stageInviteKey };
                                    obj2.state = obj3;
                                  }
                                  if (null != guildScheduledEvent) {
                                    obj2.guildScheduledEventId = guildScheduledEvent.id;
                                  }
                                  if (null != transitionTo) {
                                    let transitionToResult = transitionTo(c10, obj2);
                                  } else {
                                    transitionToResult = id(paths[26]).transitionTo(c10, obj2);
                                    const obj4 = id(paths[26]);
                                  }
                                  return transitionToResult;
                                }
                                const promise = require("asyncRequireImpl")(paths[38], paths.paths);
                                require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId })).then(runDeepLinkJump, runDeepLinkJump);
                                flag = false;
                                const nextPromise = require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId }));
                              }
                            }
                            let obj5 = tmp10;
                            if (tmp10 == null) {
                              obj5 = {};
                            }
                            ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj5);
                            const obj9 = { source: require("RoutingSources").INVITE_ACCEPT, navigationReplace: true };
                            if (tmp39) {
                              obj9.openChannel = true;
                            }
                            if (null != welcomeModalChannelId) {
                              obj9.welcomeModalChannelId = welcomeModalChannelId;
                            }
                            if (channel.type === constants.GUILD_STAGE_VOICE) {
                              const obj10 = { stageInviteKey };
                              obj9.state = obj10;
                            }
                            if (null != guildScheduledEvent) {
                              obj9.guildScheduledEventId = guildScheduledEvent.id;
                            }
                            if (null != transitionTo) {
                              transitionTo(CHANNELResult, obj9);
                              flag = false;
                            } else {
                              require("router_utils").transitionTo(CHANNELResult, obj9);
                              flag = false;
                              const obj14 = require("router_utils");
                            }
                          }
                        }
                        const obj8 = require("ActivitiesInTextUtils");
                        if (tmp47) {
                          let tmp48 = guildId;
                          if (guildId == null) {
                            tmp48 = closure_2_30;
                          }
                          require("router_utils").transitionTo(closure_2_29.CHANNEL(tmp48, GUILD_HOME));
                          const obj11 = { channelId: GUILD_HOME, applicationId: targetApplicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                          let intent;
                          const tmp45Result = require("router_utils");
                          if (tmp10 != null) {
                            intent = tmp10.intent;
                          }
                          obj11.intent = intent;
                          let inviterUserId;
                          if (tmp10 != null) {
                            inviterUserId = tmp10.inviterUserId;
                          }
                          obj11.inviterUserId = inviterUserId;
                          obj11.analyticsLocations = items;
                          obj11.commandOrigin = require("ApplicationCommandTypes").CommandOrigin.CHAT;
                          require("deferJoinActivityInChannel")(obj11);
                          const tmp51 = require("deferJoinActivityInChannel");
                        }
                        tmp47 = require("ActivitiesInTextUtils").isActivityInTextSupportedForChannel(channel1) && targetType === require("InviteTargetTypes").InviteTargetTypes.EMBEDDED_APPLICATION && null != targetApplicationId;
                      }
                      let targetType1;
                      if (tmp10 != null) {
                        targetType1 = tmp10.targetType;
                      }
                      if (null == targetType1) {
                        if (!closure_2_11(channel.type)) {
                          if (obj6.canSeeOnboardingHome(guildId)) {
                            GUILD_HOME = constants4.GUILD_HOME;
                          }
                          obj6 = require("OnboardingHomeUtils");
                        }
                      }
                      const channel3 = obj.getChannel(channel.id);
                      if (PermissionStore.can(closure_2_14(channel.type), channel3)) {
                        id = channel.id;
                      } else {
                        defaultChannel = defaultChannel.getDefaultChannel(guildId, true, constants3.CREATE_INSTANT_INVITE);
                        id = undefined;
                        if (defaultChannel != null) {
                          id = defaultChannel.id;
                        }
                        if (id == null) {
                          id = channel.id;
                        }
                      }
                    }
                  }
                  return flag;
                }
              }
              return true;
            });
          }
        }
      }
    }
    if (null != guild) {
      const features = guild.features;
      let hasItem;
      if (features != null) {
        hasItem = features.includes(constants3.HUB);
      }
      if (hasItem) {
        obj(15378).onOpenHubInvite(flags);
        const obj6 = obj(15378);
      }
    }
    let num = flags.flags;
    if (num == null) {
      num = 0;
    }
    let hasFlagResult = dMFromUserId(1409).hasFlag(num, dMFromUserId(8076).GuildInviteFlags.IS_GUEST_INVITE);
    if (!hasFlagResult) {
      hasFlagResult = tmp6(1409).hasFlag(num, tmp6(8076).GuildInviteFlags.IS_APPLICATION_BYPASS);
      const tmp6Result = tmp6(1409);
    }
    if (null != guild) {
      if (!hasFlagResult) {
        if (flags.new_member) {
          if (tmp6Result3.inviteGuildHasPendingMemberDisabledVerification(guild)) {
            const result1 = tmp6(15379).openVerificationModalOrTransitionToApplication(guild.id);
            const tmp6Result4 = tmp6(15379);
          }
          tmp6Result3 = tmp6(15379);
        }
      }
    }
    if (null != channel) {
      const tmp18 = generateAcceptInviteOptions(flags);
      if (null != transitionTo) {
        tmp18.transitionTo = transitionTo;
      }
      if (null != intent) {
        tmp18.intent = intent;
      }
      if (null != muteOnJoinVoiceChannel) {
        tmp18.muteOnJoinVoiceChannel = muteOnJoinVoiceChannel;
      }
      if (null != forceTransition) {
        tmp18.forceTransition = forceTransition;
      }
      const id = channel.id;
      closure_129_1 = tmp18;
      closure_129_2 = [];
      const result2 = ChannelStore.addConditionalChangeListener(() => {
        channel = channel.getChannel(id);
        currentUser = currentUser.getCurrentUser();
        if (null != channel) {
          if (null != currentUser) {
            let isGuildVocalOrThreadResult = channel.isGuildVocalOrThread();
            let result = isGuildVocalOrThreadResult;
            if (isGuildVocalOrThreadResult) {
              result = require("AgeGateUtils").maybeOpenAgeGateForVoiceChannel(tmp);
              let obj3 = require("AgeGateUtils");
            }
            if (!result) {
              if (isGuildVocalOrThreadResult) {
                isGuildVocalOrThreadResult = require("maybeOpenSpoilerGateForVoiceChannel").maybeOpenSpoilerGateForVoiceChannel(tmp);
                let obj4 = require("maybeOpenSpoilerGateForVoiceChannel");
              }
              result = isGuildVocalOrThreadResult;
            }
            if (!result) {
              result = channel.nsfw && !currentUser.nsfwAllowed;
              const tmp9 = channel.nsfw && !currentUser.nsfwAllowed;
            }
            let flag = !result;
            if (!result) {
              let guildScheduledEvent1;
              if (obj != null) {
                guildScheduledEvent1 = tmp10.guildScheduledEvent;
              }
              if (null != guildScheduledEvent1) {
                const guildScheduledEvent2 = tmp10.guildScheduledEvent;
                guildId = guildScheduledEvent2;
                channel = tmp10.welcomeModalChannelId;
                flag = false;
                if (null != guildScheduledEvent2) {
                  addPostConnectionCallback(() => {
                    obj = { guildScheduledEventId: guildId.id };
                    if (null != channel) {
                      obj.welcomeModalChannelId = channel;
                    }
                    const result = id(paths[39]).transitionToEventDetailsFromInvite(guildId, obj);
                    const obj2 = id(paths[39]);
                  });
                  flag = false;
                }
              } else {
                guildId = channel.getGuildId();
                if (guildId == null) {
                  guildId = closure_2_30;
                }
                closure_2 = tmp10;
                if (items === undefined) {
                  items = [];
                }
                c4 = undefined;
                targetType = undefined;
                let targetApplicationId;
                let isGuestInvite;
                let GUILD_HOME;
                closure_9 = undefined;
                c10 = undefined;
                guild = guild.getGuild(guildId);
                if (guild != null) {
                  const features = guild.features;
                  const hasItem = features.has(constants2.MEMBER_VERIFICATION_MANUAL_APPROVAL);
                }
                let obj2 = tmp10;
                if (tmp10 == null) {
                  obj2 = {};
                }
                ({ targetUserId: c4, targetType } = obj2);
                targetApplicationId = obj2.targetApplicationId;
                isGuestInvite = obj2.isGuestInvite;
                if (!isGuestInvite) {
                  if (!obj2.isApplicationBypassInvite) {
                    let forceTransition;
                    if (tmp10 != null) {
                      forceTransition = tmp10.forceTransition;
                    }
                    if (!forceTransition) {
                      if (hasItem) {
                        flag = false;
                      }
                    }
                  }
                }
                const type = channel.type;
                let targetChannelId;
                const channel1 = obj.getChannel(channel.id);
                if (tmp10 != null) {
                  targetChannelId = tmp10.targetChannelId;
                }
                if (null != targetChannelId) {
                  const channel2 = obj.getChannel(targetChannelId);
                  if (null != channel2) {
                    GUILD_HOME = targetChannelId;
                  }
                  closure_9 = type === constants.GUILD_STAGE_VOICE;
                  let targetChannelId1;
                  if (tmp10 != null) {
                    targetChannelId1 = tmp10.targetChannelId;
                  }
                  let tmp40;
                  if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
                    let targetMessageId;
                    if (tmp10 != null) {
                      targetMessageId = tmp10.targetMessageId;
                    }
                    tmp40 = targetMessageId;
                  }
                  const CHANNELResult = closure_2_29.CHANNEL(guildId, GUILD_HOME, tmp40);
                  c10 = CHANNELResult;
                  if (GUILD_HOME === channel.id) {
                    if (closure_2_11(type)) {
                      autoJoin = undefined;
                      if (tmp10 != null) {
                        autoJoin = tmp10.autoJoin;
                      }
                      if (false !== autoJoin) {
                        addPostConnectionCallback(() => {
                          items = [id(paths[28])(paths[27], paths.paths), id(paths[28])(paths[29], paths.paths)];
                          Promise.all(items).then((result) => {
                            const iter = result[Symbol.iterator]();
                            let nextResult;
                            if (iter !== undefined) {
                              nextResult = iter.next();
                            }
                            let nextResult1;
                            let tmp4 = tmp;
                            if (iter !== undefined) {
                              tmp4 = tmp6;
                              if (iter !== undefined) {
                                nextResult1 = iter.next();
                                tmp4 = tmp6;
                              }
                            }
                            nextResult1 = nextResult1.default;
                            if (!tmp4) {
                              iter.return();
                            }
                            function connect() {
                              if (closure_2_9) {
                                if (closure_2_1 instanceof closure_3_13) {
                                  let tmp46 = closure_2_1;
                                } else {
                                  tmp46 = closure_3_12(closure_2_1);
                                }
                                guildId(items[30]).connectAndOpen(tmp46);
                                const obj5 = guildId(items[30]);
                                guildId(items[26]).transitionTo(closure_2_10);
                                const obj6 = guildId(items[26]);
                              } else {
                                let prop;
                                if (closure_2_2 != null) {
                                  prop = closure_2_2.muteOnJoinVoiceChannel;
                                }
                                if (prop) {
                                  nextResult1.setSelfMute(guildId(items[31]).MediaEngineContextTypes.DEFAULT, true);
                                }
                                const voiceChannel = nextResult.selectVoiceChannel(GUILD_HOME);
                                let tmp14 = targetType === guildId(items[21]).InviteTargetTypes.STREAM;
                                if (tmp14) {
                                  tmp14 = null != ownerId;
                                }
                                if (tmp14) {
                                  const obj2 = { streamType: constants.GUILD, ownerId, guildId, channelId: GUILD_HOME };
                                  const result = closure_2(items[32]).watchStreamAndTransitionToStream(obj2);
                                  obj = closure_2(items[32]);
                                }
                                let tmp24 = targetType === guildId(items[21]).InviteTargetTypes.EMBEDDED_APPLICATION;
                                if (tmp24) {
                                  tmp24 = null != applicationId;
                                }
                                if (tmp24) {
                                  let tmp29 = guildId;
                                  if (guildId == null) {
                                    tmp29 = closure_3_30;
                                  }
                                  guildId(items[26]).transitionTo(closure_3_29.CHANNEL(tmp29, GUILD_HOME));
                                  const obj4 = { channelId: GUILD_HOME, applicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                                  let intent;
                                  const obj3 = guildId(items[26]);
                                  if (closure_2_2 != null) {
                                    intent = closure_2_2.intent;
                                  }
                                  obj4.intent = intent;
                                  let inviterUserId;
                                  if (closure_2_2 != null) {
                                    inviterUserId = closure_2_2.inviterUserId;
                                  }
                                  obj4.inviterUserId = inviterUserId;
                                  obj4.analyticsLocations = analyticsLocations;
                                  obj4.commandOrigin = guildId(items[34]).CommandOrigin.CHAT;
                                  channel(items[33])(obj4);
                                  const tmp33 = channel(items[33]);
                                }
                              }
                            }
                            if (!closure_7) {
                              items = [closure_1_19, closure_1_25, closure_1_18];
                              if (obj.shouldShowMembershipVerificationGate(nextResult2, items)) {
                                result = guildId(analyticsLocations[36]).openMemberVerificationModal(tmp10, connect);
                                const tmp8Result = guildId(analyticsLocations[36]);
                              }
                              obj = guildId(analyticsLocations[35]);
                              tmp10 = nextResult2;
                            }
                            connect();
                          });
                        });
                      }
                      if (tmp39) {
                        if (guildId !== closure_2_30) {
                          function runDeepLinkJump() {
                            obj = closure_2;
                            if (closure_2 == null) {
                              obj = {};
                            }
                            ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj);
                            const obj2 = { source: obj(paths[25]).INVITE_ACCEPT, navigationReplace: true, openChannel: true };
                            if (null != welcomeModalChannelId) {
                              obj2.welcomeModalChannelId = welcomeModalChannelId;
                            }
                            if (channel.type === constants.GUILD_STAGE_VOICE) {
                              const obj3 = { stageInviteKey };
                              obj2.state = obj3;
                            }
                            if (null != guildScheduledEvent) {
                              obj2.guildScheduledEventId = guildScheduledEvent.id;
                            }
                            if (null != transitionTo) {
                              let transitionToResult = transitionTo(c10, obj2);
                            } else {
                              transitionToResult = id(paths[26]).transitionTo(c10, obj2);
                              const obj4 = id(paths[26]);
                            }
                            return transitionToResult;
                          }
                          const promise = require("asyncRequireImpl")(paths[38], paths.paths);
                          require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId })).then(runDeepLinkJump, runDeepLinkJump);
                          flag = false;
                          const nextPromise = require("asyncRequireImpl")(paths[38], paths.paths).then((result) => result.default({ guildId }));
                        }
                      }
                      let obj5 = tmp10;
                      if (tmp10 == null) {
                        obj5 = {};
                      }
                      ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj5);
                      const obj9 = { source: require("RoutingSources").INVITE_ACCEPT, navigationReplace: true };
                      if (tmp39) {
                        obj9.openChannel = true;
                      }
                      if (null != welcomeModalChannelId) {
                        obj9.welcomeModalChannelId = welcomeModalChannelId;
                      }
                      if (channel.type === constants.GUILD_STAGE_VOICE) {
                        const obj10 = { stageInviteKey };
                        obj9.state = obj10;
                      }
                      if (null != guildScheduledEvent) {
                        obj9.guildScheduledEventId = guildScheduledEvent.id;
                      }
                      if (null != transitionTo) {
                        transitionTo(CHANNELResult, obj9);
                        flag = false;
                      } else {
                        require("router_utils").transitionTo(CHANNELResult, obj9);
                        flag = false;
                        const obj14 = require("router_utils");
                      }
                    }
                  }
                  const obj8 = require("ActivitiesInTextUtils");
                  if (tmp47) {
                    let tmp48 = guildId;
                    if (guildId == null) {
                      tmp48 = closure_2_30;
                    }
                    require("router_utils").transitionTo(closure_2_29.CHANNEL(tmp48, GUILD_HOME));
                    const obj11 = { channelId: GUILD_HOME, applicationId: targetApplicationId, intent: null, inviterUserId: null, analyticsLocations: null, commandOrigin: null };
                    let intent;
                    const tmp45Result = require("router_utils");
                    if (tmp10 != null) {
                      intent = tmp10.intent;
                    }
                    obj11.intent = intent;
                    let inviterUserId;
                    if (tmp10 != null) {
                      inviterUserId = tmp10.inviterUserId;
                    }
                    obj11.inviterUserId = inviterUserId;
                    obj11.analyticsLocations = items;
                    obj11.commandOrigin = require("ApplicationCommandTypes").CommandOrigin.CHAT;
                    require("deferJoinActivityInChannel")(obj11);
                    const tmp51 = require("deferJoinActivityInChannel");
                  }
                  tmp47 = require("ActivitiesInTextUtils").isActivityInTextSupportedForChannel(channel1) && targetType === require("InviteTargetTypes").InviteTargetTypes.EMBEDDED_APPLICATION && null != targetApplicationId;
                }
                let targetType1;
                if (tmp10 != null) {
                  targetType1 = tmp10.targetType;
                }
                if (null == targetType1) {
                  if (!closure_2_11(channel.type)) {
                    if (obj6.canSeeOnboardingHome(guildId)) {
                      GUILD_HOME = constants4.GUILD_HOME;
                    }
                    obj6 = require("OnboardingHomeUtils");
                  }
                }
                const channel3 = obj.getChannel(channel.id);
                if (PermissionStore.can(closure_2_14(channel.type), channel3)) {
                  id = channel.id;
                } else {
                  defaultChannel = defaultChannel.getDefaultChannel(guildId, true, constants3.CREATE_INSTANT_INVITE);
                  id = undefined;
                  if (defaultChannel != null) {
                    id = defaultChannel.id;
                  }
                  if (id == null) {
                    id = channel.id;
                  }
                }
              }
            }
            return flag;
          }
        }
        return true;
      });
    }
    const obj2 = dMFromUserId(1409);
  },
  openNativeAppModal(inviteKey) {
    const result = InviteCodeUtils.parseExtraDataFromInviteKey(inviteKey);
    const obj2 = { installationId: AuthenticationStore.getInstallationForTracking(), targetChannelId: result.targetChannelId, targetMessageId: result.targetMessageId, guildScheduledEventId: result.guildScheduledEventId };
    CodedLinkActionCreatorsDefault.openNativeAppModal(result.baseCode, constants2.INVITE_BROWSER, obj2);
  },
  transitionToInviteOnboarding(baseCode) {
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    let transitionTo = obj.transitionTo;
    if (undefined === transitionTo) {
      transitionTo = router_utils.transitionTo;
    }
    const obj3 = { baseCode: baseCode.code, targetChannelId: null, targetMessageId: null, guildScheduledEventId: null };
    const target_channel_id = baseCode.target_channel_id;
    obj3.targetChannelId = target_channel_id;
    const target_message_id = baseCode.target_message_id;
    obj3.targetMessageId = target_message_id;
    const guild_scheduled_event = baseCode.guild_scheduled_event;
    let id;
    if (guild_scheduled_event != null) {
      id = guild_scheduled_event.id;
    }
    obj3.guildScheduledEventId = id;
    const inviteKeyFromExtraData = InviteCodeUtils.generateInviteKeyFromExtraData(obj3);
    const obj4 = { search: null };
    const result = closure_1_29.APP_WITH_INVITE_AND_GUILD_ONBOARDING(baseCode.code);
    obj4.search = InviteCodeUtils.getInviteKeySearchSuffix(inviteKeyFromExtraData);
    transitionTo(result, obj4);
    const tmp3Result = InviteCodeUtils;
  },
  openApp(code, targetChannelId, fingerprint, username, inviteType) {
    _require = code;
    let result = null;
    if (null != code) {
      result = require("InviteCodeUtils").parseExtraDataFromInviteKey(code);
      let obj = require("InviteCodeUtils");
    }
    let baseCode;
    if (result != null) {
      baseCode = result.baseCode;
    }
    let targetMessageId;
    if (result != null) {
      targetMessageId = result.targetMessageId;
    }
    targetChannelId = undefined;
    if (result != null) {
      targetChannelId = result.targetChannelId;
    }
    DispatcherDefault.dispatch({ type: "INVITE_APP_OPENING", code });
    if (null != _modDef5609.ua) {
      const formatted = _modDef5609.ua.toLowerCase();
      if (formatted.indexOf("googlebot") > -1) {
        const obj6 = { type: "INVITE_APP_NOT_OPENED", code };
        DispatcherDefault.dispatch(obj6);
        const tmp7Result = DispatcherDefault;
      }
    }
    const os = _modDef5609.os;
    let family;
    if (os != null) {
      family = os.family;
    }
    if ("Android" !== family) {
      const os2 = _modDef5609.os;
      let family1;
      if (os2 != null) {
        family1 = os2.family;
      }
      if ("iOS" !== family1) {
        if (!require("shared/PlatformUtils").isTablet) {
          let tmp13 = targetChannelId;
          if (targetChannelId == null) {
            tmp13 = targetChannelId;
          }
          let str4 = "";
          if (null != tmp13) {
            str4 = closure_29.INVITE_PROXY(tmp13, targetMessageId);
          }
          let substr = str4;
          if ("#" === str4[0]) {
            substr = str4.slice(1);
          }
          const _HermesInternal = HermesInternal;
          let combined = "discord://" + substr;
        }
        ProtocolUtilsDefault.launch(combined, (arg0) => {
          if (arg0) {
            const obj2 = { type: "INVITE_APP_OPENED", code };
            let obj3 = obj2;
          } else {
            obj3 = { type: "INVITE_APP_NOT_OPENED", code };
          }
          DispatcherDefault.dispatch(obj3);
        });
        const tmp7Result4 = ProtocolUtilsDefault;
      }
    }
    if (null != baseCode) {
      let inviteDynamicLinkTemplate = require("DynamicLinkTemplates").getInviteDynamicLinkTemplate(baseCode);
      let tmp18 = _require;
      const obj5 = require("DynamicLinkTemplates");
    } else {
      tmp18 = _require;
      inviteDynamicLinkTemplate = require("DynamicLinkTemplates").getDefaultDynamicLinkTemplate();
      const obj4 = require("DynamicLinkTemplates");
    }
    let obj3 = { type: "INVITE_APP_OPENING", code };
    const attemptId = tmp18(15381).generateAttemptId();
    inviteType = undefined;
    const tmp18Result = tmp18(15381);
    if (inviteType != null) {
      inviteType = inviteType.inviteType;
    }
    let str7 = "friend_invite";
    if (2 !== inviteType) {
      str7 = invite;
    }
    const obj7 = { utmSource: str7, fingerprint, installationId: AuthenticationStore.getInstallationForTracking(), username, attemptId, event: null, channel: null, message: null, didRegister: null, iosFallbackLink: null };
    let prop;
    if (result != null) {
      prop = result.guildScheduledEventId;
    }
    obj7.event = prop;
    obj7.channel = targetChannelId;
    obj7.message = targetMessageId;
    let didRegister;
    if (inviteType != null) {
      didRegister = inviteType.didRegister;
    }
    let str8;
    if (true === didRegister) {
      str8 = "true";
    }
    obj7.didRegister = str8;
    obj7.iosFallbackLink = "https://discord.com/api/download/mobile?invite_code=" + baseCode;
    combined = generateDynamicLinkDefault(inviteDynamicLinkTemplate, obj7);
    const tmp7Result5 = generateDynamicLinkDefault;
    const obj8 = { fingerprint: null, attempt_id: null, source: null, invite_code: null };
    const tmp7Result6 = AnalyticsUtilsDefault;
    obj8.fingerprint = tmp18(1257).maybeExtractId(fingerprint);
    obj8.attempt_id = attemptId;
    obj8.source = invite;
    obj8.invite_code = baseCode;
    tmp7Result6.track(constants4.DEEP_LINK_CLICKED, obj8);
    const tmp18Result2 = tmp18(1257);
  },
  setReceivedInstallationIdForInviteCode(inviteCode, receivedInstallationId) {
    DispatcherDefault.dispatch({ type: "INSTANT_INVITE_RECEIVED_INSTALLATION_ID_SET", inviteCode, receivedInstallationId });
  },
  clearReceivedInstallationIdForInviteCode(c9) {
    DispatcherDefault.dispatch({ type: "INSTANT_INVITE_RECEIVED_INSTALLATION_ID_CLEAR", inviteCode });
  },
  trackInviteServerClicked
};
export const InviteAcceptQuarantinedError = prototype;
export function transitionToGuildFromEventInvite() {
  const self = this;
  const apply = closure_46.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function trackInviteEmbedActioned(result3, items) {
  ({ invite, inviter_id, invite_message_id, invite_instance_id, application_id, stream_key, number_of_users_in_channel } = result3);
  const obj2 = { action: result3.action, invite_code: invite.code, invite_type: null, inviter_id: null, invite_message_id: null, invite_instance_id: null, application_id: null, stream_key: null, number_of_users_in_channel: null, location_stack: null };
  let str1;
  if (invite.type != null) {
    str1 = str.toString();
  }
  obj2.invite_type = str1;
  if (inviter_id == null) {
    inviter_id = null;
  }
  obj2.inviter_id = inviter_id;
  if (invite_message_id == null) {
    invite_message_id = null;
  }
  obj2.invite_message_id = invite_message_id;
  if (invite_instance_id == null) {
    invite_instance_id = null;
  }
  obj2.invite_instance_id = invite_instance_id;
  if (application_id == null) {
    application_id = null;
  }
  obj2.application_id = application_id;
  if (stream_key == null) {
    stream_key = null;
  }
  obj2.stream_key = stream_key;
  if (number_of_users_in_channel == null) {
    number_of_users_in_channel = null;
  }
  let tmp2 = items;
  obj2.number_of_users_in_channel = number_of_users_in_channel;
  if (items == null) {
    tmp2 = null;
  }
  obj2.location_stack = tmp2;
  AnalyticsUtilsDefault.track(constants4.INVITE_EMBED_ACTIONED, obj2);
}
export { trackInviteServerClicked };