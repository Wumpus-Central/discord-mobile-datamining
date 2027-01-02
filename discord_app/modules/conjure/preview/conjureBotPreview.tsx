// discord_app/modules/conjure/preview/conjureBotPreview.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const re2 = /\s*\(Preview\)$/i;
const result = size.fileFinishedImporting("modules/conjure/preview/conjureBotPreview.tsx");

export const CONJURE_BOT_ICON_SIZE = 160;
export function resolveConjureBotDisplayName(name1, name2, intl) {
  let str;
  if (name1 != null) {
    str = name1.trim();
  }
  if (str == null) {
    str = "";
  }
  if (str.length > 0) {
    return str;
  } else {
    let str2;
    if (name2 != null) {
      str2 = name2.replace(re2, "").trim();
      const str4 = name2.replace(re2, "");
    }
    if (str2 == null) {
      str2 = "";
    }
    let tmp3 = intl;
    if (str2.length > 0) {
      tmp3 = str2;
    }
    return tmp3;
  }
}
export function resolveConjureBotPreviewModel(previewBot, stateFromStores) {
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  if (prop == null) {
    prop = [];
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let hasBotSurface;
  if (previewBot != null) {
    hasBotSurface = previewBot.hasBotSurface;
  }
  if (hasBotSurface == null) {
    let hasItem = 0 === prop.length;
    if (!hasItem) {
      hasItem = prop.includes(ConjureProjectTypes.ConjureSupportedSurface.BOT);
    }
    hasBotSurface = hasItem;
  }
  let commands;
  if (previewBot != null) {
    commands = previewBot.commands;
  }
  if (commands == null) {
    commands = [];
  }
  const found = commands.filter((type) => 1 === type.type);
  const found1 = found.filter((dmCapable) => dmCapable.dmCapable);
  const found2 = commands.filter((type) => {
    let tmp = 2 === type.type;
    if (!tmp) {
      tmp = 3 === type.type;
    }
    return tmp;
  });
  let str = "dm_chat";
  if (!hasBotSurface) {
    let str2 = "overview";
    if (found1.length > 0) {
      str2 = "dm_commands";
    }
    str = str2;
  }
  return {
    mode: str,
    isPersonal: "user" === install_scope,
    hasBotSurface,
    hasCapabilities: found.length > 0 || found2.length > 0,
    slashCommands: found,
    contextMenuCommands: found2,
    hasLiveDmPane: "overview" !== str,
  };
}
export function isCommandsOnlyBotPreview(previewBot, stateFromStores) {
  if (null != previewBot) {
    const hasBotSurface = previewBot.hasBotSurface;
    let tmp6 = !hasBotSurface;
    if (!hasBotSurface) {
      tmp6 = previewBot.commands.length > 0;
    }
    return tmp6;
  } else {
    let prop;
    if (stateFromStores != null) {
      prop = stateFromStores.preview_supported_surfaces;
    }
    if (prop == null) {
      prop = [];
    }
    let hasItem = prop.includes(ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS);
    if (hasItem) {
      hasItem = !prop.includes(ConjureProjectTypes.ConjureSupportedSurface.BOT);
    }
    return hasItem;
  }
}
