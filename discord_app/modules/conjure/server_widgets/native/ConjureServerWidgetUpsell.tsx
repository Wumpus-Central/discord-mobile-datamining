// discord_app/modules/conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import toastUtils from "../../../../design/mana/components/Toast/toastUtils.native.tsx";
import useGetOrFetchApplicationsDefault from "../../../applications/useGetOrFetchApplications.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import XLargeIcon from "../../../../design/components/Icon/native/redesign/generated/XLargeIcon.tsx";
import UserProfileApplicationWidgetCardDefault from "../../../user_profile/native/UserProfileApplicationWidgetCard.tsx";
import useConjureServerWidgetUpsell from "../useConjureServerWidgetUpsell.tsx";
import AvailableWidgetFooterDefault from "AvailableWidgetFooter.tsx";
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PreviewHeader(arg0) {
  ({ applicationName, children, onDismiss } = arg0);
  const tmp = closure_6();
  const obj = { style: tmp.previewHeader, children: null };
  items = [React4(View, { style: tmp.headerContent, children })];
  const obj3 = {
    size: "sm",
    variant: "tertiary",
    icon: React4(XLargeIcon.XLargeIcon, { size: "xs", color: nativeDefault.colors.ICON_SUBTLE }),
    accessibilityLabel: null,
    onPress: null,
  };
  const intl = util.intl;
  obj3.accessibilityLabel = intl.formatToPlainString(_modDef4434.HQDNpU, { applicationName });
  obj3.onPress = onDismiss;
  items[1] = React4(IconButton.IconButton, obj3);
  obj.children = items;
  return hasOwnProperty(View, obj);
}
function CopyWidgetUpsellCard(cardStyle) {
  ({ userId, widget } = cardStyle);
  const tmp = closure_6();
  const conjureCopyWidgetUpsellCard = useConjureServerWidgetUpsell.useConjureCopyWidgetUpsellCard(
    userId,
    widget,
    toastUtils.showToast,
  );
  let tmp6Result = null;
  if (null != conjureCopyWidgetUpsellCard) {
    const obj2 = { userId, widget, cardStyle: null, rendererProps: null, previewHeader: null, footer: null };
    items = [cardStyle.cardStyle, tmp.copyCard];
    obj2.cardStyle = items;
    obj2.rendererProps = conjureCopyWidgetUpsellCard.rendererProps;
    const obj3 = { applicationName: conjureCopyWidgetUpsellCard.applicationName, onDismiss: null, children: null };
    let dismiss;
    if (!conjureCopyWidgetUpsellCard.dismissDisabled) {
      dismiss = conjureCopyWidgetUpsellCard.dismiss;
    }
    obj3.onDismiss = dismiss;
    const obj4 = { style: tmp.copyHeader, children: null };
    const obj5 = { variant: "heading-xs/medium", color: "text-default", lineClamp: 1, children: null };
    const intl = util.intl;
    obj5.children = intl.string(_modDef4434["7VC+3O"]);
    const items1 = [React4(Text_Text.Heading, obj5)];
    const obj6 = {
      variant: "body-xs/normal",
      color: "text-subtle",
      lineClamp: 2,
      children: conjureCopyWidgetUpsellCard.description,
    };
    items1[1] = React4(Text_Text.Text, obj6);
    obj4.children = items1;
    obj3.children = hasOwnProperty(View, obj4);
    obj2.previewHeader = React4(PreviewHeader, obj3);
    const obj8 = { variant: "copy", onAdd: null, adding: null, disabled: null, children: null };
    ({ add: obj7.onAdd, adding: obj7.adding, disabled: obj7.disabled } = conjureCopyWidgetUpsellCard);
    const tmp8 = UserProfileApplicationWidgetCardDefault;
    const obj15 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: null };
    const intl2 = util.intl;
    obj15.children = intl2.string(_modDef4434["7RQEoP"]);
    obj8.children = React4(Text_Text.Text, obj15);
    obj2.footer = React4(AvailableWidgetFooterDefault, obj8);
    tmp6Result = React4(tmp8, obj2);
    const tmp7Result = AvailableWidgetFooterDefault;
  }
  return tmp6Result;
}
function ServerWidgetUpsellCard(arg0) {
  ({ userId, widget } = arg0);
  let onDismiss;
  ({ guildId, cardStyle } = arg0);
  const conjureServerWidgetUpsellDetails = widget(16218).useConjureServerWidgetUpsellDetails(userId, widget, guildId);
  if (null == conjureServerWidgetUpsellDetails) {
    return null;
  } else {
    onDismiss = function onDismiss() {
      return useConjureServerWidgetUpsell.dismissServerWidgetUpsell(widget.applicationId);
    };
    ({ guild, application, creator, rendererProps } = conjureServerWidgetUpsellDetails);
    const obj2 = { userId, widget, cardStyle, rendererProps, previewHeader: null, footer: null };
    const obj3 = { applicationName: application.name, onDismiss, children: null };
    const obj4 = { guild, creator };
    obj3.children = closure_4(widget(16228).ServerWidgetAttribution, obj4);
    obj2.previewHeader = closure_4(PreviewHeader, obj3);
    const obj5 = {
      variant: "server",
      onAdd() {
        return turnOnConjureServerWidgetDefault(widget.applicationId, onDismiss);
      },
      children: null,
    };
    const tmp6 = onDismiss(15325);
    const obj6 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: null };
    const intl = widget(1114).intl;
    obj6.children = intl.string(onDismiss(4434)["7RQEoP"]);
    obj5.children = closure_4(widget(5827).Text, obj6);
    obj2.footer = closure_4(onDismiss(16228), obj5);
    return closure_4(tmp6, obj2);
  }
  const obj = widget(16218);
}
const View = fn(17).View;
const CARD_PADDING = fn(7786).CARD_PADDING;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5299);
let obj2 = {
  available: {
    marginTop: nativeDefault.space.PX_24,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingTop: nativeDefault.space.PX_24,
    gap: nativeDefault.space.PX_16,
  },
  sectionHeader: null,
  previewHeader: null,
  headerContent: null,
  copyHeader: null,
  copyCard: null,
};
let obj3 = {
  marginTop: nativeDefault.space.PX_24,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  paddingTop: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
obj2.sectionHeader = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.previewHeader = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  marginHorizontal: -CARD_PADDING,
  marginTop: -CARD_PADDING,
  marginBottom: CARD_PADDING,
  paddingStart: CARD_PADDING,
  paddingEnd: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_12,
  borderBottomWidth: 1,
  borderStyle: "dashed",
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.headerContent = { flex: 1, minWidth: 0 };
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  marginHorizontal: -CARD_PADDING,
  marginTop: -CARD_PADDING,
  marginBottom: CARD_PADDING,
  paddingStart: CARD_PADDING,
  paddingEnd: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_12,
  borderBottomWidth: 1,
  borderStyle: "dashed",
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.copyHeader = { gap: nativeDefault.space.PX_4 / 2 };
let obj6 = { gap: nativeDefault.space.PX_4 / 2 };
obj2.copyCard = { marginBottom: nativeDefault.space.PX_16 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx");

export default function ConjureServerWidgetUpsell(arg0) {
  ({ userId: require, cardStyle: importDefault } = arg0);
  const tmp = closure_6();
  const conjureServerWidgetUpsellOffers = useConjureServerWidgetUpsell.useConjureServerWidgetUpsellOffers();
  dependencyMap = useGetOrFetchApplicationsDefault(
    conjureServerWidgetUpsellOffers.map((widget) => widget.widget.applicationId),
  );
  const found = conjureServerWidgetUpsellOffers.filter((item, index) => null != closure_2[index]);
  let tmp6 = null;
  if (0 !== found.length) {
    const obj2 = { style: tmp.available, children: null };
    const obj3 = { style: tmp.sectionHeader, children: null };
    const obj4 = { variant: "body-md/medium", color: "text-default", style: tmp.headerContent, children: null };
    const intl = util.intl;
    obj4.children = intl.string(_modDef4434.oHPXDU);
    items = [closure_4(Text_Text.Heading, obj4)];
    const obj5 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl2 = util.intl;
    obj5.text = intl2.string(_modDef4434["6qX6RH"]);
    obj5.onPress = function dismissAll() {
      for (const item10005 of found) {
        let obj = useConjureServerWidgetUpsell;
        let result = obj.dismissServerWidgetUpsell(item10005.widget.applicationId);
        continue;
      }
    };
    items[1] = closure_4(components_Button_Button.Button, obj5);
    obj3.children = items;
    const items1 = [
      closure_5(found, obj3),
      found.map((guildId) => {
        const widget = guildId.widget;
        return React4(
          ServerWidgetUpsellCard,
          { userId, widget, guildId: guildId.guildId, cardStyle },
          widget.applicationId,
        );
      }),
    ];
    obj2.children = items1;
    tmp6 = closure_5(found, obj2);
  }
  return tmp6;
}
export function ConjureCopyWidgetUpsell(arg0) {
  ({ userId: require, cardStyle: importDefault } = arg0);
  const conjureCopyWidgetUpsellOffers = useConjureServerWidgetUpsell.useConjureCopyWidgetUpsellOffers();
  return conjureCopyWidgetUpsellOffers.map((widget) =>
    React4(CopyWidgetUpsellCard, { userId, widget, cardStyle }, widget.applicationId),
  );
}
