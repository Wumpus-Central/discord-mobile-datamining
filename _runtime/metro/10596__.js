// === Module 10596: ? ===

// Module 10596
import _mod10597 from "module_10597" /* 10597 */;
import useCommonVariables from "useCommonVariables" /* 10600 */;
import _mod10604 from "module_10604" /* 10604 */;
import _mod10605 from "module_10605" /* 10605 */;
import CarouselLayout from "CarouselLayout" /* 10606 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10597.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10604.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10605.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});