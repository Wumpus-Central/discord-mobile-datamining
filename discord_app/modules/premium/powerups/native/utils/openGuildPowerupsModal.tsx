// === Module 13351: openGuildPowerupsModal ===

// Module 13351 (openGuildPowerupsModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const guild_powerups_modal_key = "guild_powerups_modal_key";
let c5 = 0;
const result = size.fileFinishedImporting("modules/premium/powerups/native/utils/openGuildPowerupsModal.tsx");

export default function openGuildPowerupsModal(navigationParams) {
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  let tmp3 = guild_powerups_modal_key;
  if (null != merged.autoOpenPerkId) {
    if (null != combined) {
      NavigationRouteUtils;
    }
    const sum = c5 + 1;
    c5 = sum;
    const _HermesInternal = HermesInternal;
    combined = "" + tmp2 + "_auto_open_" + sum;
    tmp3 = combined;
  }
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = {};
  const merged1 = Object.assign(merged);
  obj3.modalKey = tmp3;
  obj2.pushLazy(asyncRequireImpl(13352, dependencyMap.paths), obj3, tmp3, navigationParams.navigationParams);
  const tmp12 = asyncRequireImpl(13352, dependencyMap.paths);
};