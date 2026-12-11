// === Module 14254: getInitialFocusedActivityLayout ===

// Module 14254 (getInitialFocusedActivityLayout)
import EmbeddedActivityFocusedLayout from "EmbeddedActivityFocusedLayout" /* 2153 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5439 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8310 */;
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