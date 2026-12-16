// discord_app/modules/conjure/share/native/ConjurePrivateLinkSection.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02126_asyncRequireImpl.js";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useAlertStore from "../../../../design/components/AlertModal/native/useAlertStore.native.tsx";
import AlertModal from "../../../../design/components/AlertModal/native/AlertModal.native.tsx";
import ToastUtils from "../../../toast/native/ToastUtils.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import showShareActionSheet from "../../../action_sheet/native/showShareActionSheet.tsx";
import conjureShareLinkMaxAges from "../conjureShareLinkMaxAges.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5310);
let obj2 = { failed: { paddingHorizontal: nativeDefault.space.PX_16 } };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjurePrivateLinkSection.tsx");

export default function ConjurePrivateLinkSection(isOwner) {
  ({ shareLink, disabled } = isOwner);
  if (disabled === undefined) {
    disabled = false;
  }
  prepareLink = undefined;
  let callback1;
  const readyLink = shareLink.readyLink;
  const maxAge = shareLink.maxAge;
  const setMaxAge = shareLink.setMaxAge;
  ({ pending, prepareLink } = shareLink);
  const revokeLinks = shareLink.revokeLinks;
  if (!pending) {
    pending = disabled;
  }
  if (!pending) {
    pending = shareLink.disabled;
  }
  items = [prepareLink];
  const callback = revokeLinks.useCallback(
    prepareLink(function* () {
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c0 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c1 = 1;
              c0 = 1;
              const obj4 = { value: prepareLink(), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c0 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp6) {
          c0 = tmp;
          throw tmp6;
        }
      }
    }),
    items,
  );
  const items1 = [revokeLinks];
  callback1 = revokeLinks.useCallback(
    prepareLink(function* () {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              v1 = 1;
              dependencyMap = 1;
              const obj4 = { value: revokeLinks(), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            const open = v1(6022).open;
            if (value) {
              const obj6 = { text: null, icon: null };
              const intl2 = tmp4(1114).intl;
              obj6.text = intl2.string(v1(4451).HzpEcv);
              obj6.icon = tmp4(14013).RefreshIcon;
              open("CONJURE_PRIVATE_LINK_RESET", obj6);
            } else {
              const obj = { text: null, icon: null, iconColor: "icon-feedback-critical" };
              const intl = tmp4(1114).intl;
              obj.text = intl.string(v1(4451).NAlaya);
              obj.icon = tmp4(14013).RefreshIcon;
              open("CONJURE_PRIVATE_LINK_RESET", obj);
            }
            dependencyMap = 3;
            const tmp28 = v1(6022);
          }
        } catch (tmp20) {
          dependencyMap = tmp;
          throw tmp20;
        }
      }
    }),
    items1,
  );
  const items2 = [maxAge, setMaxAge];
  const items3 = [callback1];
  const callback2 = revokeLinks.useCallback(() => {
    let obj = ActionSheetActionCreatorsDefault;
    const obj2 = { title: null, options: null, value: null, onChange: null };
    const intl = util.intl;
    obj2.title = intl.string(_modDef4451.eMlOXz);
    const prop = conjureShareLinkMaxAges.CONJURE_SHARE_LINK_MAX_AGES;
    obj2.options = prop.map((value) => {
      const obj = { value, label: readyLink(14008).conjureShareLinkMaxAgeLabel(value) };
      return obj;
    });
    obj2.value = maxAge;
    obj2.onChange = function onChange(arg0) {
      return dependencyMap(arg0);
    };
    obj.openLazy(asyncRequireImpl(14015, dependencyMap.paths), "ConjurePrivateLinkMaxAge", obj2, "stack");
  }, items2);
  const items4 = [readyLink];
  const callback3 = revokeLinks.useCallback(() => {
    const obj2 = { title: null, content: null, actions: null };
    const intl = util.intl;
    obj2.title = intl.string(_modDef4451.rg38hP);
    const intl2 = util.intl;
    obj2.content = intl2.string(_modDef4451.LNDHxq);
    const obj3 = { children: null };
    const obj4 = { variant: "destructive", text: null, onPress: null };
    const intl3 = util.intl;
    obj4.text = intl3.string(_modDef4451.Zl16qn);
    obj4.onPress = callback1;
    items = [timestampProducer(AlertModal.AlertActionButton, obj4)];
    const obj5 = { variant: "secondary", text: null };
    const intl4 = util.intl;
    obj5.text = intl4.string(util.t["ETE/oC"]);
    items[1] = timestampProducer(AlertModal.AlertActionButton, obj5);
    obj3.children = items;
    obj2.actions = React5(metroImportDefault, obj3);
    useAlertStore.openAlert("ConjurePrivateLinkReset", timestampProducer(AlertModal.AlertModal, obj2));
  }, items3);
  const items5 = [readyLink];
  const callback4 = revokeLinks.useCallback(() => {
    if (null != readyLink) {
      ClipboardUtils.copy(tmp);
      ToastUtils.presentLinkCopied();
    }
  }, items4);
  const callback5 = revokeLinks.useCallback(() => {
    if (null != readyLink) {
      const obj2 = { url: tmp };
      showShareActionSheet.showShareActionSheet(obj2, "ConjurePrivateLinkSection");
    }
  }, items5);
  let obj = { description: null, hasIcons: true, children: null };
  let intl = readyLink(setMaxAge[7]).intl;
  let obj2 = { duration: null };
  const tmp = closure_9();
  obj2.duration = readyLink(setMaxAge[13]).conjureShareLinkMaxAgeLabel(maxAge);
  obj.description = intl.formatToPlainString(maxAge(setMaxAge[8]).BrzFak, obj2);
  let obj4 = { icon: null, label: null, trailing: null, arrow: true, disabled: null, onPress: null };
  let obj3 = readyLink(setMaxAge[13]);
  obj4.icon = closure_6(readyLink(setMaxAge[21]).TableRowIcon, { IconComponent: readyLink(setMaxAge[22]).ClockIcon });
  let intl2 = readyLink(setMaxAge[7]).intl;
  obj4.label = intl2.string(maxAge(setMaxAge[8]).eMlOXz);
  let obj6 = { text: null };
  let obj5 = { IconComponent: readyLink(setMaxAge[22]).ClockIcon };
  obj6.text = readyLink(setMaxAge[13]).conjureShareLinkMaxAgeLabel(maxAge);
  obj4.trailing = closure_6(readyLink(setMaxAge[20]).TableRow.TrailingText, obj6);
  obj4.disabled = pending;
  obj4.onPress = callback2;
  const items6 = [closure_6(readyLink(setMaxAge[20]).TableRow, obj4), ,];
  if (null == readyLink) {
    const obj8 = { icon: null, label: null, disabled: null, onPress: null };
    const obj9 = { IconComponent: tmp10(tmp11[23]).LinkPlusIcon };
    obj8.icon = closure_6(tmp10(tmp11[21]).TableRowIcon, obj9);
    let intl3 = tmp10(tmp11[7]).intl;
    obj8.label = intl3.string(tmp12(tmp11[8]).wELODD);
    obj8.disabled = pending;
    obj8.onPress = callback;
    let tmp8Result = closure_6(tmp10(tmp11[20]).TableRow, obj8);
  } else {
    const obj10 = { children: null };
    const obj11 = { icon: null, label: null, subLabel: null, subLabelLineClamp: 1, onPress: null };
    const obj12 = { IconComponent: tmp10(tmp11[24]).LinkIcon };
    obj11.icon = closure_6(tmp10(tmp11[21]).TableRowIcon, obj12);
    const intl6 = tmp10(tmp11[7]).intl;
    obj11.label = intl6.string(tmp10(tmp11[7]).t.WqhZss);
    obj11.subLabel = readyLink;
    obj11.onPress = callback4;
    const items7 = [closure_6(tmp10(tmp11[20]).TableRow, obj11)];
    const obj13 = { icon: null, label: null, onPress: null };
    const obj14 = { IconComponent: tmp10(tmp11[25]).ShareIcon };
    obj13.icon = closure_6(tmp10(tmp11[21]).TableRowIcon, obj14);
    const intl7 = tmp10(tmp11[7]).intl;
    obj13.label = intl7.string(tmp10(tmp11[7]).t.RDE0Sc);
    obj13.onPress = callback5;
    items7[1] = closure_6(tmp10(tmp11[20]).TableRow, obj13);
    obj10.children = items7;
    tmp8Result = closure_8(closure_7, obj10);
  }
  items6[1] = tmp8Result;
  let tmp13Result3 = null;
  if (isOwner.isOwner) {
    const obj15 = { icon: null, variant: "danger", label: null, disabled: null, onPress: null };
    const obj16 = { IconComponent: tmp10(tmp11[9]).RefreshIcon, variant: "danger" };
    obj15.icon = closure_6(tmp10(tmp11[21]).TableRowIcon, obj16);
    let intl4 = tmp10(tmp11[7]).intl;
    obj15.label = intl4.string(tmp12(tmp11[8]).Zl16qn);
    obj15.disabled = pending;
    obj15.onPress = callback3;
    tmp13Result3 = closure_6(tmp10(tmp11[20]).TableRow, obj15);
  }
  items6[2] = tmp13Result3;
  obj.children = items6;
  const children = [closure_8(readyLink(setMaxAge[19]).TableRowGroup, obj)];
  let tmp13Result4 = null;
  if (shareLink.mintFailed) {
    const obj17 = { accessibilityRole: "alert", style: tmp.failed, children: null };
    const obj18 = { variant: "body-sm/normal", color: "text-feedback-critical", children: null };
    const intl5 = tmp10(tmp11[7]).intl;
    obj18.children = intl5.string(tmp12(tmp11[8]).KIrnzC);
    obj17.children = closure_6(tmp10(tmp11[26]).Text, obj18);
    tmp13Result4 = closure_6(tmp9, obj17);
  }
  children[1] = tmp13Result4;
  return closure_8(callback1, { children });
}
