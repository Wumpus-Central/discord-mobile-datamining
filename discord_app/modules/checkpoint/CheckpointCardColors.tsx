// === Module 6363: CheckpointCardColors ===

// Module 6363 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6361 */;
import _modDef6364 from "module_6364" /* 6364 */;
import _modDef6365 from "module_6365" /* 6365 */;
import _modDef6366 from "module_6366" /* 6366 */;
import _modDef6367 from "module_6367" /* 6367 */;
import _modDef6368 from "module_6368" /* 6368 */;
import _modDef6369 from "module_6369" /* 6369 */;
import _modDef6370 from "module_6370" /* 6370 */;
import _modDef6371 from "module_6371" /* 6371 */;
import _modDef6372 from "module_6372" /* 6372 */;
import _modDef6373 from "module_6373" /* 6373 */;
import _modDef6374 from "module_6374" /* 6374 */;
import _modDef6375 from "module_6375" /* 6375 */;
import _modDef6376 from "module_6376" /* 6376 */;
import _modDef6377 from "module_6377" /* 6377 */;
import _modDef6378 from "module_6378" /* 6378 */;
import _modDef6379 from "module_6379" /* 6379 */;
import _modDef6380 from "module_6380" /* 6380 */;
import _modDef6381 from "module_6381" /* 6381 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6382 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6367, clydeLogoImage: _modDef6368, clydeLogoStaticImage: _modDef6369 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6364, clydeLogoImage: _modDef6365, clydeLogoStaticImage: _modDef6366 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6370, clydeLogoImage: _modDef6371, clydeLogoStaticImage: _modDef6372 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6373, clydeLogoImage: _modDef6374, clydeLogoStaticImage: _modDef6375 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6376, clydeLogoImage: _modDef6377, clydeLogoStaticImage: _modDef6378 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6379, clydeLogoImage: _modDef6380, clydeLogoStaticImage: _modDef6381 } };
const result = size.fileFinishedImporting("modules/checkpoint/CheckpointCardColors.tsx");

export function getCharacterCardColorPalette(stateFromStores) {
  if (null == stateFromStores) {
    let NONE = CheckpointCardColorPalette.CheckpointCardColorPalette.NONE;
  } else {
    NONE = CheckpointTraitConfig.CHECKPOINT_BASE_TO_CARD_COLOR_PALETTE[stateFromStores.base];
    if (NONE == null) {
      NONE = CheckpointCardColorPalette.CheckpointCardColorPalette.NONE;
    }
  }
  return NONE;
}
export function getCardColors(characterCardColorPalette) {
  let tmp = closure_3[characterCardColorPalette];
  if (tmp == null) {
    tmp = obj2;
  }
  return tmp;
}