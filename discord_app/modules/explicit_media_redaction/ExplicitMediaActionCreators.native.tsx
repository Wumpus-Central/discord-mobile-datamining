// discord_app/modules/explicit_media_redaction/ExplicitMediaActionCreators.native.tsx
import util from "../../intl/index.native.tsx";
import asyncRequireImpl from "../../../_runtime/02128_asyncRequireImpl.js";
import actions_AlertActionCreatorsDefault from "../../actions/native/AlertActionCreators.tsx";
import ActionSheetActionCreatorsDefault from "../action_sheet/native/ActionSheetActionCreators.tsx";
import ExplicitMediaRedactionUtils from "ExplicitMediaRedactionUtils.tsx";
import ExplicitMediaFalsePositiveActionCreatorsDefault from "ExplicitMediaFalsePositiveActionCreators.tsx";
import PerUploadSensitiveMediaFeedbackExperiment from "experiments/PerUploadSensitiveMediaFeedbackExperiment.tsx";
import ExplicitMediaStore from "ExplicitMediaStore.tsx";

require = fn;
let closure_4 = fn(6728).EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_ACTION_SHEET_KEY;
const size = fn(2);
let result = size.fileFinishedImporting("modules/explicit_media_redaction/ExplicitMediaActionCreators.native.tsx");

export function handleSenderFalsePositiveFlow(channelId, messageId) {
  const obj = ExplicitMediaRedactionUtils;
  const result = obj.trackMediaRedactionAction({
    action:
      ExplicitMediaRedactionUtils.TrackMediaRedactionActionType.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_BUTTON_CLICKED,
    messageId,
    channelId,
  });
  if (ExplicitMediaStore.canSubmitFpReport(messageId)) {
    const result1 = PerUploadSensitiveMediaFeedbackExperiment.shouldRequirePerUploadSelection(
      ExplicitMediaStore.getFpMessageInfo(messageId).attachments.length,
    );
    const tmpResult = PerUploadSensitiveMediaFeedbackExperiment;
    const obj5 = { channelId, messageId, requiresSelection: result1 };
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(13078, dependencyMap.paths), closure_4, obj5);
  } else {
    const obj7 = { title: null, body: null, confirmText: null };
    const intl = util.intl;
    obj7.title = intl.string(util.t["iS/eFN"]);
    const intl2 = util.intl;
    obj7.body = intl2.string(util.t.YrjcgR);
    const intl3 = util.intl;
    obj7.confirmText = intl3.string(util.t.BddRzS);
    actions_AlertActionCreatorsDefault.show(obj7);
    const result2 = ExplicitMediaFalsePositiveActionCreatorsDefault.disableFalsePositiveButton(channelId, messageId);
  }
  const obj2 = {
    action:
      ExplicitMediaRedactionUtils.TrackMediaRedactionActionType.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_BUTTON_CLICKED,
    messageId,
    channelId,
  };
}
