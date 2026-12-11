// === Module 16702: GuildProfileEmptyState ===

// Module 16702 (GuildProfileEmptyState)
import util from "util" /* 1113 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import GuildProfileEmptyStateSvgDefault from "GuildProfileEmptyStateSvg" /* 16703 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5242);
let closure_8 = createStyles.createStyles({ container: { paddingHorizontal: 16, alignItems: "center" }, image: { marginBottom: 16, marginTop: 64, textAlign: "center" }, header: { textAlign: "center", marginStart: 8, marginEnd: 8, marginBottom: 8 }, createButton: { marginTop: 16, marginBottom: 12 } });
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/GuildProfileEmptyState.tsx");

export default function GuildProfileEmptyState() {
  const tmp = closure_8();
  let obj = { contentContainerStyle: tmp.container, children: null };
  let obj2 = { style: tmp.image, children: timestampProducer(GuildProfileEmptyStateSvgDefault, { style: tmp.image }) };
  items = [timestampProducer(hasOwnProperty, obj2), , , , ];
  let obj4 = { style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", accessibilityRole: "header", children: null };
  const intl = util.intl;
  obj4.children = intl.string(util.t.Z1OZCV);
  items[1] = timestampProducer(Text_Text.Text, obj4);
  const obj5 = { style: tmp.header, variant: "body-sm/normal", color: "text-default", children: null };
  const intl2 = util.intl;
  obj5.children = intl2.string(util.t.UEmBq7);
  items[2] = timestampProducer(Text_Text.Text, obj5);
  const obj6 = { style: tmp.createButton, children: null };
  const obj7 = { text: null, onPress: null };
  const intl3 = util.intl;
  obj7.text = intl3.string(util.t["6dIB4R"]);
  obj7.onPress = asyncGeneratorStep(async () => {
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
            const obj4 = { value: asyncRequireImpl(dependencyMap[9], dependencyMap.paths), done: false };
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
          value.default.openCreateGuildModal();
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp8) {
        c0 = tmp;
        throw tmp8;
      }
    }
  });
  obj6.children = timestampProducer(components_Button_Button.Button, obj7);
  items[3] = timestampProducer(hasOwnProperty, obj6);
  const obj8 = { text: null, variant: "secondary", onPress: null };
  const intl4 = util.intl;
  obj8.text = intl4.string(util.t.yRjK4p);
  obj8.onPress = asyncGeneratorStep(async () => {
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
            const obj4 = { value: asyncRequireImpl(dependencyMap[9], dependencyMap.paths), done: false };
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
          const result = value.default.openGuildJoinServerScreen();
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp8) {
        c0 = tmp;
        throw tmp8;
      }
    }
  });
  items[4] = timestampProducer(components_Button_Button.Button, obj8);
  obj.children = items;
  return metroImportDefault(React4, obj);
};