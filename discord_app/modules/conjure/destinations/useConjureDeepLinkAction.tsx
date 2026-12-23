// discord_app/modules/conjure/destinations/useConjureDeepLinkAction.tsx
import discord_common_shallowEqualDefault from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import useConjurePublishAction from "../publish/useConjurePublishAction.tsx";
import conjurePinnableProject from "../rail/conjurePinnableProject.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function areResolvedDeepLinksEqual(kind, kind2) {
  if (kind.kind !== kind2.kind) {
    return false;
  } else {
    kind = kind.kind;
    if ("destination" === kind) {
      let tmp8 = "destination" === kind2.kind;
      if (tmp8) {
        tmp8 = discord_common_shallowEqualDefault(kind.destination, kind2.destination);
      }
      return tmp8;
    } else if ("settings" === kind) {
      return "settings" === kind2.kind && kind.projectId === kind2.projectId && kind.guildId === kind2.guildId;
    } else if ("patch_notes_offer" === kind) {
      let tmp4 = "patch_notes_offer" === kind2.kind;
      if (tmp4) {
        tmp4 = discord_common_shallowEqualDefault(kind.editorProps, kind2.editorProps);
      }
      return tmp4;
    } else if ("patch_notes_sent" === kind) {
      let tmp = "patch_notes_sent" === kind2.kind;
      if (tmp) {
        tmp = discord_common_shallowEqualDefault(kind.sent, kind2.sent);
      }
      return tmp;
    } else {
      return true;
    }
  }
}
const canPublishProject = fn(5550).canPublishProject;
const Permissions = fn(1071).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/destinations/useConjureDeepLinkAction.tsx");

