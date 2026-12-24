// === Module 13629: ApplicationCommandValidationUtils ===

// Module 13629 (ApplicationCommandValidationUtils)
import ApplicationCommandOptionValueParser from "ApplicationCommandOptionValueParser" /* 12933 */;
import application_commands_ApplicationCommandValidationUtils from "application_commands/ApplicationCommandValidationUtils" /* 13630 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_commands/native/ApplicationCommandValidationUtils.tsx");

export function validateOptionContentForSend(c0, channel, content) {
  content = content.content;
  let tmp = content;
  if (null != content) {
    tmp = content;
    if (0 !== content.length) {
      const obj2 = {};
      obj2[content.option.name] = content;
      tmp = ApplicationCommandOptionValueParser.parseOptionValuesForSend(channel, c0, obj2)[content.option.name];
    }
  }
  const obj4 = {};
  const merged = Object.assign(content);
  obj4.content = tmp;
  return application_commands_ApplicationCommandValidationUtils.validateOptionContent(obj4);
}
export function getFirstInvalidOption(activeCommand, first2) {
  const options = activeCommand.options;
  if (null == options) {
    return null;
  } else {
    for (const item10010 of options) {
      let tmp4 = arg1[item10010.name];
      if (item10010.required) {
        if (null == tmp4) {
          obj.return();
          return item10010;
        }
      }
      if (null != tmp4) {
        if (!tmp4.success) {
          obj.return();
          return item10010;
        }
      }
      continue;
    }
    return null;
  }
}