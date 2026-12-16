// discord_app/modules/display_name_styles/getDisplayNameStylesFontName.tsx
import _modDef3445 from "intl/DisplayNameStyles.messages.js";
import _modDef4835 from "../hexagon_campaign/HexagonCampaign.messages.js";

const DISPLAY_NAME_STYLES_FONT_NAMES = {};
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.DEFAULT] = _modDef3445.ZEL6mz;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.CHERRY_BOMB] = _modDef3445.rN7cuX;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.CHICLE] = _modDef3445.CbHHnL;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.MUSEO_MODERNO] = _modDef3445.iEcEKO;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.NEO_CASTEL] = _modDef3445.DL7jLZ;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.PIXELIFY] = _modDef3445.jq4aRp;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.SINISTRE] = _modDef3445.jV9DN4;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.ZILLA_SLAB] = _modDef3445.KMR8rT;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.PLAYPEN_SANS] = _modDef3445.RP8HFf;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.ORBITRON] = _modDef3445.pwbAIk;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.NEW_ROCKER] = _modDef3445["Llo/Ia"];
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.KALAM] = _modDef3445.t9Les4;
DISPLAY_NAME_STYLES_FONT_NAMES[fn(1400).DisplayNameFont.HEXAGON] = _modDef4835.ALTlzk;
const size = fn(2);
const result = size.fileFinishedImporting("modules/display_name_styles/getDisplayNameStylesFontName.tsx");

export default function getDisplayNameStylesFontName(arg0) {
  let ZEL6mz = obj[arg0];
  if (ZEL6mz == null) {
    ZEL6mz = _modDef3445.ZEL6mz;
  }
  return ZEL6mz;
}
export { DISPLAY_NAME_STYLES_FONT_NAMES };
