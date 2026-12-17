// discord_app/modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_0 = ApexExperiment.createApexExperiment({
  name: "2026-12-mobile-markdown-preview",
  kind: "user",
  defaultConfig: { stylingEnabled: false, emojiPreviewEnabled: false },
  variations: {
    0: { stylingEnabled: false, emojiPreviewEnabled: false },
    1: { stylingEnabled: true, emojiPreviewEnabled: true },
    2: { stylingEnabled: true, emojiPreviewEnabled: false },
  },
});
const result = size.fileFinishedImporting("modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx");

export function useMobileMarkdownPreviewConfig(ChatInputNativeComponent) {
  return closure_0.useConfig({ location: ChatInputNativeComponent });
}
