// === Module 10709: ? ===

// Module 10709
import _mod10710 from "module_10710" /* 10710 */;
import useCommonVariables from "useCommonVariables" /* 10713 */;
import _mod10717 from "module_10717" /* 10717 */;
import _mod10718 from "module_10718" /* 10718 */;
import CarouselLayout from "CarouselLayout" /* 10719 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10710.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10717.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10718.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});