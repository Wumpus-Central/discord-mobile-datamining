// discord_app/utils/native/MessagesUtils.tsx
import MediaPostEmbedUtils from "../../modules/media_channel/MediaPostEmbedUtils.tsx";
import CodedLink from "../../modules/coded_links/CodedLink.tsx";
import ExperimentEmbedUtils from "../../modules/experiments/ExperimentEmbedUtils.tsx";
import GuildTemplatesConstants from "../../modules/guild_templates/GuildTemplatesConstants.tsx";
import GameOrganizationInviteConstants from "../../modules/game_organization_invites/GameOrganizationInviteConstants.tsx";
import Constants from "../../Constants.tsx";
import size from "../../../_runtime/metro/00002__.js";

({ InviteStates: c2, MessageEmbedTypes: c3 } = Constants);
let closure_4 = GameOrganizationInviteConstants.GameOrganizationInviteStates;
const GuildTemplateStates = GuildTemplatesConstants.GuildTemplateStates;
const result = size.fileFinishedImporting("utils/native/MessagesUtils.tsx");

export default {
  messageAuthorActivitiesChanged(activity, props, merged) {
    let tmp = props.messageAuthorActivities !== merged.messageAuthorActivities;
    if (tmp) {
      tmp = null != activity.activity;
    }
    if (tmp) {
      tmp = props.messageAuthorActivities[activity.author.id] !== merged.messageAuthorActivities[activity.author.id];
    }
    return tmp;
  },
  codedLinksChanged(getContentMessage, props, merged) {
    const codedLinks = getContentMessage.getContentMessage().codedLinks;
    let tmp = 0 !== codedLinks.length;
    if (tmp) {
      tmp =
        (props.invites !== merged.invites ||
          props.appDirectoryEmbedApplications !== merged.appDirectoryEmbedApplications ||
          props.invalidAppDirectoryEmbedApplicationIds !== merged.invalidAppDirectoryEmbedApplicationIds ||
          props.invalidApplicationIds !== merged.invalidApplicationIds ||
          props.appDirectoryEmbedApplicationFetchStates !== merged.appDirectoryEmbedApplicationFetchStates ||
          props.guildTemplates !== merged.guildTemplates ||
          props.gameOrganizationInvites !== merged.gameOrganizationInvites ||
          props.gameOrganizationGames !== merged.gameOrganizationGames ||
          props.joinedGameOrganizationGuildIds !== merged.joinedGameOrganizationGuildIds ||
          props.pendingGameOrganizationJoinFlowCodes !== merged.pendingGameOrganizationJoinFlowCodes ||
          props.userProfileEmbedUsers !== merged.userProfileEmbedUsers ||
          props.buildOverrides !== merged.buildOverrides ||
          props.activityParticipants !== merged.activityParticipants ||
          props.quests !== merged.quests ||
          props.isFetchingCurrentQuests !== merged.isFetchingCurrentQuests ||
          props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds ||
          props.experimentEmbeds !== merged.experimentEmbeds ||
          props.conjureProjectLinkEmbeds !== merged.conjureProjectLinkEmbeds) &&
        codedLinks.some((item) => {
          ({ type, code } = item);
          if (CodedLink.CodedLinkType.BUILD_OVERRIDE !== type) {
            if (CodedLink.CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
              if (CodedLink.CodedLinkType.EXPERIMENT === type) {
                const experimentFromEmbedURL = ExperimentEmbedUtils.getExperimentFromEmbedURL(code);
                let tmp66 = null != experimentFromEmbedURL;
                if (tmp66) {
                  const legacyExperiments = props.experimentEmbeds.legacyExperiments;
                  let tmp68;
                  if (legacyExperiments != null) {
                    tmp68 = legacyExperiments[experimentFromEmbedURL];
                  }
                  const legacyExperiments2 = merged.experimentEmbeds.legacyExperiments;
                  let tmp70;
                  if (legacyExperiments2 != null) {
                    tmp70 = legacyExperiments2[experimentFromEmbedURL];
                  }
                  let tmp71 = tmp68 !== tmp70;
                  if (!tmp71) {
                    const legacyOverridesInfo = props.experimentEmbeds.legacyOverridesInfo;
                    let tmp72;
                    if (legacyOverridesInfo != null) {
                      tmp72 = legacyOverridesInfo[experimentFromEmbedURL];
                    }
                    const legacyOverridesInfo2 = merged.experimentEmbeds.legacyOverridesInfo;
                    let tmp73;
                    if (legacyOverridesInfo2 != null) {
                      tmp73 = legacyOverridesInfo2[experimentFromEmbedURL];
                    }
                    tmp71 = tmp72 !== tmp73;
                  }
                  if (!tmp71) {
                    const apexExperiments = props.experimentEmbeds.apexExperiments;
                    let tmp74;
                    if (apexExperiments != null) {
                      tmp74 = apexExperiments[experimentFromEmbedURL];
                    }
                    const apexExperiments2 = merged.experimentEmbeds.apexExperiments;
                    let tmp75;
                    if (apexExperiments2 != null) {
                      tmp75 = apexExperiments2[experimentFromEmbedURL];
                    }
                    tmp71 = tmp74 !== tmp75;
                  }
                  if (!tmp71) {
                    const apexOverridesInfo = props.experimentEmbeds.apexOverridesInfo;
                    let tmp76;
                    if (apexOverridesInfo != null) {
                      tmp76 = apexOverridesInfo[experimentFromEmbedURL];
                    }
                    const apexOverridesInfo2 = merged.experimentEmbeds.apexOverridesInfo;
                    let tmp77;
                    if (apexOverridesInfo2 != null) {
                      tmp77 = apexOverridesInfo2[experimentFromEmbedURL];
                    }
                    tmp71 = tmp76 !== tmp77;
                  }
                  tmp66 = tmp71;
                }
                return tmp66;
              } else if (CodedLink.CodedLinkType.INVITE === type) {
                const invites3 = props.invites;
                value = invites3.get(code);
                const invites4 = merged.invites;
                const value9 = invites4.get(code);
                state = undefined;
                if (value != null) {
                  state = value.state;
                }
                let state1;
                if (value9 != null) {
                  state1 = value9.state;
                }
                let tmp61 = state !== state1;
                if (tmp61) {
                  state2 = undefined;
                  if (value9 != null) {
                    state2 = value9.state;
                  }
                  tmp61 = state2 !== constants.RESOLVING;
                }
                if (!tmp61) {
                  tmp61 = props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds;
                }
                return tmp61;
              } else if (CodedLink.CodedLinkType.TEMPLATE === type) {
                const guildTemplates = props.guildTemplates;
                const value10 = guildTemplates.get(code);
                const guildTemplates2 = merged.guildTemplates;
                const value11 = guildTemplates2.get(code);
                let state3;
                if (value10 != null) {
                  state3 = value10.state;
                }
                let state4;
                if (value11 != null) {
                  state4 = value11.state;
                }
                let tmp51 = state3 !== state4;
                if (tmp51) {
                  let state5;
                  if (value11 != null) {
                    state5 = value11.state;
                  }
                  tmp51 = state5 !== GuildTemplateStates.RESOLVING;
                }
                return tmp51;
              } else {
                if (CodedLink.CodedLinkType.EVENT !== type) {
                  if (CodedLink.CodedLinkType.CHANNEL_LINK !== type) {
                    if (CodedLink.CodedLinkType.APP_DIRECTORY_PROFILE === type) {
                      const invalidAppDirectoryEmbedApplicationIds = props.invalidAppDirectoryEmbedApplicationIds;
                      const invalidAppDirectoryEmbedApplicationIds2 = merged.invalidAppDirectoryEmbedApplicationIds;
                      const hasItem = invalidAppDirectoryEmbedApplicationIds.has(code);
                      let tmp43 =
                        props.appDirectoryEmbedApplications[code] !== merged.appDirectoryEmbedApplications[code];
                      if (!tmp43) {
                        tmp43 = hasItem !== invalidAppDirectoryEmbedApplicationIds2.has(code);
                      }
                      if (!tmp43) {
                        tmp43 =
                          props.appDirectoryEmbedApplicationFetchStates[code] !==
                          merged.appDirectoryEmbedApplicationFetchStates[code];
                      }
                      return tmp43;
                    } else if (CodedLink.CodedLinkType.ACTIVITY_BOOKMARK === type) {
                      return (
                        props.activityParticipants !== merged.activityParticipants ||
                        props.invalidApplicationIds !== merged.invalidApplicationIds ||
                        props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds
                      );
                    } else if (CodedLink.CodedLinkType.EMBEDDED_ACTIVITY_INVITE === type) {
                      const invites = props.invites;
                      const value12 = invites.get(code);
                      const invites2 = merged.invites;
                      const value13 = invites2.get(code);
                      let tmp30 =
                        props.activityParticipants !== merged.activityParticipants ||
                        props.invalidApplicationIds !== merged.invalidApplicationIds ||
                        props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds;
                      if (!tmp30) {
                        let state6;
                        if (value12 != null) {
                          state6 = value12.state;
                        }
                        let state7;
                        if (value13 != null) {
                          state7 = value13.state;
                        }
                        let tmp34 = state6 !== state7;
                        if (tmp34) {
                          let state8;
                          if (value13 != null) {
                            state8 = value13.state;
                          }
                          tmp34 = state8 !== constants.RESOLVING;
                        }
                        tmp30 = tmp34;
                      }
                      return tmp30;
                    } else {
                      if (CodedLink.CodedLinkType.GUILD_PRODUCT !== type) {
                        if (CodedLink.CodedLinkType.SERVER_SHOP !== type) {
                          if (CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                            if (CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                              if (CodedLink.CodedLinkType.QUESTS_EMBED === type) {
                                return (
                                  props.quests !== merged.quests ||
                                  props.isFetchingCurrentQuests !== tmp24.isFetchingCurrentQuests
                                );
                              } else {
                                if (CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                                  if (CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                                    if (CodedLink.CodedLinkType.APP_OAUTH2_LINK === type) {
                                      return (
                                        props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds ||
                                        props.invalidApplicationIds !== tmp22.invalidApplicationIds
                                      );
                                    } else {
                                      if (CodedLink.CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                        if (CodedLink.CodedLinkType.GAME_PROFILE !== type) {
                                          if (CodedLink.CodedLinkType.GAME_SERVER_SHARE !== type) {
                                            if (CodedLink.CodedLinkType.USER_WISHLIST !== type) {
                                              if (CodedLink.CodedLinkType.USER_PROFILE === type) {
                                                const userProfileEmbedUsers = props.userProfileEmbedUsers;
                                                const userProfileEmbedUsers2 = merged.userProfileEmbedUsers;
                                                const value14 = userProfileEmbedUsers.get(code);
                                                return value14 !== userProfileEmbedUsers2.get(code);
                                              } else if (CodedLink.CodedLinkType.CONJURE_PROJECT === type) {
                                                return (
                                                  props.conjureProjectLinkEmbeds[code] !==
                                                  merged.conjureProjectLinkEmbeds[code]
                                                );
                                              } else if (CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE === type) {
                                                const gameOrganizationInvites = merged.gameOrganizationInvites;
                                                const value15 = gameOrganizationInvites.get(code);
                                                const gameOrganizationInvites2 = props.gameOrganizationInvites;
                                                let tmp7 = gameOrganizationInvites2.get(code) !== value15;
                                                if (!tmp7) {
                                                  const pendingGameOrganizationJoinFlowCodes =
                                                    props.pendingGameOrganizationJoinFlowCodes;
                                                  const pendingGameOrganizationJoinFlowCodes2 =
                                                    merged.pendingGameOrganizationJoinFlowCodes;
                                                  const hasItem1 = pendingGameOrganizationJoinFlowCodes.has(code);
                                                  let tmp9 =
                                                    hasItem1 !== pendingGameOrganizationJoinFlowCodes2.has(code);
                                                  if (!tmp9) {
                                                    let state9;
                                                    if (value15 != null) {
                                                      state9 = value15.state;
                                                    }
                                                    let tmp13 = state9 === constants.RESOLVED;
                                                    if (tmp13) {
                                                      const joinedGameOrganizationGuildIds =
                                                        props.joinedGameOrganizationGuildIds;
                                                      const joinedGameOrganizationGuildIds2 =
                                                        merged.joinedGameOrganizationGuildIds;
                                                      const hasItem2 = joinedGameOrganizationGuildIds.includes(
                                                        value15.guildId,
                                                      );
                                                      let tmp15 =
                                                        hasItem2 !==
                                                        joinedGameOrganizationGuildIds2.includes(value15.guildId);
                                                      if (!tmp15) {
                                                        const gameOrganizationGames = props.gameOrganizationGames;
                                                        const gameOrganizationGames2 = merged.gameOrganizationGames;
                                                        const value16 = gameOrganizationGames.get(
                                                          value15.application.id,
                                                        );
                                                        tmp15 =
                                                          value16 !==
                                                          gameOrganizationGames2.get(value15.application.id);
                                                      }
                                                      tmp13 = tmp15;
                                                    }
                                                    tmp9 = tmp13;
                                                  }
                                                  tmp7 = tmp9;
                                                }
                                                return tmp7;
                                              } else {
                                                const _Error = Error;
                                                const _HermesInternal = HermesInternal;
                                                throw Error("Unknown coded link type: " + type);
                                              }
                                            }
                                          }
                                        }
                                      }
                                      return false;
                                    }
                                  }
                                }
                                return false;
                              }
                            }
                          }
                        }
                      }
                      return false;
                    }
                  }
                }
                return false;
              }
            }
          }
          let state10;
          if (props.buildOverrides[code] != null) {
            state10 = tmp78.state;
          }
          let state11;
          if (merged.buildOverrides[code] != null) {
            state11 = tmp79.state;
          }
          return state10 !== state11;
        });
      const tmp2 =
        (props.invites !== merged.invites ||
          props.appDirectoryEmbedApplications !== merged.appDirectoryEmbedApplications ||
          props.invalidAppDirectoryEmbedApplicationIds !== merged.invalidAppDirectoryEmbedApplicationIds ||
          props.invalidApplicationIds !== merged.invalidApplicationIds ||
          props.appDirectoryEmbedApplicationFetchStates !== merged.appDirectoryEmbedApplicationFetchStates ||
          props.guildTemplates !== merged.guildTemplates ||
          props.gameOrganizationInvites !== merged.gameOrganizationInvites ||
          props.gameOrganizationGames !== merged.gameOrganizationGames ||
          props.joinedGameOrganizationGuildIds !== merged.joinedGameOrganizationGuildIds ||
          props.pendingGameOrganizationJoinFlowCodes !== merged.pendingGameOrganizationJoinFlowCodes ||
          props.userProfileEmbedUsers !== merged.userProfileEmbedUsers ||
          props.buildOverrides !== merged.buildOverrides ||
          props.activityParticipants !== merged.activityParticipants ||
          props.quests !== merged.quests ||
          props.isFetchingCurrentQuests !== merged.isFetchingCurrentQuests ||
          props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds ||
          props.experimentEmbeds !== merged.experimentEmbeds ||
          props.conjureProjectLinkEmbeds !== merged.conjureProjectLinkEmbeds) &&
        codedLinks.some((item) => {
          ({ type, code } = item);
          if (CodedLink.CodedLinkType.BUILD_OVERRIDE !== type) {
            if (CodedLink.CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
              if (CodedLink.CodedLinkType.EXPERIMENT === type) {
                const experimentFromEmbedURL = ExperimentEmbedUtils.getExperimentFromEmbedURL(code);
                let tmp66 = null != experimentFromEmbedURL;
                if (tmp66) {
                  const legacyExperiments = props.experimentEmbeds.legacyExperiments;
                  let tmp68;
                  if (legacyExperiments != null) {
                    tmp68 = legacyExperiments[experimentFromEmbedURL];
                  }
                  const legacyExperiments2 = merged.experimentEmbeds.legacyExperiments;
                  let tmp70;
                  if (legacyExperiments2 != null) {
                    tmp70 = legacyExperiments2[experimentFromEmbedURL];
                  }
                  let tmp71 = tmp68 !== tmp70;
                  if (!tmp71) {
                    const legacyOverridesInfo = props.experimentEmbeds.legacyOverridesInfo;
                    let tmp72;
                    if (legacyOverridesInfo != null) {
                      tmp72 = legacyOverridesInfo[experimentFromEmbedURL];
                    }
                    const legacyOverridesInfo2 = merged.experimentEmbeds.legacyOverridesInfo;
                    let tmp73;
                    if (legacyOverridesInfo2 != null) {
                      tmp73 = legacyOverridesInfo2[experimentFromEmbedURL];
                    }
                    tmp71 = tmp72 !== tmp73;
                  }
                  if (!tmp71) {
                    const apexExperiments = props.experimentEmbeds.apexExperiments;
                    let tmp74;
                    if (apexExperiments != null) {
                      tmp74 = apexExperiments[experimentFromEmbedURL];
                    }
                    const apexExperiments2 = merged.experimentEmbeds.apexExperiments;
                    let tmp75;
                    if (apexExperiments2 != null) {
                      tmp75 = apexExperiments2[experimentFromEmbedURL];
                    }
                    tmp71 = tmp74 !== tmp75;
                  }
                  if (!tmp71) {
                    const apexOverridesInfo = props.experimentEmbeds.apexOverridesInfo;
                    let tmp76;
                    if (apexOverridesInfo != null) {
                      tmp76 = apexOverridesInfo[experimentFromEmbedURL];
                    }
                    const apexOverridesInfo2 = merged.experimentEmbeds.apexOverridesInfo;
                    let tmp77;
                    if (apexOverridesInfo2 != null) {
                      tmp77 = apexOverridesInfo2[experimentFromEmbedURL];
                    }
                    tmp71 = tmp76 !== tmp77;
                  }
                  tmp66 = tmp71;
                }
                return tmp66;
              } else if (CodedLink.CodedLinkType.INVITE === type) {
                const invites3 = props.invites;
                value = invites3.get(code);
                const invites4 = merged.invites;
                const value9 = invites4.get(code);
                state = undefined;
                if (value != null) {
                  state = value.state;
                }
                let state1;
                if (value9 != null) {
                  state1 = value9.state;
                }
                let tmp61 = state !== state1;
                if (tmp61) {
                  state2 = undefined;
                  if (value9 != null) {
                    state2 = value9.state;
                  }
                  tmp61 = state2 !== constants.RESOLVING;
                }
                if (!tmp61) {
                  tmp61 = props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds;
                }
                return tmp61;
              } else if (CodedLink.CodedLinkType.TEMPLATE === type) {
                const guildTemplates = props.guildTemplates;
                const value10 = guildTemplates.get(code);
                const guildTemplates2 = merged.guildTemplates;
                const value11 = guildTemplates2.get(code);
                let state3;
                if (value10 != null) {
                  state3 = value10.state;
                }
                let state4;
                if (value11 != null) {
                  state4 = value11.state;
                }
                let tmp51 = state3 !== state4;
                if (tmp51) {
                  let state5;
                  if (value11 != null) {
                    state5 = value11.state;
                  }
                  tmp51 = state5 !== GuildTemplateStates.RESOLVING;
                }
                return tmp51;
              } else {
                if (CodedLink.CodedLinkType.EVENT !== type) {
                  if (CodedLink.CodedLinkType.CHANNEL_LINK !== type) {
                    if (CodedLink.CodedLinkType.APP_DIRECTORY_PROFILE === type) {
                      const invalidAppDirectoryEmbedApplicationIds = props.invalidAppDirectoryEmbedApplicationIds;
                      const invalidAppDirectoryEmbedApplicationIds2 = merged.invalidAppDirectoryEmbedApplicationIds;
                      const hasItem = invalidAppDirectoryEmbedApplicationIds.has(code);
                      let tmp43 =
                        props.appDirectoryEmbedApplications[code] !== merged.appDirectoryEmbedApplications[code];
                      if (!tmp43) {
                        tmp43 = hasItem !== invalidAppDirectoryEmbedApplicationIds2.has(code);
                      }
                      if (!tmp43) {
                        tmp43 =
                          props.appDirectoryEmbedApplicationFetchStates[code] !==
                          merged.appDirectoryEmbedApplicationFetchStates[code];
                      }
                      return tmp43;
                    } else if (CodedLink.CodedLinkType.ACTIVITY_BOOKMARK === type) {
                      return (
                        props.activityParticipants !== merged.activityParticipants ||
                        props.invalidApplicationIds !== merged.invalidApplicationIds ||
                        props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds
                      );
                    } else if (CodedLink.CodedLinkType.EMBEDDED_ACTIVITY_INVITE === type) {
                      const invites = props.invites;
                      const value12 = invites.get(code);
                      const invites2 = merged.invites;
                      const value13 = invites2.get(code);
                      let tmp30 =
                        props.activityParticipants !== merged.activityParticipants ||
                        props.invalidApplicationIds !== merged.invalidApplicationIds ||
                        props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds;
                      if (!tmp30) {
                        let state6;
                        if (value12 != null) {
                          state6 = value12.state;
                        }
                        let state7;
                        if (value13 != null) {
                          state7 = value13.state;
                        }
                        let tmp34 = state6 !== state7;
                        if (tmp34) {
                          let state8;
                          if (value13 != null) {
                            state8 = value13.state;
                          }
                          tmp34 = state8 !== constants.RESOLVING;
                        }
                        tmp30 = tmp34;
                      }
                      return tmp30;
                    } else {
                      if (CodedLink.CodedLinkType.GUILD_PRODUCT !== type) {
                        if (CodedLink.CodedLinkType.SERVER_SHOP !== type) {
                          if (CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                            if (CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                              if (CodedLink.CodedLinkType.QUESTS_EMBED === type) {
                                return (
                                  props.quests !== merged.quests ||
                                  props.isFetchingCurrentQuests !== tmp24.isFetchingCurrentQuests
                                );
                              } else {
                                if (CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT !== type) {
                                  if (CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU !== type) {
                                    if (CodedLink.CodedLinkType.APP_OAUTH2_LINK === type) {
                                      return (
                                        props.applicationAssetFetchingIds !== merged.applicationAssetFetchingIds ||
                                        props.invalidApplicationIds !== tmp22.invalidApplicationIds
                                      );
                                    } else {
                                      if (CodedLink.CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                        if (CodedLink.CodedLinkType.GAME_PROFILE !== type) {
                                          if (CodedLink.CodedLinkType.GAME_SERVER_SHARE !== type) {
                                            if (CodedLink.CodedLinkType.USER_WISHLIST !== type) {
                                              if (CodedLink.CodedLinkType.USER_PROFILE === type) {
                                                const userProfileEmbedUsers = props.userProfileEmbedUsers;
                                                const userProfileEmbedUsers2 = merged.userProfileEmbedUsers;
                                                const value14 = userProfileEmbedUsers.get(code);
                                                return value14 !== userProfileEmbedUsers2.get(code);
                                              } else if (CodedLink.CodedLinkType.CONJURE_PROJECT === type) {
                                                return (
                                                  props.conjureProjectLinkEmbeds[code] !==
                                                  merged.conjureProjectLinkEmbeds[code]
                                                );
                                              } else if (CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE === type) {
                                                const gameOrganizationInvites = merged.gameOrganizationInvites;
                                                const value15 = gameOrganizationInvites.get(code);
                                                const gameOrganizationInvites2 = props.gameOrganizationInvites;
                                                let tmp7 = gameOrganizationInvites2.get(code) !== value15;
                                                if (!tmp7) {
                                                  const pendingGameOrganizationJoinFlowCodes =
                                                    props.pendingGameOrganizationJoinFlowCodes;
                                                  const pendingGameOrganizationJoinFlowCodes2 =
                                                    merged.pendingGameOrganizationJoinFlowCodes;
                                                  const hasItem1 = pendingGameOrganizationJoinFlowCodes.has(code);
                                                  let tmp9 =
                                                    hasItem1 !== pendingGameOrganizationJoinFlowCodes2.has(code);
                                                  if (!tmp9) {
                                                    let state9;
                                                    if (value15 != null) {
                                                      state9 = value15.state;
                                                    }
                                                    let tmp13 = state9 === constants.RESOLVED;
                                                    if (tmp13) {
                                                      const joinedGameOrganizationGuildIds =
                                                        props.joinedGameOrganizationGuildIds;
                                                      const joinedGameOrganizationGuildIds2 =
                                                        merged.joinedGameOrganizationGuildIds;
                                                      const hasItem2 = joinedGameOrganizationGuildIds.includes(
                                                        value15.guildId,
                                                      );
                                                      let tmp15 =
                                                        hasItem2 !==
                                                        joinedGameOrganizationGuildIds2.includes(value15.guildId);
                                                      if (!tmp15) {
                                                        const gameOrganizationGames = props.gameOrganizationGames;
                                                        const gameOrganizationGames2 = merged.gameOrganizationGames;
                                                        const value16 = gameOrganizationGames.get(
                                                          value15.application.id,
                                                        );
                                                        tmp15 =
                                                          value16 !==
                                                          gameOrganizationGames2.get(value15.application.id);
                                                      }
                                                      tmp13 = tmp15;
                                                    }
                                                    tmp9 = tmp13;
                                                  }
                                                  tmp7 = tmp9;
                                                }
                                                return tmp7;
                                              } else {
                                                const _Error = Error;
                                                const _HermesInternal = HermesInternal;
                                                throw Error("Unknown coded link type: " + type);
                                              }
                                            }
                                          }
                                        }
                                      }
                                      return false;
                                    }
                                  }
                                }
                                return false;
                              }
                            }
                          }
                        }
                      }
                      return false;
                    }
                  }
                }
                return false;
              }
            }
          }
          let state10;
          if (props.buildOverrides[code] != null) {
            state10 = tmp78.state;
          }
          let state11;
          if (merged.buildOverrides[code] != null) {
            state11 = tmp79.state;
          }
          return state10 !== state11;
        });
    }
    return tmp;
  },
  giftCodesChanged(giftCodes, props, merged) {
    let someResult = 0 !== giftCodes.giftCodes.length;
    if (someResult) {
      giftCodes = giftCodes.giftCodes;
      someResult = giftCodes.some((item) => {
        const resolvedGiftCodes = props.resolvedGiftCodes;
        const resolvedGiftCodes2 = merged.resolvedGiftCodes;
        const hasItem = resolvedGiftCodes.includes(item);
        const resolvingGiftCodes = props.resolvingGiftCodes;
        const hasItem1 = resolvedGiftCodes2.includes(item);
        const resolvingGiftCodes2 = merged.resolvingGiftCodes;
        const hasItem2 = resolvingGiftCodes.includes(item);
        const acceptingGiftCodes = props.acceptingGiftCodes;
        const hasItem3 = resolvingGiftCodes2.includes(item);
        const acceptingGiftCodes2 = merged.acceptingGiftCodes;
        const hasItem4 = acceptingGiftCodes.includes(item);
        return true;
      });
    }
    return someResult;
  },
  mediaPostPreviewEmbedsChanged(embeds, props, merged) {
    embeds = embeds.embeds;
    const found = embeds.filter((type) => type.type === constants.POST_PREVIEW);
    return (
      0 !== found.length &&
      found.some((url) => {
        const mediaPostEmbedChannelId = MediaPostEmbedUtils.getMediaPostEmbedChannelId(url.url);
        let tmp2 = null != mediaPostEmbedChannelId;
        if (tmp2) {
          tmp2 =
            props.mediaPostPreviewEmbeds[mediaPostEmbedChannelId] !==
            merged.mediaPostPreviewEmbeds[mediaPostEmbedChannelId];
        }
        return tmp2;
      })
    );
  },
};
