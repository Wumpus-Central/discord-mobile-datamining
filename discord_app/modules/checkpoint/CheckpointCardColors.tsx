// === Module 6103: CheckpointCardColors ===

// Module 6103 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6101 */;
import _modDef6104 from "module_6104" /* 6104 */;
import _modDef6105 from "module_6105" /* 6105 */;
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
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6122 */;
import size from "module_2" /* 2 */;

const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6107, clydeLogoImage: _modDef6108, clydeLogoStaticImage: _modDef6109 };
const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6104, clydeLogoImage: _modDef6105, clydeLogoStaticImage: _modDef6106 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6110, clydeLogoImage: _modDef6111, clydeLogoStaticImage: _modDef6112 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6113, clydeLogoImage: _modDef6114, clydeLogoStaticImage: _modDef6115 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6116, clydeLogoImage: _modDef6117, clydeLogoStaticImage: _modDef6118 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6119, clydeLogoImage: _modDef6120, clydeLogoStaticImage: _modDef6121 } };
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