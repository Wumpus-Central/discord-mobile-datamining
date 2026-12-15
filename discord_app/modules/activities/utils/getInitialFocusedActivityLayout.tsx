// === Module 14350: getInitialFocusedActivityLayout ===

// Module 14350 (getInitialFocusedActivityLayout)
import EmbeddedActivityFocusedLayout from "EmbeddedActivityFocusedLayout" /* 2153 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5500 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8382 */;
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