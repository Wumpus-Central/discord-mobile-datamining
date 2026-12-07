// === Module 10440: ? ===

// Module 10440
import _mod10441 from "module_10441" /* 10441 */;
import useCommonVariables from "useCommonVariables" /* 10444 */;
import _mod10448 from "module_10448" /* 10448 */;
import _mod10449 from "module_10449" /* 10449 */;
import CarouselLayout from "CarouselLayout" /* 10450 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10441.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10448.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10449.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});