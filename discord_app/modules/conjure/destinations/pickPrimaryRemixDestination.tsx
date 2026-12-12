// === Module 10872: pickPrimaryRemixDestination ===

// Module 10872 (pickPrimaryRemixDestination)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5424 */;
import conjureAppInServer from "conjureAppInServer" /* 7851 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/destinations/pickPrimaryRemixDestination.tsx");

export function pickPrimaryRemixDestination(arg0) {
  ({ project, guildId, appChannelId, canManageGuild } = arg0);
  if (canManageGuild === undefined) {
    canManageGuild = false;
  }
  if (null != guildId) {
    if (null != appChannelId) {
      const obj2 = { type: "app_channel", guildId, channelId: appChannelId };
      return obj2;
    }
  }
  let supported_surfaces;
  if (project != null) {
    supported_surfaces = project.supported_surfaces;
  }
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  if (null != project) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET)) {
      if (null != guildId) {
        const obj3 = { guildId };
        let obj4 = obj3;
      } else {
        obj4 = {};
      }
      const obj5 = { type: "profile_widget" };
      const merged = Object.assign(obj4);
      project = project.application_id;
      obj5.applicationId = project;
    }
  }
  if (null != project) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.BOT)) {
      const obj6 = { type: "bot_dm", botUserId: conjureAppInServer.conjureProductionBotUserId(project) };
      let tmp7 = obj6;
      const tmp3Result = conjureAppInServer;
    }
    return tmp7;
  }
  if (null != guildId) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD)) {
      if (canManageGuild) {
        const obj7 = { type: "automod", guildId };
        tmp7 = obj7;
      }
    }
  }
  tmp7 = null;
  if (null != guildId) {
    const obj = { type: "server", guildId };
    tmp7 = obj;
  }
}