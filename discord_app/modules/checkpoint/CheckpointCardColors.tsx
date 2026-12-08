// === Module 6147: CheckpointCardColors ===

// Module 6147 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6145 */;
import _modDef6148 from "module_6148" /* 6148 */;
import _modDef6149 from "module_6149" /* 6149 */;
import _modDef6150 from "module_6150" /* 6150 */;
import _modDef6151 from "module_6151" /* 6151 */;
import _modDef6152 from "module_6152" /* 6152 */;
import _modDef6153 from "module_6153" /* 6153 */;
import _modDef6154 from "module_6154" /* 6154 */;
import _modDef6155 from "module_6155" /* 6155 */;
import _modDef6156 from "module_6156" /* 6156 */;
import _modDef6157 from "module_6157" /* 6157 */;
import _modDef6158 from "module_6158" /* 6158 */;
import _modDef6159 from "module_6159" /* 6159 */;
import _modDef6160 from "module_6160" /* 6160 */;
import _modDef6161 from "module_6161" /* 6161 */;
import _modDef6162 from "module_6162" /* 6162 */;
import _modDef6163 from "module_6163" /* 6163 */;
import _modDef6164 from "module_6164" /* 6164 */;
import _modDef6165 from "module_6165" /* 6165 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6166 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6151, clydeLogoImage: _modDef6152, clydeLogoStaticImage: _modDef6153 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6148, clydeLogoImage: _modDef6149, clydeLogoStaticImage: _modDef6150 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6154, clydeLogoImage: _modDef6155, clydeLogoStaticImage: _modDef6156 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6157, clydeLogoImage: _modDef6158, clydeLogoStaticImage: _modDef6159 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6160, clydeLogoImage: _modDef6161, clydeLogoStaticImage: _modDef6162 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6163, clydeLogoImage: _modDef6164, clydeLogoStaticImage: _modDef6165 } };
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