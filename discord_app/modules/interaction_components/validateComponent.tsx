// discord_app/modules/interaction_components/validateComponent.tsx
import _modDef38 from "../../../_runtime/metro/00038__.js";
import util from "../../intl/index.native.tsx";
import Server from "../../flow/Server.tsx";
import InteractionComponentUtils from "InteractionComponentUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/interaction_components/validateComponent.tsx");

export default function validateComponent(type, arg1, modal) {
  values = arg1;
  if (null != arg1) {
    _modDef38(values.type === type.type, "component type matches state");
  }
  type = type.type;
  if (Server.ComponentType.BUTTON !== type) {
    if (Server.ComponentType.MENU_ACTION_ITEM !== type) {
      if (Server.ComponentType.STRING_SELECT !== type) {
        if (Server.ComponentType.USER_SELECT !== type) {
          if (Server.ComponentType.ROLE_SELECT !== type) {
            if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
              if (Server.ComponentType.CHANNEL_SELECT !== type) {
                if (Server.ComponentType.TEXT_INPUT === type) {
                  ({ minLength, maxLength, required } = type);
                  if (null != values) {
                    if (0 !== values.value.length) {
                      if (values.value.length < minLength) {
                        const intl9 = util.intl;
                        const range = { min: minLength, max: maxLength };
                        let formatToPlainStringResult = intl9.formatToPlainString(util.t.ONSqYd, range);
                      } else {
                        formatToPlainStringResult = null;
                      }
                    }
                    return formatToPlainStringResult;
                  }
                  let stringResult = null;
                  if (required) {
                    const intl10 = util.intl;
                    stringResult = intl10.string(util.t.eJEUvD);
                  }
                  formatToPlainStringResult = stringResult;
                } else if (Server.ComponentType.FILE_UPLOAD === type) {
                  ({ minValues: minValues2, maxValues: maxValues2 } = type);
                  let num3;
                  if (values != null) {
                    num3 = values.uploadIds.length;
                  }
                  if (num3 == null) {
                    num3 = 0;
                  }
                  if (0 === num3) {
                    let stringResult1 = null;
                    if (type.required) {
                      const intl8 = util.intl;
                      stringResult1 = intl8.string(util.t.eJEUvD);
                    }
                    let formatToPlainStringResult1 = stringResult1;
                  } else if (num3 < minValues2) {
                    const intl7 = util.intl;
                    const obj2 = { minValues: minValues2 };
                    formatToPlainStringResult1 = intl7.formatToPlainString(util.t.pmAt62, obj2);
                  } else {
                    formatToPlainStringResult1 = null;
                    if (num3 > maxValues2) {
                      const intl6 = util.intl;
                      const obj3 = { maxValues: maxValues2 };
                      formatToPlainStringResult1 = intl6.formatToPlainString(util.t.dy6viJ, obj3);
                    }
                  }
                  return formatToPlainStringResult1;
                } else if (Server.ComponentType.RADIO_GROUP === type) {
                  if (null == values) {
                    let stringResult2 = null;
                    if (tmp12) {
                      const intl5 = util.intl;
                      stringResult2 = intl5.string(util.t.eJEUvD);
                    }
                  } else {
                    stringResult2 = null;
                  }
                  return stringResult2;
                } else if (Server.ComponentType.CHECKBOX_GROUP === type) {
                  ({ minValues, maxValues } = type);
                  let num;
                  if (values != null) {
                    num = values.values.length;
                  }
                  if (num == null) {
                    num = 0;
                  }
                  if (0 === num) {
                    let stringResult3 = null;
                    if (type.required) {
                      const intl4 = util.intl;
                      stringResult3 = intl4.string(util.t.eJEUvD);
                    }
                    let formatToPlainStringResult2 = stringResult3;
                  } else if (num < minValues) {
                    const intl3 = util.intl;
                    const obj4 = { count: minValues };
                    formatToPlainStringResult2 = intl3.formatToPlainString(util.t.Jmwzdx, obj4);
                  } else {
                    formatToPlainStringResult2 = null;
                    if (num > maxValues) {
                      const intl2 = util.intl;
                      const obj = { count: maxValues };
                      formatToPlainStringResult2 = intl2.formatToPlainString(util.t.LDvfRP, obj);
                    }
                  }
                  return formatToPlainStringResult2;
                } else if (Server.ComponentType.CHECKBOX === type) {
                  return null;
                } else if (Server.ComponentType.COLOR_PICKER === type) {
                  let stringResult4 = null;
                  if (type.required) {
                    value = undefined;
                    if (values != null) {
                      value = values.value;
                    }
                    stringResult4 = null;
                    if (null == value) {
                      const intl = util.intl;
                      stringResult4 = intl.string(util.t.eJEUvD);
                    }
                  }
                  return stringResult4;
                } else {
                  _modDef38(false, "missing validator for this component");
                }
              }
            }
          }
        }
      }
      ({ minValues: minValues3, maxValues: maxValues3 } = type);
      if (null == values) {
        {
          const obj5 = { minValues: minValues3, required: tmp18 };
          let stringResult5 = null;
          if (!tmp4Result.canSelectBeEmpty(obj5, modal)) {
            const intl11 = util.intl;
            stringResult5 = intl11.string(util.t.eJEUvD);
          }
          const tmp20 = stringResult5;
          tmp4Result = InteractionComponentUtils;
        }
        return tmp20;
      } else if (values.type === Server.ComponentType.STRING_SELECT) {
        ({ values, length } = values);
      } else {
        length = values.selectedOptions.length;
      }
    }
  }
  return null;
}
