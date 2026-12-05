// discord_app/modules/waterwheels/interest/native/InterestPickedGames.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2682 from "../../Waterwheels.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import useGameRecordsDefault from "../../../games/hooks/useGameRecords.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const PX_24 = nativeDefault.space.PX_24;
const createStyles = fn(5186);
let obj2 = {
  container: { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 },
  icon: null,
  fallback: null,
};
let size = { width: PX_24, height: PX_24, borderRadius: nativeDefault.radii.sm };
obj2.icon = size;
const size1 = {
  width: PX_24,
  height: PX_24,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
obj2.fallback = size1;
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickedGames.tsx");

export default function InterestPickedGames(gameIds) {
  const tmp = closure_6();
  _require = tmp;
  const arr = useGameRecordsDefault(gameIds.gameIds);
  let tmp4 = null;
  if (0 !== arr.length) {
    let obj = { style: tmp.container, children: null };
    let obj2 = { "aria-label": null, shape: null, size: null, gap: null, depthX: 0.25, children: null };
    const intl = require("util").intl;
    let obj3 = { games: null };
    const mapped = arr.map((name) => name.name);
    obj3.games = mapped.join(", ");
    obj2["aria-label"] = intl.formatToPlainString(_modDef2682.z5uqej, obj3);
    obj2.shape = require("ClipView").CutoutShape.RoundedRect;
    obj2.size = PX_24;
    obj2.gap = nativeDefault.space.PX_4 / 2;
    obj2.children = arr.map((getIconURL) => {
      let iconURL = getIconURL.getIconURL(PX_24);
      if (iconURL == null) {
        iconURL = getIconURL.getCoverURL(PX_24);
      }
      if (null != iconURL) {
        const obj2 = { accessible: false, source: null, style: null, resizeMode: "cover" };
        const obj3 = { uri: iconURL };
        obj2.source = obj3;
        obj2.style = closure_0.icon;
        let tmp8 = jsx(
          FastImageDefault,
          { accessible: false, source: null, style: null, resizeMode: "cover" },
          getIconURL.id,
        );
      } else {
        const obj = { accessible: false, style: closure_0.fallback, children: null };
        const obj4 = { variant: "body-xs/semibold", lineClamp: 1, children: null };
        const name = getIconURL.name;
        obj4.children = name.slice(0, 1);
        obj.children = jsx(Text_Text.Text, { variant: "body-xs/semibold", lineClamp: 1, children: null });
        tmp8 = (
          <View key={getIconURL.id} accessible={false} style={closure_0.fallback}>
            {null}
          </View>
        );
      }
      return tmp8;
    });
    obj.children = jsx(require("Pile").Pile, {
      "aria-label": null,
      shape: null,
      size: null,
      gap: null,
      depthX: 0.25,
      children: null,
    });
    tmp4 = <View style={tmp.container}>{null}</View>;
  }
  return tmp4;
}
