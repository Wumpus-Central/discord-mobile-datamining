// discord_app/modules/conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import toastUtils from "../../../../design/mana/components/Toast/toastUtils.native.tsx";
import UserProfileApplicationWidgetCardDefault from "../../../user_profile/native/UserProfileApplicationWidgetCard.tsx";
import useConjureServerWidgetUpsell from "../useConjureServerWidgetUpsell.tsx";
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function UpsellButtons(arg0) {
  ({ onDismiss, onAdd, adding, disabled, dismissDisabled } = arg0);
  const obj = { direction: "horizontal", spacing: nativeDefault.space.PX_8, justify: "flex-end", children: null };
  const obj2 = { variant: "secondary", size: "sm", text: null, disabled: null, onPress: null };
  const intl = util.intl;
  obj2.text = intl.string(util.t.WAI6xu);
  obj2.disabled = dismissDisabled;
  obj2.onPress = onDismiss;
  items = [hasOwnProperty(components_Button_Button.Button, obj2)];
  const obj3 = { variant: "primary", size: "sm", text: null, loading: null, disabled: null, onPress: null };
  const intl2 = util.intl;
  obj3.text = intl2.string(_modDef4381.j6ztO0);
  obj3.loading = adding;
  obj3.disabled = disabled;
  obj3.onPress = onAdd;
  items[1] = hasOwnProperty(components_Button_Button.Button, obj3);
  obj.children = items;
  return timestampProducer(Stack_Stack.Stack, obj);
}
function CopyWidgetUpsellCard(cardStyle) {
  ({ userId, widget } = cardStyle);
  const tmp = closure_8();
  const conjureCopyWidgetUpsellCard = useConjureServerWidgetUpsell.useConjureCopyWidgetUpsellCard(
    userId,
    widget,
    toastUtils.showToast,
  );
  if (null == conjureCopyWidgetUpsellCard) {
    return null;
  } else {
    const obj2 = { style: tmp.cta, children: null };
    const obj3 = { spacing: nativeDefault.space.PX_4, children: null };
    const obj4 = { variant: "body-md/semibold", color: "text-strong", children: null };
    const intl = util.intl;
    obj4.children = intl.string(_modDef4381["7VC+3O"]);
    items = [hasOwnProperty(Text_Text.Text, obj4)];
    const obj5 = {
      variant: "body-sm/normal",
      color: "text-default",
      children: conjureCopyWidgetUpsellCard.description,
    };
    items[1] = hasOwnProperty(Text_Text.Text, obj5);
    obj3.children = items;
    const items1 = [timestampProducer(Stack_Stack.Stack, obj3)];
    ({
      dismiss: obj6.onDismiss,
      add: obj6.onAdd,
      adding: obj6.adding,
      disabled: obj6.disabled,
      dismissDisabled: obj6.dismissDisabled,
    } = conjureCopyWidgetUpsellCard);
    items1[1] = hasOwnProperty(UpsellButtons, {
      onDismiss: null,
      onAdd: null,
      adding: null,
      disabled: null,
      dismissDisabled: null,
    });
    obj2.children = items1;
    const obj8 = { style: tmp.container, children: null };
    const obj15 = {
      userId,
      widget,
      cardStyle: cardStyle.cardStyle,
      rendererProps: conjureCopyWidgetUpsellCard.rendererProps,
      footer: timestampProducer(View, obj2),
    };
    obj8.children = hasOwnProperty(UserProfileApplicationWidgetCardDefault, obj15);
    return hasOwnProperty(View, obj8);
  }
}
function ServerWidgetUpsellCard(guildId) {
  ({ userId, widget } = guildId);
  guildId = guildId.guildId;
  let onDismiss;
  const tmp = closure_8();
  const conjureServerWidgetUpsellDetails = widget(15867).useConjureServerWidgetUpsellDetails(userId, widget, guildId);
  if (null == conjureServerWidgetUpsellDetails) {
    return null;
  } else {
    ({ guild, creator } = conjureServerWidgetUpsellDetails);
    onDismiss = function onDismiss() {
      return useConjureServerWidgetUpsell.dismissServerWidgetUpsell(widget.applicationId);
    };
    const obj2 = { style: tmp.cta, children: null };
    ({ application, rendererProps } = conjureServerWidgetUpsellDetails);
    const obj3 = { direction: "horizontal", spacing: onDismiss(575).space.PX_12, align: "flex-start", children: null };
    const obj4 = { guild, size: widget(6707).GuildIconSizes.SMALL_36 };
    items = [closure_5(onDismiss(6707), obj4)];
    const obj5 = { spacing: onDismiss(575).space.PX_4, style: tmp.copy, children: null };
    const obj6 = { variant: "body-md/semibold", color: "text-strong", children: null };
    const intl = widget(1113).intl;
    const obj7 = { guildName: guild.name };
    obj6.children = intl.formatToPlainString(onDismiss(4381)["uIb8U+"], obj7);
    const items1 = [closure_5(widget(5762).Text, obj6), ,];
    const obj8 = { variant: "body-sm/normal", color: "text-default", children: null };
    const intl2 = widget(1113).intl;
    const obj9 = { applicationName: application.name };
    obj8.children = intl2.formatToPlainString(onDismiss(4381).ZZywee, obj9);
    items1[1] = closure_5(widget(5762).Text, obj8);
    let tmp11Result = null;
    if (null != creator) {
      const obj10 = { creator, guildId };
      tmp11Result = closure_5(tmp10(15877), obj10);
    }
    items1[2] = tmp11Result;
    obj5.children = items1;
    items[1] = closure_6(widget(5761).Stack, obj5);
    obj3.children = items;
    const items2 = [closure_6(widget(5761).Stack, obj3)];
    const obj11 = {
      onDismiss,
      onAdd() {
        return turnOnConjureServerWidgetDefault(widget.applicationId, onDismiss);
      },
    };
    items2[1] = closure_5(UpsellButtons, obj11);
    obj2.children = items2;
    const obj12 = { style: tmp.container, children: null };
    const tmp12 = onDismiss(6707);
    const obj13 = { userId, widget, cardStyle: guildId.cardStyle, rendererProps, footer: closure_6(View, obj2) };
    obj12.children = closure_5(onDismiss(15029), obj13);
    return closure_5(View, obj12);
  }
  const obj = widget(15867);
}
function ServerWidgetUpsellForUser(arg0) {
  ({ userId: require, cardStyle: importDefault } = arg0);
  const conjureServerWidgetUpsellOffers = useConjureServerWidgetUpsell.useConjureServerWidgetUpsellOffers();
  const conjureCopyWidgetUpsellOffers = useConjureServerWidgetUpsell.useConjureCopyWidgetUpsellOffers();
  const obj3 = { children: null };
  items = [
    conjureCopyWidgetUpsellOffers.map((widget) =>
      hasOwnProperty(CopyWidgetUpsellCard, { userId, widget, cardStyle }, widget.applicationId),
    ),
    conjureServerWidgetUpsellOffers.map((guildId) => {
      const widget = guildId.widget;
      return hasOwnProperty(
        ServerWidgetUpsellCard,
        { userId, widget, guildId: guildId.guildId, cardStyle },
        widget.applicationId,
      );
    }),
  ];
  obj3.children = items;
  return closure_6(closure_7, obj3);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5242);
let obj2 = { container: { marginBottom: nativeDefault.space.PX_16 }, cta: null, copy: null };
let obj3 = { marginBottom: nativeDefault.space.PX_16 };
obj2.cta = {
  gap: nativeDefault.space.PX_12,
  marginTop: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_16,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.copy = { flex: 1 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx");

export default function ConjureServerWidgetUpsell(cardStyle) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { userId: stateFromStores, cardStyle: cardStyle.cardStyle };
    tmp2 = hasOwnProperty(ServerWidgetUpsellForUser, obj2, stateFromStores);
  }
  return tmp2;
}
