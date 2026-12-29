// === Module 14504: LaunchClient ===

// Module 14504 (LaunchClient)
import size from "module_2" /* 2 */;

const LaunchClient = { PHOENIX: "phoenix", LEGACY: "legacy" };
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/LaunchClient.tsx");

export { LaunchClient };
export function toLaunchClient(client) {
  return client === obj.PHOENIX ? obj.PHOENIX : obj.LEGACY;
}