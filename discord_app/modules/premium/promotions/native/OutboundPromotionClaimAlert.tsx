// discord_app/modules/premium/promotions/native/OutboundPromotionClaimAlert.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import LinkingDefault from "../../../../lib/native/Linking.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import PromotionUtils from "../PromotionUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: hasOwnProperty, View: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  loading: { marginVertical: 80 },
  body: { alignItems: "center" },
  title: { marginBottom: 8 },
  errorTitle: { lineHeight: 24, marginBottom: 8 },
  bodyText: { textAlign: "center", lineHeight: 20 },
  copyInputContainer: {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    marginTop: 16,
    padding: 12,
    borderRadius: nativeDefault.radii.sm,
  },
  copyInputLabel: { lineHeight: 20, marginBottom: 8 },
  copyInput: null,
  copyInputCopied: null,
  copyButton: null,
  promotionArt: null,
  errorArt: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  marginTop: 16,
  padding: 12,
  borderRadius: nativeDefault.radii.sm,
};
obj2.copyInput = {
  borderWidth: 1,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderRadius: nativeDefault.radii.xs,
  padding: 8,
  marginBottom: 8,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
};
let obj4 = {
  borderWidth: 1,
  borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderRadius: nativeDefault.radii.xs,
  padding: 8,
  marginBottom: 8,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
};
obj2.copyInputCopied = { borderColor: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
obj2.copyButton = { paddingHorizontal: 8, marginLeft: 8 };
obj2.promotionArt = { width: 200, height: 100, marginBottom: 20 };
obj2.errorArt = { width: 141, height: 99, marginBottom: 20 };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/promotions/native/OutboundPromotionClaimAlert.tsx");

export default function OutboundPromotionClaimAlert(onCancel) {
  onCancel = onCancel.onCancel;
  const onClaim = onCancel.onClaim;
  const code = onCancel.code;
  const outboundPromotion = onCancel.outboundPromotion;
  noop = undefined;
  c5 = undefined;
  const tmp = closure_10();
  [tmp3, c4] = outboundPromotion(noop.useState(null), 2);
  const tmp2 = outboundPromotion(noop.useState(null), 2);
  [tmp7, c5] = outboundPromotion(onClaim(code[6])(false, 2000), 2);
  closure_6 = tmp8;
  const tmp6 = outboundPromotion(onClaim(code[6])(false, 2000), 2);
  const analyticsLocations = onClaim(code[7])(onClaim(code[8]).USER_SETTINGS_GIFT_INVENTORY).analyticsLocations;
  items = [null != code, , , , ,];
  ({ id: arr[1], outboundTitle: arr[2], partnerId: arr[3] } = outboundPromotion);
  items[4] = onClaim;
  items[5] = analyticsLocations;
  const effect = noop.useEffect(() => {
    if (!closure_6) {
      const obj3 = { promotionId: null, promotionTitle: null, partnerId: null, analyticsLocations: null };
      ({ id: obj2.promotionId, outboundTitle: obj2.promotionTitle, partnerId: obj2.partnerId } = outboundPromotion);
      obj3.analyticsLocations = analyticsLocations;
      const result = PromotionUtils.claimOutboundPromotion(obj3);
      result.then((result) => onClaim(result)).catch((error) => closure_1_4(error));
      const nextPromise = result.then((result) => onClaim(result));
    }
  }, items);
  if (null != code) {
    let obj2 = { style: tmp.body, children: null };
    let obj3 = { source: tmp4(tmp5[11]), style: tmp.promotionArt };
    const items1 = [closure_8(tmp4(tmp5[10]), obj3), , ,];
    const obj4 = {
      style: tmp.title,
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      children: null,
    };
    const intl = onCancel(tmp5[13]).intl;
    obj4.children = intl.string(onCancel(tmp5[13]).t["23BfZh"]);
    items1[1] = closure_8(onCancel(tmp5[12]).Heading, obj4);
    const obj5 = {
      style: tmp.bodyText,
      variant: "body-md/medium",
      children: outboundPromotion.outboundRedemptionModalBody,
    };
    items1[2] = closure_8(onCancel(tmp5[12]).Text, obj5);
    let obj6 = { style: tmp.copyInputContainer, children: null };
    const obj7 = {
      style: tmp.copyInputLabel,
      variant: "body-md/semibold",
      color: "mobile-text-heading-primary",
      children: null,
    };
    const intl2 = onCancel(tmp5[13]).intl;
    obj7.children = intl2.string(onCancel(tmp5[13]).t.s9LFQh);
    const items2 = [closure_8(onCancel(tmp5[12]).Text, obj7), ,];
    const copyInput = tmp.copyInput;
    if (tmp7) {
      const obj8 = {};
      const merged = Object.assign(copyInput);
      const merged1 = Object.assign(tmp.copyInputCopied);
      let tmp19 = obj8;
    } else {
      tmp19 = copyInput;
    }
    let obj9 = { style: tmp19, children: null };
    const obj10 = { style: { flex: 1 }, horizontal: true, showsHorizontalScrollIndicator: false, children: null };
    const obj11 = {
      onStartShouldSetResponderCapture() {
        return true;
      },
      children: null,
    };
    const obj12 = { lineClamp: 1, variant: "body-sm/medium", color: "interactive-text-active", children: code };
    obj11.children = closure_8(onCancel(tmp5[12]).Text, obj12);
    obj10.children = closure_8(closure_6, obj11);
    let items3 = [closure_8(analyticsLocations, obj10)];
    let obj13 = { style: tmp.copyButton, children: null };
    let intl3 = tmp18(tmp5[14]).Button;
    const intl4 = tmp18(tmp5[13]).intl;
    const string = intl4.string;
    let string2 = tmp18(tmp5[13]).t;
    if (tmp7) {
      let stringResult = string(string2.t5VZ88);
    } else {
      stringResult = string(string2.OpuAlK);
    }
    const obj14 = {
      text: stringResult,
      size: "sm",
      onPress() {
        ClipboardUtils.copy(code);
        _undefined(true);
      },
    };
    obj13.children = closure_8(intl3, obj14);
    items3[1] = closure_8(closure_6, obj13);
    obj9.children = items3;
    items2[1] = closure_9(closure_6, obj9);
    items3 = tmp18(tmp5[12]).Text;
    const obj15 = { variant: "body-sm/medium", color: "text-muted", children: null };
    intl3 = tmp18(tmp5[13]).intl;
    string2 = intl3.string;
    obj13 = string2(tmp18(tmp5[13]).t["F+nFTZ"]);
    obj15.children = obj13;
    obj9 = closure_8(items3, obj15);
    items2[2] = obj9;
    obj6.children = items2;
    obj6 = closure_9(tmp15, obj6);
    items1[3] = obj6;
    obj2.children = items1;
    closure_9(closure_6, obj2);
    const tmp4Result = tmp4(tmp5[10]);
  } else {
    let obj = { style: tmp.loading };
    let tmp13 = closure_8(c5, obj);
    const obj16 = { style: tmp.body, children: null };
    const obj17 = { source: tmp4(tmp5[16]), style: tmp.errorArt };
    const items4 = [closure_8(tmp4(tmp5[10]), obj17), ,];
    const obj18 = {
      style: tmp.errorTitle,
      variant: "body-lg/semibold",
      color: "mobile-text-heading-primary",
      children: null,
    };
    const intl5 = onCancel(tmp5[13]).intl;
    obj18.children = intl5.string(onCancel(tmp5[13]).t.iufib1);
    items4[1] = closure_8(onCancel(tmp5[12]).Text, obj18);
    const obj19 = { style: tmp.bodyText, variant: "body-md/medium", children: null };
    const intl6 = onCancel(tmp5[13]).intl;
    obj19.children = intl6.string(onCancel(tmp5[13]).t.eAn6z2);
    items4[2] = closure_8(onCancel(tmp5[12]).Text, obj19);
    obj16.children = items4;
    const tmp4Result3 = tmp4(tmp5[10]);
    const obj20 = {
      onCancel,
      confirmText: null,
      onConfirm: null,
      cancelText: null,
      noDefaultButtons: null,
      children: null,
    };
    const tmp33 = closure_9(closure_6, obj16);
    if (null != tmp3) {
      const intl8 = tmp32(tmp5[13]).intl;
      let stringResult1 = intl8.string(tmp32(tmp5[13]).t.cpT0Cq);
    } else {
      const intl7 = tmp32(tmp5[13]).intl;
      stringResult1 = intl7.string(tmp32(tmp5[13]).t["+zx47d"]);
    }
    obj20.confirmText = stringResult1;
    obj20.onConfirm = function onConfirm() {
      if (null != code) {
        const outboundPromotionRedemptionUrl = PromotionUtils.getOutboundPromotionRedemptionUrl(tmp, outboundPromotion);
        LinkingDefault.openURL(outboundPromotionRedemptionUrl);
      }
      onCancel();
    };
    let stringResult2;
    if (null == tmp3) {
      const intl9 = tmp32(tmp5[13]).intl;
      stringResult2 = intl9.string(tmp32(tmp5[13]).t.TulDPl);
    }
    obj20.cancelText = stringResult2;
    let tmp37 = !tmp8;
    if (!tmp8) {
      tmp37 = null == tmp3;
    }
    obj20.noDefaultButtons = tmp37;
    if (null != tmp3) {
      tmp13 = tmp33;
    }
    obj20.children = tmp13;
    return closure_8(tmp4(tmp5[17]), obj20);
  }
  const tmp9 = onClaim(code[7]);
}
