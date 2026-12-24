// === Module 10714: ? ===

// Module 10714
import _mod10715 from "module_10715" /* 10715 */;
import useCommonVariables from "useCommonVariables" /* 10718 */;
import _mod10722 from "module_10722" /* 10722 */;
import _mod10723 from "module_10723" /* 10723 */;
import CarouselLayout from "CarouselLayout" /* 10724 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10715.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10722.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10723.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});