// === Module 13031: MobileMarkdownPreviewExperiment ===

// Module 13031 (MobileMarkdownPreviewExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let closure_0 = ApexExperiment.createApexExperiment({ name: "2026-12-mobile-markdown-preview", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx");

export function useIsMobileMarkdownPreviewEnabled(ChatInputNativeComponent) {
  return closure_0.useConfig({ location: ChatInputNativeComponent }).enabled;
}