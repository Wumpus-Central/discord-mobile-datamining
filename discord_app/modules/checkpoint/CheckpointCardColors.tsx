// === Module 6105: CheckpointCardColors ===

// Module 6105 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6103 */;
import _modDef6106 from "module_6106" /* 6106 */;
import _modDef6107 from "module_6107" /* 6107 */;
import _modDef6108 from "module_6108" /* 6108 */;
import _modDef6109 from "module_6109" /* 6109 */;
import _modDef6110 from "module_6110" /* 6110 */;
import _modDef6111 from "module_6111" /* 6111 */;
import _modDef6112 from "module_6112" /* 6112 */;
import _modDef6113 from "module_6113" /* 6113 */;
import _modDef6114 from "module_6114" /* 6114 */;
import _modDef6115 from "module_6115" /* 6115 */;
import _modDef6116 from "module_6116" /* 6116 */;
import _modDef6117 from "module_6117" /* 6117 */;
import _modDef6118 from "module_6118" /* 6118 */;
import _modDef6119 from "module_6119" /* 6119 */;
import _modDef6120 from "module_6120" /* 6120 */;
import _modDef6121 from "module_6121" /* 6121 */;
import _modDef6122 from "module_6122" /* 6122 */;
import _modDef6123 from "module_6123" /* 6123 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6124 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6109, clydeLogoImage: _modDef6110, clydeLogoStaticImage: _modDef6111 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6106, clydeLogoImage: _modDef6107, clydeLogoStaticImage: _modDef6108 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6112, clydeLogoImage: _modDef6113, clydeLogoStaticImage: _modDef6114 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6115, clydeLogoImage: _modDef6116, clydeLogoStaticImage: _modDef6117 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6118, clydeLogoImage: _modDef6119, clydeLogoStaticImage: _modDef6120 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6121, clydeLogoImage: _modDef6122, clydeLogoStaticImage: _modDef6123 } };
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