// === Module 13540: MobileMarkdownPreviewExperiment ===

// Module 13540 (MobileMarkdownPreviewExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let closure_0 = ApexExperiment.createApexExperiment({ name: "2026-12-mobile-markdown-preview", kind: "user", defaultConfig: { stylingEnabled: false, emojiPreviewEnabled: false }, variations: { 0: { stylingEnabled: false, emojiPreviewEnabled: false }, 1: { stylingEnabled: true, emojiPreviewEnabled: true }, 2: { stylingEnabled: true, emojiPreviewEnabled: false } } });
const result = size.fileFinishedImporting("modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx");

export function useMobileMarkdownPreviewConfig(ChatInputNativeComponent) {
  return closure_0.useConfig({ location: ChatInputNativeComponent });
}