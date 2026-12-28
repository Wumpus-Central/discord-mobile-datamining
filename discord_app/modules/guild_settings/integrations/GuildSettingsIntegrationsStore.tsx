// discord_app/modules/guild_settings/integrations/GuildSettingsIntegrationsStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import WebhooksActionCreatorsDefault from "../../../actions/WebhooksActionCreators.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import WebhooksStore from "../../../stores/WebhooksStore.tsx";
import GuildSettingsStore from "../GuildSettingsStore.tsx";
import apply from "../../../../_runtime/00012_apply.js";

function handleSetSection(section) {
  if (section.section !== constants.INTEGRATIONS) {
    return false;
  } else if (null == c2) {
    const guildId = GuildSettingsStore.getGuildId();
    if (null != guildId) {
      const forGuild = WebhooksActionCreatorsDefault.fetchForGuild(guildId);
      c16 = true;
    }
    handleInit(false);
  }
}
function handleInit(arg0) {
  const guild = GuildSettingsStore.getProps().guild;
  _null = guild;
  if (null != guild) {
    if (PermissionStore.can(constants2.MANAGE_GUILD, _null)) {
      let integrations = GuildSettingsStore.getProps().integrations;
      if (null == integrations) {
        c17 = true;
      }
      if (integrations == null) {
        integrations = [];
      }
      closure_11 = integrations;
    }
    if (null != _null) {
      if (PermissionStore.can(constants2.MANAGE_WEBHOOKS, _null)) {
        let webhooksForGuild = WebhooksStore.getWebhooksForGuild(_null.id);
      }
      closure_12 = webhooksForGuild;
      if (!arg0) {
        if (null != _null2) {
          let id = _null2.id;
          const found = closure_11.find((id) => id.id === integrationId);
          if (null != found) {
            _null2 = found;
          }
        }
      }
      if (null != _null3) {
        id = _null3.id;
        const found1 = closure_12.find((id) => id.id === webhookId);
        if (null != found1) {
          _null3 = found1;
        }
      }
      c13 = null;
      OPEN = FormStates.OPEN;
      errors = {};
      c20 = false;
    }
    webhooksForGuild = [];
  }
  closure_11 = [];
}
const Constants = fn(1071);
({ GuildSettingsSections: metroImportDefault, FormStates } = Constants);
({ Permissions: closure_9, IntegrationSettingsSections: closure_10 } = Constants);
let closure_11 = [];
let closure_12 = [];
let c13 = null;
let c14 = null;
let c15 = null;
let c16 = false;
let c17 = false;
let OPEN = FormStates.CLOSED;
let errors = {};
let c20 = false;
let c21 = null;
let closure_23 = apply.debounce(() => {
  if (c20) {
    if (null != _null2) {
      let id = _null2.id;
      if (
        obj2.isEqual(
          _null2,
          closure_11.find((id) => id.id === integrationId),
        )
      ) {
        c20 = false;
      }
      obj2 = apply;
    } else {
      let isEqualResult = null != _null3;
      if (isEqualResult) {
        id = _null3.id;
        isEqualResult = apply.isEqual(
          _null3,
          closure_12.find((id) => id.id === webhookId),
        );
      }
      if (isEqualResult) {
        c20 = false;
      }
    }
    if (!c20) {
      guildSettingsIntegrationsStore.emitChange();
    }
  }
}, 500);
const Store = initializeDefault.Store;
class GuildSettingsIntegrationsStore extends Store {}
const prototype = GuildSettingsIntegrationsStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(GuildSettingsStore, WebhooksStore, PermissionStore);
};
prototype["hasChanges"] = function hasChanges() {
  return c20;
};
Object.defineProperty(prototype, "guild", {
  get: function guild() {
    return c2;
  },
  set: undefined,
});
Object.defineProperty(prototype, "integrations", {
  get: function integrations() {
    return closure_11;
  },
  set: undefined,
});
Object.defineProperty(prototype, "webhooks", {
  get: function webhooks() {
    return closure_12;
  },
  set: undefined,
});
Object.defineProperty(prototype, "editedCommandId", {
  get: function editedCommandId() {
    return c13;
  },
  set: undefined,
});
Object.defineProperty(prototype, "editedIntegration", {
  get: function editedIntegration() {
    return c14;
  },
  set: undefined,
});
Object.defineProperty(prototype, "editedWebhook", {
  get: function editedWebhook() {
    return c15;
  },
  set: undefined,
});
Object.defineProperty(prototype, "formState", {
  get: function formState() {
    return OPEN;
  },
  set: undefined,
});
prototype["getErrors"] = function getErrors() {
  return errors;
};
prototype["getSection"] = function getSection() {
  let OVERVIEW = React3;
  if (React3 == null) {
    OVERVIEW = constants3.OVERVIEW;
  }
  return OVERVIEW;
};
prototype["getSectionId"] = function getSectionId() {
  return c21;
};
prototype["getIntegration"] = function getIntegration(arg0) {
  closure_0 = arg0;
  return closure_11.find((id) => id.id === integrationId);
};
prototype["getWebhook"] = function getWebhook(arg0) {
  closure_0 = arg0;
  return closure_12.find((id) => id.id === webhookId);
};
prototype["isFetching"] = function isFetching() {
  let tmp = c17;
  if (!c17) {
    tmp = c16;
  }
  return tmp;
};
prototype["showNotice"] = function showNotice() {
  return this.hasChanges();
};
prototype["getApplication"] = function getApplication(arg0) {
  closure_0 = arg0;
  const found = closure_11.find((application) => {
    application = application.application;
    let id;
    if (application != null) {
      id = application.id;
    }
    return id === closure_0;
  });
  let application;
  if (found != null) {
    application = found.application;
  }
  return application;
};
GuildSettingsIntegrationsStore.displayName = "GuildSettingsIntegrationsStore";
const guildSettingsIntegrationsStore = new GuildSettingsIntegrationsStore(DispatcherDefault, {
  INTEGRATION_SETTINGS_INIT: function handleIntegrationSettingsInit() {
    handleInit(false);
  },
  INTEGRATION_SETTINGS_SAVE_SUCCESS: function handleIntegrationSettingsSaveSuccess() {
    handleInit(true);
  },
  GUILD_SETTINGS_INIT: handleSetSection,
  GUILD_SETTINGS_SET_SECTION: handleSetSection,
  INTEGRATION_SETTINGS_SET_SECTION: function handleSetSubSection(arg0) {
    ({ section: closure_1_3, sectionId: c21 } = arg0);
  },
  INTEGRATION_SETTINGS_START_EDITING_COMMAND: function handleStartEditingCommand(commandId) {
    commandId = commandId.commandId;
    c14 = null;
    c15 = null;
    errors = {};
    c20 = true;
  },
  INTEGRATION_SETTINGS_STOP_EDITING_COMMAND: function handleStopEditingCommand(arg0) {
    if (null != c13) {
      if (c13 === tmp) {
        c13 = null;
        errors = {};
        c20 = false;
      }
    }
    return false;
  },
  INTEGRATION_SETTINGS_START_EDITING_INTEGRATION: function handleStartEditingIntegration(integrationId) {
    integrationId = integrationId.integrationId;
    const found = closure_11.find((id) => id.id === integrationId);
    if (null == found) {
      return false;
    } else {
      c14 = found;
      c13 = null;
      c15 = null;
      errors = {};
      c20 = false;
    }
  },
  INTEGRATION_SETTINGS_STOP_EDITING_INTEGRATION: function handleStopEditingIntegration() {
    c14 = null;
    errors = {};
    c20 = false;
  },
  INTEGRATION_SETTINGS_UPDATE_INTEGRATION: function handleUpdateIntegrationSettings(settings) {
    settings = settings.settings;
    if (null == _null2) {
      return false;
    } else {
      const obj = {};
      const merged = Object.assign(_null2);
      _null2 = obj;
      let tmp2 = null != settings.enableEmoticons;
      if (tmp2) {
        tmp2 = _null2.enable_emoticons !== settings.enableEmoticons;
      }
      if (tmp2) {
        _null2.enable_emoticons = settings.enableEmoticons;
        c20 = true;
      }
      let tmp4 = null != settings.expireBehavior;
      if (tmp4) {
        tmp4 = _null2.expire_behavior !== settings.expireBehavior;
      }
      if (tmp4) {
        _null2.expire_behavior = settings.expireBehavior;
        c20 = true;
      }
      let tmp7 = null != settings.expireGracePeriod;
      if (tmp7) {
        tmp7 = _null2.expire_grace_period !== settings.expireGracePeriod;
      }
      if (tmp7) {
        _null2.expire_grace_period = settings.expireGracePeriod;
        c20 = true;
      }
      if (c20) {
        closure_23();
      }
    }
  },
  INTEGRATION_SETTINGS_UPDATE_WEBHOOK: function handleUpdateWebhookSettings(settings) {
    settings = settings.settings;
    if (null == _null3) {
      return false;
    } else {
      const obj = {};
      const merged = Object.assign(_null3);
      _null3 = obj;
      let tmp2 = null != settings.name;
      if (tmp2) {
        tmp2 = _null3.name !== settings.name;
      }
      if (tmp2) {
        _null3.name = settings.name;
        c20 = true;
      }
      let tmp4 = undefined !== settings.avatar;
      if (tmp4) {
        tmp4 = _null3.avatar !== settings.avatar;
      }
      if (tmp4) {
        _null3.avatar = settings.avatar;
        c20 = true;
      }
      let tmp7 = null != settings.channelId;
      if (tmp7) {
        tmp7 = _null3.channel_id !== settings.channelId;
      }
      if (tmp7) {
        _null3.channel_id = settings.channelId;
        c20 = true;
      }
      if (c20) {
        closure_23();
      }
    }
  },
  INTEGRATION_SETTINGS_START_EDITING_WEBHOOK: function handleStartEditingWebhook(webhookId) {
    webhookId = webhookId.webhookId;
    const found = closure_12.find((id) => id.id === webhookId);
    if (null == found) {
      return false;
    } else {
      c15 = found;
      c13 = null;
      c14 = null;
      errors = {};
      c20 = false;
    }
  },
  INTEGRATION_SETTINGS_STOP_EDITING_WEBHOOK: function handleStopEditingWebhook() {
    c15 = null;
    errors = {};
    c20 = false;
  },
  GUILD_SETTINGS_CLOSE: function handleClose() {
    c2 = null;
    closure_11 = [];
    closure_12 = [];
    c13 = null;
    c14 = null;
    c15 = null;
    OPEN = FormStates.CLOSED;
    c20 = false;
  },
  GUILD_SETTINGS_LOADED_INTEGRATIONS: function handleLoadedIntegrationsUpdate(integrations) {
    integrations = integrations.integrations;
    let diff1;
    if (null != _null) {
      if (tmp === _null.id) {
        if (OPEN !== FormStates.SUBMITTING) {
          c17 = false;
          function _loop(iter) {
            if (
              null ==
              items.find((id) => {
                if (id.id === iter.id) {
                  return true;
                }
              })
            ) {
              items.push(iter);
              let type;
              if (integrations != null) {
                type = integrations.type;
              }
              let tmp4 = iter.type === type;
              if (tmp4) {
                const account = iter.account;
                let id;
                if (account != null) {
                  id = account.id;
                }
                const account2 = integrations.account;
                let id1;
                if (account2 != null) {
                  id1 = account2.id;
                }
                tmp4 = id === id1;
              }
              if (tmp4) {
                integrations = iter;
              }
            }
          }
          const iter = integrations[Symbol.iterator]();
          while (iter !== undefined) {
            let _loopResult = _loop(iter.next());
            continue;
          }
          let diff = items.length - 1;
          diff1 = diff;
          if (0 <= diff) {
            do {
              let tmp7 = (function _loop2() {
                let id = tmp2;
                const found = integrations.find((id) => {
                  if (id.id === id.id) {
                    return true;
                  }
                });
                if (null != found) {
                  const obj = {};
                  const merged = Object.assign(tmp2);
                  const merged1 = Object.assign(found);
                  id = undefined;
                  if (integrations != null) {
                    id = integrations.id;
                  }
                  if (id !== obj.id) {
                    items[diff1] = obj;
                  } else if (false !== obj.enabled) {
                    if (!c20) {
                      integrations = obj;
                    }
                  }
                  integrations = null;
                } else {
                  let id1;
                  if (integrations != null) {
                    id1 = integrations.id;
                  }
                  if (id1 === tmp2.id) {
                    integrations = null;
                  }
                  items.splice(diff1, 1);
                }
              })();
              diff1 = diff - 1;
              diff = diff1;
            } while (0 <= diff1);
          }
          items = [];
          HermesBuiltin.arraySpread(items, 0);
          closure_23();
        }
      }
    }
    return false;
  },
  WEBHOOKS_UPDATE: function handleWebhooksUpdate(arg0) {
    ({ channelId: importDefault, webhooks } = arg0);
    let diff1;
    c16 = false;
    if (null != diff1) {
      if (tmp === diff1.id) {
        if (null != webhooks) {
          if (OPEN !== FormStates.SUBMITTING) {
            let diff = items.length - 1;
            diff1 = diff;
            if (0 <= diff) {
              do {
                let tmp2 = (function _loop3() {
                  let id = tmp2;
                  if (null != importDefault) {
                    let channel_id;
                    if (tmp2 != null) {
                      channel_id = tmp2.channel_id;
                    }
                    if (channel_id !== tmp3) {
                      return 1;
                    }
                  }
                  const found = webhooks.find((id) => {
                    if (id.id === id.id) {
                      return true;
                    }
                  });
                  if (null != found) {
                    const obj = {};
                    const merged = Object.assign(tmp2);
                    const merged1 = Object.assign(found);
                    items[diff1] = obj;
                    let tmp16 = c20;
                    if (!c20) {
                      id = undefined;
                      if (user != null) {
                        id = user.id;
                      }
                      tmp16 = id !== obj.id;
                    }
                    if (!tmp16) {
                      user = obj;
                    }
                  } else {
                    let id1;
                    if (user != null) {
                      id1 = user.id;
                    }
                    if (id1 === tmp2.id) {
                      user = null;
                    }
                    items.splice(diff1, 1);
                  }
                })();
                diff1 = diff - 1;
                diff = diff1;
              } while (0 <= diff1);
            }
            for (const item10015 of webhooks) {
              let tmp7 = (function _loop4(item10015) {
                if (
                  null ==
                  items.find((id) => {
                    if (id.id === item10015.id) {
                      return true;
                    }
                  })
                ) {
                  items.push(item10015);
                }
              })(item10015);
              continue;
            }
            items = [];
            HermesBuiltin.arraySpread(items, 0);
            closure_23();
          }
        }
      }
    }
  },
  INTEGRATION_SETTINGS_SUBMITTING: function handleSubmitting() {
    OPEN = FormStates.SUBMITTING;
    errors = {};
  },
  INTEGRATION_SETTINGS_SAVE_FAILURE: function handleSaveFailure(errors) {
    if (OPEN !== FormStates.SUBMITTING) {
      return false;
    } else {
      OPEN = tmp.OPEN;
      errors = errors.errors;
      if (errors == null) {
        errors = {};
      }
    }
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/integrations/GuildSettingsIntegrationsStore.tsx");

export default guildSettingsIntegrationsStore;
