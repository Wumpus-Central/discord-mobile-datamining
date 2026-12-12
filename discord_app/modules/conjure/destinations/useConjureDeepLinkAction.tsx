// discord_app/modules/conjure/destinations/useConjureDeepLinkAction.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import useConjurePublishAction from "../publish/useConjurePublishAction.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
const canPublishProject = fn(5423).canPublishProject;
const Permissions = fn(1071).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/destinations/useConjureDeepLinkAction.tsx");

export default function useConjureDeepLinkAction(projectId, arg1) {
  _require = projectId;
  let type = arg1;
  const context = noop.useContext(require("useConjurePublishAction").ConjurePublishActionContext);
  guildId = undefined;
  if (context != null) {
    guildId = context.guildId;
  }
  if (guildId == null) {
    guildId = null;
  }
  items = [ConjureProjectStore, ConjurePublishStatusStore, ChannelStore, GuildStore, PermissionStore];
  const items1 = [projectId, arg1, guildId];
  value = require("initialize").useStateFromStoresObject(
    items,
    () => {
      if ("overlay" === type.type) {
        if (obj36.canOpenConjureOverlay()) {
          const obj2 = { kind: "destination", destination: { type: "overlay" } };
          let obj3 = obj2;
        } else {
          obj3 = { kind: "unavailable" };
        }
        const obj5 = { value: obj3 };
        return obj5;
      } else if (null == projectId) {
        const obj6 = { value: "patch_notes" === tmp.type ? { kind: "hidden" } : { kind: "unavailable" } };
        return obj6;
      } else {
        const project = ConjureProjectStore.getProject(projectId);
        type = tmp.type;
        if ("app_channel" !== type) {
          if ("voice_channel" !== type) {
            if ("profile_widget" === type) {
              if (null == project) {
                const obj7 = { value: { kind: "unavailable" } };
                let obj8 = obj7;
              } else {
                let tmp15;
                if ("guild" === project.install_scope) {
                  const guild_id2 = project.guild_id;
                  tmp15 = guild_id2;
                }
                obj8 = { value: null };
                const obj9 = { kind: "destination", destination: null };
                const obj10 = { type: "profile_widget", guildId: tmp15, applicationId: project.application_id };
                obj9.destination = obj10;
                obj8.value = obj9;
              }
              return obj8;
            } else if ("bot_dm" === type) {
              if (null == project) {
                const obj11 = { value: { kind: "unavailable" } };
                let obj12 = obj11;
              } else {
                obj12 = { value: null };
                const obj13 = { kind: "destination", destination: null };
                const obj14 = { type: "bot_dm", botUserId: conjureAppInServer.conjureProductionBotUserId(project) };
                obj13.destination = obj14;
                obj12.value = obj13;
              }
              return obj12;
            } else if ("activity" === type) {
              if (null == project) {
                const obj15 = { value: { kind: "unavailable" } };
                let obj16 = obj15;
              } else {
                obj16 = { value: null };
                const obj17 = { kind: "destination", destination: null };
                const obj18 = { type: "activity", applicationId: project.application_id };
                obj17.destination = obj18;
                obj16.value = obj17;
              }
              return obj16;
            } else if ("automod" === type) {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    const guild = GuildStore.getGuild(project.guild_id);
                    if (null != guild) {
                      if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                        const obj19 = { value: null };
                        const obj20 = { kind: "destination", destination: null };
                        const obj21 = { type: "automod", guildId: project.guild_id };
                        obj20.destination = obj21;
                        obj19.value = obj20;
                        let obj22 = obj19;
                      }
                      return obj22;
                    }
                    obj22 = { value: { kind: "unavailable" } };
                  }
                }
              }
              const obj23 = { value: { kind: "unavailable" } };
              return obj23;
            } else if ("server" === type) {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    if (null != GuildStore.getGuild(project.guild_id)) {
                      let obj24 = { value: null };
                      const obj26 = { kind: "destination", destination: null };
                      const obj27 = { type: "server", guildId: project.guild_id };
                      obj26.destination = obj27;
                      obj24.value = obj26;
                    }
                    return obj24;
                  }
                }
              }
              const obj28 = { value: { kind: "unavailable" } };
              obj24 = obj28;
            } else if ("patch_notes" === type) {
              const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
              let found;
              if (publishStatus != null) {
                const patchNotesSent = publishStatus.patchNotesSent;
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
                const obj29 = { value: null };
                const obj30 = { kind: "patch_notes_sent", sent: found };
                obj29.value = obj30;
                return obj29;
              } else {
                if (null != project) {
                  if ("guild" === project.install_scope) {
                    if (canPublishProject(project)) {
                      let publishedRevision;
                      if (publishStatus != null) {
                        publishedRevision = publishStatus.publishedRevision;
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
                          const obj31 = { value: { kind: "hidden" } };
                          let obj32 = obj31;
                        } else {
                          obj32 = { value: null };
                          const obj33 = { kind: "patch_notes_offer", editorProps: null };
                          const obj34 = {
                            projectId,
                            guildId: guild_id,
                            applicationId: null,
                            projectName: null,
                            publishedRevision: null,
                          };
                          ({ application_id: obj4.applicationId, name: obj4.projectName } = project);
                          obj34.publishedRevision = tmp.revision;
                          obj33.editorProps = obj34;
                          obj32.value = obj33;
                        }
                        return obj32;
                      }
                    }
                  }
                }
                const obj35 = { value: { kind: "hidden" } };
                return obj35;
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
              const obj37 = { value: null };
              const obj38 = { kind: "destination", destination: null };
              const obj39 = { type: tmp.type, guildId: guild_id1, channelId: tmp.channelId };
              obj38.destination = obj39;
              obj37.value = obj38;
              let obj75 = obj37;
            }
            return obj75;
          }
        }
        obj75 = { value: { kind: "unavailable" } };
      }
    },
    items1,
  ).value;
  noop = value;
  const items2 = [value];
  return noop.useMemo(() => {
    const kind = value.kind;
    if ("destination" === kind) {
      const obj2 = {
        status: "ready",
        onPress() {
          return closure_0(guildId[9]).openConjureDestination(closure_1_3.destination);
        },
      };
      return obj2;
    } else if ("patch_notes_offer" === kind) {
      const obj3 = {
        status: "ready",
        onPress() {
          return closure_0(guildId[9]).openConjurePatchNotesEditor(closure_1_3.editorProps);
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
      obj.labelOverride = intl.formatToPlainString(_modDef4381["35VEu5"], obj4);
      obj.onPress = function onPress() {
        return closure_0(guildId[13]).openConjureSentPatchNotes(closure_1_3.sent);
      };
      return obj;
    } else if ("unavailable" === kind) {
      return { status: "unavailable" };
    } else {
      return "hidden" === kind ? { status: "hidden" } : undefined;
    }
  }, items2);
}
