// discord_common/js/packages/rtn-codegen/js/ChatInputNativeComponent.tsx
import _mod26 from "../../../../../_runtime/metro/00026__.js";
import renderElement from "../../../../../_runtime/00114_renderElement.js";
import get_ActivityIndicator from "../../../../../_runtime/metro/00017__.js";
import weakSet from "../../../../../_runtime/00106_weakSet.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

({ codegenNativeCommands, codegenNativeComponent } = get_ActivityIndicator);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDChatInput", directEventTypes: { topChangeContentSize: { registrationName: "onChangeContentSize" }, topEndBlur: { registrationName: "onEndBlur" }, topBeginFocus: { registrationName: "onBeginFocus" }, topSelectionOrTextChange: { registrationName: "onSelectionOrTextChange" }, topTextFlushed: { registrationName: "onTextFlushed" }, topPasteImage: { registrationName: "onPasteImage" }, topPasteCommand: { registrationName: "onPasteCommand" }, topRequestSend: { registrationName: "onRequestSend" }, topTapAction: { registrationName: "onTapAction" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onChangeContentSize: true, onEndBlur: true, onBeginFocus: true, onSelectionOrTextChange: true, onTextFlushed: true, onPasteImage: true, onPasteCommand: true, onRequestSend: true, onTapAction: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { textColor: _mod26.colorAttribute, editable: true, shouldShowCursor: true, placeholder: true, placeholderColor: _mod26.colorAttribute, markAsSpoilerTitle: true, showFormatMenu: true, markdownPreviewEnabled: true, emojiPreviewEnabled: true, keyboardAppearance: true, selectionColor: _mod26.colorAttribute, setNoExtractUI: true, keyboardType: true, maxHeight: true, verticalInset: true };
const value = module_65.get("DCDChatInput", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/ChatInputNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = {
  backspace(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "backspace", []);
  },
  blur(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "blur", []);
  },
  focus(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "focus", []);
  },
  openCustomKeyboard(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "openCustomKeyboard", []);
  },
  closeCustomKeyboard(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "closeCustomKeyboard", []);
  },
  openSystemKeyboard(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "openSystemKeyboard", []);
  },
  replaceRange(nodeFromPublicInstance, arg1, arg2, arg3, arg4, arg5, arg6) {
    items = [arg1, arg2, arg3, arg4, arg5, arg6];
    renderElement.dispatchCommand(nodeFromPublicInstance, "replaceRange", items);
  },
  setSelectedRange(nodeFromPublicInstance, arg1, arg2) {
    items = [arg1, arg2];
    renderElement.dispatchCommand(nodeFromPublicInstance, "setSelectedRange", items);
  },
  setText(nodeFromPublicInstance, arg1) {
    items = [arg1];
    renderElement.dispatchCommand(nodeFromPublicInstance, "setText", items);
  },
  flushText(nodeFromPublicInstance, arg1) {
    items = [arg1];
    renderElement.dispatchCommand(nodeFromPublicInstance, "flushText", items);
  },
  updateTextBlocks(nodeFromPublicInstance, arg1, arg2) {
    items = [arg1, arg2];
    renderElement.dispatchCommand(nodeFromPublicInstance, "updateTextBlocks", items);
  }
};