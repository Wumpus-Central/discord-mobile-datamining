// discord_app/components_native/common/SortableChannels.tsx
import noop from "../../../_runtime/metro/00019__.js";
import apply from "../../../_runtime/00012_apply.js";

let require = fn;
get_ActivityIndicator = fn(17);
({
  View: c3,
  Animated: closure_4,
  PanResponder: hasOwnProperty,
  SectionList: closure_6,
  StyleSheet,
} = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsxs: metroImportDefault, jsx: closure_8 } = jsxProd);
const createElement = fn(19).createElement;
let closure_10 = 24 + StyleSheet.hairlineWidth;
let closure_11 = apply.memoize((arr) => {
  const mapped = arr.map((category) => {
    items = [{ type: "section", data: category.category }, ...data.map((data) => ({ type: "row", data }))];
    data = category.data;
    return items;
  });
  return mapped.reduce((acc, item) => {
    items = [...item];
    return items;
  }, []);
});
const Component = noop.Component;
class Row extends Component {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handleLongPress = function handleLongPress(arg0) {
      const nativeEvent = arg0;
      ({ onRowActive: closure_1, rowData: closure_2 } = applyArgumentsResult.props);
      const _view = applyArgumentsResult._view;
      if (_view != null) {
        _view.measure((arg0, arg1, arg2, frameHeight, arg4, pageY) => {
          if (closure_1_1 != null) {
            const obj = { layout: null, rowData: null, touch: null };
            const obj2 = { frameHeight, pageY };
            obj.layout = obj2;
            obj.rowData = rowData;
            obj.touch = nativeEvent.nativeEvent;
            tmp(obj);
          }
        });
      }
    };
    applyArgumentsResult.setViewRef = function setViewRef(_view) {
      applyArgumentsResult._view = _view;
    };
    applyArgumentsResult.measure = function measure(arg0) {
      const _view = applyArgumentsResult._view;
      if (_view != null) {
        _view.measure(arg0);
      }
    };
    return applyArgumentsResult;
  }
}
Row.prototype["render"] = function render() {
  const self = this;
  const props = this.props;
  ({ rowData, list, activeDivider, isAfter } = props);
  const active2 = list.state.active;
  ({ active, renderItem, style, sortingEnabled } = props);
  let tmp3 = null;
  if (sortingEnabled) {
    const obj = { sortHandlers: null, onLongPress: null, onPressOut: null };
    const obj2 = { onLongPress: self.handleLongPress, onPressOut: list.cancel };
    obj.sortHandlers = obj2;
    obj.onLongPress = self.handleLongPress;
    obj.onPressOut = list.cancel;
    tmp3 = obj;
  }
  let obj3 = null;
  const renderItemResult = renderItem(rowData.data);
  if (active) {
    obj3 = { opacity: 0.2 };
  }
  const obj4 = { style: null, ref: self.setViewRef, collapsable: false, children: null };
  items = [obj3, style];
  obj4.style = items;
  let tmp8 = null;
  if (!isAfter) {
    tmp8 = null;
    if (tmp7) {
      tmp8 = null;
      if (null != activeDivider) {
        tmp8 = activeDivider;
      }
    }
  }
  const items1 = [tmp8, noop.cloneElement(renderItem(rowData.data), tmp3)];
  let tmp9 = null;
  if (isAfter) {
    tmp9 = null;
    if (tmp7) {
      tmp9 = null;
      if (null != activeDivider) {
        tmp9 = activeDivider;
      }
    }
  }
  items1[2] = tmp9;
  obj4.children = items1;
  return metroImportDefault(React3, obj4);
};
const Component2 = noop.Component;
class SortRow extends Component2 {
  constructor(arg0) {
    tmp3 = new SortRow(global, tmp2, tmp, new.target);
    if (null == global.list.state.active) {
      tmp5 = globalThis;
      _Error = Error;
      tmp6 = new.target;
      tmp7 = new.target;
      error = new Error();
      tmp9 = error;
      throw error;
    } else {
      layout = global.list.state.active.layout;
      num = global.activeOpacity;
      if (num == null) {
        num = 0.8;
      }
      tmp4 = tmp3;
      obj = { style: null };
      rect = {
        position: "absolute",
        left: 0,
        right: 0,
        opacity: null,
        height: null,
        overflow: "hidden",
        backgroundColor: "transparent",
        marginTop: null,
      };
      rect.opacity = num;
      rect.height = layout.frameHeight;
      rect.marginTop = layout.pageY - global.list.wrapperLayout.pageY;
      obj.style = rect;
      tmp3.state = obj;
      return tmp3;
    }
  }
}
SortRow.prototype["render"] = function render() {
  const props = this.props;
  const obj = {
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    pointerEvents: "none",
    style: null,
    children: null,
  };
  items = [this.state.style, props.sortRowStyle];
  const pan = props.list.state.pan;
  ({ rowData, renderItem } = props);
  items[2] = pan.getLayout();
  obj.style = items;
  obj.children = renderItem(rowData.data, true);
  return React5(RN.View, obj);
};
const Component3 = noop.Component;
class SortableChannels extends Component3 {
  constructor(arg0) {
    closure_0 = undefined;
    obj = new SortableChannels(global, tmp3, tmp2, global, new.target, tmp);
    closure_0 = obj;
    obj.cancel = function cancel() {
      if (!obj.moved) {
        const onMoveCancel = obj.props.onMoveCancel;
        if (null != obj.state.active) {
          if (onMoveCancel != null) {
            onMoveCancel();
          }
        }
        obj.setState({ active: null, hoveringIndex: -1, activeIndex: -1 });
      }
    };
    obj.handleWrapperLayout = function handleWrapperLayout() {
      if (null != obj._view) {
        const _view = obj._view;
        _view.measure((arg0, arg1, arg2, frameHeight, arg4, pageY) => {
          const wrapperLayout = { frameHeight, pageY };
          obj.wrapperLayout = wrapperLayout;
        });
      }
    };
    obj.handleListLayout = function handleListLayout(nativeEvent) {
      obj.listLayout = nativeEvent.nativeEvent.layout;
    };
    obj.handleScroll = function handleScroll(nativeEvent) {
      const onScroll = obj.props.onScroll;
      obj.scrollValue = nativeEvent.nativeEvent.contentOffset.y;
      if (onScroll != null) {
        onScroll(nativeEvent);
      }
    };
    obj.handleContentSizeChange = function handleContentSizeChange(arg0, scrollContainerHeight) {
      obj.scrollContainerHeight = scrollContainerHeight;
      const props = obj.props;
      const onContentSizeChange = props.onContentSizeChange;
      if (onContentSizeChange != null) {
        onContentSizeChange(arg0, scrollContainerHeight);
      }
    };
    obj.setListRef = function setListRef(_list) {
      obj._list = _list;
    };
    obj.scrollAnimation = function scrollAnimation() {
      const active = obj.state.active;
      if (null != active) {
        if (null != obj.moveY) {
          const _Math = Math;
          const bound = Math.max(obj.moveY - obj.wrapperLayout.pageY, 0);
          const sum = obj.scrollContainerHeight - obj.listLayout.height + active.layout.frameHeight;
          const scrollValue = obj.scrollValue;
          const diff = obj.listLayout.height - 100;
          if (bound < 100) {
            if (scrollValue > 0) {
              let diff1 = scrollValue - 1500 * (1 - bound / 100);
              if (diff1 < 0) {
                diff1 = 0;
              }
            }
            if (null != diff1) {
              obj.scrollValue = diff1;
              const point = { y: obj.scrollValue, x: 0 };
              obj.scrollTo(point);
            }
            if (obj.moved) {
              obj.checkTargetElement();
            }
            const _requestAnimationFrame2 = requestAnimationFrame;
            const animationFrame = requestAnimationFrame(obj.scrollAnimation);
          }
          diff1 = null;
          if (bound > diff) {
            diff1 = null;
            if (scrollValue < sum) {
              diff1 = scrollValue + 1500 * (1 - (obj.listLayout.height - bound) / 100);
              if (diff1 > sum) {
                diff1 = sum;
              }
            }
          }
        } else {
          const _requestAnimationFrame = requestAnimationFrame;
          const animationFrame1 = requestAnimationFrame(obj.scrollAnimation);
        }
      }
    };
    obj.setWrapperRef = function setWrapperRef(_view) {
      obj._view = _view;
    };
    obj.checkTargetElement = function checkTargetElement() {
      const onHoverChange = obj.props.onHoverChange;
      const scrollValue = obj.scrollValue;
      const diff = obj.moveY - obj.wrapperLayout.pageY;
      const order = obj.props.order;
      let num = 0;
      let num2 = 0;
      let flag = false;
      let num3 = 0;
      if (0 < scrollValue + diff) {
        flag = true;
        num3 = num;
        while (null != obj.layoutMap[order[num]]) {
          num2 = num2 + tmp3.height;
          num = num + 1;
          flag = false;
          num3 = num;
          obj = tmp2;
          if (num2 >= scrollValue + diff) {
            break;
          }
        }
      }
      let diff1 = num3;
      if (!flag) {
        diff1 = num3 - 1;
      }
      if (tmp7) {
        const obj2 = { hoveringIndex: diff1 };
        obj.setState(obj2);
        if (onHoverChange != null) {
          onHoverChange(order[diff1]);
        }
      }
    };
    obj.handleRowActive = function handleRowActive(layout) {
      const props = obj.props;
      const onRowActive = props.onRowActive;
      if (!props.disableSorting) {
        const pan = obj.state.pan;
        pan.setValue({ x: 0, y: 0 });
        obj.moveY = layout.layout.pageY + layout.layout.frameHeight / 2;
        const index = layout.rowData.index;
        const obj2 = { active: layout, activeIndex: index, hoveringIndex: index };
        obj.setState(obj2, obj.scrollAnimation);
        if (onRowActive != null) {
          onRowActive(layout);
        }
      }
    };
    obj.renderActiveDivider = function renderActiveDivider(arg0) {
      const active = obj.state.active;
      const renderActiveDivider = obj.props.renderActiveDivider;
      if (null == active) {
        return null;
      } else {
        const frameHeight = active.layout.frameHeight;
        if (null != renderActiveDivider) {
          let tmp5 = null;
          if (null != active) {
            tmp5 = tmp.props.order[active.rowData.index];
          }
          let renderActiveDividerResult = renderActiveDivider(frameHeight, arg0, tmp5);
        } else {
          obj = { style: null };
          const obj2 = { height: frameHeight };
          obj.style = obj2;
          renderActiveDividerResult = React5(React3, obj);
        }
        return renderActiveDividerResult;
      }
    };
    obj.renderSectionHeader = function renderSectionHeader(data, arg1) {
      closure_0 = data;
      let tmp = arg1;
      const list = closure_0;
      state = closure_0.state;
      ({ active, hoveringIndex } = state);
      const order = closure_0.props.order;
      ({ activeIndex, panResponder } = state);
      const index = order.indexOf(data.section.category.id);
      let tmp4 = !tmp;
      if (!tmp) {
        let index1;
        if (active != null) {
          const rowData = active.rowData;
          if (rowData != null) {
            index1 = rowData.index;
          }
        }
        tmp4 = index1 === index;
      }
      let str = list.props.order[hoveringIndex];
      if (str == null) {
        str = "";
      }
      const obj2 = { data, index, isRow: false };
      const itemLayoutProps = list.getItemLayoutProps(obj2.index);
      const obj3 = {};
      const merged = Object.assign(list.props);
      obj3.renderItem = function renderItem(arg0, arg1) {
        const props = obj.props;
        return props.renderSectionHeader(closure_0, arg1);
      };
      let renderActiveDividerResult = null;
      if (str === data.section.key) {
        renderActiveDividerResult = list.renderActiveDivider(str);
      }
      obj3.activeDivider = renderActiveDividerResult;
      obj3.key = data.section.key;
      if (!tmp) {
        tmp = tmp4;
      }
      obj3.active = tmp;
      obj3.list = list;
      obj3.sortingEnabled = list.props.sortingEnabled;
      obj3.hovering = str === data.section.key;
      obj3.panResponder = panResponder;
      obj3.rowData = obj2;
      obj3.onRowActive = list.handleRowActive;
      obj3.isAfter = hoveringIndex > activeIndex;
      return createElement(arg1 ? SortRow : Row, {});
    };
    obj.renderItem = function renderItem(data, arg1) {
      let tmp = arg1;
      state = list.state;
      ({ active, hoveringIndex } = state);
      let tmp3 = !tmp;
      ({ activeIndex, panResponder } = state);
      if (!tmp) {
        let index;
        if (active != null) {
          const rowData = active.rowData;
          if (rowData != null) {
            index = rowData.index;
          }
        }
        tmp3 = index === data.item.index;
      }
      let str = list.props.order[hoveringIndex];
      if (str == null) {
        str = "";
      }
      const obj2 = { data, index: data.item.index, isRow: true };
      const itemLayoutProps = list.getItemLayoutProps(obj2.index);
      const obj3 = {};
      const merged = Object.assign(list.props);
      let renderActiveDividerResult = null;
      if (str === data.item.key) {
        renderActiveDividerResult = list.renderActiveDivider(str);
      }
      obj3.activeDivider = renderActiveDividerResult;
      obj3.key = data.item.key;
      if (!tmp) {
        tmp = tmp3;
      }
      obj3.active = tmp;
      obj3.list = list;
      obj3.sortingEnabled = list.props.sortingEnabled;
      obj3.hovering = str === data.item.key;
      obj3.panResponder = panResponder;
      obj3.rowData = obj2;
      obj3.onRowActive = list.handleRowActive;
      obj3.isAfter = hoveringIndex > activeIndex;
      return createElement(arg1 ? SortRow : Row, {});
    };
    obj.getItemLayout = function getItemLayout(arg0, findIndexResult) {
      return obj.getItemLayoutProps(findIndexResult);
    };
    obj.getSectionHeight = function getSectionHeight(data) {
      const props = obj.props;
      let num = 20;
      if (props.sortingEnabled) {
        num = 0;
      }
      let bound = Math.max(44 + 16 * props.fontScale, 60);
      if ("null" === data.data.id) {
        bound = num;
      }
      return bound;
    };
    obj.getRowHeight = function getRowHeight() {
      return Math.max(closure_10 + 20 * obj.props.fontScale, 48);
    };
    obj.getItemLayoutProps = function getItemLayoutProps(findIndexResult) {
      let num = 0;
      let num2 = 0;
      const iter = closure_11(obj.props.sections)[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        if ("section" === nextResult.type) {
          let sectionHeight = obj.getSectionHeight(tmp2);
        } else {
          sectionHeight = obj.getRowHeight();
        }
        let tmp = sectionHeight;
        if (num2 === findIndexResult) {
          iter.return();
          break;
        } else {
          num = num + tmp;
          num2 = num2 + 1;
          continue;
        }
        obj = { length: null, offset: null, index: null };
        obj.length = tmp;
        obj.offset = num;
        obj.index = findIndexResult;
        if (null == tmp2) {
          return obj;
        } else {
          if (null != tmp2.data.id) {
            let id = tmp2.data.id;
          } else {
            id = null;
            if (null != tmp2.data.channel) {
              id = tmp2.data.channel.id;
            }
          }
          if (typeof id === "string") {
            let obj2 = { y: num, height: tmp };
            obj.layoutMap[id] = obj2;
          }
          return obj;
        }
      }
    };
    obj.scrollTo = function scrollTo() {
      items = [...arguments];
      const scrollResponder = obj.getScrollResponder();
      if (null != scrollResponder) {
        const scrollTo = scrollResponder.scrollTo;
        const items1 = [];
        HermesBuiltin.arraySpread(items, 0);
        HermesBuiltin.apply(items1, scrollResponder);
      }
    };
    obj.scrollToChannel = function scrollToChannel(pendingFocusId) {
      closure_0 = pendingFocusId;
      const findIndexResult = closure_11(obj.props.sections).findIndex((type) => {
        if ("section" === type.type) {
          let tmp2 = type.data.id === closure_0;
        } else {
          tmp2 = type.data.channel.id === closure_0;
        }
        return tmp2;
      });
      if (-1 !== findIndexResult) {
        const obj3 = { y: obj.getItemLayoutProps(findIndexResult).offset, animated: false };
        obj.scrollTo(obj3);
      }
    };
    obj.getScrollResponder = function getScrollResponder() {
      const _list = obj._list;
      let scrollResponder;
      if (_list != null) {
        const getScrollResponder = _list.getScrollResponder;
        if (getScrollResponder != null) {
          scrollResponder = getScrollResponder();
        }
      }
      if (scrollResponder == null) {
        scrollResponder = null;
      }
      return scrollResponder;
    };
    point = { x: 0, y: 0 };
    valueXY = new Animated.ValueXY(point);
    panResponder = obj.createPanResponder(global, point, valueXY);
    obj.listener = valueXY.addListener((arg0) => {
      const y = arg0.y;
      obj.panY = y;
      return y;
    });
    obj.moved = false;
    obj.moveY = 0;
    obj.dy = 0;
    obj.direction = "down";
    obj.scrollValue = 0;
    obj4 = closure_0(closure_1[4]);
    obj.scrollContainerHeight = 1.2 * obj4.getWindowDimensions().height;
    obj.state = { active: null, activeIndex: -1, hoveringIndex: -1, panResponder, pan: valueXY };
    obj.layoutMap = {};
    return obj;
  }
}
const prototype = SortableChannels.prototype;
prototype["componentWillUnmount"] = function componentWillUnmount() {
  const pan = this.state.pan;
  pan.removeListener(this.listener);
};
prototype["createPanResponder"] = function createPanResponder(arg0, point, valueXY) {
  const self = this;
  closure_1 = arg0;
  closure_2 = point;
  items = [null, { dx: valueXY.x, dy: valueXY.y }];
  closure_0 = RN.event(items, { useNativeDriver: false });
  return hasOwnProperty.create({
    onStartShouldSetPanResponder() {
      return true;
    },
    onMoveShouldSetPanResponderCapture(arg0, vy) {
      const absolute = Math.abs(vy.vy);
      let tmp2 = absolute > Math.abs(vy.vx);
      if (tmp2) {
        tmp2 = null != self.state.active;
      }
      return tmp2;
    },
    onPanResponderMove(arg0, dy) {
      const active = self.state.active;
      if (null != active) {
        dy.dx = 0;
        const layout = active.layout;
        self.moveY = layout.pageY + layout.frameHeight / 2 + dy.dy;
        let str = "up";
        if (dy.dy >= self.dy) {
          str = "down";
        }
        self.direction = str;
        self.dy = dy.dy;
        closure_0(arg0, dy);
      }
    },
    onPanResponderGrant() {
      state = self.state;
      const pan = state.pan;
      const onMoveStart = closure_1.onMoveStart;
      if (null != state.active) {
        self.moved = true;
        self.dy = 0;
        self.direction = "down";
        if (onMoveStart != null) {
          onMoveStart();
        }
        pan.setOffset(closure_2);
        pan.setValue(closure_2);
      }
    },
    onPanResponderTerminate() {
      const onHoverChange = self.props.onHoverChange;
      if (onHoverChange != null) {
        onHoverChange("-1");
      }
      self.setState({ active: null, hoveringIndex: -1, activeIndex: -1 });
    },
    onPanResponderRelease() {
      ({ active, hoveringIndex } = self.state);
      const onRowMoved = self.props.onRowMoved;
      self.moved = false;
      const onMoveEnd = closure_1.onMoveEnd;
      if (onMoveEnd != null) {
        onMoveEnd();
      }
      if (null == active) {
        if (hoveringIndex >= 0) {
          self.setState({ hoveringIndex: -1 });
        }
        self.moveY = 0;
      } else {
        const index = active.rowData.index;
        let tmp2 = hoveringIndex;
        if (-1 === hoveringIndex) {
          tmp2 = index;
        }
        if (tmp2 === index) {
          return self.setState({ active: null, hoveringIndex: -1, activeIndex: -1 });
        } else {
          const obj2 = { row: active.rowData, from: index - 1, to: tmp2 - 1 };
          if (onRowMoved != null) {
            onRowMoved(obj2);
          }
          self.setState({ active: null, hoveringIndex: -1, activeIndex: -1 });
          const _Math = Math;
          const bound = Math.max(0, self.scrollContainerHeight - self.listLayout.height + active.layout.frameHeight);
          if (self.scrollValue > bound) {
            const obj3 = { y: bound };
            self.scrollTo(obj3);
          }
          self.state.active = null;
          self.state.hoveringIndex = -1;
          self.moveY = 0;
        }
      }
    },
  });
};
prototype["renderActive"] = function renderActive() {
  const self = this;
  const active = this.state.active;
  if (null != active) {
    const rowData = active.rowData;
    const data = rowData.data;
    if (rowData.isRow) {
      let renderItemResult = self.renderItem(data, true);
    } else {
      renderItemResult = self.renderSectionHeader(data, true);
    }
    return renderItemResult;
  }
};
prototype["render"] = function render() {
  const self = this;
  const obj = { style: { flex: 1 }, onLayout: this.handleWrapperLayout, ref: this.setWrapperRef, children: null };
  const obj3 = { enableEmptySections: true };
  ({ active, panResponder } = this.state);
  const merged = Object.assign(this.props);
  const merged1 = Object.assign(panResponder.panHandlers);
  ({
    setListRef: obj2.ref,
    handleScroll: obj2.onScroll,
    handleContentSizeChange: obj2.onContentSizeChange,
    handleListLayout: obj2.onLayout,
  } = this);
  let tmp7 = null == active;
  if (tmp7) {
    tmp7 = false !== this.props.scrollEnabled;
  }
  obj3.scrollEnabled = tmp7;
  ({ renderItem: obj2.renderItem, renderSectionHeader: obj2.renderSectionHeader } = self);
  obj3.stickySectionHeadersEnabled = false;
  obj3.initialNumToRender = 20;
  obj3.keyExtractor = function keyExtractor(key) {
    return key.key;
  };
  obj3.getItemLayout = self.getItemLayout;
  items = [React5(timestampProducer, obj3), self.renderActive()];
  obj.children = items;
  return metroImportDefault(React3, obj);
};
const size = fn(2);
const result = size.fileFinishedImporting("components_native/common/SortableChannels.tsx");

export default SortableChannels;
