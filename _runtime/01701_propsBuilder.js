// === Module 1701: propsBuilder ===

// Module 1701 (propsBuilder)
import _mod1680 from "module_1680" /* 1680 */;
import _modDef1702 from "module_1702" /* 1702 */;

let closure_3 = { code: "(function pnpm_propsBuilderTs1(value,context){let[configValue]=this.__closure;return configValue.process(value,context);})" };
const STYLE_PROPERTIES_CONFIG = _mod1680.STYLE_PROPERTIES_CONFIG;

export function createNativePropsBuilder(config) {
  closure_0 = config;
  return _modDef1702({
    config,
    processConfigValue(arg0) {
      let as = arg0;
      if (true === arg0) {
        return tmp;
      } else {
        if (obj.isConfigPropertyAlias(as)) {
          as = as.as;
        } else {
          if (tmp2Result.hasValueProcessor(as)) {
            items = [closure_3, as];
            [tmp7, tmp8] = items;
            function pnpm_propsBuilderTs1(arg0, arg1) {
              return config.process(arg0, arg1);
            }
            const items1 = [tmp8];
            pnpm_propsBuilderTs1.__closure = items1;
            pnpm_propsBuilderTs1.__workletHash = 12070742086007;
            pnpm_propsBuilderTs1.__initData = tmp7;
          }
          tmp2Result = STYLE_PROPERTIES_CONFIG(1683);
        }
        obj = STYLE_PROPERTIES_CONFIG(1683);
      }
    }
  });
}
export const stylePropsBuilder = _modDef1702({
  config: STYLE_PROPERTIES_CONFIG,
  processConfigValue(arg0) {
    let as = arg0;
    if (true === arg0) {
      return tmp;
    } else {
      if (obj.isConfigPropertyAlias(as)) {
        as = as.as;
      } else {
        if (tmp2Result.hasValueProcessor(as)) {
          items = [closure_3, as];
          [tmp7, tmp8] = items;
          function pnpm_propsBuilderTs1(arg0, arg1) {
            return config.process(arg0, arg1);
          }
          const items1 = [tmp8];
          pnpm_propsBuilderTs1.__closure = items1;
          pnpm_propsBuilderTs1.__workletHash = 12070742086007;
          pnpm_propsBuilderTs1.__initData = tmp7;
        }
        tmp2Result = STYLE_PROPERTIES_CONFIG(1683);
      }
      obj = STYLE_PROPERTIES_CONFIG(1683);
    }
  }
});