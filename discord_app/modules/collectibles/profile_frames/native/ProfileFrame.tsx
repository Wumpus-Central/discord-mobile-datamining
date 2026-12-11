// discord_app/modules/collectibles/profile_frames/native/ProfileFrame.tsx
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import FramePreviewOverrideFrameDefault from "tooling/FramePreviewOverrideFrame.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
function ProfileFrameLayer(skuId) {
  const layer = skuId.layer;
  const overflowTop = skuId.overflowTop;
  const overflowBottom = skuId.overflowBottom;
  const overflowHorizontal = skuId.overflowHorizontal;
  ({ containerWidth, containerHeight } = skuId);
  const tmp = closure_9();
  const sum = containerWidth + 2 * overflowHorizontal;
  c4 = sum;
  const tmp5 = overflowTop(overflowBottom[6])({ skuId: skuId.skuId, layer, width: sum });
  const assetUrl = tmp5.assetUrl;
  const imageHeight = tmp5.imageHeight;
  items = [, , , , ,];
  ({ anchor: arr[0], type: arr[1], order: arr[2] } = layer);
  items[3] = overflowTop;
  items[4] = overflowBottom;
  items[5] = overflowHorizontal;
  const memo = overflowHorizontal.useMemo(() => {
    const rect = { left: -overflowHorizontal, right: -overflowHorizontal, zIndex: metroImportDefault[layer.order] };
    const type = layer.type;
    if ("staple" === type) {
      const obj = {};
      const merged = Object.assign(rect);
      let tmp12;
      if ("top" === layer.anchor) {
        tmp12 = -overflowTop;
      }
      obj.top = tmp12;
      let tmp14;
      if ("bottom" === layer.anchor) {
        tmp14 = -overflowBottom;
      }
      obj.bottom = tmp14;
      return obj;
    } else if ("rail" === type) {
      const obj2 = {};
      const merged1 = Object.assign(rect);
      let str2 = "center";
      if ("center" !== layer.anchor) {
        let str3 = "flex-end";
        if ("top" === layer.anchor) {
          str3 = "flex-start";
        }
        str2 = str3;
      }
      obj2.justifyContent = str2;
      return obj2;
    } else {
      const obj3 = {};
      const merged2 = Object.assign(rect);
      obj3.left = -tmp;
      return obj3;
    }
  }, items);
  let tmp7 = true === layer.responsive;
  if (tmp7) {
    tmp7 = "rail" === layer.type;
  }
  if (tmp7) {
    tmp7 = null != containerHeight;
  }
  if (tmp7) {
    tmp7 = containerWidth / containerHeight >= imageHeight;
  }
  if (0 !== imageHeight) {
    if (null != assetUrl) {
      if (!tmp7) {
        if ("border" === layer.type) {
          if (null != containerHeight) {
            if (0 !== containerHeight) {
              const _Math = Math;
              let obj2 = { style: null, children: null };
              const items1 = [tmp.layer, memo];
              obj2.style = items1;
              const _Array = Array;
              let obj3 = { length: Math.ceil(containerHeight / imageHeight) };
              obj2.children = Array.from(obj3, (arg0, key) => {
                const size = { source: { uri: assetUrl }, resizeMode: "cover", width, height: imageHeight };
                return jsx(
                  FastImageDefault,
                  { source: { uri: assetUrl }, resizeMode: "cover", width, height: imageHeight },
                  key,
                );
              });
              return <c4 style={null}>{null}</c4>;
            }
          }
          return null;
        } else {
          let obj = { style: null, children: null };
          const items2 = [tmp.layer, memo];
          obj.style = items2;
          let size = { source: null, resizeMode: "cover", width: null, height: null };
          const obj4 = { uri: assetUrl };
          size.source = obj4;
          size.width = sum;
          size.height = imageHeight;
          obj.children = jsx(overflowTop(overflowBottom[7]), {
            source: null,
            resizeMode: "cover",
            width: null,
            height: null,
          });
          return <c4 style={null}>{null}</c4>;
        }
      }
    }
  }
  return null;
}
function LiveProfileFrame(frame) {
  frame = frame.frame;
  const containerWidth = frame.containerWidth;
  ({ containerHeight: dependencyMap, profileThemeType } = frame);
  const frameOrder = frame.frameOrder;
  const filterLayer = frame.filterLayer;
  c6 = undefined;
  c7 = undefined;
  jsx = undefined;
  items = [frame.layers, frameOrder, profileThemeType, filterLayer];
  const memo = profileThemeType.useMemo(() => {
    const layers = frame.layers;
    return layers.filter((order) => {
      let result = null == frameOrder || tmp === order.order;
      if (result) {
        result = frame(containerHeight[6]).isProfileFrameLayerShown(order, profileThemeType, filterLayer);
        const obj = frame(containerHeight[6]);
      }
      return result;
    });
  }, items);
  if (0 !== memo.length) {
    if (0 !== containerWidth) {
      ({ overflowTop: c6, overflowBottom: c7, overflowHorizontal: c8 } = containerWidth(8847)(frame, containerWidth));
      let obj = {
        style: tmp.container,
        children: memo.map((layer) => (
          <ProfileFrameLayer
            key={layer.id}
            skuId={frame.skuId}
            layer={layer}
            overflowTop={overflowTop}
            overflowBottom={overflowBottom}
            overflowHorizontal={overflowHorizontal}
            containerWidth={containerWidth}
            containerHeight={containerHeight}
          />
        )),
      };
      return (
        <frameOrder style={tmp.container}>
          {memo.map((layer) => (
            <ProfileFrameLayer
              key={layer.id}
              skuId={frame.skuId}
              layer={layer}
              overflowTop={overflowTop}
              overflowBottom={overflowBottom}
              overflowHorizontal={overflowHorizontal}
              containerWidth={containerWidth}
              containerHeight={containerHeight}
            />
          ))}
        </frameOrder>
      );
    }
  }
  return null;
}
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
let closure_5 = fn(8849).useFramePreviewOverrideStore;
const ProfileFrameConstants = fn(8858);
({ PROFILE_FRAME_RESPONSIVE_RAIL_MIN_ASPECT_RATIO: closure_6, PROFILE_FRAME_Z_INDEX: metroImportDefault } =
  ProfileFrameConstants);
let jsx = fn(21).jsx;
const createStyles = fn(5242);
let obj2 = { container: null, layer: null };
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.pointerEvents = "none";
obj2.container = obj3;
let obj4 = {};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.alignItems = "center";
obj4.overflow = "hidden";
obj2.layer = obj4;
let closure_9 = createStyles.createStyles(obj2);
let size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/profile_frames/native/ProfileFrame.tsx");

export default function ProfileFrame(arg0) {
  const tmp = closure_5((override) => override.override);
  if (null != tmp) {
    const obj2 = { override: tmp };
    const merged = Object.assign(arg0);
    let tmp7 = jsx(FramePreviewOverrideFrameDefault, { override: tmp });
  } else {
    const obj = {};
    const merged1 = Object.assign(arg0);
    tmp7 = <LiveProfileFrame />;
  }
  return tmp7;
}
