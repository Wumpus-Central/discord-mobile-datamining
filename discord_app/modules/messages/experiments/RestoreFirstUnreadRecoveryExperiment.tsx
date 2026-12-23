// === Module 9275: RestoreFirstUnreadRecoveryExperiment ===

// Module 9275 (RestoreFirstUnreadRecoveryExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const config = ApexExperiment.createApexExperiment({ name: "2026-10-restore-first-unread-recovery", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/messages/experiments/RestoreFirstUnreadRecoveryExperiment.tsx");

export function isRestoreFirstUnreadRecoveryEnabled() {
  return config.getConfig({ location: "MessageManager.restoreFirstUnread" }).enabled;
}