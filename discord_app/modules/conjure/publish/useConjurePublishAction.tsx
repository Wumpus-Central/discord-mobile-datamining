// discord_app/modules/conjure/publish/useConjurePublishAction.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import ApplicationActionCreators from "../../applications/ApplicationActionCreators.tsx";
import ConjureUtils from "../shared/ConjureUtils.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import UserActionCreators from "../../../actions/UserActionCreators.tsx";
import ConjurePublishTypes from "ConjurePublishTypes.tsx";
import conjurePublishAction2 from "conjurePublishAction.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureLastIntegrationStatusStore from "../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore_mod from "../projects/ConjureProjectStore.tsx";
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function approvalPending(projectId) {
  if (null == ConjurePublishStatusStore.getPublishApprovalUrl(projectId)) {
    return false;
  } else {
    const publishProgress = ConjurePublishStatusStore.getPublishProgress(projectId);
    let stage;
    if (publishProgress != null) {
      stage = publishProgress.stage;
    }
    let tmp3 = null == stage;
    if (!tmp3) {
      tmp3 = "preparing" === stage;
    }
    if (!tmp3) {
      tmp3 = "approval" === stage;
    }
    return tmp3;
  }
}
function readPublishSubject(arg0, arg1) {
  if (flag === undefined) {
    flag = false;
  }
  const project = ConjureProjectStore.getProject(arg0);
  if (null == project) {
    return null;
  } else {
    let tmp2 = null;
    if ("guild" === project.install_scope) {
      let guild_id = project.guild_id;
      if (guild_id == null) {
        guild_id = arg1;
      }
      tmp2 = guild_id;
    }
    let findConjureChannelIdResult = null;
    if (null != tmp2) {
      findConjureChannelIdResult = ConjureUtils.findConjureChannelId(tmp2, project.application_id);
    }
    let guild = null;
    if (null != tmp2) {
      guild = GuildStore.getGuild(tmp2);
    }
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(arg0);
    let tmp9 = publishStatus;
    if (flag) {
      let publishStatus1 = publishStatus;
      if (publishStatus == null) {
        publishStatus1 = ConjureLastPublishStatusStore.getPublishStatus(arg0);
      }
      tmp9 = publishStatus1;
    }
    const integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
    let tmp13 = integrationStatus;
    if (flag) {
      let integrationStatus1 = integrationStatus;
      if (integrationStatus == null) {
        integrationStatus1 = ConjureLastIntegrationStatusStore.getIntegrationStatus(arg0);
      }
      tmp13 = integrationStatus1;
    }
    const obj4 = { project, guildId: tmp2, appChannelId: findConjureChannelIdResult, input: null };
    const obj5 = {
      installScope: project.install_scope,
      status: tmp9,
      integrationStatus: tmp13,
      guildName: null,
      appChannelName: null,
      appChannelPending: null,
      canManageGuild: null,
      allowableBotPermissions: null,
      canManageChannels: null,
      usesAppChannels: null,
      botInGuild: null,
      liveNameOutdated: null,
      ownerInstallMissing: null,
    };
    let name;
    if (guild != null) {
      name = guild.name;
    }
    if (name == null) {
      name = null;
    }
    obj5.guildName = name;
    let tmp17 = null;
    if (null != findConjureChannelIdResult) {
      const channel = ChannelStore.getChannel(findConjureChannelIdResult);
      let name1;
      if (channel != null) {
        name1 = channel.name;
      }
      if (name1 == null) {
        name1 = null;
      }
      tmp17 = name1;
    }
    obj5.appChannelName = tmp17;
    obj5.appChannelPending = ConjurePublishStatusStore.isAppChannelPending(arg0);
    let canResult = null;
    if (null != guild) {
      canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
    }
    obj5.canManageGuild = canResult;
    obj5.allowableBotPermissions = conjureAppInServer.conjureAllowableBotPermissions(project, guild, tmp13);
    let canResult1 = null;
    if (null != guild) {
      canResult1 = PermissionStore.can(Permissions.MANAGE_CHANNELS, guild);
    }
    obj5.canManageChannels = canResult1;
    obj5.usesAppChannels = ConjureProjectTypes.projectUsesAppChannels(project);
    const tmp24Result = ConjureProjectTypes;
    obj5.botInGuild = conjureAppInServer.readConjureBotInGuild(project, tmp2);
    const tmp24Result3 = conjureAppInServer;
    let flag2 = false;
    if (tmp24Result4.usesPreviewApp(project)) {
      const application = ApplicationStore.getApplication(project.application_id);
      let name2;
      if (application != null) {
        name2 = application.name;
      }
      flag2 = null != name2 && name2 !== project.name;
      const tmp32 = null != name2 && name2 !== project.name;
    }
    obj5.liveNameOutdated = flag2;
    let tmp33 = "user" === project.install_scope;
    if (tmp33) {
      tmp33 = gesture(project);
    }
    if (tmp33) {
      let prop;
      if (tmp13 != null) {
        prop = tmp13.owner_authorization_revoked;
      }
      tmp33 = true === prop;
    }
    obj5.ownerInstallMissing = tmp33;
    obj4.input = obj5;
    return obj4;
  }
}
function requestConjureInstallConsent() {
  const self = this;
  const apply = closure_23.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_23 = async function _requestConjureInstallConsent(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
          closure_4 = tmp3;
          closure_3 = tmp8;
          closure_131_0 = closure_0;
          closure_131_1 = undefined;
          closure_131_2 = undefined;
          closure_131_3 = undefined;
          closure_131_4 = undefined;
          closure_131_6 = undefined;
          closure_131_7 = undefined;
          closure_131_8 = undefined;
          closure_131_5 = function fail(arg0) {
            closure_1_4.push(arg0);
          };
          project = project.getProject(closure_0);
          closure_131_1 = project;
          let prop;
          if (project != null) {
            prop = project.preview_application_id;
          }
          closure_131_2 = prop;
          if (null != project) {
            if (null != prop) {
              const result = require("ConjureInstallTarget").conjureInstallGuildId(project, closure_1);
              closure_131_3 = result;
              c5 = 1;
              const obj16 = require("ConjureInstallTarget");
              c6 = 3;
              c7 = 1;
              const obj5 = {
                value: require("ConjureInstallTarget").claimConjureInstallGuild(project, result),
                done: false,
              };
              return obj5;
            }
          }
          c7 = 3;
          return { value: "failed", done: true };
        }
      } else if (1 === tmp8) {
        c5 = 0;
        c7 = 3;
        return { value: "failed", done: true };
      } else if (2 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_131_7 = function close() {};
          const promise = new Promise((arg0) => {
            closure_7 = arg0;
          });
          closure_131_8 = promise;
          c5 = 2;
          const obj7 = { applicationId: closure_131_2, application: null, guildId: null, onClose: null };
          let application = closure_132_5.getApplication(closure_131_2);
          if (application == null) {
            application = null;
          }
          obj7.application = application;
          obj7.guildId = closure_131_3;
          obj7.onClose = closure_131_7;
          c6 = 6;
          c7 = 1;
          const obj9 = { value: closure_132_1(closure_132_2[19]).openConjureAppInstallModal(obj7), done: false };
          return obj9;
        }
      } else if (3 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c5 = 0;
          closure_131_4 = [];
          const application1 = closure_132_0(closure_132_2[18]).fetchApplication(closure_131_2);
          c6 = 2;
          c7 = 1;
          const obj12 = { value: application1.catch(closure_131_5), done: false };
          return obj12;
        }
      } else if (4 === tmp8) {
        c5 = 0;
        c7 = 3;
        return { value: "failed", done: true };
      } else if (5 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj13 = { value, done: true };
          return obj13;
        } else {
          const project1 = closure_132_0(closure_132_2[20]).getProject(closure_131_0);
          c6 = 8;
          c7 = 1;
          const obj14 = { value: project1.catch(closure_131_5), done: false };
          return obj14;
        }
      } else if (6 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj15 = { value, done: true };
          return obj15;
        } else {
          c6 = 7;
          c7 = 1;
          const obj18 = { value: closure_131_8, done: false };
          return obj18;
        }
      } else if (7 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj19 = { value, done: true };
          return obj19;
        } else {
          closure_131_6 = value;
          c5 = 0;
          const result1 = closure_132_0(closure_132_2[17]).repairConjureGuildHints(closure_131_1, closure_131_3);
          c6 = 5;
          c7 = 1;
          const obj20 = { value: result1.catch(closure_131_5), done: false };
          return obj20;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj22 = { value, done: true };
        return obj22;
      } else {
        let str = "cancelled";
        if (closure_131_6) {
          let str2 = "approved";
          if (closure_131_4.length > 0) {
            str2 = "failed";
          }
          str = str2;
        }
        c7 = 3;
        const obj = { value: str, done: true };
        return obj;
      }
    } catch (tmp42) {
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp42;
      } else if (tmp === tmp43) {
        c6 = tmp;
      } else {
        c6 = tmp5;
      }
    }
  }
};
let closure_24 = async function _startPublish(arg0, arg1, arg2, arg3) {
  let project = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  closure_3 = arg3;
  c8 = 0;
  c9 = 0;
  c7 = 0;
  return (async (arg0, value, arg2, arg3) => {
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            closure_5 = tmp4;
            closure_4 = tmp8;
            closure_132_0 = project;
            closure_132_1 = closure_1;
            closure_132_2 = closure_3;
            closure_132_3 = undefined;
            closure_132_4 = undefined;
            closure_132_5 = undefined;
            closure_132_6 = undefined;
            closure_132_7 = undefined;
            closure_132_8 = undefined;
            let destinationId;
            closure_132_10 = undefined;
            closure_132_11 = undefined;
            project = project.project;
            closure_132_4 = project;
            ({ platform: closure_132_5, guildId: closure_132_6 } = dependencyMap);
            const id = project.id;
            closure_132_7 = id;
            setPreparingPublish(id, true);
            c7 = 2;
            c8 = 3;
            c9 = 1;
            let obj4 = { value: require("conjurePublishConnection").requestPublishOptions(id), done: false };
            return obj4;
          }
        } else if (1 === tmp8) {
          c7 = 0;
          closure_133_29(closure_132_7, false);
          throw closure_6;
        } else if (2 === tmp8) {
          c7 = 1;
          closure_132_12 = closure_6;
          let result = closure_133_0(closure_133_2[22]).showConjurePublishFailure(closure_132_5, closure_132_12);
          c7 = 0;
          closure_133_29(closure_132_7, false);
          c9 = 3;
          const obj6 = { value: undefined, done: true };
          return obj6;
        } else {
          if (3 === tmp8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              closure_133_29(closure_132_7, false);
              c9 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_132_8 = value;
              if (1 === closure_132_8.destinations.length) {
                const obj9 = { destinationId: closure_132_8.selected_destination_id };
                let tmp9 = obj9;
              } else {
                c8 = 4;
                c9 = 1;
                const obj10 = { value: closure_132_5.promptPublishDestination(closure_132_8), done: false };
                return obj10;
              }
            }
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else {
            tmp9 = value;
            if (arg0 === 2) {
              c7 = 0;
              closure_133_29(closure_132_7, false);
              c9 = 3;
              let obj = { value, done: true };
              return obj;
            }
          }
          closure_132_3 = tmp9;
          c7 = 0;
          closure_133_29(closure_132_7, false);
          if (null == closure_132_3) {
            c9 = 3;
          } else {
            destinationId = closure_132_3.destinationId;
            if (null == closure_132_3.externalAppName) {
              let tmp27 = closure_132_2;
            } else {
              const obj11 = {};
              const merged = Object.assign(closure_132_2);
              obj11.externalAppName = closure_132_3.externalAppName;
              tmp27 = obj11;
            }
            closure_132_10 = tmp27;
            if (!closure_133_17.isProjectPublishing(closure_132_7)) {
              const publishStatus = closure_133_17.getPublishStatus(closure_132_7);
              let publishing;
              if (publishStatus != null) {
                publishing = publishStatus.publishing;
              }
              if (true !== publishing) {
                let tmp42 = null != closure_132_0.guildId;
                if (tmp42) {
                  const status = closure_132_0.input.status;
                  let surface;
                  if (status != null) {
                    surface = status.surface;
                  }
                  tmp42 = "activity" === surface;
                }
                if (tmp42) {
                  tmp42 = null == closure_132_0.appChannelId;
                }
                if (tmp42) {
                  tmp42 = !closure_132_1.isUpdate;
                }
                closure_132_11 = tmp42;
                if (closure_132_11) {
                  closure_133_25(closure_132_7, true);
                }
                const obj5 = closure_133_0(closure_133_2[21]);
                const obj12 = { adds: closure_132_1.adds };
                const publishProjectResult = obj5.publishProject(closure_132_7, destinationId, closure_132_10, obj12);
                obj5
                  .publishProject(closure_132_7, destinationId, closure_132_10, obj12)
                  .then((ok) => {
                    if (true === ok.ok) {
                      return ok;
                    } else {
                      if (ok.code === closure_0(11090).PREVIEW_BOT_NOT_INSTALLED_CODE) {
                        project = closure_0(7989).getProject(projectId);
                        project.catch(() => {});
                        const tmp8Result = closure_0(7989);
                      }
                      const conjurePublishWorkerError = new closure_0(11060).ConjurePublishWorkerError(
                        closure_1(11090)(ok),
                      );
                      throw conjurePublishWorkerError;
                    }
                  })
                  .then(
                    (result) => {
                      const channel_skipped = result;
                      const intl = project(1114).intl;
                      const tmp4 = closure_1_1(4499);
                      closure_5.showConfirmation(intl.string(closure_1.adds ? tmp4.HskzlW : tmp4.S6Px3n));
                      const conjurePublishEval = project(11091).requestConjurePublishEval(projectId);
                      if (null != channel_skipped.guildId) {
                        const tmp2Result4 = project(8051);
                        const profile = tmp2Result4.fetchProfile(project(8040).conjureProductionBotUserId(closure_4), {
                          withMutualGuilds: true,
                        });
                        profile.catch(() => {});
                        const tmp2Result5 = project(8040);
                      }
                      const tmp2Result = project(11091);
                      result = project(11066).refreshPublishedProject(projectId, { isPreview: false });
                      const tmp2Result6 = project(11066);
                      const catchPromise1 = result.catch(() => {});
                      const nextPromise = result
                        .catch(() => {})
                        .then(() => {
                          let tmp;
                          if (closure_2_11) {
                            if (true !== channel_skipped.channel_skipped) {
                              tmp = closure_3_26(projectId, closure_2_6);
                            }
                          }
                          return tmp;
                        });
                      result
                        .catch(() => {})
                        .then(() => {
                          let tmp;
                          if (closure_2_11) {
                            if (true !== channel_skipped.channel_skipped) {
                              tmp = closure_3_26(projectId, closure_2_6);
                            }
                          }
                          return tmp;
                        })
                        .finally(() => {
                          closure_2_1(572).dispatch({
                            type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                            projectId,
                            pending: false,
                          });
                        })
                        .catch(() => {});
                      const cleanupPromise = result
                        .catch(() => {})
                        .then(() => {
                          let tmp;
                          if (closure_2_11) {
                            if (true !== channel_skipped.channel_skipped) {
                              tmp = closure_3_26(projectId, closure_2_6);
                            }
                          }
                          return tmp;
                        })
                        .finally(() => {
                          closure_2_1(572).dispatch({
                            type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                            projectId,
                            pending: false,
                          });
                        });
                    },
                    (message) => {
                      closure_1(572).dispatch({
                        type: "CONJURE_PROJECT_APP_CHANNEL_PENDING",
                        projectId,
                        pending: false,
                      });
                      if (message instanceof Error) {
                        message = message.message;
                      } else {
                        const intl = closure_0(1114).intl;
                        message = intl.string(closure_1(4499).gMWZeG);
                      }
                      const obj = closure_1(572);
                      const obj2 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: false };
                      closure_1(572).dispatch({ type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId, message });
                      const tmp2Result = closure_1(572);
                      const result = closure_0(11060).showConjurePublishFailure(closure_1_5, message);
                      const obj4 = closure_0(11060);
                    },
                  );
                let nextPromise = obj5
                  .publishProject(closure_132_7, destinationId, closure_132_10, obj12)
                  .then((ok) => {
                    if (true === ok.ok) {
                      return ok;
                    } else {
                      if (ok.code === closure_0(11090).PREVIEW_BOT_NOT_INSTALLED_CODE) {
                        project = closure_0(7989).getProject(projectId);
                        project.catch(() => {});
                        const tmp8Result = closure_0(7989);
                      }
                      const conjurePublishWorkerError = new closure_0(11060).ConjurePublishWorkerError(
                        closure_1(11090)(ok),
                      );
                      throw conjurePublishWorkerError;
                    }
                  });
              }
            }
          }
          let intl = closure_133_0(closure_133_2[23]).intl;
          closure_132_5.showError(intl.string(closure_133_1(closure_133_2[24])["TD/ze/"]));
        }
      } catch (tmp98) {
        closure_6 = tmp98;
        if (tmp5 === c7) {
          c9 = tmp3;
          throw tmp98;
        } else if (tmp2 === tmp100) {
          c8 = tmp2;
        } else {
          c8 = tmp;
        }
      }
    }
  })();
};
function setAppChannelPending(projectId, arg1) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId, pending: true });
}
function waitForAppChannel() {
  const self = this;
  const apply = closure_27.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_27 = async function _waitForAppChannel(arg0) {
  if (c7 === 2) {
    c7 = 3;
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
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_5 = tmp3;
          closure_4 = tmp2;
          closure_132_0 = closure_0;
          closure_132_1 = closure_1;
          let appChannelId;
          closure_132_2 = undefined;
          closure_132_3 = undefined;
          const _Date3 = Date;
          const sum = Date.now() + 5000;
          closure_132_2 = sum;
          const tmp41 = readPublishSubject(closure_0, closure_1);
          if (tmp41 != null) {
            appChannelId = tmp41.appChannelId;
          }
          c2 = appChannelId;
          if (appChannelId == null) {
            c2 = null;
          }
          closure_132_3 = c2;
          if (null == closure_132_3) {
            const _Date = Date;
            if (Date.now() < sum) {
              const promise = new Promise((arg0) => setTimeout(arg0, 250));
              c6 = 1;
              c7 = 1;
              const obj4 = { value: promise, done: false };
              return obj4;
            }
          }
          c7 = 3;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 !== 2) {
        const tmp12 = closure_133_21(closure_132_0, closure_132_1);
        let appChannelId1;
        if (tmp12 != null) {
          appChannelId1 = tmp12.appChannelId;
        }
        c3 = appChannelId1;
        if (appChannelId1 == null) {
          c3 = null;
        }
        closure_132_3 = c3;
        if (null == closure_132_3) {
          const _Date2 = Date;
        }
      }
      c7 = 3;
      const obj = { value, done: true };
      return obj;
    } catch (tmp28) {
      c7 = tmp;
      throw tmp28;
    }
  }
};
function setPreparingPublish(id, arg1) {
  set = new Set(state.getState());
  if (arg1) {
    set.add(id);
  } else {
    set.delete(id);
  }
  state.setState(set, true);
}
function runConjurePublishAction() {
  const self = this;
  const apply = closure_31.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_31 = async function _runConjurePublishAction(arg0) {
  if (c11 === 2) {
    c11 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
      c11 = 2;
      if (0 === c10) {
        if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c11 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_7 = tmp4;
          closure_6 = tmp8;
          closure_134_3 = undefined;
          closure_134_0 = closure_0;
          closure_134_1 = closure_1;
          closure_134_2 = closure_2;
          let obj4 = closure_3;
          if (closure_3 === undefined) {
            obj4 = {};
          }
          closure_134_3 = obj4;
          let guildId;
          let platform;
          closure_134_6 = undefined;
          closure_134_7 = undefined;
          closure_134_8 = undefined;
          closure_134_9 = undefined;
          c10 = 1;
          c11 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else {
        if (1 === tmp8) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c11 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            guildId = closure_134_2.guildId;
            platform = closure_134_2.platform;
            if (true !== closure_134_2.busy) {
              state = closure_135_28.getState();
              if (!state.has(closure_134_0)) {
                closure_134_6 = closure_135_21(closure_134_0, guildId);
                let publishState;
                if (closure_134_6 != null) {
                  const status = closure_134_6.input.status;
                  if (status != null) {
                    publishState = status.publishState;
                  }
                }
                closure_134_7 = publishState;
                let safetyHold;
                if (closure_134_6 != null) {
                  const status2 = closure_134_6.input.status;
                  if (status2 != null) {
                    safetyHold = status2.safetyHold;
                  }
                }
                if (true === safetyHold) {
                  if (null != closure_134_7) {
                    if ("nothing_built" !== closure_134_7) {
                      platform.showSafetyHold(closure_134_0);
                    }
                  }
                }
                let ownerInstallMissing;
                if (closure_134_6 != null) {
                  ownerInstallMissing = closure_134_6.input.ownerInstallMissing;
                }
                if (true === ownerInstallMissing) {
                  closure_135_29(closure_134_0, true);
                  c9 = 2;
                  c10 = 4;
                  c11 = 1;
                  const obj7 = {
                    value: closure_135_0(closure_135_2[20]).installConjureProjectForCollaborator(closure_134_0),
                    done: false,
                  };
                  return obj7;
                }
              }
            }
            c11 = 3;
            c11 = 3;
            const obj8 = { value, done: true };
            return obj8;
          }
        } else if (2 === tmp8) {
          c9 = 0;
          closure_135_29(closure_134_0, false);
          throw closure_8;
        } else if (3 === tmp8) {
          c9 = 1;
          const intl = closure_135_0(closure_135_2[23]).intl;
          platform.showError(intl.string(closure_135_1(closure_135_2[24]).gMWZeG));
          c9 = 0;
          closure_135_29(closure_134_0, false);
          c11 = 3;
          const obj9 = { value: undefined, done: true };
          return obj9;
        } else if (4 === tmp8) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 0;
            closure_135_29(closure_134_0, false);
            c11 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            c9 = 0;
            closure_135_29(closure_134_0, false);
          }
        } else if (5 === tmp8) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 !== 2) {
            const publishApprovalCopy = closure_135_17.getPublishApprovalCopy(closure_134_0);
            c4 = publishApprovalCopy;
            if (publishApprovalCopy == null) {
              c4 = undefined;
            }
            const result = value.promptPublishApproval(closure_134_8, c4);
          }
        } else if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c11 = 3;
          const obj = { value, done: true };
          return obj;
        }
        if (null != closure_134_6) {
          if (null != closure_134_7) {
            let publishApprovalUrl = null;
            if (closure_135_20(closure_134_0)) {
              publishApprovalUrl = closure_135_17.getPublishApprovalUrl(closure_134_0);
            }
            closure_134_8 = publishApprovalUrl;
            if (null != closure_134_8) {
              if (closure_135_14(closure_134_6.project)) {
                c10 = 5;
                c11 = 1;
                const obj12 = {
                  value: closure_135_0(closure_135_2[32])(closure_135_2[31], closure_135_2.paths),
                  done: false,
                };
                return obj12;
              }
            }
            if ("nothing_built" !== closure_134_7) {
              if (!closure_135_17.isProjectPublishing(closure_134_0)) {
                const status3 = closure_134_6.input.status;
                let publishing;
                if (status3 != null) {
                  publishing = status3.publishing;
                }
                if (true !== publishing) {
                  closure_134_9 = closure_135_0(closure_135_2[33]).resolveConjurePublishAction(closure_134_6.input);
                  const obj17 = closure_135_0(closure_135_2[33]);
                  const obj13 = {
                    entryPoint: closure_134_1,
                    publishState: closure_134_7,
                    surface: null,
                    installScope: null,
                  };
                  const status4 = closure_134_6.input.status;
                  let surface;
                  if (status4 != null) {
                    surface = status4.surface;
                  }
                  if (surface == null) {
                    surface = null;
                  }
                  obj13.surface = surface;
                  obj13.installScope = closure_134_6.project.install_scope;
                  const result1 = closure_135_0(closure_135_2[34]).trackConjurePublishActionClicked(
                    closure_134_0,
                    obj13,
                  );
                  if (null == closure_134_9.disabledReason) {
                    closure_135_0(closure_135_2[21]).preparePublish(closure_134_0);
                    if (null == closure_134_9.confirmReason) {
                      c10 = 6;
                      c11 = 1;
                      const obj14 = {
                        value: closure_135_32(closure_134_0, closure_134_9, closure_134_2, closure_134_3),
                        done: false,
                      };
                      return obj14;
                    } else {
                      const obj15 = { body: closure_134_9.confirmReason };
                      platform.showPublishBlocked(
                        closure_135_0(closure_135_2[35]).ConjurePublishBlockedReason.MISSING_MANAGE_CHANNELS,
                        obj15,
                        () => {
                          closure_2_32(closure_1_0, closure_1_9, closure_1_2, closure_1_3).catch(() => {});
                        },
                      );
                    }
                    const obj6 = closure_135_0(closure_135_2[21]);
                  } else {
                    const obj16 = { body: closure_134_9.disabledReason };
                    platform.showPublishBlocked(
                      closure_135_0(closure_135_2[35]).ConjurePublishBlockedReason.MISSING_MANAGE_SERVER,
                      obj16,
                    );
                  }
                  const obj18 = closure_135_0(closure_135_2[34]);
                }
              }
            }
          }
        }
      }
    } catch (tmp134) {
      closure_8 = tmp134;
      if (tmp5 === c9) {
        c11 = tmp3;
        throw tmp134;
      } else if (tmp2 === tmp136) {
        c10 = tmp;
      } else {
        c10 = tmp3;
      }
    }
  }
};
function continuePublish() {
  const self = this;
  const apply = closure_33.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_33 = async function _continuePublish(arg0, arg1, arg2, arg3) {
  closure_0 = arg0;
  let intent = arg1;
  closure_2 = arg2;
  closure_3 = arg3;
  c9 = 0;
  c10 = 0;
  c8 = 0;
  return (async (arg0, value, arg2, arg3) => {
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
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
        c10 = 2;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_6 = tmp4;
            closure_5 = tmp8;
            closure_133_0 = closure_0;
            closure_133_1 = intent;
            closure_133_2 = closure_2;
            closure_133_3 = closure_3;
            closure_133_4 = undefined;
            closure_133_5 = undefined;
            closure_133_6 = undefined;
            closure_133_7 = undefined;
            ({ guildId: closure_133_4, platform } = closure_2);
            closure_133_5 = platform;
            if (!projectPublishing.isProjectPublishing(closure_0)) {
              if ("consent_then_publish" === intent.intent) {
                const requestConsent = platform.requestConsent;
                f146013 = requestConsent;
                if (requestConsent == null) {
                  f146013 = (arg0) => closure_2_22(arg0, closure_1_4);
                }
                setPreparingPublish(closure_0, true);
                c8 = 2;
                c9 = 3;
                c10 = 1;
                const obj4 = { value: f146013(closure_0), done: false };
                return obj4;
              } else {
                closure_133_7 = closure_134_21(closure_133_0, closure_133_4);
                if (null != closure_133_7) {
                  c9 = 4;
                  c10 = 1;
                  const obj5 = {
                    value: (function startPublish() {
                      const self = this;
                      const apply = closure_1_24.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(closure_133_7, closure_133_1, closure_133_2, closure_133_3),
                    done: false,
                  };
                  return obj5;
                }
              }
            }
          }
        } else if (1 === tmp8) {
          c8 = 0;
          closure_134_29(closure_133_0, false);
          throw closure_7;
        } else if (2 === tmp8) {
          c8 = 1;
          closure_133_6 = "failed";
          c8 = 0;
          closure_134_29(closure_133_0, false);
          if ("failed" === closure_133_6) {
            const intl = closure_134_0(closure_134_2[23]).intl;
            closure_133_5.showError(intl.string(closure_134_1(closure_134_2[24]).gMWZeG));
            c10 = 3;
            const obj6 = { value: undefined, done: true };
            return obj6;
          } else {
            c10 = 3;
            return { value: "JSON", done: null };
          }
        } else if (3 === tmp8) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            closure_134_29(closure_133_0, false);
            c10 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_133_6 = value;
            c8 = 1;
          }
        } else if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c10 = 3;
        return { value: "JSON", done: null };
      } catch (tmp49) {
        closure_7 = tmp49;
        if (tmp5 === c8) {
          c10 = tmp3;
          throw tmp49;
        } else if (tmp2 === tmp51) {
          c9 = tmp2;
        } else {
          c9 = tmp;
        }
      }
    }
  })();
};
let ConjureProjectStore = fn(5552);
({ canPublishProject: map1, isProjectOwner: closure_14 } = ConjureProjectStore);
let ConjureProjectStore = ConjureProjectStore_mod;
const Permissions = fn(1071).Permissions;
let context = noop.createContext(null);
const module_560 = fn(560);
let state = module_560.create(() => new Set());
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishAction.tsx");

