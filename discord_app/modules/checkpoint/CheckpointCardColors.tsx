// === Module 6283: CheckpointCardColors ===

// Module 6283 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6281 */;
import _modDef6284 from "module_6284" /* 6284 */;
import _modDef6285 from "module_6285" /* 6285 */;
import _modDef6286 from "module_6286" /* 6286 */;
import _modDef6287 from "module_6287" /* 6287 */;
import _modDef6288 from "module_6288" /* 6288 */;
import _modDef6289 from "module_6289" /* 6289 */;
import _modDef6290 from "module_6290" /* 6290 */;
import _modDef6291 from "module_6291" /* 6291 */;
import _modDef6292 from "module_6292" /* 6292 */;
import _modDef6293 from "module_6293" /* 6293 */;
import _modDef6294 from "module_6294" /* 6294 */;
import _modDef6295 from "module_6295" /* 6295 */;
import _modDef6296 from "module_6296" /* 6296 */;
import _modDef6297 from "module_6297" /* 6297 */;
import _modDef6298 from "module_6298" /* 6298 */;
import _modDef6299 from "module_6299" /* 6299 */;
import _modDef6300 from "module_6300" /* 6300 */;
import _modDef6301 from "module_6301" /* 6301 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6302 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6287, clydeLogoImage: _modDef6288, clydeLogoStaticImage: _modDef6289 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6284, clydeLogoImage: _modDef6285, clydeLogoStaticImage: _modDef6286 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6290, clydeLogoImage: _modDef6291, clydeLogoStaticImage: _modDef6292 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6293, clydeLogoImage: _modDef6294, clydeLogoStaticImage: _modDef6295 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6296, clydeLogoImage: _modDef6297, clydeLogoStaticImage: _modDef6298 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6299, clydeLogoImage: _modDef6300, clydeLogoStaticImage: _modDef6301 } };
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