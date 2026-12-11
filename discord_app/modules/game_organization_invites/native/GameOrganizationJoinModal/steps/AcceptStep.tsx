// discord_app/modules/game_organization_invites/native/GameOrganizationJoinModal/steps/AcceptStep.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const GameOrganizationInviteConstants = fn(11567);
({
  GameOrganizationInviteJoinImpressionSteps: metroImportDefault,
  GameOrganizationCharacterMode: closure_8,
  GameOrganizationInviteAcceptStatus: closure_9,
} = GameOrganizationInviteConstants);
const onPress = fn(12344).closeGameOrganizationJoinModal;
const jsxProd = fn(21);
({ jsx: closure_11, Fragment: closure_12, jsxs: map1 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  text: { textAlign: "center" },
  buttonGroup: { paddingVertical: 0 },
  divider: { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE },
};
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinModal/steps/AcceptStep.tsx",
);

export function AcceptStep(code) {
  code = code.code;
  let character = code.character;
  let navigation;
  closure_3 = undefined;
  let disabled;
  noop = undefined;
  closure_6 = async function _handleAcceptInvite() {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            character = tmp8;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            noop(true);
            c4 = 2;
            let id;
            if (id != null) {
              id = id.id;
            }
            c5 = 3;
            c6 = 1;
            const obj5 = { value: character(tmp4[15]).acceptGameOrganizationInvite(code, id), done: false };
            return obj5;
          }
        } else if (1 === tmp8) {
          c4 = 0;
          closure_130_5(false);
          throw closure_3;
        } else {
          if (2 === tmp8) {
            c4 = 1;
            const obj7 = { text: null };
            const intl = character(tmp4[19]).intl;
            obj7.text = intl.string(character(tmp4[19]).t.fEptJP);
            character(tmp4[18]).open("GAME_ORGANIZATION_INVITE_ACCEPT_ERROR", obj7);
            c4 = 0;
            closure_130_5(false);
            c6 = 3;
            const obj4 = character(tmp4[18]);
          } else {
            if (3 === tmp8) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 !== 2) {
                closure_129_0 = value;
                closure_129_1 = closure_129_0.game_organization_join_status;
                const obj8 = {
                  joinStatus: closure_129_1,
                  failureReason: closure_129_0.game_organization_join_failure_reason,
                  guildJoinStatus: closure_129_0.guild_join_status,
                  character: null,
                };
                character = closure_130_1;
                if (closure_130_1 == null) {
                  character = null;
                }
                obj8.character = character;
                closure_129_2 = obj8;
                if (closure_129_1 === constants.JOINED) {
                  onPress();
                  character(tmp4[16])(closure_130_0, closure_129_2);
                } else {
                  c5 = 4;
                  c6 = 1;
                  const obj9 = { value: character(tmp4[17])(closure_130_0, closure_129_2), done: false };
                  return obj9;
                }
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_130_5(false);
              c6 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              onPress();
            }
            c4 = 1;
          }
          c4 = 0;
          closure_130_5(false);
          c6 = 3;
          const obj10 = { value, done: true };
          return obj10;
        }
      } catch (tmp59) {
        closure_3 = tmp59;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp59;
        } else if (tmp2 === tmp61) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  };
  const tmp = closure_14();
  const tmp4 = character(navigation[9])(code);
  let id;
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  const tmp5Result = character(navigation[10])(id);
  let obj = { invite: tmp4, step: constants.ACCEPT, type: null };
  const tmp5 = character(navigation[10]);
  obj.type = code(navigation[12]).ImpressionTypes.MODAL;
  character(navigation[11])(obj);
  const tmp2Result = character(navigation[11]);
  navigation = code(navigation[13]).useNavigation();
  closure_3 = tmp12;
  const tmp13 = disabled(noop.useState(false), 2);
  disabled = tmp13[0];
  noop = tmp13[1];
  items = [navigation, disabled, tmp5Result.characterMode === constants2.SINGLE];
  const layoutEffect = noop.useLayoutEffect(() => {
    let obj = code(navigation[14]);
    if (closure_3) {
      let headerCloseButton = obj.getHeaderCloseButton(() => {
        if (!first) {
          onPress();
        }
      });
    } else {
      headerCloseButton = obj.getHeaderBackButton(undefined, first);
    }
    navigation.setOptions({
      headerLeft(arg0) {
        const obj = {};
        const merged = Object.assign(arg0);
        obj.disabled = disabled;
        return headerCloseButton(obj);
      },
      gestureEnabled: !first,
    });
    const obj2 = {
      headerLeft(arg0) {
        const obj = {};
        const merged = Object.assign(arg0);
        obj.disabled = disabled;
        return headerCloseButton(obj);
      },
      gestureEnabled: !first,
    };
  }, items);
  if (null == tmp4) {
    return null;
  } else {
    const displayNoun = tmp5Result.displayNoun;
    let obj3 = { spacing: tmp2(tmp3[8]).space.PX_32, children: null };
    let tmp21Result = tmp12;
    if (tmp12) {
      let obj4 = { children: null };
      let obj5 = { invite: tmp4 };
      const items1 = [closure_11(tmp2(tmp3[23]), obj5)];
      const obj6 = { style: tmp.divider };
      items1[1] = closure_11(closure_6, obj6);
      obj4.children = items1;
      tmp21Result = closure_13(closure_12, obj4);
    }
    const items2 = [tmp21Result];
    let obj7 = { spacing: tmp2(tmp3[8]).space.PX_48, children: null };
    let obj8 = { spacing: tmp2(tmp3[8]).space.PX_24, children: null };
    let obj9 = { variant: "body-md/normal", color: "text-subtle", style: tmp.text, children: null };
    let intl = tmp9(tmp3[19]).intl;
    let obj10 = { displayNoun };
    obj9.children = intl.formatToPlainString(tmp2(tmp3[25]).WmxMAI, obj10);
    const items3 = [closure_11(tmp9(tmp3[24]).Text, obj9)];
    const obj11 = { linkedGuild: tmp4.linkedGuild };
    items3[1] = closure_11(tmp2(tmp3[26]), obj11);
    obj8.children = items3;
    const items4 = [closure_13(tmp9(tmp3[22]).Stack, obj8)];
    const obj12 = { spacing: tmp2(tmp3[8]).space.PX_24, children: null };
    let tmp22Result = !tmp12;
    if (!tmp12) {
      const obj13 = { variant: "heading-lg/semibold", children: null };
      const intl2 = tmp9(tmp3[19]).intl;
      obj13.children = intl2.string(tmp2(tmp3[27]).Tt5YbA);
      tmp22Result = closure_11(tmp9(tmp3[24]).Text, obj13);
    }
    const obj14 = { children: null };
    const obj15 = { children: null };
    const items5 = [tmp22Result];
    const obj16 = { displayNoun };
    items5[1] = closure_11(tmp2(tmp3[28]), obj16);
    obj12.children = items5;
    items4[1] = closure_13(tmp9(tmp3[22]).Stack, obj12);
    obj7.children = items4;
    items2[1] = closure_13(tmp9(tmp3[22]).Stack, obj7);
    obj3.children = items2;
    obj15.children = closure_13(tmp9(tmp3[22]).Stack, obj3);
    const items6 = [closure_11(tmp9(tmp3[21]).ModalContent, obj15)];
    const obj17 = { children: null };
    const obj18 = { style: tmp.buttonGroup, children: null };
    const obj19 = { text: null, size: "lg", loading: null, disabled: null, onPress: null };
    const intl3 = tmp9(tmp3[19]).intl;
    obj19.text = intl3.string(tmp2(tmp3[25]).BaZ6nt);
    obj19.loading = disabled;
    obj19.disabled = disabled;
    obj19.onPress = function handleAcceptInvite() {
      const self = this;
      const apply = closure_6.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    const items7 = [closure_11(tmp9(tmp3[31]).Button, obj19)];
    const obj20 = { text: null, size: "lg", variant: "secondary", onPress: null, disabled: null };
    const intl4 = tmp9(tmp3[19]).intl;
    obj20.text = intl4.string(tmp9(tmp3[19]).t["ETE/oC"]);
    obj20.onPress = onPress;
    obj20.disabled = disabled;
    items7[1] = closure_11(tmp9(tmp3[31]).Button, obj20);
    obj18.children = items7;
    obj17.children = closure_13(tmp9(tmp3[30]).ButtonGroup, obj18);
    items6[1] = closure_11(tmp9(tmp3[29]).ModalFooter, obj17);
    obj14.children = items6;
    return closure_13(tmp9(tmp3[20]).ModalScreen, obj14);
  }
  let obj2 = code(navigation[13]);
}
