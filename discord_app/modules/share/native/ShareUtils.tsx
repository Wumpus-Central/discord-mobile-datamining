// discord_app/modules/share/native/ShareUtils.tsx
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import CircleInformationIcon from "../../../design/components/Icon/native/redesign/generated/CircleInformationIcon.tsx";
import UploadPlatform from "../../media_uploads/UploadPlatform.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_6 = async function _sendShareMessage() {
  ({ attachments: closure_130_0, channel: closure_130_1, comment: closure_130_2 } = closure_0);
  await "formatToPlainString";
  const id = closure_130_1.id;
  closure_130_4 = closure_130_0.map((uri) => {
    const size = {
      uri: uri.uri,
      originalUri: uri.uri,
      mimeType: uri.mimeType,
      filename: uri.name,
      platform: closure_0(6735).UploadPlatform.REACT_NATIVE,
      width: null,
      height: null,
      preTranscodeSourceSize: null,
    };
    ({ width: obj.width, height: obj.height, originalSize: obj.preTranscodeSourceSize } = uri);
    const cloudUpload = new closure_0(6733).CloudUpload(size, guildId.id);
    let flag = uri.spoiler;
    if (flag == null) {
      flag = false;
    }
    cloudUpload.spoiler = flag;
    let description = uri.description;
    if (description == null) {
      description = null;
    }
    cloudUpload.description = description;
    return cloudUpload;
  });
  c1 = closure_130_2;
  if (closure_130_2 == null) {
    c1 = "";
  }
  closure_130_5 = closure_131_1(closure_131_2[9]).parse(closure_130_1, c1);
  if (closure_130_4.length > 0) {
    closure_131_1(closure_131_2[6]).clearAll(id, closure_131_4.ChannelMessage);
    closure_131_1(closure_131_2[6]);
  }
  const future = new closure_131_0(closure_131_2[10]).Future();
  closure_130_6 = future;
  await closure_131_1(closure_131_2[11]).sendMessage(closure_130_1.id, closure_130_5, false, {
    location: closure_131_5.SHARE_MODAL,
    doNotNotifyOnError: true,
    attachmentsToUpload: closure_130_4,
    onAttachmentUploadError(file, code, reason) {
      const obj = { uploadError: { file, guildId: guildId.getGuildId(), code, reason } };
      closure_1_6.reject(obj);
      const obj2 = { file, guildId: guildId.getGuildId(), code, reason };
      guildId(10184).setUploads({ channelId, uploads, draftType: uploads.ChannelMessage, resetState: true });
      const obj3 = guildId(10184);
      const obj4 = { channelId, uploads, draftType: uploads.ChannelMessage, resetState: true };
      guildId(8476).saveDraft(channelId, dependencyMap, uploads.ChannelMessage);
    },
  });
  closure_130_6.resolve(undefined);
  return closure_130_6.promise;
};
const DraftType = fn(8451).DraftType;
const MessageSendLocation = fn(5403).MessageSendLocation;
let size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareUtils.tsx");

export function getSharedAttachmentUploadItem(attachment) {
  const size = {
    uri: attachment.uri,
    originalUri: attachment.uri,
    mimeType: attachment.mimeType,
    filename: attachment.name,
    platform: UploadPlatform.UploadPlatform.REACT_NATIVE,
    width: attachment.width,
    height: attachment.height,
    preTranscodeSourceSize: attachment.originalSize,
  };
  return size;
}
export function showInformationToast(intl) {
  const obj2 = { text: intl, icon: null };
  const combined = "INFORMATION_TOAST-" + intl;
  obj2.icon = CircleInformationIcon.CircleInformationIcon;
  ToastActionCreatorsDefault.open(combined, obj2);
}
export function sendShareMessage() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
