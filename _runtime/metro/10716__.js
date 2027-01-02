// === Module 10716: ? ===

// Module 10716
import _mod10717 from "module_10717" /* 10717 */;
import useCommonVariables from "useCommonVariables" /* 10720 */;
import _mod10724 from "module_10724" /* 10724 */;
import _mod10725 from "module_10725" /* 10725 */;
import CarouselLayout from "CarouselLayout" /* 10726 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10717.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10724.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10725.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});