// discord_app/modules/zoom_layout/ZoomLayout.android.tsx
import ZoomLayoutNativeComponentDefault from "../../../discord_common/js/packages/rtn-codegen/js/ZoomLayoutNativeComponent.tsx";
import noop from "../../../_runtime/metro/00019__.js";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/zoom_layout/ZoomLayout.android.tsx");

export default function ZoomLayout(ref) {
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  ref = noop.useRef(null);
  const imperativeHandle = noop.useImperativeHandle(ref.ref, () => ({
    unzoom() {
      let obj = arg0;
      if (arg0 === undefined) {
        obj = {};
      }
      let flag = obj.animated;
      if (flag === undefined) {
        flag = true;
      }
      if (null != ref.current) {
        const Commands = ref(dependencyMap[2]).Commands;
        Commands.unzoom(tmp.current, flag);
      }
    },
  }));
  let obj = {};
  const merged1 = Object.assign(merged);
  obj.ref = ref;
  return jsx(ZoomLayoutNativeComponentDefault, {});
}
