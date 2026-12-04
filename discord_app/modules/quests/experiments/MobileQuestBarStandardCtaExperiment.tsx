// === Module 17096: MobileQuestBarStandardCtaExperiment ===

// Module 17096 (MobileQuestBarStandardCtaExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-11-mobile-quest-bar-standard-cta", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/quests/experiments/MobileQuestBarStandardCtaExperiment.tsx");

export const MobileQuestBarStandardCtaExperiment = apexExperiment;