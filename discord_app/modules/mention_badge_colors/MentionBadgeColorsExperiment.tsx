// discord_app/modules/mention_badge_colors/MentionBadgeColorsExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

let closure_0 = ApexExperiment.createApexExperiment({
  name: "2026-12-contextual-mention-badge-colors",
  kind: "user",
  defaultConfig: { enabled: false, colorUnreadBar: false },
  variations: {
    0: { enabled: false, colorUnreadBar: false },
    1: { enabled: true, colorUnreadBar: true },
    2: { enabled: true, colorUnreadBar: true },
  },
});
const result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeColorsExperiment.tsx");

export function useMentionBadgeColorsConfig(location) {
  let autoTrackExposure = arg1;
  if (arg1 === undefined) {
    autoTrackExposure = true;
  }
  return closure_0.useConfig({ location }, { autoTrackExposure });
}
export function getMentionBadgeColorsConfig(mention_badge_color_store) {
  return closure_0.getConfig({ location: mention_badge_color_store }, { autoTrackExposure: false });
}
