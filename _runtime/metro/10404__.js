// === Module 10404: ? ===

// Module 10404
import _mod10405 from "module_10405" /* 10405 */;
import useCommonVariables from "useCommonVariables" /* 10408 */;
import _mod10412 from "module_10412" /* 10412 */;
import _mod10413 from "module_10413" /* 10413 */;
import CarouselLayout from "CarouselLayout" /* 10414 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10405.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10412.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10413.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});