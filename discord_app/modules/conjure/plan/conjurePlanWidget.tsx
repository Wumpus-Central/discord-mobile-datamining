// discord_app/modules/conjure/plan/conjurePlanWidget.tsx
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import ApplicationAssetType from "../../../../discord_common/js/shared/shared-constants/ApplicationAssetType.tsx";
import ApplicationAssetVisibility from "../../../../discord_common/js/shared/shared-constants/ApplicationAssetVisibility.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import LocaleStore from "../../user_settings/LocaleStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
function withImageAssets(value_type) {
  let tmp = value_type;
  if ("custom_string" === value_type.value_type) {
    tmp = value_type;
    if ("image" === value_type.presentation_type) {
      const obj = {};
      const merged = Object.assign(value_type);
      obj.value_type = "application_asset";
      tmp = obj;
    }
  }
  return tmp;
}
function previewSurface(components) {
  const obj = {};
  const entries = Object.entries(components.components);
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let first = tmp5[0];
    let obj2 = {};
    let _Object = Object;
    let entries1 = Object.entries(tmp5[1].fields);
    for (const item10031 of entries1) {
      let tmp11 = _slicedToArray(item10031, 2);
      let tmp12 = tmp11[1];
      let obj3 = {};
      let tmp13 = tmp12;
      let merged = Object.assign(withImageAssets(tmp12));
      if (null != tmp12.fallback) {
        let obj4 = { fallback: null };
        obj4.fallback = withImageAssets(tmp13.fallback);
        let obj5 = obj4;
      } else {
        obj5 = {};
      }
      let merged1 = Object.assign(obj5);
      obj2[tmp11[0]] = obj3;
      continue;
    }
    let obj6 = { fields: null };
    obj6.fields = obj2;
    obj[first] = obj6;
    continue;
  }
  return { layout: components.layout, components: obj };
}
function sampleValues(surfaces, sample_data, arg2) {
  const obj2 = {};
  sample_data = sample_data.sample_data;
  if (sample_data == null) {
    sample_data = {};
  }
  const entries = Object.entries(sample_data);
  const obj = (function dataBindings(surfaces) {
    const map = new Map();
    const values = Object.values(surfaces.surfaces);
    const iter = values[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let components;
      if (nextResult != null) {
        components = nextResult.components;
      }
      if (components == null) {
        components = {};
      }
      let values3 = Object.values(components);
      for (const item10028 of values3) {
        let _Object = Object;
        let values4 = Object.values(item10028.fields);
        for (const item10037 of values4) {
          let hasItem = "data" !== item10037.value_type;
          if (!hasItem) {
            hasItem = map.has(item10037.value);
          }
          if (!hasItem) {
            let result = map.set(item10037.value, item10037.presentation_type);
          }
          continue;
        }
        continue;
      }
      continue;
    }
    return map;
  })(surfaces);
  while (tmp2 !== undefined) {
    [first, tmp8] = tmp3;
    let tmp7 = first;
    if ("image" === obj.get(first)) {
      let _String = String;
      let tmp13 = arg2[String(undefined, tmp8)];
      if (null != tmp13) {
        let obj3 = { type: resolvedValuesFromUserApplicationIdentityProfile.ResolvedValueType.MEDIA, media: null };
        let size = { url: null, width: null, height: null };
        size.url = tmp14;
        size.width = v256;
        size.height = v256;
        obj3.media = size;
        obj2[tmp7] = obj3;
      }
    } else {
      if (typeof tmp8 === "number") {
        let obj4 = { type: resolvedValuesFromUserApplicationIdentityProfile.ResolvedValueType.NUMBER, value: null };
        obj4.value = tmp8;
        let obj5 = obj4;
      } else {
        obj5 = { type: resolvedValuesFromUserApplicationIdentityProfile.ResolvedValueType.STRING, value: null };
        obj5.value = tmp8;
      }
      obj2[tmp7] = obj5;
    }
    continue;
  }
  return obj2;
}
function previewAsset(key) {
  const obj = {
    key,
    asset_id: key,
    asset_type: ApplicationAssetType.ApplicationAssetType.IMAGE,
    visibility: ApplicationAssetVisibility.ApplicationAssetVisibility.PUBLIC,
    metadata: null,
    updated_at: "",
  };
  const size = { width: v256, height: v256, content_type: "image/png", is_animated: false };
  obj.metadata = size;
  return obj;
}
let closure_6 = [];
let closure_7 = {};
let closure_8 = {};
let c9 = 256;
let size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/plan/conjurePlanWidget.tsx");

