// discord_app/modules/in_app_reports/showReportModal.native.tsx
import ModalActionCreatorsDefault from "../../actions/ModalActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
let closure_6 = async function _showReportModal(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  let _location = arg2;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  let iter = (async (arg0, value, arg2) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_4 = tmp3;
            closure_3 = tmp7;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            _location = undefined;
            closure_131_0 = closure_0;
            closure_131_1 = closure_1;
            ({ onSubmit: closure_131_2, isEligibleForFeedback } = _location);
            if (isEligibleForFeedback === undefined) {
              isEligibleForFeedback = true;
            }
            closure_131_3 = isEligibleForFeedback;
            _location = _location.location;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            closure_131_7 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === tmp7) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              c5 = 1;
              let voiceCallReportSession;
              if (closure_131_0.name === closure_132_0(closure_132_2[2]).ReportNames.VOICE_CALL) {
                voiceCallReportSession = closure_132_0(closure_132_2[3]).getVoiceCallReportSession(
                  closure_131_0.record.id,
                );
                const obj3 = closure_132_0(closure_132_2[3]);
              }
              closure_131_5 = voiceCallReportSession;
              let reportId;
              if (closure_131_5 != null) {
                reportId = closure_131_5.reportId;
              }
              closure_131_6 = reportId;
              let tmp19 = null != closure_131_6;
              if (tmp19) {
                tmp19 = closure_131_0.name === closure_132_0(closure_132_2[2]).ReportNames.VOICE_CALL;
              }
              if (tmp19) {
                const obj7 = {
                  report_type: closure_131_0.name,
                  report_id: closure_131_6,
                  channel_id: closure_131_0.record.id,
                  guild_id: closure_131_0.record.guild_id,
                  location: _location,
                };
                closure_132_1(closure_132_2[4]).trackWithMetadata(closure_132_4.IN_APP_REPORT_REPEAT_ATTEMPT, obj7);
                const obj4 = closure_132_1(closure_132_2[4]);
              }
              if (null != closure_131_6) {
                let alreadyReportedVoiceCallMenu = closure_132_0(closure_132_2[5]).getAlreadyReportedVoiceCallMenu();
                closure_131_7 = alreadyReportedVoiceCallMenu;
                const obj8 = closure_132_0(closure_132_2[5]);
                const obj10 = {
                  menu: closure_131_7,
                  voiceCallSession: closure_131_5,
                  initialReportId: closure_131_6,
                  reportType: closure_131_0,
                  afterSubmit: closure_131_2,
                  isEligibleForFeedback: closure_131_3,
                };
                closure_132_1(closure_132_2[8]).pushLazy(
                  closure_132_0(closure_132_2[10])(closure_132_2[9], closure_132_2.paths),
                  obj10,
                  closure_132_5,
                );
                c5 = 0;
                const obj9 = closure_132_1(closure_132_2[8]);
              } else {
                const REPORT_TO_MOD = closure_132_0(closure_132_2[6]).ReportMenuTypeSets.REPORT_TO_MOD;
                const hasItem = REPORT_TO_MOD.has(closure_131_0.name);
                const obj14 = closure_132_0(closure_132_2[7]);
                if (hasItem) {
                  c6 = 4;
                  c7 = 1;
                  const obj11 = {
                    value: obj14.getReportMenuForModeratorReport(closure_131_0, closure_131_1),
                    done: false,
                  };
                  return obj11;
                } else {
                  c6 = 3;
                  c7 = 1;
                  const obj12 = { value: obj14.getReportMenu(closure_131_0, closure_131_1), done: false };
                  return obj12;
                }
              }
            }
          } else if (2 === tmp7) {
            c5 = 0;
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else {
              alreadyReportedVoiceCallMenu = value;
              if (arg0 === 2) {
                c5 = 0;
                c7 = 3;
                const obj13 = { value, done: true };
                return obj13;
              }
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else {
            alreadyReportedVoiceCallMenu = value;
            if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj = { value, done: true };
              return obj;
            }
          }
          c7 = 3;
        }
      } catch (tmp64) {
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp64;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
  iter.next();
  return iter;
};
const AnalyticEvents = fn(1071).AnalyticEvents;
const IN_APP_REPORT_MODAL_KEY = "IN_APP_REPORT_MODAL_KEY";
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/showReportModal.native.tsx");

export function showReportModal() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function hideReportModal() {
  ModalActionCreatorsDefault.popWithKey(IN_APP_REPORT_MODAL_KEY);
}