export default function useConjurePublishAction(arg0, arg1) {
  _require = arg0;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  context = undefined;
  let guildId1;
  project = undefined;
  let guildId;
  let installScope;
  let liveStatus;
  let cachedStatus;
  let integrationStatus;
  let guildName;
  let appChannelName;
  let appChannelPending;
  let canManageGuild;
  let allowableBotPermissions;
  let canManageChannels;
  let usesAppChannels;
  let botInGuild;
  let liveNameOutdated;
  let ownerInstallMissing;
  let memo;
  let publishState;
  closure_22 = undefined;
  application_id = undefined;
  c24 = undefined;
  if (arg1 == null) {
    context = project.useContext(ownerInstallMissing);
  }
  guildId1 = undefined;
  if (context != null) {
    guildId1 = context.guildId;
  }
  if (guildId1 == null) {
    guildId1 = null;
  }
  let tmp20Result = context;
  items = [
    canManageChannels,
    appChannelPending,
    botInGuild,
    usesAppChannels,
    guildName,
    cachedStatus,
    liveStatus,
    appChannelName,
    integrationStatus,
    installScope,
    guildId,
  ];
  const items1 = [arg0, guildId1, flag];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      let tmp2 = null;
      if (null != closure_0) {
        tmp2 = null;
        if (null != guildId1) {
          tmp2 = readPublishSubject(closure_0, tmp3, flag);
        }
      }
      let tmp6 = null != tmp2;
      if (tmp6) {
        tmp6 = state(tmp2.project);
      }
      const obj = {
        viewerCanPublish: tmp6,
        project: null,
        guildId: null,
        appChannelId: null,
        publishing: null,
        publishAdds: null,
        failure: null,
        approvalUrl: null,
        installScope: null,
        liveStatus: null,
        cachedStatus: null,
        integrationStatus: null,
        guildName: null,
        appChannelName: null,
        appChannelPending: null,
        canManageGuild: null,
        allowableBotPermissions: null,
        canManageChannels: null,
        usesAppChannels: null,
        botInGuild: null,
        liveNameOutdated: null,
        ownerInstallMissing: null,
      };
      project = undefined;
      if (tmp2 != null) {
        project = tmp2.project;
      }
      if (project == null) {
        project = null;
      }
      obj.project = project;
      guildId = undefined;
      if (tmp2 != null) {
        guildId = tmp2.guildId;
      }
      if (guildId == null) {
        guildId = null;
      }
      obj.guildId = guildId;
      let appChannelId;
      if (tmp2 != null) {
        appChannelId = tmp2.appChannelId;
      }
      if (appChannelId == null) {
        appChannelId = null;
      }
      obj.appChannelId = appChannelId;
      let tmp11 = null != closure_0;
      if (tmp11) {
        flag = false;
        if (null != ConjurePublishStatusStore.getPublishApprovalUrl(closure_0)) {
          const publishProgress = ConjurePublishStatusStore.getPublishProgress(closure_0);
          let stage;
          if (publishProgress != null) {
            stage = publishProgress.stage;
          }
          let tmp14 = null == stage;
          if (!tmp14) {
            tmp14 = "preparing" === stage;
          }
          if (!tmp14) {
            tmp14 = "approval" === stage;
          }
          flag = tmp14;
        }
        let tmp15 = !flag;
        if (!flag) {
          let isProjectPublishingResult = ConjurePublishStatusStore.isProjectPublishing(closure_0);
          if (!isProjectPublishingResult) {
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(closure_0);
            let publishing;
            if (publishStatus != null) {
              publishing = publishStatus.publishing;
            }
            isProjectPublishingResult = true === publishing;
          }
          tmp15 = isProjectPublishingResult;
        }
        tmp11 = tmp15;
      }
      obj.publishing = tmp11;
      let publishAdds = null;
      if (null != closure_0) {
        publishAdds = ConjurePublishStatusStore.getPublishAdds(closure_0);
      }
      obj.publishAdds = publishAdds;
      let publishFailure = null;
      if (null != closure_0) {
        publishFailure = ConjurePublishStatusStore.getPublishFailure(closure_0);
      }
      obj.failure = publishFailure;
      let publishApprovalUrl = null;
      if (null != closure_0) {
        let flag3 = false;
        if (null != ConjurePublishStatusStore.getPublishApprovalUrl(closure_0)) {
          const publishProgress1 = ConjurePublishStatusStore.getPublishProgress(closure_0);
          let stage1;
          if (publishProgress1 != null) {
            stage1 = publishProgress1.stage;
          }
          let tmp26 = null == stage1;
          if (!tmp26) {
            tmp26 = "preparing" === stage1;
          }
          if (!tmp26) {
            tmp26 = "approval" === stage1;
          }
          flag3 = tmp26;
        }
        publishApprovalUrl = null;
        if (flag3) {
          publishApprovalUrl = ConjurePublishStatusStore.getPublishApprovalUrl(closure_0);
        }
      }
      obj.approvalUrl = publishApprovalUrl;
      installScope = undefined;
      if (tmp2 != null) {
        installScope = tmp2.input.installScope;
      }
      if (installScope == null) {
        installScope = null;
      }
      obj.installScope = installScope;
      let publishStatus1 = null;
      if (null != closure_0) {
        publishStatus1 = ConjurePublishStatusStore.getPublishStatus(closure_0);
      }
      obj.liveStatus = publishStatus1;
      let publishStatus2 = null;
      if (flag) {
        publishStatus2 = null;
        if (null != closure_0) {
          publishStatus2 = ConjureLastPublishStatusStore.getPublishStatus(closure_0);
        }
      }
      obj.cachedStatus = publishStatus2;
      integrationStatus = undefined;
      if (tmp2 != null) {
        integrationStatus = tmp2.input.integrationStatus;
      }
      if (integrationStatus == null) {
        integrationStatus = null;
      }
      obj.integrationStatus = integrationStatus;
      guildName = undefined;
      if (tmp2 != null) {
        guildName = tmp2.input.guildName;
      }
      if (guildName == null) {
        guildName = null;
      }
      obj.guildName = guildName;
      appChannelName = undefined;
      if (tmp2 != null) {
        appChannelName = tmp2.input.appChannelName;
      }
      if (appChannelName == null) {
        appChannelName = null;
      }
      obj.appChannelName = appChannelName;
      let flag4;
      if (tmp2 != null) {
        flag4 = tmp2.input.appChannelPending;
      }
      if (flag4 == null) {
        flag4 = false;
      }
      obj.appChannelPending = flag4;
      canManageGuild = undefined;
      if (tmp2 != null) {
        canManageGuild = tmp2.input.canManageGuild;
      }
      if (canManageGuild == null) {
        canManageGuild = null;
      }
      obj.canManageGuild = canManageGuild;
      let prop;
      if (tmp2 != null) {
        prop = tmp2.input.allowableBotPermissions;
      }
      if (prop == null) {
        prop = null;
      }
      obj.allowableBotPermissions = prop;
      canManageChannels = undefined;
      if (tmp2 != null) {
        canManageChannels = tmp2.input.canManageChannels;
      }
      if (canManageChannels == null) {
        canManageChannels = null;
      }
      obj.canManageChannels = canManageChannels;
      let flag5;
      if (tmp2 != null) {
        flag5 = tmp2.input.usesAppChannels;
      }
      if (flag5 == null) {
        flag5 = false;
      }
      obj.usesAppChannels = flag5;
      botInGuild = undefined;
      if (tmp2 != null) {
        botInGuild = tmp2.input.botInGuild;
      }
      if (botInGuild == null) {
        botInGuild = null;
      }
      obj.botInGuild = botInGuild;
      let flag6;
      if (tmp2 != null) {
        flag6 = tmp2.input.liveNameOutdated;
      }
      if (flag6 == null) {
        flag6 = false;
      }
      obj.liveNameOutdated = flag6;
      let flag7;
      if (tmp2 != null) {
        flag7 = tmp2.input.ownerInstallMissing;
      }
      if (flag7 == null) {
        flag7 = false;
      }
      obj.ownerInstallMissing = flag7;
      return obj;
    },
    items1,
  );
  ({ publishing, publishAdds, approvalUrl, project } = stateFromStoresObject);
  guildId = stateFromStoresObject.guildId;
  installScope = stateFromStoresObject.installScope;
  liveStatus = stateFromStoresObject.liveStatus;
  cachedStatus = stateFromStoresObject.cachedStatus;
  integrationStatus = stateFromStoresObject.integrationStatus;
  guildName = stateFromStoresObject.guildName;
  appChannelName = stateFromStoresObject.appChannelName;
  appChannelPending = stateFromStoresObject.appChannelPending;
  canManageGuild = stateFromStoresObject.canManageGuild;
  allowableBotPermissions = stateFromStoresObject.allowableBotPermissions;
  canManageChannels = stateFromStoresObject.canManageChannels;
  usesAppChannels = stateFromStoresObject.usesAppChannels;
  botInGuild = stateFromStoresObject.botInGuild;
  liveNameOutdated = stateFromStoresObject.liveNameOutdated;
  ownerInstallMissing = stateFromStoresObject.ownerInstallMissing;
  const items2 = [
    project,
    installScope,
    flag,
    liveStatus,
    cachedStatus,
    integrationStatus,
    guildName,
    appChannelName,
    appChannelPending,
    canManageGuild,
    allowableBotPermissions,
    canManageChannels,
    usesAppChannels,
    botInGuild,
    liveNameOutdated,
    ownerInstallMissing,
  ];
  ({ viewerCanPublish, failure, appChannelId } = stateFromStoresObject);
  memo = obj.useMemo(() => {
    if (null == project) {
      return null;
    } else {
      const obj = {
        installScope,
        status: null,
        integrationStatus: null,
        guildName: null,
        appChannelName: null,
        appChannelPending: null,
        canManageGuild: null,
        allowableBotPermissions: null,
        canManageChannels: null,
        usesAppChannels: null,
        botInGuild: null,
        liveNameOutdated: null,
        ownerInstallMissing: null,
      };
      if (flag) {
        const obj2 = ConjurePublishTypes;
        let fallbackConjurePublishStatus = obj2.resolveFallbackConjurePublishStatus(
          liveStatus,
          cachedStatus,
          project,
          integrationStatus,
        );
      } else {
        fallbackConjurePublishStatus = liveStatus;
      }
      obj.status = fallbackConjurePublishStatus;
      obj.integrationStatus = integrationStatus;
      obj.guildName = guildName;
      obj.appChannelName = appChannelName;
      obj.appChannelPending = appChannelPending;
      obj.canManageGuild = canManageGuild;
      obj.allowableBotPermissions = allowableBotPermissions;
      obj.canManageChannels = canManageChannels;
      obj.usesAppChannels = usesAppChannels;
      obj.botInGuild = botInGuild;
      obj.liveNameOutdated = liveNameOutdated;
      obj.ownerInstallMissing = ownerInstallMissing;
    }
  }, items2);
  publishState = undefined;
  if (memo != null) {
    const status = memo.status;
    if (status != null) {
      publishState = status.publishState;
    }
  }
  if (publishState == null) {
    publishState = null;
  }
  let installScope1;
  if (memo != null) {
    installScope1 = memo.installScope;
  }
  let tmp9 = "guild" === installScope1;
  if (tmp9) {
    const status2 = memo.status;
    let surface;
    if (status2 != null) {
      surface = status2.surface;
    }
    let tmp11 = "bot" === surface;
    if (!tmp11) {
      let tmp12 = null == memo.appChannelName;
      if (tmp12) {
        const status3 = memo.status;
        let views;
        if (status3 != null) {
          views = status3.views;
        }
        tmp12 = null != views;
      }
      if (tmp12) {
        tmp12 = !memo.status.views.placed;
      }
      tmp11 = tmp12;
    }
    tmp9 = tmp11;
  }
  closure_22 = tmp9;
  let id;
  if (project != null) {
    id = project.id;
  }
  const items3 = [id, guildId, tmp9, publishState];
  const effect = obj.useEffect(() => {
    let isConjureLiveResult = null != project;
    if (isConjureLiveResult) {
      isConjureLiveResult = null != guildId;
    }
    if (isConjureLiveResult) {
      isConjureLiveResult = closure_22;
    }
    if (isConjureLiveResult) {
      isConjureLiveResult = null != publishState;
    }
    if (isConjureLiveResult) {
      isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishState);
    }
    if (isConjureLiveResult) {
      const obj2 = UserActionCreators;
      const profile = obj2.fetchProfile(conjureAppInServer.conjureProductionBotUserId(project), {
        withMutualGuilds: true,
      });
      profile.catch(() => {});
    }
  }, items3);
  application_id = undefined;
  if (project != null) {
    application_id = project.application_id;
  }
  if (application_id == null) {
    application_id = null;
  }
  let isConjureLiveResult = null != publishState;
  if (isConjureLiveResult) {
    isConjureLiveResult = tmp3(tmp20Result[37]).isConjureLive(publishState);
    const tmp3Result = tmp3(tmp20Result[37]);
  }
  c24 = isConjureLiveResult;
  const items4 = [application_id, isConjureLiveResult];
  const effect1 = obj.useEffect(() => {
    let tmp2 = null != application_id && c24;
    if (tmp2) {
      tmp2 = null == ApplicationStore.getApplication(application_id);
    }
    if (tmp2) {
      tmp2 = !ApplicationStore.isFetchingApplication(application_id);
    }
    if (tmp2) {
      const application = ApplicationActionCreators.fetchApplication(application_id);
      application.catch(() => {});
    }
  }, items4);
  const items5 = [memo];
  const memo1 = obj.useMemo(() => {
    let conjurePublishAction = null;
    if (null != memo) {
      conjurePublishAction = conjurePublishAction2.resolveConjurePublishAction(tmp);
    }
    return conjurePublishAction;
  }, items5);
  let tmp22 = null;
  let obj2 = require("initialize");
  if (publishing) {
    tmp22 = arg0;
  }
  const tmp21Result = flag(tmp20Result[38])(tmp22);
  const items6 = [arg0, context];
  if (null != context) {
    if (null != memo) {
      if (null != memo1) {
        let obj3 = { canPublish: viewerCanPublish, publishing, awaitingApproval: null != approvalUrl };
        const result = tmp3(tmp20Result[33]).conjurePublishButtonState(memo, obj3);
        if ("hidden" === result) {
          return null;
        } else {
          const status4 = memo.status;
          let safetyHold;
          if (status4 != null) {
            safetyHold = status4.safetyHold;
          }
          if (true === safetyHold) {
            const intl2 = tmp3(tmp20Result[23]).intl;
            let label = intl2.string(tmp20(tmp20Result[24])["nmwy0/"]);
          } else if (null == approvalUrl) {
            label = memo1.label;
          } else {
            const intl = tmp3(tmp20Result[23]).intl;
            label = intl.string(tmp20(tmp20Result[24]).qru9M5);
          }
          const obj4 = {};
          const merged = Object.assign(memo1);
          obj4.state = result;
          obj4.status = memo.status;
          obj4.guildId = guildId;
          obj4.appChannelId = appChannelId;
          let tmp29 = null;
          if (!publishing) {
            tmp29 = failure;
          }
          obj4.failure = tmp29;
          obj4.showsProgress = null != tmp21Result;
          obj4.awaitingApproval = null != approvalUrl;
          if (publishing) {
            if (tmp21Result != null) {
              label = tmp21Result;
            } else {
              if (publishAdds == null) {
                if (!memo1.adds) {
                  let ygxMYI = tmp20(tmp20Result[24]).Rhx0rn;
                }
                tmp30(ygxMYI);
              }
              tmp20Result = tmp20(tmp20Result[24]);
              ygxMYI = tmp20Result.ygxMYI;
            }
          }
          obj4.label = label;
          if (!publishing) {
            publishing = true === context.busy;
          }
          if (!publishing) {
            publishing = null == liveStatus;
          }
          obj4.disabled = publishing;
          obj4.run = tmp24;
          return obj4;
        }
        const tmp3Result2 = tmp3(tmp20Result[33]);
      }
    }
  }
  return null;
}
export const ConjurePublishActionContext = context;
export function publishGuildId(project, fallbackGuildId) {
  let tmp = null;
  if ("guild" === project.install_scope) {
    let guild_id = project.guild_id;
    if (guild_id == null) {
      guild_id = fallbackGuildId;
    }
    tmp = guild_id;
  }
  return tmp;
}
export function isConjureLiveNameOutdated(application_id) {
  if (obj.usesPreviewApp(application_id)) {
    const application = ApplicationStore.getApplication(application_id.application_id);
    let name;
    if (application != null) {
      name = application.name;
    }
    return null != name && name !== application_id.name;
  } else {
    return false;
  }
  obj = ConjureProjectTypes;
}
export { approvalPending };
export function isConjureProjectPublishing(projectId) {
  let flag = false;
  if (null != ConjurePublishStatusStore.getPublishApprovalUrl(projectId)) {
    const publishProgress = ConjurePublishStatusStore.getPublishProgress(projectId);
    let stage;
    if (publishProgress != null) {
      stage = publishProgress.stage;
    }
    let tmp3 = null == stage;
    if (!tmp3) {
      tmp3 = "preparing" === stage;
    }
    if (!tmp3) {
      tmp3 = "approval" === stage;
    }
    flag = tmp3;
  }
  let tmp4 = !flag;
  if (!flag) {
    let isProjectPublishingResult = ConjurePublishStatusStore.isProjectPublishing(projectId);
    if (!isProjectPublishingResult) {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      let publishing;
      if (publishStatus != null) {
        publishing = publishStatus.publishing;
      }
      isProjectPublishingResult = true === publishing;
    }
    tmp4 = isProjectPublishingResult;
  }
  return tmp4;
}
export { requestConjureInstallConsent };
export { waitForAppChannel };
export function usePreparingPublish(id) {
  closure_0 = id;
  return state((has) => has.has(closure_0));
}
export { runConjurePublishAction };
