// discord_app/modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_0 = ApexExperiment.createApexExperiment({
  name: "2026-12-mobile-markdown-preview",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx");

export function useIsMobileMarkdownPreviewEnabled(ChatInputNativeComponent) {
  return closure_0.useConfig({ location: ChatInputNativeComponent }).enabled;
}
