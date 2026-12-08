// _runtime/metro/05628__.js
import _mod19 from "00019__.js";
import _modDef5625 from "05625__.js";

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
        _modDef5625.trigger(arg0, {});
      },
      triggerPattern(arg0, arg1) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg1);
        _modDef5625.triggerPattern(arg0, {});
      },
      stop() {
        closure_1_1(5625).stop();
      },
      isSupported() {
        return closure_1_1(5625).isSupported();
      },
      playHaptic(arg0, arg1, arg2) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg2);
        return closure_0(5629).playHaptic(arg0, arg1, {});
      },
      impact(arg0, arg1, arg2) {
        const merged = Object.assign(enableVibrateFallback);
        const merged1 = Object.assign(arg2);
        _modDef5625.impact(arg0, arg1, {});
      },
      setEnabled: _modDef5625.setEnabled,
      isEnabled: _modDef5625.isEnabled,
      getSystemHapticStatus: _modDef5625.getSystemHapticStatus,
      playAHAP: _modDef5625.playAHAP,
    }),
    items,
  );
}
