// === Module 6268: CheckpointCardColors ===

// Module 6268 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6266 */;
import _modDef6269 from "module_6269" /* 6269 */;
import _modDef6270 from "module_6270" /* 6270 */;
import _modDef6271 from "module_6271" /* 6271 */;
import _modDef6272 from "module_6272" /* 6272 */;
import _modDef6273 from "module_6273" /* 6273 */;
import _modDef6274 from "module_6274" /* 6274 */;
import _modDef6275 from "module_6275" /* 6275 */;
import _modDef6276 from "module_6276" /* 6276 */;
import _modDef6277 from "module_6277" /* 6277 */;
import _modDef6278 from "module_6278" /* 6278 */;
import _modDef6279 from "module_6279" /* 6279 */;
import _modDef6280 from "module_6280" /* 6280 */;
import _modDef6281 from "module_6281" /* 6281 */;
import _modDef6282 from "module_6282" /* 6282 */;
import _modDef6283 from "module_6283" /* 6283 */;
import _modDef6284 from "module_6284" /* 6284 */;
import _modDef6285 from "module_6285" /* 6285 */;
import _modDef6286 from "module_6286" /* 6286 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6287 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6272, clydeLogoImage: _modDef6273, clydeLogoStaticImage: _modDef6274 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6269, clydeLogoImage: _modDef6270, clydeLogoStaticImage: _modDef6271 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6275, clydeLogoImage: _modDef6276, clydeLogoStaticImage: _modDef6277 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6278, clydeLogoImage: _modDef6279, clydeLogoStaticImage: _modDef6280 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6281, clydeLogoImage: _modDef6282, clydeLogoStaticImage: _modDef6283 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6284, clydeLogoImage: _modDef6285, clydeLogoStaticImage: _modDef6286 } };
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