export function useConjurePlanWidget(projectId, proposal) {
  _require = projectId;
  const widget_config = proposal.widget_config;
  let widget_preview = proposal.widget_preview;
  if (undefined === widget_preview) {
    widget_preview = closure_8;
  }
  items = [stateFromStores1];
  const stateFromStores = require("initialize").useStateFromStores(items, () => stateFromStores1.locale);
  let obj = require("initialize");
  const items1 = [ConjureProjectStore];
  stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let prop;
    if (project != null) {
      prop = project.preview_application_id;
    }
    if (prop == null) {
      application_id = undefined;
      if (project != null) {
        application_id = project.application_id;
      }
      prop = application_id;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  });
  let images = widget_preview.images;
  closure_129_0 = projectId;
  closure_129_1 = images;
  closure_129_2 = undefined;
  let obj2 = require("initialize");
  [tmp4, closure_129_2] = widget_preview(stateFromStores.useState(closure_7), 2);
  const items2 = [projectId, images];
  const effect = stateFromStores.useEffect(() => {
    let obj = widget_config;
    if (widget_config == null) {
      obj = {};
    }
    const entries = Object.entries(obj);
    if (0 !== entries.length) {
      c0 = false;
      Promise.all(
        entries.map((item) => {
          [, tmp] = item;
          const attachmentUrl = _true(widget_config[8]).getAttachmentUrl(c0, tmp.id);
          return attachmentUrl.then(
            (result) => {
              items = [_true, result];
              return items;
            },
            () => null,
          );
        }),
      ).then(
        (arr) => {
          if (!c0) {
            const _Object = Object;
            widget_preview(Object.fromEntries(arr.filter((item) => null != item)));
          }
        },
        () => {},
      );
      return () => {
        c0 = true;
      };
    }
  }, items2);
  ConjureProjectStore = tmp4;
  const items3 = [widget_config, widget_preview, tmp4, stateFromStores];
  const memo = stateFromStores.useMemo(() => {
    let tmp2 = null;
    if (null != widget_config) {
      tmp2 = (function buildConjurePlanWidgetRendererProps(widget_config, widget_preview, arg2, stateFromStores) {
        dependencyMap = arg2;
        const obj = {};
        const entries = Object.entries(widget_config.surfaces);
        while (tmp2 !== undefined) {
          let tmp5 = widget_preview(tmp3, 2);
          [tmp6, tmp7] = tmp5;
          if (null != tmp7) {
            obj[tmp6] = closure_1_11(tmp8);
          }
          continue;
        }
        const applicationWidgetSurfaceConfigsSchema = projectId(widget_config[4]).applicationWidgetSurfaceConfigsSchema;
        const safeParseResult = applicationWidgetSurfaceConfigsSchema.safeParse(obj);
        if (safeParseResult.success) {
          const data = safeParseResult.data;
          if (tmp12Result.hasApplicationWidgetCard(data)) {
            let sample_data = widget_preview.sample_data;
            if (sample_data == null) {
              sample_data = {};
            }
            const tmp16 = Object.keys(sample_data).length > 0;
            let images = widget_preview.images;
            if (images == null) {
              images = {};
            }
            const keys = Object.keys(images);
            const obj2 = {
              locale: stateFromStores,
              surfaceConfigs: data,
              isLoading: false,
              hasIdentity: true,
              showPlaceholders: null,
              resolutionContext: null,
            };
            let someResult = !tmp16;
            if (tmp16) {
              someResult = keys.some((item) => null == dependencyMap[item]);
            }
            obj2.showPlaceholders = someResult;
            const obj3 = {
              data: closure_1_12(widget_config, widget_preview, arg2),
              applicationAssets: null,
              getApplicationAssetUrl: null,
              localizedStrings: null,
            };
            const _Object = Object;
            const keys1 = Object.keys(arg2);
            obj3.applicationAssets = keys1.map(closure_1_13);
            obj3.getApplicationAssetUrl = function getApplicationAssetUrl(arg0) {
              let str = dependencyMap[arg0.key];
              if (str == null) {
                str = "";
              }
              return str;
            };
            obj3.localizedStrings = localizedStrings;
            obj2.resolutionContext = obj3;
            return obj2;
          } else {
            return null;
          }
          tmp12Result = projectId(widget_config[7]);
        } else {
          return null;
        }
        tmp2 = entries[Symbol.iterator]();
      })(widget_config, widget_preview, closure_5, stateFromStores);
    }
    return tmp2;
  }, items3);
  const items4 = [stateFromStores1, memo];
  return stateFromStores.useMemo(() => {
    let tmp2 = null;
    if (null != stateFromStores1) {
      tmp2 = null;
      if (null != memo) {
        const obj = { applicationId: tmp, rendererProps: tmp3 };
        tmp2 = obj;
      }
    }
    return tmp2;
  }, items4);
}
