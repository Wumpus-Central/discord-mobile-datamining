// === Module 5967: OpenInFavoritesGuildExperiment ===

// Module 5967 (OpenInFavoritesGuildExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-10-open-in-favorites-guild", defaultConfig: { openInFavoritesGuild: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { openInFavoritesGuild: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/favorites/OpenInFavoritesGuildExperiment.tsx");

export default apexExperiment;