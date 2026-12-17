// discord_app/modules/favorites/OpenInFavoritesGuildExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const obj = {
  kind: "user",
  name: "2026-10-open-in-favorites-guild",
  defaultConfig: { openInFavoritesGuild: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { openInFavoritesGuild: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/favorites/OpenInFavoritesGuildExperiment.tsx");

export default apexExperiment;
