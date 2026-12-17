// === Module 1368: js_shim/shim ===

// Module 1368 (js_shim/shim)
import LIBDISCORE_JSI from "LIBDISCORE_JSI" /* 1369 */;
import initLibdiscore from "initLibdiscore" /* 1372 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("../discord_common/js/packages/libdiscore/js_shim/js/shim.native.tsx");

export function isBlockedDomain(arg0) {
  const BlockedDomainsStore = LIBDISCORE_JSI.BlockedDomainsStore;
  return BlockedDomainsStore.isBlockedDomain(arg0);
}
export function startFetchingBlockedDomains(combined) {
  const BlockedDomainsStore = LIBDISCORE_JSI.BlockedDomainsStore;
  const result = BlockedDomainsStore.startFetchingBlockedDomains(combined);
}
export function consumeLogs() {
  return LIBDISCORE_JSI.consumeLogs();
}
export function isUnsupportedBrowser() {
  return false;
}
export function getExperimentCacher() {
  return LIBDISCORE_JSI.ExperimentCacher;
}
export function getHttpClientAPI() {
  return LIBDISCORE_JSI.getHttpClientAPI();
}
export const rustMultiply = LIBDISCORE_JSI.rustMultiply;
export const crash = LIBDISCORE_JSI.crash;
export const generateLaunchSignature = LIBDISCORE_JSI.generateLaunchSignature;
export const getFluxApi = LIBDISCORE_JSI.getFluxApi;
export const isLibdiscoreInitialized = initLibdiscore.isLibdiscoreInitialized;
export function getApexLaunchLatch() {
  return LIBDISCORE_JSI.ApexLaunchLatch;
}