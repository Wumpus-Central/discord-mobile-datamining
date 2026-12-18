// discord_app/modules/qualtrics/CUJSurveyCardUtils.tsx
import _slicedToArray from "../../../_runtime/metro/00032__.js";

const QualtricsConstants = fn(5705);
({ QuestionTypeEnum: closure_1, QuestionSelectorEnum: c2 } = QualtricsConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardUtils.tsx");

export function getCUJSurveyCardTemplate(SurveyFlow) {
  SurveyFlow = SurveyFlow.SurveyFlow;
  let Flow;
  if (SurveyFlow != null) {
    Flow = SurveyFlow.Flow;
  }
  if (null != Flow) {
    if (0 !== Flow.length) {
      let Questions = SurveyFlow.Questions;
      if (Questions == null) {
        Questions = {};
      }
      if (2 === Object.keys(Questions).length) {
        items = [];
        const iter = Flow[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp5 = nextResult;
          if ("Block" !== nextResult.Type) {
            if ("Standard" !== tmp5.Type) {
              iter.return();
              return null;
            }
          }
          let tmp8 = null;
          if (null != tmp5.ID) {
            let Blocks = SurveyFlow.Blocks;
            let tmp9;
            if (Blocks != null) {
              tmp9 = Blocks[tmp5.ID];
            }
            tmp8 = tmp9;
          }
          let tmp11 = tmp8;
          if (null != tmp8) {
            let _Array = Array;
            if (Array.isArray(tmp11.BlockElements)) {
              let BlockElements = tmp11.BlockElements;
              if (
                BlockElements.some((Type) => {
                  let tmp = "Question" !== Type.Type;
                  if (tmp) {
                    tmp = "Page Break" !== Type.Type;
                  }
                  if (!tmp) {
                    let tmp3 = null != Type.SkipLogic;
                    if (tmp3) {
                      tmp3 = Type.SkipLogic.length > 0;
                    }
                    tmp = tmp3;
                  }
                  if (!tmp) {
                    let tmp4 = "Question" === Type.Type;
                    if (tmp4) {
                      let tmp6 = null == Type.QuestionID;
                      if (!tmp6) {
                        tmp6 = null == SurveyFlow.Questions[Type.QuestionID];
                      }
                      tmp4 = tmp6;
                    }
                    tmp = tmp4;
                  }
                  return tmp;
                })
              ) {
                iter.return();
                return null;
              } else {
                let items1 = [];
                let BlockElements2 = tmp11.BlockElements;
                for (const item10044 of BlockElements2) {
                  if ("Question" === item10044.Type) {
                    if (null != item10044.QuestionID) {
                      let arr = items1.push(item10044.QuestionID);
                      continue;
                    }
                  }
                  if (items1.length > 0) {
                    let arr2 = items.push(items1);
                    items1 = [];
                  }
                }
                if (items1.length > 0) {
                  let arr3 = items.push(items1);
                }
                continue;
              }
            }
          }
          iter.return();
          return null;
        }
        if (2 === items.length) {
          if (1 === items[0].length) {
            if (1 === items[1].length) {
              const first = _slicedToArray(items[0], 1)[0];
              const first1 = _slicedToArray(items[1], 1)[0];
              if (null != SurveyFlow.Questions[first]) {
                if (null != tmp53) {
                  if (first !== first1) {
                    if (tmp52.QuestionType === constants.MULTIPLE_CHOICE) {
                      if (tmp52.Selector === constants2.SINGLE_ANSWER) {
                        const Validation2 = tmp52.Validation;
                        let ForceResponse;
                        if (Validation2 != null) {
                          const Settings = Validation2.Settings;
                          if (Settings != null) {
                            ForceResponse = Settings.ForceResponse;
                          }
                        }
                        if ("ON" === ForceResponse) {
                          if (tmp53.QuestionType === tmp54.TEXT_ENTRY) {
                            const items2 = [, ,];
                            ({ SINGLE_LINE: arr5[0], MULTI_LINE: arr5[1], ESSAY: arr5[2] } = constants2);
                            if (items2.includes(tmp53.Selector)) {
                              const Validation = tmp53.Validation;
                              let ForceResponse1;
                              if (Validation != null) {
                                const Settings2 = Validation.Settings;
                                if (Settings2 != null) {
                                  ForceResponse1 = Settings2.ForceResponse;
                                }
                              }
                              if ("ON" !== ForceResponse1) {
                                if (null == tmp52.DisplayLogic) {
                                  if (null == tmp53.DisplayLogic) {
                                    let ChoiceOrder = tmp52.ChoiceOrder;
                                    if (ChoiceOrder == null) {
                                      let Choices1 = tmp52.Choices;
                                      if (Choices1 == null) {
                                        Choices1 = {};
                                      }
                                      ChoiceOrder = Object.keys(Choices1);
                                    }
                                    const _String = String;
                                    const mapped = ChoiceOrder.map(String);
                                    if (5 === mapped.length) {
                                      const _Set = Set;
                                      set = new Set(mapped);
                                      if (5 === set.size) {
                                        let Choices2 = tmp52.Choices;
                                        if (Choices2 == null) {
                                          Choices2 = {};
                                        }
                                        if (5 === Object.keys(Choices2).length) {
                                          const items3 = [];
                                          const iter2 = mapped[Symbol.iterator]();
                                          const nextResult1 = iter2.next();
                                          while (iter2 !== undefined) {
                                            let tmp35 = nextResult1;
                                            let Choices = tmp52.Choices;
                                            let tmp36;
                                            if (Choices != null) {
                                              tmp36 = Choices[tmp35];
                                            }
                                            let tmp38 = tmp36;
                                            let obj4 = /^\d+$/;
                                            if (obj4.test(tmp35)) {
                                              if (null != tmp38) {
                                                if ("true" !== tmp38.TextEntry) {
                                                  let obj = { id: null, label: null };
                                                  obj.id = tmp35;
                                                  obj.label = tmp38.Display;
                                                  let arr4 = items3.push(obj);
                                                  continue;
                                                }
                                              }
                                            }
                                            iter2.return();
                                            return null;
                                          }
                                          const obj2 = {
                                            ratingId: first,
                                            rating: tmp52,
                                            textId: first1,
                                            text: tmp53,
                                            choices: items3,
                                          };
                                          return obj2;
                                        }
                                      }
                                    }
                                    return null;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    return null;
                  }
                }
              }
              return null;
            }
          }
        }
        return null;
      }
    }
  }
  return null;
}
