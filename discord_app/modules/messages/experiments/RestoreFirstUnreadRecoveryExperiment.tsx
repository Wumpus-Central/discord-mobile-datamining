// discord_app/modules/messages/experiments/RestoreFirstUnreadRecoveryExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const config = ApexExperiment.createApexExperiment({
  name: "2026-10-restore-first-unread-recovery",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/messages/experiments/RestoreFirstUnreadRecoveryExperiment.tsx");

export function isRestoreFirstUnreadRecoveryEnabled() {
  return config.getConfig({ location: "MessageManager.restoreFirstUnread" }).enabled;
}
