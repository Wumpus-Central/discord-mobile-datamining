// discord_app/modules/conjure/destinations/useConjureDeepLinkAction.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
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
        if (obj43.canOpenConjureOverlay()) {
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
                let tmp24;
                if ("guild" === project.install_scope) {
                  const guild_id2 = project.guild_id;
                  tmp24 = guild_id2;
                }
                obj8 = { value: null };
                const obj11 = { kind: "destination", destination: null };
                const obj12 = { type: "profile_widget", guildId: tmp24, applicationId: project.application_id };
                obj11.destination = obj12;
                obj8.value = obj11;
              }
              return obj8;
            } else if ("bot_dm" === type) {
              if (null == project) {
                const obj13 = { value: { kind: "unavailable" } };
                let obj15 = obj13;
              } else {
                obj15 = { value: null };
                const obj16 = { kind: "destination", destination: null };
                const obj17 = { type: "bot_dm", botUserId: conjureAppInServer.conjureProductionBotUserId(project) };
                obj16.destination = obj17;
                obj15.value = obj16;
              }
              return obj15;
            } else if ("activity" === type) {
              if (null == project) {
                const obj18 = { value: { kind: "unavailable" } };
                let obj19 = obj18;
              } else {
                obj19 = { value: null };
                const obj20 = { kind: "destination", destination: null };
                const obj21 = { type: "activity", applicationId: project.application_id };
                obj20.destination = obj21;
                obj19.value = obj20;
              }
              return obj19;
            } else if ("automod" === type) {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    const guild = GuildStore.getGuild(project.guild_id);
                    if (null != guild) {
                      if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                        const obj22 = { value: null };
                        const obj23 = { kind: "destination", destination: null };
                        const obj24 = { type: "automod", guildId: project.guild_id };
                        obj23.destination = obj24;
                        obj22.value = obj23;
                        let obj25 = obj22;
                      }
                      return obj25;
                    }
                    obj25 = { value: { kind: "unavailable" } };
                  }
                }
              }
              const obj26 = { value: { kind: "unavailable" } };
              return obj26;
            } else if ("server" === type) {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (null != project.guild_id) {
                    if (null != GuildStore.getGuild(project.guild_id)) {
                      let obj27 = { value: null };
                      const obj28 = { kind: "destination", destination: null };
                      const obj29 = { type: "server", guildId: project.guild_id };
                      obj28.destination = obj29;
                      obj27.value = obj28;
                    }
                    return obj27;
                  }
                }
              }
              const obj30 = { value: { kind: "unavailable" } };
              obj27 = obj30;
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
              if (obj9.canPinConjureAppToRail()) {
                if (obj10.canPinConjureProjectToRail(project, tmp13)) {
                  if (null == project) {
                    const obj31 = { value: { kind: "unavailable" } };
                    let obj33 = obj31;
                  } else {
                    obj33 = { value: null };
                    const obj34 = { kind: "destination", destination: null };
                    ({ id: obj14.projectId, name: obj14.projectName } = project);
                    obj34.destination = { type: "rail_pin", projectId: null, projectName: null };
                    obj33.value = obj34;
                    const obj35 = { type: "rail_pin", projectId: null, projectName: null };
                  }
                }
                obj10 = conjurePinnableProject;
              }
              const obj36 = { value: { kind: "unavailable" } };
              return obj36;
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
                const obj37 = { value: null };
                const obj38 = { kind: "patch_notes_sent", sent: found };
                obj37.value = obj38;
                return obj37;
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
                          const obj39 = { value: { kind: "hidden" } };
                          let obj40 = obj39;
                        } else {
                          obj40 = { value: null };
                          const obj41 = { kind: "patch_notes_offer", editorProps: null };
                          const obj42 = {
                            projectId,
                            guildId: guild_id,
                            applicationId: null,
                            projectName: null,
                            publishedRevision: null,
                          };
                          ({ application_id: obj4.applicationId, name: obj4.projectName } = project);
                          obj42.publishedRevision = tmp.revision;
                          obj41.editorProps = obj42;
                          obj40.value = obj41;
                        }
                        return obj40;
                      }
                    }
                  }
                }
                const obj44 = { value: { kind: "hidden" } };
                return obj44;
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
              const obj45 = { value: null };
              const obj46 = { kind: "destination", destination: null };
              const obj87 = { type: tmp.type, guildId: guild_id1, channelId: tmp.channelId };
              obj46.destination = obj87;
              obj45.value = obj46;
              let obj88 = obj45;
            }
            return obj88;
          }
        }
        obj88 = { value: { kind: "unavailable" } };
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
        return closure_0(guildId[14]).openConjureSentPatchNotes(closure_1_3.sent);
      };
      return obj;
    } else if ("unavailable" === kind) {
      return { status: "unavailable" };
    } else {
      return "hidden" === kind ? { status: "hidden" } : undefined;
    }
  }, items2);
}