export default function useConjureDeepLinkAction(projectId, arg1) {
  _require = projectId;
  const type = arg1;
  const context = stateFromStores.useContext(require("useConjurePublishAction").ConjurePublishActionContext);
  guildId = undefined;
  if (context != null) {
    guildId = context.guildId;
  }
  if (guildId == null) {
    guildId = null;
  }
  items = [ConjureProjectStore, ConjurePublishStatusStore, ChannelStore, GuildStore, PermissionStore];
  const items1 = [projectId, arg1, guildId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      if ("overlay" === type.type) {
        if (obj25.canOpenConjureOverlay()) {
          const obj2 = { kind: "destination", destination: { type: "overlay" } };
          let obj4 = obj2;
        } else {
          obj4 = { kind: "unavailable" };
        }
        return obj4;
      } else if (null == projectId) {
        return "patch_notes" === type.type ? { kind: "hidden" } : { kind: "unavailable" };
      } else {
        const project = ConjureProjectStore.getProject(projectId);
        switch (type.type) {
          case "app_channel":
            let channel = ChannelStore.getChannel(type.channelId);
            let tmp29 = channel == null;
            let guild_id1;
            if (!tmp29) {
              guild_id1 = channel.guild_id;
            }
            if (guild_id1 == null) {
              let tmp31 = project == null;
              let guild_id4;
              if (!tmp31) {
                guild_id4 = project.guild_id;
              }
              guild_id1 = guild_id4;
            }
            if (guild_id1 == null) {
              guild_id1 = null;
            }
            if (null != channel) {
              if (null != guild_id1) {
                let canResult = PermissionStore.can(Permissions.VIEW_CHANNEL, channel);
                if (canResult) {
                  let obj5 = { kind: "destination", destination: null };
                  let obj8 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
                  obj5.destination = obj8;
                  let obj10 = obj5;
                }
                return obj10;
              }
            }
            obj10 = { kind: "unavailable" };
            break;
          case "voice_channel":
            channel = ChannelStore.getChannel(type.channelId);
            tmp29 = channel == null;
            guild_id1 = undefined;
            if (!tmp29) {
              guild_id1 = channel.guild_id;
            }
            if (guild_id1 == null) {
              tmp31 = project == null;
              guild_id4 = undefined;
              if (!tmp31) {
                guild_id4 = project.guild_id;
              }
              guild_id1 = guild_id4;
            }
            if (guild_id1 == null) {
              guild_id1 = null;
            }
            if (null != channel) {
              if (null != guild_id1) {
                canResult = PermissionStore.can(Permissions.VIEW_CHANNEL, channel);
                if (canResult) {
                  obj5 = { kind: "destination", destination: null };
                  obj8 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
                  obj5.destination = obj8;
                  obj10 = obj5;
                }
                return obj10;
              }
            }
            obj10 = { kind: "unavailable" };
            break;
          case "profile_widget":
            if (null == project) {
              let obj11 = { kind: "unavailable" };
            } else {
              let tmp26;
              if ("guild" === project.install_scope) {
                const guild_id3 = project.guild_id;
                tmp26 = guild_id3;
              }
              obj11 = { kind: "destination", destination: null };
              const obj12 = { type: "profile_widget", guildId: tmp26, applicationId: project.application_id };
              obj11.destination = obj12;
            }
            return obj11;
          case "bot_dm":
            if (null == project) {
              let obj13 = { kind: "unavailable" };
            } else {
              obj13 = { kind: "destination", destination: null };
              const obj14 = { type: "bot_dm", botUserId: conjureAppInServer.conjureProductionBotUserId(project) };
              obj13.destination = obj14;
            }
            return obj13;
          case "activity":
            if (null == project) {
              let obj15 = { kind: "unavailable" };
            } else {
              obj15 = { kind: "destination", destination: null };
              const obj16 = { type: "activity", applicationId: project.application_id };
              obj15.destination = obj16;
            }
            return obj15;
          case "automod":
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  const guild = GuildStore.getGuild(project.guild_id);
                  if (null != guild) {
                    if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                      const obj17 = { kind: "destination", destination: null };
                      const obj18 = { type: "automod", guildId: project.guild_id };
                      obj17.destination = obj18;
                      let obj20 = obj17;
                    }
                    return obj20;
                  }
                  obj20 = { kind: "unavailable" };
                }
              }
            }
            return { kind: "unavailable" };
          case "server":
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  if (null != GuildStore.getGuild(project.guild_id)) {
                    let obj21 = { kind: "destination", destination: null };
                    const obj22 = { type: "server", guildId: project.guild_id };
                    obj21.destination = obj22;
                  }
                  return obj21;
                }
              }
            }
            obj21 = { kind: "unavailable" };
            break;
          case "rail_pin":
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
            let views;
            if (publishStatus != null) {
              views = publishStatus.views;
            }
            let tmp13 = null != views;
            if (tmp13) {
              tmp13 = publishStatus.views.views.length > 0;
            }
            if (obj6.canPinConjureAppToRail()) {
              if (obj7.canPinConjureProjectToRail(project, tmp13)) {
                if (null == project) {
                  let obj23 = { kind: "unavailable" };
                } else {
                  obj23 = { kind: "destination", destination: null };
                  ({ id: obj9.projectId, name: obj9.projectName } = project);
                  obj23.destination = { type: "rail_pin", projectId: null, projectName: null };
                  const obj24 = { type: "rail_pin", projectId: null, projectName: null };
                }
              }
              obj7 = conjurePinnableProject;
            }
            return { kind: "unavailable" };
          case "settings":
            if (null == project) {
              return { kind: "unavailable" };
            } else {
              let guild_id2 = project.guild_id;
              if (guild_id2 == null) {
                guild_id2 = guildId;
              }
              const obj26 = { kind: "settings", projectId: project.id, guildId: guild_id2 };
              return obj26;
            }
            break;
          case "patch_notes":
            const publishStatus1 = ConjurePublishStatusStore.getPublishStatus(projectId);
            let found;
            if (publishStatus1 != null) {
              const patchNotesSent = publishStatus1.patchNotesSent;
              if (patchNotesSent != null) {
                found = patchNotesSent.find(
                  (publishedRevision) => publishedRevision.publishedRevision === revision.revision,
                );
              }
            }
            if (found == null) {
              found = null;
            }
            if (null != found) {
              const obj27 = { kind: "patch_notes_sent", sent: found };
              return obj27;
            } else {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (canPublishProject(project)) {
                    let publishedRevision;
                    if (publishStatus1 != null) {
                      publishedRevision = publishStatus1.publishedRevision;
                    }
                    if (type.revision === publishedRevision) {
                      let guild_id = project.guild_id;
                      if (guild_id == null) {
                        let publishGuildIdResult = null;
                        if (null != guildId) {
                          publishGuildIdResult = useConjurePublishAction.publishGuildId(project, tmp6);
                        }
                        guild_id = publishGuildIdResult;
                      }
                      if (null == guild_id) {
                        let obj49 = { kind: "hidden" };
                      } else {
                        obj49 = { kind: "patch_notes_offer", editorProps: null };
                        const obj50 = {
                          projectId,
                          guildId: guild_id,
                          applicationId: null,
                          projectName: null,
                          publishedRevision: null,
                        };
                        ({ application_id: obj3.applicationId, name: obj3.projectName } = project);
                        obj50.publishedRevision = type.revision;
                        obj49.editorProps = obj50;
                      }
                      return obj49;
                    }
                  }
                }
              }
              return { kind: "hidden" };
            }
            break;
          default:
        }
      }
    },
    items1,
    areResolvedDeepLinksEqual,
  );
  const items2 = [stateFromStores];
  return stateFromStores.useMemo(() => {
    const kind = stateFromStores.kind;
    if ("destination" === kind) {
      const obj2 = {
        status: "ready",
        onPress() {
          return closure_0(guildId[9]).openConjureDestination(stateFromStores.destination);
        },
      };
      return obj2;
    } else if ("settings" === kind) {
      const obj3 = {
        status: "ready",
        onPress() {
          return closure_0(guildId[9]).openConjureAppSettings(stateFromStores.projectId, stateFromStores.guildId);
        },
      };
      return obj3;
    } else if ("patch_notes_offer" === kind) {
      const obj4 = {
        status: "ready",
        onPress() {
          return closure_0(guildId[9]).openConjurePatchNotesEditor(stateFromStores.editorProps);
        },
      };
      return obj4;
    } else if ("patch_notes_sent" === kind) {
      const obj = { status: "ready", muted: true, labelOverride: null, onPress: null };
      const intl = util.intl;
      const obj5 = {
        sentHook(arg0) {
          return arg0;
        },
      };
      obj.labelOverride = intl.formatToPlainString(_modDef4497["35VEu5"], obj5);
      obj.onPress = function onPress() {
        return closure_0(guildId[14]).openConjureSentPatchNotes(stateFromStores.sent);
      };
      return obj;
    } else if ("unavailable" === kind) {
      return { status: "unavailable" };
    } else {
      return "hidden" === kind ? { status: "hidden" } : undefined;
    }
  }, items2);
}
