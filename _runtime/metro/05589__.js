// _runtime/metro/05589__.js
import _mod19 from "00019__.js";
import _modDef5586 from "05586__.js";

const useMemo = _mod19.useMemo;

export function useHaptics(enableVibrateFallback) {
  closure_0 = enableVibrateFallback;
  let prop;
  if (enableVibrateFallback != null) {
    prop = enableVibrateFallback.enableVibrateFallback;
  }
  let prop1;
  if (enableVibrateFallback != null) {
    prop1 = enableVibrateFallback.ignoreAndroidSystemSettings;
  }
  items = [prop, prop1];
  return useMemo(
    () => ({
      trigger(arg0, arg1) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg1);
        _modDef5586.trigger(arg0, {});
      },
      triggerPattern(arg0, arg1) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg1);
        _modDef5586.triggerPattern(arg0, {});
      },
      stop() {
        closure_1_1(5586).stop();
      },
      isSupported() {
        return closure_1_1(5586).isSupported();
      },
      playHaptic(arg0, arg1, arg2) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg2);
        return closure_0(5590).playHaptic(arg0, arg1, {});
      },
      impact(arg0, arg1, arg2) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg2);
        _modDef5586.impact(arg0, arg1, {});
      },
      setEnabled: _modDef5586.setEnabled,
      isEnabled: _modDef5586.isEnabled,
      getSystemHapticStatus: _modDef5586.getSystemHapticStatus,
      playAHAP: _modDef5586.playAHAP,
    }),
    items,
  );
}
