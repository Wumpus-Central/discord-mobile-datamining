// === Module 6161: CheckpointCardColors ===

// Module 6161 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6159 */;
import _modDef6162 from "module_6162" /* 6162 */;
import _modDef6163 from "module_6163" /* 6163 */;
import _modDef6164 from "module_6164" /* 6164 */;
import _modDef6165 from "module_6165" /* 6165 */;
import _modDef6166 from "module_6166" /* 6166 */;
import _modDef6167 from "module_6167" /* 6167 */;
import _modDef6168 from "module_6168" /* 6168 */;
import _modDef6169 from "module_6169" /* 6169 */;
import _modDef6170 from "module_6170" /* 6170 */;
import _modDef6171 from "module_6171" /* 6171 */;
import _modDef6172 from "module_6172" /* 6172 */;
import _modDef6173 from "module_6173" /* 6173 */;
import _modDef6174 from "module_6174" /* 6174 */;
import _modDef6175 from "module_6175" /* 6175 */;
import _modDef6176 from "module_6176" /* 6176 */;
import _modDef6177 from "module_6177" /* 6177 */;
import _modDef6178 from "module_6178" /* 6178 */;
import _modDef6179 from "module_6179" /* 6179 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6180 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6165, clydeLogoImage: _modDef6166, clydeLogoStaticImage: _modDef6167 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6162, clydeLogoImage: _modDef6163, clydeLogoStaticImage: _modDef6164 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6168, clydeLogoImage: _modDef6169, clydeLogoStaticImage: _modDef6170 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6171, clydeLogoImage: _modDef6172, clydeLogoStaticImage: _modDef6173 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6174, clydeLogoImage: _modDef6175, clydeLogoStaticImage: _modDef6176 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6177, clydeLogoImage: _modDef6178, clydeLogoStaticImage: _modDef6179 } };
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