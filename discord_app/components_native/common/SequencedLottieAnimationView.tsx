// discord_app/components_native/common/SequencedLottieAnimationView.tsx
import AssetJsonUtils from "../../modules/asset_json/native/AssetJsonUtils.tsx";
import _modDef6644 from "../../../_runtime/metro/06644__.js";
import _objectWithoutProperties from "../../../_runtime/metro/00109__objectWithoutProperties.js";
import noop from "../../../_runtime/metro/00019__.js";

require = fn;
let closure_3 = ["source", "style"];
const View = fn(17).View;
const jsx = fn(21).jsx;
const PureComponent = noop.PureComponent;
class SequencedLottieAnimationView extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.animationRef = null;
    applyArgumentsResult.currentScene = applyArgumentsResult.props.nextScene;
    applyArgumentsResult.isUnmounted = false;
    applyArgumentsResult.handleComplete = function handleComplete() {
      const onSceneComplete = applyArgumentsResult.props.onSceneComplete;
      if (null != onSceneComplete) {
        onSceneComplete(applyArgumentsResult.currentScene);
      }
    };
    applyArgumentsResult.handleSetRef = function handleSetRef(animationRef) {
      applyArgumentsResult.animationRef = animationRef;
    };
    return applyArgumentsResult;
  }
}
const prototype = SequencedLottieAnimationView.prototype;
prototype["componentDidMount"] = function componentDidMount() {
  const self = this;
  const props = this.props;
  this.playScene(props.nextScene);
  this.stopWaiting = AssetJsonUtils.waitForLottieJson(props.source, () =>
    self.forceUpdate(() => self.playScene(self.currentScene)),
  );
};
prototype["componentWillUnmount"] = function componentWillUnmount() {
  const stopWaiting = this.stopWaiting;
  if (stopWaiting != null) {
    stopWaiting();
  }
};
prototype["componentDidUpdate"] = function componentDidUpdate() {
  const self = this;
  const nextScene = this.props.nextScene;
  if (nextScene !== this.currentScene) {
    self.playScene(nextScene);
  }
};
prototype["playScene"] = function playScene(nextScene) {
  const self = this;
  const sceneSegments = this.props.sceneSegments;
  let tmp3 = null == this.animationRef;
  if (!tmp3) {
    tmp3 = nextScene !== self.currentScene && tmp.BEG === tmp2.BEG && tmp.END === tmp2.END;
    const tmp4 = nextScene !== self.currentScene && tmp.BEG === tmp2.BEG && tmp.END === tmp2.END;
  }
  if (!tmp3) {
    const animationRef = self.animationRef;
    animationRef.play(tmp.BEG, tmp.END);
  }
  self.currentScene = nextScene;
};
prototype["render"] = function render() {
  const props = this.props;
  const style = props.style;
  const tmp = _objectWithoutProperties(props, closure_3);
  const lottieJson = AssetJsonUtils.loadLottieJson(props.source);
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
    const obj3 = { style: null, children: null };
    items = [tmp4, style];
    obj3.style = items;
    const obj7 = { source: lottieJson, style: null };
    const items1 = [tmp4, style];
    obj7.style = items1;
    const merged = Object.assign(tmp);
    ({ handleSetRef: obj4.ref, handleComplete: obj4.onAnimationFinish } = this);
    obj3.children = jsx(_modDef6644, { source: lottieJson, style: null });
    return <View style={null}>{null}</View>;
  }
};
SequencedLottieAnimationView.defaultProps = { autoPlay: true };
const size = fn(2);
const result = size.fileFinishedImporting("components_native/common/SequencedLottieAnimationView.tsx");

export default SequencedLottieAnimationView;
