// discord_app/modules/user_settings/premium/native/PremiumFeaturesWumpus.tsx
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import useIsWindowLargeDefault from "../../../screen/native/useIsWindowLarge.tsx";
import PremiumImages from "../../../premium/native/PremiumImages.tsx";
import _modDef10175 from "../../../../../_runtime/metro/10175__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const PremiumTypes = fn(1391).PremiumTypes;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5186);
let obj2 = {
  clouds: { position: "absolute", top: 0, right: 0 },
  wumpus: { position: "absolute", top: 22, right: 22, height: 90 },
  wumpusLeft: null,
};
const obj3 = { transform: null };
let items = [{ scaleX: -1 }];
obj3.transform = items;
obj2.wumpusLeft = obj3;
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesWumpus.tsx");

export default function PremiumFeaturesWumpus(premiumType) {
  premiumType = premiumType.premiumType;
  const tmp = closure_8();
  const tmp2 = useIsWindowLargeDefault();
  importDefault = tmp2;
  items = [premiumType, tmp2];
  const memo = noop.useMemo(() => {
    if (premiumType === PremiumTypes.TIER_0) {
      const obj2 = {
        wumpusImageSource: PremiumImages.PremiumImages.tier0Wumpus,
        cloudsImageSource: importDefault(closure_1 ? 10171 : 10172),
      };
    } else {
      if (closure_1) {
        let tmp4 = 10173;
      } else {
        tmp4 = 10174;
      }
      const obj = { wumpusImageSource: _modDef10175, cloudsImageSource: importDefault(tmp4) };
      return obj;
    }
  }, items);
  ({ wumpusImageSource, cloudsImageSource } = memo);
  const items1 = [closure_5(FastImageDefault, { style: tmp.clouds, resizeMode: "contain", source: cloudsImageSource })];
  const items2 = [tmp.wumpus];
  let wumpusLeft = premiumType === PremiumTypes.TIER_0;
  if (wumpusLeft) {
    wumpusLeft = tmp.wumpusLeft;
  }
  let obj2 = { children: null };
  items2[1] = wumpusLeft;
  items1[1] = closure_5(premiumType(10083).PremiumImage, {
    style: items2,
    resizeMode: "contain",
    image: wumpusImageSource,
  });
  obj2.children = items1;
  return closure_7(closure_6, obj2);
}
