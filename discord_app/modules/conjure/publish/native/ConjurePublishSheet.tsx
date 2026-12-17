// discord_app/modules/conjure/publish/native/ConjurePublishSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import _modDef4454 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import GuildIcon from "../../../guild/native/GuildIcon.tsx";
import conjureAppInServer from "../../projects/conjureAppInServer.tsx";
import useConjurePublishActionDefault from "../useConjurePublishAction.tsx";
import showConjurePublishSheet from "showConjurePublishSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import UserProfileStore from "../../../user_profile/UserProfileStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const GuildIconDefault = GuildIcon;

require = fn;
function hidePublishSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
}
function PublishSheetBody(project) {
  project = project.project;
  let publish = project.publish;
  let entryPoint = project.entryPoint;
  closure_3 = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  let current;
  closure_7 = undefined;
  function saveEdits(arg0) {
    const self = this;
    const apply = closure_9.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_9 = async function _saveEdits(arg0) {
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
        return { value: "JSON", done: null };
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            publish = tmp8;
            closure_129_0 = undefined;
            if (ref.current) {
              c6 = 3;
              return { value: false, done: true };
            } else {
              _undefined(null);
              ref.current = true;
              c4 = 2;
              const obj6 = { publishing: tmp48 };
              c5 = 3;
              c6 = 1;
              const obj7 = { value: asyncGeneratorStep.save(obj6), done: false };
              return obj7;
            }
          }
        } else if (1 === tmp8) {
          c4 = 0;
          closure_130_5.current = false;
          throw closure_3;
        } else if (2 === tmp8) {
          c4 = 1;
          closure_129_1 = closure_3;
          closure_129_0 = project(tmp4[20]).conjurePublishSaveErrorMessage(closure_129_1);
          if (closure_130_7.current) {
            closure_130_4(closure_129_0);
          } else {
            const obj8 = { text: closure_129_0, variant: "critical" };
            publish(tmp4[21]).open("CONJURE_PUBLISH_SHEET_ERROR", obj8);
            const obj4 = publish(tmp4[21]);
          }
          c4 = 0;
          closure_130_5.current = false;
          c6 = 3;
          const obj3 = project(tmp4[20]);
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          closure_130_5.current = false;
          c6 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          c4 = 0;
          closure_130_5.current = false;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp40) {
        closure_3 = tmp40;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp40;
        } else if (tmp2 === tmp42) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  };
  closure_10 = async function _handleConjureIcon() {
    if (entryPoint === 2) {
      entryPoint = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        entryPoint = 2;
        if (0 === v1) {
          if (arg0 === 1) {
            entryPoint = 3;
            throw value;
          } else if (arg0 === 2) {
            entryPoint = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp2;
            v1 = 1;
            entryPoint = 1;
            const obj4 = { value: saveEdits(false), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          entryPoint = 3;
          throw value;
        } else if (arg0 === 2) {
          entryPoint = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (value) {
            hidePublishSheet();
            v1(entryPoint[22])(closure_128_0.id);
          }
          entryPoint = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp14) {
        entryPoint = tmp;
        throw tmp14;
      }
    }
  };
  closure_11 = async function _handlePublish() {
    if (entryPoint === 2) {
      entryPoint = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        entryPoint = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            entryPoint = 3;
            throw value;
          } else if (arg0 === 2) {
            entryPoint = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c1 = 1;
            entryPoint = 1;
            const obj4 = { value: saveEdits(true), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          entryPoint = 3;
          throw value;
        } else if (arg0 === 2) {
          entryPoint = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          current = value;
          if (value) {
            current = closure_128_7.current;
          }
          if (current) {
            hidePublishSheet();
            closure_128_1.run(closure_128_2, tmp2(entryPoint[16]).conjurePublishReviewRequest(closure_128_3));
            const obj = tmp2(entryPoint[16]);
          }
          entryPoint = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp18) {
        entryPoint = tmp;
        throw tmp18;
      }
    }
  };
  const tmp3 = publish(entryPoint[14])();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = closure_12(num);
  items = [closure_7, saveEdits];
  const items1 = [project, publish.guildId];
  const stateFromStores = project(entryPoint[13]).useStateFromStores(
    items,
    () => conjureAppInServer.readConjureBotInGuild(project, publish.guildId),
    items1,
  );
  let obj2 = { placesViewsAsFirstPublish: null };
  let obj = project(entryPoint[13]);
  const tmpResult = publish(entryPoint[16]);
  obj2.placesViewsAsFirstPublish = project(entryPoint[17]).conjurePlacesViewsAsFirstPublish(
    project.install_scope,
    publish.status,
    stateFromStores,
  );
  const tmpResultResult = tmpResult(project, publish.guildId, obj2);
  closure_3 = tmpResultResult;
  let obj3 = project(entryPoint[17]);
  [failure, c4] = noop.useState(null);
  const items2 = [, , ,];
  ({ name: arr3[0], identity } = tmpResultResult);
  let iconURL;
  if (identity != null) {
    iconURL = identity.iconURL;
  }
  items2[1] = iconURL;
  const identity2 = tmpResultResult.identity;
  let description;
  if (identity2 != null) {
    description = identity2.description;
  }
  items2[2] = description;
  value = undefined;
  if (tmpResultResult.remix != null) {
    value = iter.value;
  }
  items2[3] = value;
  const effect = noop.useEffect(() => {
    _undefined(null);
  }, items2);
  publish(entryPoint[18])(() => true, tmpResultResult.saving);
  noop = obj4.useRef(false);
  const context = obj4.useContext(tmp(tmp2[19]));
  let transitionState;
  if (context != null) {
    transitionState = context.transitionState;
  }
  let tmp18 = null == transitionState;
  if (!tmp18) {
    tmp18 = "visible" === transitionState;
  }
  current = tmp18;
  closure_7 = obj4.useRef(tmp18);
  const items3 = [tmp18];
  const layoutEffect = obj4.useLayoutEffect(() => {
    closure_7.current = current;
    return () => {
      closure_1_7.current = false;
    };
  }, items3);
  if (failure == null) {
    failure = publish.failure;
  }
  const intl = tmp6(tmp2[23]).intl;
  if ("adds_surfaces" === tmpResultResult.reason) {
    let NEPcoi = tmp(tmp2[24]).wnZ4yU;
  } else {
    NEPcoi = tmp(tmp2[24]).NEPcoi;
  }
  const tmp10 = _slicedToArray(noop.useState(null), 2);
  let obj5 = {
    startExpanded: tmpResultResult.editable,
    keyboardShouldPersistTaps: "handled",
    dismissAccessibilityLabel: intl.string(NEPcoi),
    footer: null,
    children: null,
  };
  let obj6 = { style: tmp4Result.footer, ref, onLayout, children: null };
  let tmp21Result = null;
  if (null != failure) {
    let obj7 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      style: tmp4Result.footerError,
      children: failure,
    };
    tmp21Result = tmp21(tmp6(tmp2[26]).Text, obj7);
  }
  const items4 = [tmp21Result];
  let obj8 = { bottom: true, style: tmp4Result.footerBody, children: null };
  let tmp21Result2 = null;
  if (null != tmpResultResult.destination) {
    let obj9 = { destination: tmpResultResult.destination };
    tmp21Result2 = tmp21(PublishDestination, obj9);
  }
  const items5 = [tmp21Result2];
  const obj10 = { variant: "primary", size: "md", text: publish.label, disabled: null, loading: null, onPress: null };
  let disabled = publish.disabled;
  if (!disabled) {
    disabled = null != tmpResultResult.nameError;
  }
  if (!disabled) {
    const placement = tmpResultResult.placement;
    let blocked;
    if (placement != null) {
      blocked = placement.blocked;
    }
    disabled = true === blocked;
  }
  obj10.disabled = disabled;
  obj10.loading = tmpResultResult.saving;
  obj10.onPress = function handlePublish() {
    const self = this;
    const apply = closure_11.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  items5[1] = closure_10(project(entryPoint[28]).Button, obj10);
  obj8.children = items5;
  items4[1] = closure_11(project(entryPoint[27]).SafeAreaPaddingView, obj8);
  obj6.children = items4;
  obj5.footer = closure_11(current, obj6);
  const obj11 = {
    style: tmp4Result.content,
    children: closure_10(publish(entryPoint[29]), {
      review: tmpResultResult,
      onConjureIcon: function handleConjureIcon() {
        const self = this;
        const apply = closure_10.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      },
    }),
  };
  obj5.children = closure_10(current, obj11);
  return closure_10(project(entryPoint[25]).ActionSheet, obj5);
}
function PublishDestination(destination) {
  destination = destination.destination;
  const tmp = closure_13();
  if ("server" === destination.type) {
    let name = destination.guild.name;
  } else {
    const intl = util.intl;
    name = intl.string(_modDef4454["11Xr/r"]);
  }
  const obj = { style: tmp.destination, accessible: true, children: null };
  if ("server" === destination.type) {
    const obj2 = { guild: destination.guild, size: GuildIcon.GuildIconSizes.NORMAL };
    let tmp11 = refs(GuildIconDefault, obj2);
    let tmp8 = require;
    let tmp10 = refs;
  } else {
    tmp8 = require;
    const obj3 = { user: destination.user, guildId: "t", size: native.AvatarSizes.NORMAL, accessible: true };
    tmp10 = refs;
    tmp11 = refs(native.Avatar, obj3);
  }
  items = [tmp11];
  const obj4 = { style: tmp.destinationText, children: null };
  const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: null };
  const intl2 = tmp8(1114).intl;
  obj5.children = intl2.string(_modDef4454.XHjO6t);
  const items1 = [
    tmp10(tmp8(5846).Text, obj5),
    tmp10(tmp8(5846).Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name }),
  ];
  obj4.children = items1;
  items[1] = closure_1_11(View, obj4);
  obj.children = items;
  return closure_1_11(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
let createStyles = fn(5315);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    content: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 },
    footer: null,
    footerError: null,
    footerBody: null,
  };
  const obj2 = { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 };
  obj.footer = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  const obj3 = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  obj.footerError = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 };
  const obj4 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 };
  obj.footerBody = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_12,
  };
  return obj;
});
createStyles = fn(5315);
let obj3 = {
  destination: { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 },
  destinationText: null,
};
let obj4 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj3.destinationText = { flexShrink: 1, gap: nativeDefault.space.PX_4 / 2 };
let closure_13 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishSheet.tsx");

export default function ConjurePublishSheet(projectId) {
  projectId = projectId.projectId;
  ({ publishOptions, entryPoint } = projectId);
  const tmp = useConjurePublishActionDefault(projectId, publishOptions);
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  importDefault = tmp3;
  const items2 = [null == tmp || null == stateFromStores];
  const effect = noop.useEffect(() => {
    if (closure_1) {
      ActionSheetActionCreatorsDefault.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_SHEET_KEY);
    }
  }, items2);
  let tmp5 = null;
  if (null != tmp) {
    tmp5 = null;
    if (null != stateFromStores) {
      const obj2 = { project: stateFromStores, publish: tmp, entryPoint };
      tmp5 = closure_10(PublishSheetBody, obj2);
    }
  }
  return tmp5;
}
