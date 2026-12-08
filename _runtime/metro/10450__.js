// === Module 10450: ? ===

// Module 10450
import _mod10451 from "module_10451" /* 10451 */;
import useCommonVariables from "useCommonVariables" /* 10454 */;
import _mod10458 from "module_10458" /* 10458 */;
import _mod10459 from "module_10459" /* 10459 */;
import CarouselLayout from "CarouselLayout" /* 10460 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10451.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10458.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10459.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});