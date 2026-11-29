// === Module 11179: ? ===

// Module 11179
import _mod11180 from "module_11180" /* 11180 */;
import useCommonVariables from "useCommonVariables" /* 11183 */;
import _mod11187 from "module_11187" /* 11187 */;
import _mod11188 from "module_11188" /* 11188 */;
import CarouselLayout from "CarouselLayout" /* 11189 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod11180.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod11187.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod11188.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});