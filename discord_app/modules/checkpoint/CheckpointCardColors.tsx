// === Module 6195: CheckpointCardColors ===

// Module 6195 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6193 */;
import _modDef6196 from "module_6196" /* 6196 */;
import _modDef6197 from "module_6197" /* 6197 */;
import _modDef6198 from "module_6198" /* 6198 */;
import _modDef6199 from "module_6199" /* 6199 */;
import _modDef6200 from "module_6200" /* 6200 */;
import _modDef6201 from "module_6201" /* 6201 */;
import _modDef6202 from "module_6202" /* 6202 */;
import _modDef6203 from "module_6203" /* 6203 */;
import _modDef6204 from "module_6204" /* 6204 */;
import _modDef6205 from "module_6205" /* 6205 */;
import _modDef6206 from "module_6206" /* 6206 */;
import _modDef6207 from "module_6207" /* 6207 */;
import _modDef6208 from "module_6208" /* 6208 */;
import _modDef6209 from "module_6209" /* 6209 */;
import _modDef6210 from "module_6210" /* 6210 */;
import _modDef6211 from "module_6211" /* 6211 */;
import _modDef6212 from "module_6212" /* 6212 */;
import _modDef6213 from "module_6213" /* 6213 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6214 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6199, clydeLogoImage: _modDef6200, clydeLogoStaticImage: _modDef6201 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6196, clydeLogoImage: _modDef6197, clydeLogoStaticImage: _modDef6198 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6202, clydeLogoImage: _modDef6203, clydeLogoStaticImage: _modDef6204 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6205, clydeLogoImage: _modDef6206, clydeLogoStaticImage: _modDef6207 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6208, clydeLogoImage: _modDef6209, clydeLogoStaticImage: _modDef6210 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6211, clydeLogoImage: _modDef6212, clydeLogoStaticImage: _modDef6213 } };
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