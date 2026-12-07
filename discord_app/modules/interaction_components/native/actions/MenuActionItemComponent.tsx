// discord_app/modules/interaction_components/native/actions/MenuActionItemComponent.tsx
import Server from "../../../../flow/Server.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import InteractionComponentTypes from "../../InteractionComponentTypes.tsx";
import MaskedLinkUtils from "../../../../utils/MaskedLinkUtils.tsx";
import showLongPressURLActionSheetDefault from "../../../links/native/showLongPressURLActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/interaction_components/native/actions/MenuActionItemComponent.tsx");

export default function MenuActionItemComponent(style) {
  style = style.style;
  ({ disabled, emoji, url } = style);
  ({ label, description } = style);
  const componentState = style(visualState[2]).useComponentState(style);
  visualState = componentState.visualState;
  ({ executeStateUpdate: jsx, isDisabled } = componentState);
  let fn;
  if (style === style(visualState[3]).MenuActionItemStyle.LINK) {
    if (null != url) {
      fn = () => showLongPressURLActionSheetDefault({ urlString: url });
    }
  }
  if (visualState === style(visualState[5]).ActionComponentState.LOADING) {
    let tmp5 = jsx(tmp(tmp2[6]).Ellipsis, { variant: "secondary", size: "sm" });
  } else if (style === tmp(tmp2[3]).MenuActionItemStyle.LINK) {
    tmp5 = jsx(tmp(tmp2[7]).LinkExternalSmallIcon, { color: "text-muted" });
  }
  let obj2 = {
    label,
    subLabel: description,
    variant: null,
    disabled: null,
    icon: null,
    trailing: null,
    onPress: null,
    onLongPress: null,
  };
  let str = "default";
  if (style === style(visualState[3]).MenuActionItemStyle.DANGER) {
    str = "danger";
  }
  obj2.variant = str;
  if (!disabled) {
    disabled = visualState === tmp(tmp2[5]).ActionComponentState.DISABLED;
  }
  if (!disabled) {
    disabled = isDisabled;
  }
  obj2.disabled = disabled;
  let tmp8Result;
  if (null != emoji) {
    const obj3 = { emoji };
    tmp8Result = jsx(url(tmp2[9]), { emoji });
  }
  obj2.icon = tmp8Result;
  obj2.trailing = tmp5;
  obj2.onPress = function handlePress() {
    if (style === Server.MenuActionItemStyle.LINK) {
      ActionSheetActionCreatorsDefault.hideActionSheet();
      if (null != url) {
        const obj2 = { href: tmp8, shouldConfirm: true };
        MaskedLinkUtils.handleClick(obj2);
        const tmpResult = MaskedLinkUtils;
      }
    } else if (visualState === InteractionComponentTypes.ActionComponentState.NORMAL) {
      jsx();
    }
  };
  obj2.onLongPress = fn;
  return jsx(style(visualState[8]).TableRow, {
    label,
    subLabel: description,
    variant: null,
    disabled: null,
    icon: null,
    trailing: null,
    onPress: null,
    onLongPress: null,
  });
}
