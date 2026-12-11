// discord_app/modules/conjure/publish/native/ConjurePublishSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import _modDef4379 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import GuildIcon from "../../../guild/native/GuildIcon.tsx";
import useConjurePublishActionDefault from "../useConjurePublishAction.tsx";
import showConjurePublishSheet from "showConjurePublishSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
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
          closure_129_0 = project(tmp4[16]).conjurePublishSaveErrorMessage(closure_129_1);
          if (closure_130_7.current) {
            closure_130_4(closure_129_0);
          } else {
            const obj8 = { text: closure_129_0, variant: "critical" };
            publish(tmp4[17]).open("CONJURE_PUBLISH_SHEET_ERROR", obj8);
            const obj4 = publish(tmp4[17]);
          }
          c4 = 0;
          closure_130_5.current = false;
          c6 = 3;
          const obj3 = project(tmp4[16]);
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
            v1(entryPoint[18])(closure_128_0.id);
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
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj = { value, done: true };
        return obj;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj2 = { value, done: true };
            return obj2;
          } else {
            closure_0 = tmp2;
            c1 = 1;
            c2 = 1;
            const obj3 = { value: saveEdits(true), done: false };
            return obj3;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          current = value;
          if (value) {
            current = closure_128_7.current;
          }
          if (!current) {
            c2 = 3;
            return { value: "JSON", done: null };
          } else {
            hidePublishSheet();
            const appChannelsPrivate = closure_128_3.appChannelsPrivate;
            let isPrivate;
            if (appChannelsPrivate != null) {
              isPrivate = appChannelsPrivate.isPrivate;
            }
            let runResult = { appChannelsPrivate: true === isPrivate };
            const placement = closure_128_3.placement;
            let wire;
            if (placement != null) {
              wire = placement.wire;
            }
            if (null != wire) {
              const obj5 = { viewMounts: closure_128_3.placement.wire };
              let obj6 = obj5;
            } else {
              obj6 = {};
            }
            const merged = Object.assign(obj6);
            runResult = closure_128_1.run(closure_128_2, runResult);
          }
        }
      } catch (tmp25) {
        c2 = tmp;
        throw tmp25;
      }
    }
  };
  const tmp3 = publish(entryPoint[12])();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = closure_10(num);
  const tmp6 = publish(entryPoint[13])(project, publish.guildId);
  closure_3 = tmp6;
  [failure, c4] = noop.useState(null);
  items = [, , ,];
  ({ name: arr[0], identity } = tmp6);
  let iconURL;
  if (identity != null) {
    iconURL = identity.iconURL;
  }
  items[1] = iconURL;
  const identity2 = tmp6.identity;
  let description;
  if (identity2 != null) {
    description = identity2.description;
  }
  items[2] = description;
  value = undefined;
  if (tmp6.remix != null) {
    value = iter.value;
  }
  items[3] = value;
  const effect = noop.useEffect(() => {
    _undefined(null);
  }, items);
  publish(entryPoint[14])(() => true, tmp6.saving);
  noop = obj.useRef(false);
  const context = obj.useContext(tmp(tmp2[15]));
  let transitionState;
  if (context != null) {
    transitionState = context.transitionState;
  }
  let tmp15 = null == transitionState;
  if (!tmp15) {
    tmp15 = "visible" === transitionState;
  }
  current = tmp15;
  closure_7 = obj.useRef(tmp15);
  const items1 = [tmp15];
  const layoutEffect = obj.useLayoutEffect(() => {
    closure_7.current = current;
    return () => {
      closure_1_7.current = false;
    };
  }, items1);
  if (failure == null) {
    failure = publish.failure;
  }
  const intl = project(tmp2[19]).intl;
  if ("adds_surfaces" === tmp6.reason) {
    let NEPcoi = tmp(tmp2[20]).wnZ4yU;
  } else {
    NEPcoi = tmp(tmp2[20]).NEPcoi;
  }
  const tmp7 = _slicedToArray(noop.useState(null), 2);
  let obj2 = {
    startExpanded: tmp6.editable,
    keyboardShouldPersistTaps: "handled",
    dismissAccessibilityLabel: intl.string(NEPcoi),
    footer: null,
    children: null,
  };
  let obj3 = { style: tmp4Result.footer, ref, onLayout, children: null };
  let tmp19Result = null;
  if (null != failure) {
    let obj4 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      style: tmp4Result.footerError,
      children: failure,
    };
    tmp19Result = tmp19(tmp17(tmp2[22]).Text, obj4);
  }
  const items2 = [tmp19Result];
  let obj5 = { bottom: true, style: tmp4Result.footerBody, children: null };
  let tmp19Result2 = null;
  if (null != tmp6.destination) {
    let obj6 = { destination: tmp6.destination };
    tmp19Result2 = tmp19(PublishDestination, obj6);
  }
  const items3 = [tmp19Result2];
  let obj7 = { variant: "primary", size: "md", text: publish.label, disabled: null, loading: null, onPress: null };
  let disabled = publish.disabled;
  if (!disabled) {
    disabled = null != tmp6.nameError;
  }
  if (!disabled) {
    let placement = tmp6.placement;
    let blocked;
    if (placement != null) {
      blocked = placement.blocked;
    }
    disabled = true === blocked;
  }
  obj7.disabled = disabled;
  obj7.loading = tmp6.saving;
  obj7.onPress = function handlePublish() {
    const self = this;
    const apply = closure_11.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  items3[1] = saveEdits(project(entryPoint[24]).Button, obj7);
  obj5.children = items3;
  items2[1] = closure_9(project(entryPoint[23]).SafeAreaPaddingView, obj5);
  obj3.children = items2;
  obj2.footer = closure_9(current, obj3);
  let obj8 = {
    style: tmp4Result.content,
    children: saveEdits(publish(entryPoint[25]), {
      review: tmp6,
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
  obj2.children = saveEdits(current, obj8);
  return saveEdits(project(entryPoint[21]).ActionSheet, obj2);
}
function PublishDestination(destination) {
  destination = destination.destination;
  const tmp = closure_11();
  if ("server" === destination.type) {
    let name = destination.guild.name;
  } else {
    const intl = util.intl;
    name = intl.string(_modDef4379["11Xr/r"]);
  }
  const obj = { style: tmp.destination, accessible: true, children: null };
  if ("server" === destination.type) {
    const obj2 = { guild: destination.guild, size: GuildIcon.GuildIconSizes.NORMAL };
    let tmp11 = React5(GuildIconDefault, obj2);
    let tmp8 = require;
    let tmp10 = React5;
  } else {
    tmp8 = require;
    const obj3 = { user: destination.user, guildId: "t", size: native.AvatarSizes.NORMAL, accessible: true };
    tmp10 = React5;
    tmp11 = React5(native.Avatar, obj3);
  }
  items = [tmp11];
  const obj4 = { style: tmp.destinationText, children: null };
  const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: null };
  const intl2 = tmp8(1113).intl;
  obj5.children = intl2.string(_modDef4379.XHjO6t);
  const items1 = [
    tmp10(tmp8(5759).Text, obj5),
    tmp10(tmp8(5759).Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: name }),
  ];
  obj4.children = items1;
  items[1] = React6(View, obj4);
  obj.children = items;
  return React6(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let createStyles = fn(5238);
let closure_10 = createStyles.createStyles((arg0) => {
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
createStyles = fn(5238);
let obj3 = {
  destination: { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 },
  destinationText: null,
};
let obj4 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj3.destinationText = { flexShrink: 1, gap: nativeDefault.space.PX_4 / 2 };
let closure_11 = createStyles.createStyles(obj3);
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
      tmp5 = closure_8(PublishSheetBody, obj2);
    }
  }
  return tmp5;
}
