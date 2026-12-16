// === Module 10550: useDisplayNameStylesEffectConfigs ===

// Module 10550 (useDisplayNameStylesEffectConfigs)
import util from "util" /* 1114 */;
import DisplayNameFont from "DisplayNameFont" /* 1400 */;
import _modDef3445 from "module_3445" /* 3445 */;
import useDisplayNameStylesEffectDefaultColorsDefault from "useDisplayNameStylesEffectDefaultColors" /* 10551 */;
import noop from "module_19" /* 19 */;

require = fn;
const DISPLAY_NAME_STYLES_EFFECT_NAMES = {};
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.SOLID] = _modDef3445.OpWJ3f;
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.GRADIENT] = _modDef3445["i9e/u1"];
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.NEON] = _modDef3445.x68b1F;
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.TOON] = _modDef3445.otpeeM;
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.POP] = _modDef3445.cjQOKb;
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.GUMMY] = _modDef3445.x9Gtie;
DISPLAY_NAME_STYLES_EFFECT_NAMES[fn(1401).DisplayNameEffect.PRISM] = _modDef3445["/M7psm"];
let closure_5 = { [fn(1401).DisplayNameEffect.SOLID]: 3, [fn(1401).DisplayNameEffect.GRADIENT]: 2.5, [fn(1401).DisplayNameEffect.GLOW]: 2.5, [fn(1401).DisplayNameEffect.PRISM]: 2.5, [fn(1401).DisplayNameEffect.NEON]: 3, [fn(1401).DisplayNameEffect.TOON]: 3, [fn(1401).DisplayNameEffect.POP]: 3, [fn(1401).DisplayNameEffect.GUMMY]: 3 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/display_name_styles/hooks/useDisplayNameStylesEffectConfigs.tsx");

export { DISPLAY_NAME_STYLES_EFFECT_NAMES };
export function useDisplayNameStylesEffectConfig(effectId) {
  const tmp = useDisplayNameStylesEffectDefaultColorsDefault()[effectId];
  importDefault = tmp;
  items = [effectId, tmp];
  return noop.useMemo(() => {
    const intl = util.intl;
    let OpWJ3f = obj[effectId];
    if (OpWJ3f == null) {
      OpWJ3f = _modDef3445.OpWJ3f;
    }
    obj = { name: intl.string(OpWJ3f), defaultColors: colors, previewStyles: { fontId: DisplayNameFont.DisplayNameFont.DEFAULT, effectId, colors }, minContrastRatio: null };
    let num = closure_5[effectId];
    if (num == null) {
      num = 3;
    }
    obj.minContrastRatio = num;
    return obj;
  }, items);
}