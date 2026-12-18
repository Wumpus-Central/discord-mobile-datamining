// discord_app/modules/conjure/destinations/useConjureDeepLinkAction.tsx
import discord_common_shallowEqualDefault from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4462 from "../intl/ConjureUntranslated.messages.js";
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
      let tmp7 = "destination" === kind2.kind;
      if (tmp7) {
        tmp7 = discord_common_shallowEqualDefault(kind.destination, kind2.destination);
      }
      return tmp7;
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
const canPublishProject = fn(5481).canPublishProject;
const Permissions = fn(1071).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/destinations/useConjureDeepLinkAction.tsx");

export default function useConjureDeepLinkAction(projectId, arg1) {
  _require = projectId;
  let type = arg1;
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
        if (obj24.canOpenConjureOverlay()) {
          const obj2 = { kind: "destination", destination: { type: "overlay" } };
          let obj4 = obj2;
        } else {
          obj4 = { kind: "unavailable" };
        }
        return obj4;
      } else if (null == projectId) {
        return "patch_notes" === tmp.type ? { kind: "hidden" } : { kind: "unavailable" };
      } else {
        const project = ConjureProjectStore.getProject(projectId);
        type = tmp.type;
        if ("app_channel" !== type) {
          if ("voice_channel" !== type) {
            if ("profile_widget" === type) {
              if (null == project) {
                let obj7 = { kind: "unavailable" };
              } else {
                let tmp26;
                if ("guild" === project.install_scope) {
                  const guild_id2 = project.guild_id;
                  tmp26 = guild_id2;
                }
                obj7 = { kind: "destination", destination: null };
                const obj9 = { type: "profile_widget", guildId: tmp26, applicationId: project.application_id };
                obj7.destination = obj9;
              }
              return obj7;
            } else if ("bot_dm" === type) {
              if (null == project) {
                let obj10 = { kind: "unavailable" };
              } else {
                obj10 = { kind: "destination", destination: null };
                const obj11 = { type: "bot_dm", botUserId: conjureAppInServer.conjureProductionBotUserId(project) };
                obj10.destination = obj11;
              }
              return obj10;
            } else if ("activity" === type) {
              if (null == project) {
                let obj12 = { kind: "unavailable" };
              } else {
                obj12 = { kind: "destination", destination: null };
                const obj13 = { type: "activity", applicationId: project.application_id };
                obj12.destination = obj13;
              }
              return obj12;
            } else if ("automod" === type) {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    const guild = GuildStore.getGuild(project.guild_id);
                    if (null != guild) {
                      if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                        const obj14 = { kind: "destination", destination: null };
                        const obj15 = { type: "automod", guildId: project.guild_id };
                        obj14.destination = obj15;
                        let obj16 = obj14;
                      }
                      return obj16;
                    }
                    obj16 = { kind: "unavailable" };
                  }
                }
              }
              return { kind: "unavailable" };
            } else if ("server" === type) {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    if (null != GuildStore.getGuild(project.guild_id)) {
                      let obj17 = { kind: "destination", destination: null };
                      const obj19 = { type: "server", guildId: project.guild_id };
                      obj17.destination = obj19;
                    }
                    return obj17;
                  }
                }
              }
              obj17 = { kind: "unavailable" };
            } else if ("rail_pin" === type) {
              const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
              let views;
              if (publishStatus != null) {
                views = publishStatus.views;
              }
              let tmp13 = null != views;
              if (tmp13) {
                tmp13 = publishStatus.views.views.length > 0;
              }
              if (obj5.canPinConjureAppToRail()) {
                if (obj6.canPinConjureProjectToRail(project, tmp13)) {
                  if (null == project) {
                    let obj20 = { kind: "unavailable" };
                  } else {
                    obj20 = { kind: "destination", destination: null };
                    ({ id: obj8.projectId, name: obj8.projectName } = project);
                    obj20.destination = { type: "rail_pin", projectId: null, projectName: null };
                    const obj21 = { type: "rail_pin", projectId: null, projectName: null };
                  }
                }
                obj6 = conjurePinnableProject;
              }
              return { kind: "unavailable" };
            } else if ("patch_notes" === type) {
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
                const obj22 = { kind: "patch_notes_sent", sent: found };
                return obj22;
              } else {
                if (null != project) {
                  if ("guild" === project.install_scope) {
                    if (canPublishProject(project)) {
                      let publishedRevision;
                      if (publishStatus1 != null) {
                        publishedRevision = publishStatus1.publishedRevision;
                      }
                      if (tmp.revision === publishedRevision) {
                        let guild_id = project.guild_id;
                        if (guild_id == null) {
                          let publishGuildIdResult = null;
                          if (null != guildId) {
                            publishGuildIdResult = useConjurePublishAction.publishGuildId(project, tmp6);
                          }
                          guild_id = publishGuildIdResult;
                        }
                        if (null == guild_id) {
                          let obj23 = { kind: "hidden" };
                        } else {
                          obj23 = { kind: "patch_notes_offer", editorProps: null };
                          const obj25 = {
                            projectId,
                            guildId: guild_id,
                            applicationId: null,
                            projectName: null,
                            publishedRevision: null,
                          };
                          ({ application_id: obj3.applicationId, name: obj3.projectName } = project);
                          obj25.publishedRevision = tmp.revision;
                          obj23.editorProps = obj25;
                        }
                        return obj23;
                      }
                    }
                  }
                }
                return { kind: "hidden" };
              }
            }
          }
        }
        const channel = ChannelStore.getChannel(tmp.channelId);
        let guild_id1;
        if (channel != null) {
          guild_id1 = channel.guild_id;
        }
        if (guild_id1 == null) {
          let guild_id3;
          if (project != null) {
            guild_id3 = project.guild_id;
          }
          guild_id1 = guild_id3;
        }
        if (guild_id1 == null) {
          guild_id1 = null;
        }
        if (null != channel) {
          if (null != guild_id1) {
            if (PermissionStore.can(Permissions.VIEW_CHANNEL, channel)) {
              const obj26 = { kind: "destination", destination: null };
              const obj47 = { type: tmp.type, guildId: guild_id1, channelId: tmp.channelId };
              obj26.destination = obj47;
              let obj48 = obj26;
            }
            return obj48;
          }
        }
        obj48 = { kind: "unavailable" };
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
    } else if ("patch_notes_offer" === kind) {
      const obj3 = {
        status: "ready",
        onPress() {
          return closure_0(guildId[9]).openConjurePatchNotesEditor(stateFromStores.editorProps);
        },
      };
      return obj3;
    } else if ("patch_notes_sent" === kind) {
      const obj = { status: "ready", muted: true, labelOverride: null, onPress: null };
      const intl = util.intl;
      const obj4 = {
        sentHook(arg0) {
          return arg0;
        },
      };
      obj.labelOverride = intl.formatToPlainString(_modDef4462["35VEu5"], obj4);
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
