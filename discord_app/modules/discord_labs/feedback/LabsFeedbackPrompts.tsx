// discord_app/modules/discord_labs/feedback/LabsFeedbackPrompts.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2274 from "LabsFeedback.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const items = [
  {
    value: "confusing",
    label() {
      const intl = util.intl;
      return intl.string(_modDef2274.cQb7Tx);
    },
  },
  {
    value: "broken",
    label() {
      const intl = util.intl;
      return intl.string(_modDef2274["W4X+SP"]);
    },
  },
  {
    value: "not_useful",
    label() {
      const intl = util.intl;
      return intl.string(_modDef2274["IM+dUv"]);
    },
  },
  {
    value: "too_much_change",
    label() {
      const intl = util.intl;
      return intl.string(_modDef2274.FAlAEW);
    },
  },
  {
    value: "other",
    label() {
      const intl = util.intl;
      return intl.string(_modDef2274.lrmdGY);
    },
  },
];
const result = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackPrompts.tsx");

export const RATING_VALUES = ["1", "2", "3", "4", "5"];
export const FEEDBACK_TEXT_MAX_LENGTH = 1000;
export const GENERIC_CHOICES = items;
export const GENERIC_TEXT_STEP = {
  question() {
    const intl = util.intl;
    return intl.string(_modDef2274.SOcnt7);
  },
  placeholder() {
    const intl = util.intl;
    return intl.string(_modDef2274["e2/EOC"]);
  },
  maxLength: 1000,
};
export const GENERIC_FEEDBACK_PROMPT = {
  promptVersion: 1,
  rating: {
    question(labName) {
      const intl = util.intl;
      return intl.formatToPlainString(_modDef2274["40Q5lb"], { labName });
    },
    lowLabel() {
      const intl = util.intl;
      return intl.string(_modDef2274.KbWvPG);
    },
    highLabel() {
      const intl = util.intl;
      return intl.string(_modDef2274["/FWUxt"]);
    },
  },
  choices: {
    question() {
      const intl = util.intl;
      return intl.string(_modDef2274["5R786S"]);
    },
    selectMode: "single",
    options: items,
  },
};
