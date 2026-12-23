// === Module 10711: ? ===

// Module 10711
import _mod10712 from "module_10712" /* 10712 */;
import useCommonVariables from "useCommonVariables" /* 10715 */;
import _mod10719 from "module_10719" /* 10719 */;
import _mod10720 from "module_10720" /* 10720 */;
import CarouselLayout from "CarouselLayout" /* 10721 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10712.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10719.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10720.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});