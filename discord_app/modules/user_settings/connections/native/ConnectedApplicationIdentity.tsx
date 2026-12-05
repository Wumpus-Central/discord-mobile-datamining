// discord_app/modules/user_settings/connections/native/ConnectedApplicationIdentity.tsx
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import AvatarUtilsDefault from "../../../../utils/AvatarUtils.tsx";
import AlertActionCreatorsDefault from "../../../../actions/AlertActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Icon from "../../../../design/void/Icon/native/Icon.tsx";
import common_AlertDefault from "../../../../components_native/common/Alert.tsx";
import InfoBoxDefault from "../../authorized_apps/native/InfoBox.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const IconDefault = Icon;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/connections/native/ConnectedApplicationIdentity.tsx");

export default function ConnectedApplicationIdentity(identity) {
  identity = identity.identity;
  _require = identity;
  const token = identity.token;
  let str;
  _slicedToArray = undefined;
  noop = undefined;
  let application;
  if (token != null) {
    application = token.application;
  }
  str = undefined;
  if (application != null) {
    str = application.name;
  }
  if (str == null) {
    str = "";
  }
  const legacyClassComponentStyles = require("createStyles").useLegacyClassComponentStyles(
    require("ConnectedAccount").readStyles,
  );
  let profile = identity.profile;
  let flag;
  if (profile != null) {
    flag = profile.connection_visible;
  }
  if (flag == null) {
    flag = false;
  }
  let obj = require("createStyles");
  [tmp6, c4] = noop.useState(flag);
  let intl = tmp2(tmp3[7]).intl;
  const formatResult = intl.format(require("util").t.VgqIPj, { provider: str });
  noop = formatResult;
  items = [str, formatResult, token];
  let icon;
  const callback = obj2.useCallback(() => {
    let obj = { children: null };
    items = [metroImportDefault(native.Spacer, { size: 8 }), , ,];
    const obj2 = { variant: "body-md/medium", children: null };
    const intl = util.intl;
    obj2.children = intl.format(util.t.VgqIPj, { provider: str });
    items[1] = metroImportDefault(Text_Text.Text, obj2);
    items[2] = metroImportDefault(native.Spacer, { size: 16 });
    const obj4 = { children: null };
    const intl2 = util.intl;
    obj4.children = intl2.format(util.t.COW3Xn, { platformName: str });
    items[3] = metroImportDefault(InfoBoxDefault, obj4);
    obj.children = items;
    const obj3 = { provider: str };
    const obj5 = { platformName: str };
    const tmp2 = React5(View, obj);
    const obj7 = {
      title: null,
      body: null,
      cancelText: null,
      children: null,
      confirmText: null,
      onConfirm: null,
      confirmColor: null,
    };
    const intl3 = util.intl;
    obj7.title = intl3.formatToPlainString(util.t.U5x12f, { name: str });
    obj7.body = body;
    const intl4 = util.intl;
    obj7.cancelText = intl4.string(util.t["ETE/oC"]);
    obj7.children = tmp2;
    const intl5 = util.intl;
    obj7.confirmText = intl5.string(util.t.ppppRJ);
    obj7.onConfirm = function onConfirm() {
      if (null != token) {
        closure_0(application[12]).handleDeleteApp(tmp);
        const obj = closure_0(application[12]);
      }
    };
    obj7.confirmColor = common_AlertDefault.Colors.RED;
    AlertActionCreatorsDefault.show(obj7);
  }, items);
  if (application != null) {
    icon = application.icon;
  }
  const items1 = [icon, identity.application_id];
  const memo = obj2.useMemo(() => {
    const obj2 = { id: application_id.application_id, icon: null, size: null, botIconFirst: false };
    let icon;
    if (application != null) {
      icon = application.icon;
    }
    obj2.icon = icon;
    const obj = AvatarUtilsDefault;
    obj2.size = Icon.getIconSize(IconDefault.Sizes.LARGE);
    return obj.getApplicationIconSource(obj2);
  }, items1);
  _require = str((connection_visible) => {
    c2 = 0;
    c4 = 0;
    c3 = 0;
    return (function* (arg0) {
      closure_1 = tmp3;
      v3(connection_visible);
      yield token(application[16]).updateApplicationIdentityConfig(
        connection_visible.application_id,
        connection_visible.provider_issued_user_id,
        { connection_visible },
      );
      if (1 === tmp7) {
        c3 = 0;
        const profile = connection_visible.profile;
        connection_visible = undefined;
        if (profile != null) {
          connection_visible = profile.connection_visible;
        }
        v3(true === connection_visible);
        v3 = 3;
      } else if (arg0 === 1) {
        v3 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c3 = 0;
      }
      return value;
    })();
  });
  const profile2 = identity.profile;
  let connection_visible;
  if (profile2 != null) {
    connection_visible = profile2.connection_visible;
  }
  const items2 = [connection_visible, ,];
  ({ provider_issued_user_id: arr3[1], application_id: arr3[2] } = identity);
  if (null == application) {
    return null;
  } else {
    let obj3 = {
      accessible: true,
      accessibilityLabel: application.name,
      style: null,
      size: null,
      source: null,
      disableColor: true,
    };
    const items3 = [,];
    ({ connectedApplicationIdentityIcon: arr5[0], platformIcon: arr5[1] } = legacyClassComponentStyles);
    obj3.style = items3;
    obj3.size = token(tmp3[15]).Sizes.LARGE;
    obj3.source = memo;
    const tmp17 = token(tmp3[15]);
    let obj4 = {
      size: "sm",
      variant: "icon-only",
      icon: closure_7(tmp2(tmp3[18]).XLargeBoldIcon, { size: "sm" }),
      accessibilityLabel: null,
      onPress: null,
    };
    let intl3 = tmp2(tmp3[7]).intl;
    obj4.accessibilityLabel = intl3.string(tmp2(tmp3[7]).t["DT39A+"]);
    obj4.onPress = callback;
    let obj5 = { style: legacyClassComponentStyles.container, children: null };
    const obj6 = { style: legacyClassComponentStyles.connectedAccountItem, children: null };
    const tmp18 = closure_7(token(tmp3[15]), obj3);
    let obj7 = { style: legacyClassComponentStyles.connectedAccountHeader, children: null };
    const obj8 = { label: null, subLabel: null, icon: null, trailing: null };
    const obj9 = { variant: "heading-sm/semibold", color: "text-strong", children: application.name };
    obj8.label = closure_7(tmp2(tmp3[9]).Heading, obj9);
    const profile3 = identity.profile;
    let username;
    if (profile3 != null) {
      username = profile3.username;
    }
    let tmp15Result;
    if (null != username) {
      const obj10 = { variant: "body-sm/normal", color: "text-subtle", children: identity.profile.username };
      tmp15Result = closure_7(tmp2(tmp3[9]).Text, obj10);
    }
    const obj11 = { value: true, children: null };
    obj8.subLabel = tmp15Result;
    obj8.icon = tmp18;
    obj8.trailing = closure_7(tmp2(tmp3[17]).IconButton, obj4);
    obj7.children = closure_7(tmp2(tmp3[20]).TableRow, obj8);
    const items4 = [closure_7(View, obj7)];
    const obj12 = { label: null, value: null, onValueChange: null };
    let intl2 = tmp2(tmp3[7]).intl;
    obj12.label = intl2.string(tmp2(tmp3[7]).t.f7yOAX);
    obj12.value = tmp6;
    obj12.onValueChange = tmp12;
    items4[1] = closure_7(tmp2(tmp3[21]).TableSwitchRow, obj12);
    obj11.children = items4;
    obj6.children = closure_8(tmp2(tmp3[19]).TableRowGroupContext, obj11);
    obj5.children = closure_7(View, obj6);
    return closure_7(View, obj5);
  }
  const tmp5 = _slicedToArray(noop.useState(flag), 2);
}
