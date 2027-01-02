// === Module 15847: MessageSurveyActions ===

// Module 15847 (MessageSurveyActions)
import SurveyActionTypes from "SurveyActionTypes" /* 5778 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/MessageSurveyActions.tsx");

export function fireMessageSendSurvey(hasClipUpload) {
  if (hasClipUpload.hasClipUpload) {
    let EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.CLIP_SHARED;
    let tmp3 = require;
  } else if (tmp) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.GIF_MESSAGE_SENT;
    tmp3 = require;
  } else if (tmp2) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.STICKER_MESSAGE_SENT;
    tmp3 = require;
  } else if (arr.length > 0) {
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.MESSAGE_ATTACHMENT_SENT;
    tmp3 = require;
  } else if (arr2.length > 0) {
    tmp3 = require;
    EMOJI_MESSAGE_SENT = SurveyActionTypes.SurveyActionTypes.EMOJI_MESSAGE_SENT;
  }
  tmp3(5765).fireSurveyAction(EMOJI_MESSAGE_SENT);
  const tmp3Result = tmp3(5765);
}