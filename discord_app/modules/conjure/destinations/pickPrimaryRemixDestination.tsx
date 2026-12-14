// discord_app/modules/conjure/destinations/pickPrimaryRemixDestination.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/destinations/pickPrimaryRemixDestination.tsx");

export function pickPrimaryRemixDestination(canOpenOverlay) {
  ({ project, guildId, appChannelId, canManageGuild } = canOpenOverlay);
  if (canManageGuild === undefined) {
    canManageGuild = false;
  }
  let flag = canOpenOverlay.canOpenOverlay;
  if (flag === undefined) {
    flag = false;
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
      let obj = obj6;
      const tmp3Result = conjureAppInServer;
    }
    return obj;
  }
  if (null != guildId) {
    if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD)) {
      if (canManageGuild) {
        const obj7 = { type: "automod", guildId };
        obj = obj7;
      }
    }
  }
  obj = null;
  if (flag) {
    obj = null;
    if (null != project) {
      obj = null;
      if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY)) {
        obj = { type: "overlay" };
      }
    }
  }
}
