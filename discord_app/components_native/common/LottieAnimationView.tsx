// discord_app/components_native/common/LottieAnimationView.tsx
import AssetJsonUtils from "../../modules/asset_json/native/AssetJsonUtils.tsx";
import _modDef6643 from "../../../_runtime/metro/06643__.js";
import _objectWithoutProperties from "../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = ["source", "style", "collapsable"];
const View = fn(17).View;
const jsx = fn(21).jsx;
const PureComponent = noop.PureComponent;
class LottieAnimationView extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.animation = null;
    applyArgumentsResult.setRef = function setRef(animation) {
      applyArgumentsResult.animation = animation;
    };
    return applyArgumentsResult;
  }
}
const prototype = LottieAnimationView.prototype;
prototype["componentDidMount"] = function componentDidMount() {
  const self = this;
  this.stopWaiting = AssetJsonUtils.waitForLottieJson(this.props.source, () => self.forceUpdate());
};
prototype["componentWillUnmount"] = function componentWillUnmount() {
  const stopWaiting = this.stopWaiting;
  if (stopWaiting != null) {
    stopWaiting();
  }
};
prototype["play"] = function play() {
  if (null != this.animation) {
    const animation = this.animation;
    animation.play();
  }
};
prototype["reset"] = function reset() {
  if (null != this.animation) {
    const animation = this.animation;
    animation.reset();
  }
};
prototype["pause"] = function pause() {
  if (null != this.animation) {
    const animation = this.animation;
    animation.pause();
  }
};
prototype["resume"] = function resume() {
  if (null != this.animation) {
    const animation = this.animation;
    animation.resume();
  }
};
prototype["render"] = function render() {
  const props = this.props;
  const style = props.style;
  ({ source, collapsable } = props);
  const tmp = _objectWithoutProperties(props, closure_3);
  const lottieJson = AssetJsonUtils.loadLottieJson(source);
  if (null == lottieJson) {
    return null;
  } else {
    let tmp4;
    if (typeof lottieJson === "object") {
      if (!lottieJson.uri) {
        const obj2 = { aspectRatio: lottieJson.w / lottieJson.h };
        tmp4 = obj2;
      }
    }
    const obj3 = { style: null, collapsable: null, children: null };
    items = [tmp4, style];
    obj3.style = items;
    obj3.collapsable = collapsable;
    const obj4 = { ref: this.setRef, source: lottieJson, style: null };
    const items1 = [tmp4, style];
    obj4.style = items1;
    const merged = Object.assign(tmp);
    obj3.children = jsx(_modDef6643, { ref: this.setRef, source: lottieJson, style: null });
    return (
      <View style={null} collapsable={null}>
        {null}
      </View>
    );
  }
};
LottieAnimationView.defaultProps = { autoPlay: true, loop: true, collapsable: false };
const size = fn(2);
const result = size.fileFinishedImporting("components_native/common/LottieAnimationView.tsx");

export default LottieAnimationView;
