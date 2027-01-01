// === Module 10715: ? ===

// Module 10715
import _mod10716 from "module_10716" /* 10716 */;
import useCommonVariables from "useCommonVariables" /* 10719 */;
import _mod10723 from "module_10723" /* 10723 */;
import _mod10724 from "module_10724" /* 10724 */;
import CarouselLayout from "CarouselLayout" /* 10725 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10716.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10723.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10724.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});