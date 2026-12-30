// === Module 10713: ? ===

// Module 10713
import _mod10714 from "module_10714" /* 10714 */;
import useCommonVariables from "useCommonVariables" /* 10717 */;
import _mod10721 from "module_10721" /* 10721 */;
import _mod10722 from "module_10722" /* 10722 */;
import CarouselLayout from "CarouselLayout" /* 10723 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export default noop.forwardRef((defaultIndex, ref) => {
  const initProps = _mod10714.useInitProps(defaultIndex);
  const commonVariables = useCommonVariables.useCommonVariables(initProps);
  const obj4 = {};
  const merged = Object.assign(initProps);
  obj4.dataLength = initProps.dataLength;
  const propsErrorBoundary = _mod10721.usePropsErrorBoundary(obj4);
  const obj5 = { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) };
  return jsx(_mod10722.GlobalStateProvider, { value: { props: initProps, common: commonVariables }, children: jsx(CarouselLayout.CarouselLayout, { ref }) });
});