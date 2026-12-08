// === Module 14169: getInitialFocusedActivityLayout ===

// Module 14169 (getInitialFocusedActivityLayout)
import EmbeddedActivityFocusedLayout from "EmbeddedActivityFocusedLayout" /* 2152 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5387 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8253 */;
import size from "module_2" /* 2 */;

const FocusedActivityLayouts = ActivityPanelConstants.FocusedActivityLayouts;
const result = size.fileFinishedImporting("modules/activities/utils/getInitialFocusedActivityLayout.tsx");

export default function getInitialFocusedActivityLayout(embeddedActivityConfig) {
  embeddedActivityConfig = embeddedActivityConfig.embeddedActivityConfig;
  if (embeddedActivityConfig.commandOrigin !== ApplicationCommandTypes.CommandOrigin.APP_DMS_ENTRY_POINT_COMMAND_BUTTON) {
    let prop;
    if (embeddedActivityConfig != null) {
      prop = embeddedActivityConfig.default_focused_layout;
    }
    if (prop !== EmbeddedActivityFocusedLayout.EmbeddedActivityFocusedLayout.NO_CHAT) {
      let NO_CHAT = FocusedActivityLayouts.RESIZABLE;
    }
    return NO_CHAT;
  }
  NO_CHAT = FocusedActivityLayouts.NO_CHAT;
};