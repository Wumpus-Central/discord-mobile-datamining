// discord_app/modules/search/native/components/list/rows/LinkGridItem.tsx
import util from "../../../../../../intl/index.native.tsx";
import Text_Text from "../../../../../../design/components/Text/native/Text.tsx";
import LinkIcon from "../../../../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import ChatIcon from "../../../../../../design/components/Icon/native/redesign/generated/ChatIcon.tsx";
import MaskedLinkUtils from "../../../../../../utils/MaskedLinkUtils.tsx";
import renderMessageMarkup from "../../../../../messages/renderMessageMarkup.tsx";
import SearchPlatformUtils from "../../../SearchPlatformUtils.tsx";
import MarkupReactLinkUtils from "../../../../../markup/MarkupReactLinkUtils.tsx";
import SearchMediaImage from "../SearchMediaImage.tsx";
import SearchResultLinkPreviewMarkup from "../../../SearchResultLinkPreviewMarkup.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../../../stores/ChannelStore.tsx";
import SearchMessageStore from "../../../../SearchMessageStore.tsx";

require = fn;
function getLinkNodeAtIndex(content, diff, fn) {
  closure_0 = diff;
  closure_1 = fn;
  if (Array.isArray(content)) {
    const item = content.forEach((type) => {
      closure_0 = diff;
      if (Array.isArray(type)) {
        const item = type.forEach((type) => {
          closure_0 = diff;
          if (Array.isArray(type)) {
            const item = type.forEach((type) => {
              closure_0 = diff;
              if (Array.isArray(type)) {
                const item = type.forEach((type) => {
                  closure_0 = diff;
                  if (Array.isArray(type)) {
                    const item = type.forEach(/* F121585 */ function() { ... });
                  } else {
                    if ("link" !== type.type) {
                      if ("channelMention" !== type.type) {
                        if (null != type.content) {
                          const content = type.content;
                          closure_0 = tmp;
                          closure_1 = tmp2;
                          const _Array = Array;
                          if (Array.isArray(content)) {
                            const item1 = content.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== content.type) {
                              if ("channelMention" !== content.type) {
                                if (null != content.content) {
                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(content);
                            } else {
                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                            }
                          }
                        }
                      }
                    }
                    if (0 === tmp) {
                      tmp2(type);
                    } else {
                      diff = tmp - 1;
                      closure_0 = diff;
                      closure_1 = tmp2;
                      const _Array2 = Array;
                      if (Array.isArray(type)) {
                        const item2 = type.forEach(/* F121585 */ function() { ... });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              getLinkNodeAtIndex(type.content, diff, tmp2);
                            }
                          }
                        }
                        if (0 === diff) {
                          tmp2(type);
                        } else {
                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                        }
                      }
                    }
                  }
                  return type;
                });
              } else {
                if ("link" !== type.type) {
                  if ("channelMention" !== type.type) {
                    if (null != type.content) {
                      const content = type.content;
                      closure_0 = tmp;
                      closure_1 = tmp2;
                      const _Array = Array;
                      if (Array.isArray(content)) {
                        const item1 = content.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== content.type) {
                          if ("channelMention" !== content.type) {
                            if (null != content.content) {
                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(content);
                        } else {
                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                        }
                      }
                    }
                  }
                }
                if (0 === tmp) {
                  tmp2(type);
                } else {
                  diff = tmp - 1;
                  closure_0 = diff;
                  closure_1 = tmp2;
                  const _Array2 = Array;
                  if (Array.isArray(type)) {
                    const item2 = type.forEach((type) => {
                      closure_0 = diff;
                      if (Array.isArray(type)) {
                        const item = type.forEach(/* F121585 */ function() { ... });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              const content = type.content;
                              closure_0 = tmp;
                              closure_1 = tmp2;
                              const _Array = Array;
                              if (Array.isArray(content)) {
                                const item1 = content.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== content.type) {
                                  if ("channelMention" !== content.type) {
                                    if (null != content.content) {
                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(content);
                                } else {
                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                }
                              }
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(type);
                        } else {
                          diff = tmp - 1;
                          closure_0 = diff;
                          closure_1 = tmp2;
                          const _Array2 = Array;
                          if (Array.isArray(type)) {
                            const item2 = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                }
                              }
                            }
                            if (0 === diff) {
                              tmp2(type);
                            } else {
                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                            }
                          }
                        }
                      }
                      return type;
                    });
                  } else {
                    if ("link" !== type.type) {
                      if ("channelMention" !== type.type) {
                        if (null != type.content) {
                          getLinkNodeAtIndex(type.content, diff, tmp2);
                        }
                      }
                    }
                    if (0 === diff) {
                      tmp2(type);
                    } else {
                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                    }
                  }
                }
              }
              return type;
            });
          } else {
            if ("link" !== type.type) {
              if ("channelMention" !== type.type) {
                if (null != type.content) {
                  const content = type.content;
                  closure_0 = tmp;
                  closure_1 = tmp2;
                  const _Array = Array;
                  if (Array.isArray(content)) {
                    const item1 = content.forEach((type) => {
                      closure_0 = diff;
                      if (Array.isArray(type)) {
                        const item = type.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              const content = type.content;
                              closure_0 = tmp;
                              closure_1 = tmp2;
                              const _Array = Array;
                              if (Array.isArray(content)) {
                                const item1 = content.forEach((type) => {
                                  closure_0 = diff;
                                  if (Array.isArray(type)) {
                                    const item = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          const content = type.content;
                                          closure_0 = tmp;
                                          closure_1 = tmp2;
                                          const _Array = Array;
                                          if (Array.isArray(content)) {
                                            const item1 = content.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== content.type) {
                                              if ("channelMention" !== content.type) {
                                                if (null != content.content) {
                                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(content);
                                            } else {
                                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(type);
                                    } else {
                                      diff = tmp - 1;
                                      closure_0 = diff;
                                      closure_1 = tmp2;
                                      const _Array2 = Array;
                                      if (Array.isArray(type)) {
                                        const item2 = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              getLinkNodeAtIndex(type.content, diff, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === diff) {
                                          tmp2(type);
                                        } else {
                                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                  return type;
                                });
                              } else {
                                if ("link" !== content.type) {
                                  if ("channelMention" !== content.type) {
                                    if (null != content.content) {
                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(content);
                                } else {
                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                }
                              }
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(type);
                        } else {
                          diff = tmp - 1;
                          closure_0 = diff;
                          closure_1 = tmp2;
                          const _Array2 = Array;
                          if (Array.isArray(type)) {
                            const item2 = type.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                }
                              }
                            }
                            if (0 === diff) {
                              tmp2(type);
                            } else {
                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                            }
                          }
                        }
                      }
                      return type;
                    });
                  } else {
                    if ("link" !== content.type) {
                      if ("channelMention" !== content.type) {
                        if (null != content.content) {
                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                        }
                      }
                    }
                    if (0 === tmp) {
                      tmp2(content);
                    } else {
                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                    }
                  }
                }
              }
            }
            if (0 === tmp) {
              tmp2(type);
            } else {
              diff = tmp - 1;
              closure_0 = diff;
              closure_1 = tmp2;
              const _Array2 = Array;
              if (Array.isArray(type)) {
                const item2 = type.forEach((type) => {
                  closure_0 = diff;
                  if (Array.isArray(type)) {
                    const item = type.forEach((type) => {
                      closure_0 = diff;
                      if (Array.isArray(type)) {
                        const item = type.forEach(/* F121585 */ function() { ... });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              const content = type.content;
                              closure_0 = tmp;
                              closure_1 = tmp2;
                              const _Array = Array;
                              if (Array.isArray(content)) {
                                const item1 = content.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== content.type) {
                                  if ("channelMention" !== content.type) {
                                    if (null != content.content) {
                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(content);
                                } else {
                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                }
                              }
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(type);
                        } else {
                          diff = tmp - 1;
                          closure_0 = diff;
                          closure_1 = tmp2;
                          const _Array2 = Array;
                          if (Array.isArray(type)) {
                            const item2 = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                }
                              }
                            }
                            if (0 === diff) {
                              tmp2(type);
                            } else {
                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                            }
                          }
                        }
                      }
                      return type;
                    });
                  } else {
                    if ("link" !== type.type) {
                      if ("channelMention" !== type.type) {
                        if (null != type.content) {
                          const content = type.content;
                          closure_0 = tmp;
                          closure_1 = tmp2;
                          const _Array = Array;
                          if (Array.isArray(content)) {
                            const item1 = content.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== content.type) {
                              if ("channelMention" !== content.type) {
                                if (null != content.content) {
                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(content);
                            } else {
                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                            }
                          }
                        }
                      }
                    }
                    if (0 === tmp) {
                      tmp2(type);
                    } else {
                      diff = tmp - 1;
                      closure_0 = diff;
                      closure_1 = tmp2;
                      const _Array2 = Array;
                      if (Array.isArray(type)) {
                        const item2 = type.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              getLinkNodeAtIndex(type.content, diff, tmp2);
                            }
                          }
                        }
                        if (0 === diff) {
                          tmp2(type);
                        } else {
                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                        }
                      }
                    }
                  }
                  return type;
                });
              } else {
                if ("link" !== type.type) {
                  if ("channelMention" !== type.type) {
                    if (null != type.content) {
                      getLinkNodeAtIndex(type.content, diff, tmp2);
                    }
                  }
                }
                if (0 === diff) {
                  tmp2(type);
                } else {
                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                }
              }
            }
          }
          return type;
        });
      } else {
        if ("link" !== type.type) {
          if ("channelMention" !== type.type) {
            if (null != type.content) {
              const content = type.content;
              closure_0 = tmp;
              closure_1 = tmp2;
              const _Array = Array;
              if (Array.isArray(content)) {
                const item1 = content.forEach((type) => {
                  closure_0 = diff;
                  if (Array.isArray(type)) {
                    const item = type.forEach((type) => {
                      closure_0 = diff;
                      if (Array.isArray(type)) {
                        const item = type.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              const content = type.content;
                              closure_0 = tmp;
                              closure_1 = tmp2;
                              const _Array = Array;
                              if (Array.isArray(content)) {
                                const item1 = content.forEach((type) => {
                                  closure_0 = diff;
                                  if (Array.isArray(type)) {
                                    const item = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          const content = type.content;
                                          closure_0 = tmp;
                                          closure_1 = tmp2;
                                          const _Array = Array;
                                          if (Array.isArray(content)) {
                                            const item1 = content.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== content.type) {
                                              if ("channelMention" !== content.type) {
                                                if (null != content.content) {
                                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(content);
                                            } else {
                                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(type);
                                    } else {
                                      diff = tmp - 1;
                                      closure_0 = diff;
                                      closure_1 = tmp2;
                                      const _Array2 = Array;
                                      if (Array.isArray(type)) {
                                        const item2 = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              getLinkNodeAtIndex(type.content, diff, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === diff) {
                                          tmp2(type);
                                        } else {
                                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                  return type;
                                });
                              } else {
                                if ("link" !== content.type) {
                                  if ("channelMention" !== content.type) {
                                    if (null != content.content) {
                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(content);
                                } else {
                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                }
                              }
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(type);
                        } else {
                          diff = tmp - 1;
                          closure_0 = diff;
                          closure_1 = tmp2;
                          const _Array2 = Array;
                          if (Array.isArray(type)) {
                            const item2 = type.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                }
                              }
                            }
                            if (0 === diff) {
                              tmp2(type);
                            } else {
                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                            }
                          }
                        }
                      }
                      return type;
                    });
                  } else {
                    if ("link" !== type.type) {
                      if ("channelMention" !== type.type) {
                        if (null != type.content) {
                          const content = type.content;
                          closure_0 = tmp;
                          closure_1 = tmp2;
                          const _Array = Array;
                          if (Array.isArray(content)) {
                            const item1 = content.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach((type) => {
                                  closure_0 = diff;
                                  if (Array.isArray(type)) {
                                    const item = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          const content = type.content;
                                          closure_0 = tmp;
                                          closure_1 = tmp2;
                                          const _Array = Array;
                                          if (Array.isArray(content)) {
                                            const item1 = content.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== content.type) {
                                              if ("channelMention" !== content.type) {
                                                if (null != content.content) {
                                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(content);
                                            } else {
                                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(type);
                                    } else {
                                      diff = tmp - 1;
                                      closure_0 = diff;
                                      closure_1 = tmp2;
                                      const _Array2 = Array;
                                      if (Array.isArray(type)) {
                                        const item2 = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              getLinkNodeAtIndex(type.content, diff, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === diff) {
                                          tmp2(type);
                                        } else {
                                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                  return type;
                                });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach((type) => {
                                          closure_0 = diff;
                                          if (Array.isArray(type)) {
                                            const item = type.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== type.type) {
                                              if ("channelMention" !== type.type) {
                                                if (null != type.content) {
                                                  const content = type.content;
                                                  closure_0 = tmp;
                                                  closure_1 = tmp2;
                                                  const _Array = Array;
                                                  if (Array.isArray(content)) {
                                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                                  } else {
                                                    if ("link" !== content.type) {
                                                      if ("channelMention" !== content.type) {
                                                        if (null != content.content) {
                                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                        }
                                                      }
                                                    }
                                                    if (0 === tmp) {
                                                      tmp2(content);
                                                    } else {
                                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(type);
                                            } else {
                                              diff = tmp - 1;
                                              closure_0 = diff;
                                              closure_1 = tmp2;
                                              const _Array2 = Array;
                                              if (Array.isArray(type)) {
                                                const item2 = type.forEach(/* F121585 */ function() { ... });
                                              } else {
                                                if ("link" !== type.type) {
                                                  if ("channelMention" !== type.type) {
                                                    if (null != type.content) {
                                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                                    }
                                                  }
                                                }
                                                if (0 === diff) {
                                                  tmp2(type);
                                                } else {
                                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                                }
                                              }
                                            }
                                          }
                                          return type;
                                        });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach((type) => {
                                      closure_0 = diff;
                                      if (Array.isArray(type)) {
                                        const item = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              const content = type.content;
                                              closure_0 = tmp;
                                              closure_1 = tmp2;
                                              const _Array = Array;
                                              if (Array.isArray(content)) {
                                                const item1 = content.forEach(/* F121585 */ function() { ... });
                                              } else {
                                                if ("link" !== content.type) {
                                                  if ("channelMention" !== content.type) {
                                                    if (null != content.content) {
                                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                    }
                                                  }
                                                }
                                                if (0 === tmp) {
                                                  tmp2(content);
                                                } else {
                                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                                }
                                              }
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(type);
                                        } else {
                                          diff = tmp - 1;
                                          closure_0 = diff;
                                          closure_1 = tmp2;
                                          const _Array2 = Array;
                                          if (Array.isArray(type)) {
                                            const item2 = type.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== type.type) {
                                              if ("channelMention" !== type.type) {
                                                if (null != type.content) {
                                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === diff) {
                                              tmp2(type);
                                            } else {
                                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                      return type;
                                    });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== content.type) {
                              if ("channelMention" !== content.type) {
                                if (null != content.content) {
                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(content);
                            } else {
                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                            }
                          }
                        }
                      }
                    }
                    if (0 === tmp) {
                      tmp2(type);
                    } else {
                      diff = tmp - 1;
                      closure_0 = diff;
                      closure_1 = tmp2;
                      const _Array2 = Array;
                      if (Array.isArray(type)) {
                        const item2 = type.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach((type) => {
                                      closure_0 = diff;
                                      if (Array.isArray(type)) {
                                        const item = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              const content = type.content;
                                              closure_0 = tmp;
                                              closure_1 = tmp2;
                                              const _Array = Array;
                                              if (Array.isArray(content)) {
                                                const item1 = content.forEach(/* F121585 */ function() { ... });
                                              } else {
                                                if ("link" !== content.type) {
                                                  if ("channelMention" !== content.type) {
                                                    if (null != content.content) {
                                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                    }
                                                  }
                                                }
                                                if (0 === tmp) {
                                                  tmp2(content);
                                                } else {
                                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                                }
                                              }
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(type);
                                        } else {
                                          diff = tmp - 1;
                                          closure_0 = diff;
                                          closure_1 = tmp2;
                                          const _Array2 = Array;
                                          if (Array.isArray(type)) {
                                            const item2 = type.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== type.type) {
                                              if ("channelMention" !== type.type) {
                                                if (null != type.content) {
                                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === diff) {
                                              tmp2(type);
                                            } else {
                                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                      return type;
                                    });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach((type) => {
                                  closure_0 = diff;
                                  if (Array.isArray(type)) {
                                    const item = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          const content = type.content;
                                          closure_0 = tmp;
                                          closure_1 = tmp2;
                                          const _Array = Array;
                                          if (Array.isArray(content)) {
                                            const item1 = content.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== content.type) {
                                              if ("channelMention" !== content.type) {
                                                if (null != content.content) {
                                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(content);
                                            } else {
                                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(type);
                                    } else {
                                      diff = tmp - 1;
                                      closure_0 = diff;
                                      closure_1 = tmp2;
                                      const _Array2 = Array;
                                      if (Array.isArray(type)) {
                                        const item2 = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              getLinkNodeAtIndex(type.content, diff, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === diff) {
                                          tmp2(type);
                                        } else {
                                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                  return type;
                                });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              getLinkNodeAtIndex(type.content, diff, tmp2);
                            }
                          }
                        }
                        if (0 === diff) {
                          tmp2(type);
                        } else {
                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                        }
                      }
                    }
                  }
                  return type;
                });
              } else {
                if ("link" !== content.type) {
                  if ("channelMention" !== content.type) {
                    if (null != content.content) {
                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                    }
                  }
                }
                if (0 === tmp) {
                  tmp2(content);
                } else {
                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                }
              }
            }
          }
        }
        if (0 === tmp) {
          tmp2(type);
        } else {
          diff = tmp - 1;
          closure_0 = diff;
          closure_1 = tmp2;
          const _Array2 = Array;
          if (Array.isArray(type)) {
            const item2 = type.forEach((type) => {
              closure_0 = diff;
              if (Array.isArray(type)) {
                const item = type.forEach((type) => {
                  closure_0 = diff;
                  if (Array.isArray(type)) {
                    const item = type.forEach((type) => {
                      closure_0 = diff;
                      if (Array.isArray(type)) {
                        const item = type.forEach(/* F121585 */ function() { ... });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              const content = type.content;
                              closure_0 = tmp;
                              closure_1 = tmp2;
                              const _Array = Array;
                              if (Array.isArray(content)) {
                                const item1 = content.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== content.type) {
                                  if ("channelMention" !== content.type) {
                                    if (null != content.content) {
                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(content);
                                } else {
                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                }
                              }
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(type);
                        } else {
                          diff = tmp - 1;
                          closure_0 = diff;
                          closure_1 = tmp2;
                          const _Array2 = Array;
                          if (Array.isArray(type)) {
                            const item2 = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                }
                              }
                            }
                            if (0 === diff) {
                              tmp2(type);
                            } else {
                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                            }
                          }
                        }
                      }
                      return type;
                    });
                  } else {
                    if ("link" !== type.type) {
                      if ("channelMention" !== type.type) {
                        if (null != type.content) {
                          const content = type.content;
                          closure_0 = tmp;
                          closure_1 = tmp2;
                          const _Array = Array;
                          if (Array.isArray(content)) {
                            const item1 = content.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== content.type) {
                              if ("channelMention" !== content.type) {
                                if (null != content.content) {
                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(content);
                            } else {
                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                            }
                          }
                        }
                      }
                    }
                    if (0 === tmp) {
                      tmp2(type);
                    } else {
                      diff = tmp - 1;
                      closure_0 = diff;
                      closure_1 = tmp2;
                      const _Array2 = Array;
                      if (Array.isArray(type)) {
                        const item2 = type.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              getLinkNodeAtIndex(type.content, diff, tmp2);
                            }
                          }
                        }
                        if (0 === diff) {
                          tmp2(type);
                        } else {
                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                        }
                      }
                    }
                  }
                  return type;
                });
              } else {
                if ("link" !== type.type) {
                  if ("channelMention" !== type.type) {
                    if (null != type.content) {
                      const content = type.content;
                      closure_0 = tmp;
                      closure_1 = tmp2;
                      const _Array = Array;
                      if (Array.isArray(content)) {
                        const item1 = content.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach((type) => {
                                      closure_0 = diff;
                                      if (Array.isArray(type)) {
                                        const item = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              const content = type.content;
                                              closure_0 = tmp;
                                              closure_1 = tmp2;
                                              const _Array = Array;
                                              if (Array.isArray(content)) {
                                                const item1 = content.forEach(/* F121585 */ function() { ... });
                                              } else {
                                                if ("link" !== content.type) {
                                                  if ("channelMention" !== content.type) {
                                                    if (null != content.content) {
                                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                    }
                                                  }
                                                }
                                                if (0 === tmp) {
                                                  tmp2(content);
                                                } else {
                                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                                }
                                              }
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(type);
                                        } else {
                                          diff = tmp - 1;
                                          closure_0 = diff;
                                          closure_1 = tmp2;
                                          const _Array2 = Array;
                                          if (Array.isArray(type)) {
                                            const item2 = type.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== type.type) {
                                              if ("channelMention" !== type.type) {
                                                if (null != type.content) {
                                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === diff) {
                                              tmp2(type);
                                            } else {
                                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                      return type;
                                    });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach((type) => {
                                  closure_0 = diff;
                                  if (Array.isArray(type)) {
                                    const item = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          const content = type.content;
                                          closure_0 = tmp;
                                          closure_1 = tmp2;
                                          const _Array = Array;
                                          if (Array.isArray(content)) {
                                            const item1 = content.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== content.type) {
                                              if ("channelMention" !== content.type) {
                                                if (null != content.content) {
                                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(content);
                                            } else {
                                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(type);
                                    } else {
                                      diff = tmp - 1;
                                      closure_0 = diff;
                                      closure_1 = tmp2;
                                      const _Array2 = Array;
                                      if (Array.isArray(type)) {
                                        const item2 = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              getLinkNodeAtIndex(type.content, diff, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === diff) {
                                          tmp2(type);
                                        } else {
                                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                  return type;
                                });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== content.type) {
                          if ("channelMention" !== content.type) {
                            if (null != content.content) {
                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(content);
                        } else {
                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                        }
                      }
                    }
                  }
                }
                if (0 === tmp) {
                  tmp2(type);
                } else {
                  diff = tmp - 1;
                  closure_0 = diff;
                  closure_1 = tmp2;
                  const _Array2 = Array;
                  if (Array.isArray(type)) {
                    const item2 = type.forEach((type) => {
                      closure_0 = diff;
                      if (Array.isArray(type)) {
                        const item = type.forEach((type) => {
                          closure_0 = diff;
                          if (Array.isArray(type)) {
                            const item = type.forEach(/* F121585 */ function() { ... });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  const content = type.content;
                                  closure_0 = tmp;
                                  closure_1 = tmp2;
                                  const _Array = Array;
                                  if (Array.isArray(content)) {
                                    const item1 = content.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== content.type) {
                                      if ("channelMention" !== content.type) {
                                        if (null != content.content) {
                                          getLinkNodeAtIndex(content.content, tmp, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(content);
                                    } else {
                                      getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                    }
                                  }
                                }
                              }
                            }
                            if (0 === tmp) {
                              tmp2(type);
                            } else {
                              diff = tmp - 1;
                              closure_0 = diff;
                              closure_1 = tmp2;
                              const _Array2 = Array;
                              if (Array.isArray(type)) {
                                const item2 = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      getLinkNodeAtIndex(type.content, diff, tmp2);
                                    }
                                  }
                                }
                                if (0 === diff) {
                                  tmp2(type);
                                } else {
                                  getLinkNodeAtIndex(type, diff - 1, tmp2);
                                }
                              }
                            }
                          }
                          return type;
                        });
                      } else {
                        if ("link" !== type.type) {
                          if ("channelMention" !== type.type) {
                            if (null != type.content) {
                              const content = type.content;
                              closure_0 = tmp;
                              closure_1 = tmp2;
                              const _Array = Array;
                              if (Array.isArray(content)) {
                                const item1 = content.forEach((type) => {
                                  closure_0 = diff;
                                  if (Array.isArray(type)) {
                                    const item = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          const content = type.content;
                                          closure_0 = tmp;
                                          closure_1 = tmp2;
                                          const _Array = Array;
                                          if (Array.isArray(content)) {
                                            const item1 = content.forEach(/* F121585 */ function() { ... });
                                          } else {
                                            if ("link" !== content.type) {
                                              if ("channelMention" !== content.type) {
                                                if (null != content.content) {
                                                  getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                }
                                              }
                                            }
                                            if (0 === tmp) {
                                              tmp2(content);
                                            } else {
                                              getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                            }
                                          }
                                        }
                                      }
                                    }
                                    if (0 === tmp) {
                                      tmp2(type);
                                    } else {
                                      diff = tmp - 1;
                                      closure_0 = diff;
                                      closure_1 = tmp2;
                                      const _Array2 = Array;
                                      if (Array.isArray(type)) {
                                        const item2 = type.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== type.type) {
                                          if ("channelMention" !== type.type) {
                                            if (null != type.content) {
                                              getLinkNodeAtIndex(type.content, diff, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === diff) {
                                          tmp2(type);
                                        } else {
                                          getLinkNodeAtIndex(type, diff - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                  return type;
                                });
                              } else {
                                if ("link" !== content.type) {
                                  if ("channelMention" !== content.type) {
                                    if (null != content.content) {
                                      getLinkNodeAtIndex(content.content, tmp, tmp2);
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(content);
                                } else {
                                  getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                }
                              }
                            }
                          }
                        }
                        if (0 === tmp) {
                          tmp2(type);
                        } else {
                          diff = tmp - 1;
                          closure_0 = diff;
                          closure_1 = tmp2;
                          const _Array2 = Array;
                          if (Array.isArray(type)) {
                            const item2 = type.forEach((type) => {
                              closure_0 = diff;
                              if (Array.isArray(type)) {
                                const item = type.forEach(/* F121585 */ function() { ... });
                              } else {
                                if ("link" !== type.type) {
                                  if ("channelMention" !== type.type) {
                                    if (null != type.content) {
                                      const content = type.content;
                                      closure_0 = tmp;
                                      closure_1 = tmp2;
                                      const _Array = Array;
                                      if (Array.isArray(content)) {
                                        const item1 = content.forEach(/* F121585 */ function() { ... });
                                      } else {
                                        if ("link" !== content.type) {
                                          if ("channelMention" !== content.type) {
                                            if (null != content.content) {
                                              getLinkNodeAtIndex(content.content, tmp, tmp2);
                                            }
                                          }
                                        }
                                        if (0 === tmp) {
                                          tmp2(content);
                                        } else {
                                          getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                        }
                                      }
                                    }
                                  }
                                }
                                if (0 === tmp) {
                                  tmp2(type);
                                } else {
                                  diff = tmp - 1;
                                  closure_0 = diff;
                                  closure_1 = tmp2;
                                  const _Array2 = Array;
                                  if (Array.isArray(type)) {
                                    const item2 = type.forEach(/* F121585 */ function() { ... });
                                  } else {
                                    if ("link" !== type.type) {
                                      if ("channelMention" !== type.type) {
                                        if (null != type.content) {
                                          getLinkNodeAtIndex(type.content, diff, tmp2);
                                        }
                                      }
                                    }
                                    if (0 === diff) {
                                      tmp2(type);
                                    } else {
                                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                                    }
                                  }
                                }
                              }
                              return type;
                            });
                          } else {
                            if ("link" !== type.type) {
                              if ("channelMention" !== type.type) {
                                if (null != type.content) {
                                  getLinkNodeAtIndex(type.content, diff, tmp2);
                                }
                              }
                            }
                            if (0 === diff) {
                              tmp2(type);
                            } else {
                              getLinkNodeAtIndex(type, diff - 1, tmp2);
                            }
                          }
                        }
                      }
                      return type;
                    });
                  } else {
                    if ("link" !== type.type) {
                      if ("channelMention" !== type.type) {
                        if (null != type.content) {
                          getLinkNodeAtIndex(type.content, diff, tmp2);
                        }
                      }
                    }
                    if (0 === diff) {
                      tmp2(type);
                    } else {
                      getLinkNodeAtIndex(type, diff - 1, tmp2);
                    }
                  }
                }
              }
              return type;
            });
          } else {
            if ("link" !== type.type) {
              if ("channelMention" !== type.type) {
                if (null != type.content) {
                  getLinkNodeAtIndex(type.content, diff, tmp2);
                }
              }
            }
            if (0 === diff) {
              tmp2(type);
            } else {
              getLinkNodeAtIndex(type, diff - 1, tmp2);
            }
          }
        }
      }
      return type;
    });
  } else {
    if ("link" !== content.type) {
      if ("channelMention" !== content.type) {
        if (null != content.content) {
          getLinkNodeAtIndex(content.content, diff, fn);
        }
      }
    }
    if (0 === diff) {
      fn(content);
    } else {
      getLinkNodeAtIndex(content, diff - 1, fn);
    }
  }
  return content;
}
function LinkParsedGridItem(author) {
  author = author.author;
  const linkIndex = author.linkIndex;
  let channelId = author.channelId;
  const messageId = author.messageId;
  const onPressSearchLink = author.onPressSearchLink;
  const onPressGuildVoiceChannelMention = author.onPressGuildVoiceChannelMention;
  const onPress = author.onPress;
  let postProcessor;
  ({ imageStyle, containerStyle } = author);
  const tmp = postProcessor();
  const tapToSee = tmp;
  items = [tapToSee];
  const stateFromStores = author(linkIndex[8]).useStateFromStores(items, () => SearchMessageStore.getMessage(messageId));
  let obj = author(linkIndex[8]);
  const items1 = [onPress];
  const stateFromStores1 = author(linkIndex[8]).useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  const tmp6 = channelId(messageId.useState(null), 2);
  const first = tmp6[0];
  closure_11 = tmp6[1];
  const items2 = [linkIndex];
  postProcessor = messageId.useCallback((type) => {
    author = linkIndex;
    closure_1 = closure_11;
    if (Array.isArray(type)) {
      let item = type.forEach((type) => {
        closure_0 = diff;
        if (Array.isArray(type)) {
          const item = type.forEach((type) => {
            closure_0 = diff;
            if (Array.isArray(type)) {
              const item = type.forEach((type) => {
                closure_0 = diff;
                if (Array.isArray(type)) {
                  const item = type.forEach(/* F121585 */ function() { ... });
                } else {
                  if ("link" !== type.type) {
                    if ("channelMention" !== type.type) {
                      if (null != type.content) {
                        const content = type.content;
                        closure_0 = tmp;
                        closure_1 = tmp2;
                        const _Array = Array;
                        if (Array.isArray(content)) {
                          const item1 = content.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== content.type) {
                            if ("channelMention" !== content.type) {
                              if (null != content.content) {
                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(content);
                          } else {
                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                          }
                        }
                      }
                    }
                  }
                  if (0 === tmp) {
                    tmp2(type);
                  } else {
                    diff = tmp - 1;
                    closure_0 = diff;
                    closure_1 = tmp2;
                    const _Array2 = Array;
                    if (Array.isArray(type)) {
                      const item2 = type.forEach(/* F121585 */ function() { ... });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            getLinkNodeAtIndex(type.content, diff, tmp2);
                          }
                        }
                      }
                      if (0 === diff) {
                        tmp2(type);
                      } else {
                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                      }
                    }
                  }
                }
                return type;
              });
            } else {
              if ("link" !== type.type) {
                if ("channelMention" !== type.type) {
                  if (null != type.content) {
                    const content = type.content;
                    closure_0 = tmp;
                    closure_1 = tmp2;
                    const _Array = Array;
                    if (Array.isArray(content)) {
                      const item1 = content.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== content.type) {
                        if ("channelMention" !== content.type) {
                          if (null != content.content) {
                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(content);
                      } else {
                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                      }
                    }
                  }
                }
              }
              if (0 === tmp) {
                tmp2(type);
              } else {
                diff = tmp - 1;
                closure_0 = diff;
                closure_1 = tmp2;
                const _Array2 = Array;
                if (Array.isArray(type)) {
                  const item2 = type.forEach((type) => {
                    closure_0 = diff;
                    if (Array.isArray(type)) {
                      const item = type.forEach(/* F121585 */ function() { ... });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            const content = type.content;
                            closure_0 = tmp;
                            closure_1 = tmp2;
                            const _Array = Array;
                            if (Array.isArray(content)) {
                              const item1 = content.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== content.type) {
                                if ("channelMention" !== content.type) {
                                  if (null != content.content) {
                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(content);
                              } else {
                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                              }
                            }
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(type);
                      } else {
                        diff = tmp - 1;
                        closure_0 = diff;
                        closure_1 = tmp2;
                        const _Array2 = Array;
                        if (Array.isArray(type)) {
                          const item2 = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                getLinkNodeAtIndex(type.content, diff, tmp2);
                              }
                            }
                          }
                          if (0 === diff) {
                            tmp2(type);
                          } else {
                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                          }
                        }
                      }
                    }
                    return type;
                  });
                } else {
                  if ("link" !== type.type) {
                    if ("channelMention" !== type.type) {
                      if (null != type.content) {
                        getLinkNodeAtIndex(type.content, diff, tmp2);
                      }
                    }
                  }
                  if (0 === diff) {
                    tmp2(type);
                  } else {
                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                  }
                }
              }
            }
            return type;
          });
        } else {
          if ("link" !== type.type) {
            if ("channelMention" !== type.type) {
              if (null != type.content) {
                const content = type.content;
                closure_0 = tmp;
                closure_1 = tmp2;
                const _Array = Array;
                if (Array.isArray(content)) {
                  const item1 = content.forEach((type) => {
                    closure_0 = diff;
                    if (Array.isArray(type)) {
                      const item = type.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            const content = type.content;
                            closure_0 = tmp;
                            closure_1 = tmp2;
                            const _Array = Array;
                            if (Array.isArray(content)) {
                              const item1 = content.forEach((type) => {
                                closure_0 = diff;
                                if (Array.isArray(type)) {
                                  const item = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        const content = type.content;
                                        closure_0 = tmp;
                                        closure_1 = tmp2;
                                        const _Array = Array;
                                        if (Array.isArray(content)) {
                                          const item1 = content.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== content.type) {
                                            if ("channelMention" !== content.type) {
                                              if (null != content.content) {
                                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(content);
                                          } else {
                                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(type);
                                  } else {
                                    diff = tmp - 1;
                                    closure_0 = diff;
                                    closure_1 = tmp2;
                                    const _Array2 = Array;
                                    if (Array.isArray(type)) {
                                      const item2 = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            getLinkNodeAtIndex(type.content, diff, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === diff) {
                                        tmp2(type);
                                      } else {
                                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                                return type;
                              });
                            } else {
                              if ("link" !== content.type) {
                                if ("channelMention" !== content.type) {
                                  if (null != content.content) {
                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(content);
                              } else {
                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                              }
                            }
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(type);
                      } else {
                        diff = tmp - 1;
                        closure_0 = diff;
                        closure_1 = tmp2;
                        const _Array2 = Array;
                        if (Array.isArray(type)) {
                          const item2 = type.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                getLinkNodeAtIndex(type.content, diff, tmp2);
                              }
                            }
                          }
                          if (0 === diff) {
                            tmp2(type);
                          } else {
                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                          }
                        }
                      }
                    }
                    return type;
                  });
                } else {
                  if ("link" !== content.type) {
                    if ("channelMention" !== content.type) {
                      if (null != content.content) {
                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                      }
                    }
                  }
                  if (0 === tmp) {
                    tmp2(content);
                  } else {
                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                  }
                }
              }
            }
          }
          if (0 === tmp) {
            tmp2(type);
          } else {
            diff = tmp - 1;
            closure_0 = diff;
            closure_1 = tmp2;
            const _Array2 = Array;
            if (Array.isArray(type)) {
              const item2 = type.forEach((type) => {
                closure_0 = diff;
                if (Array.isArray(type)) {
                  const item = type.forEach((type) => {
                    closure_0 = diff;
                    if (Array.isArray(type)) {
                      const item = type.forEach(/* F121585 */ function() { ... });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            const content = type.content;
                            closure_0 = tmp;
                            closure_1 = tmp2;
                            const _Array = Array;
                            if (Array.isArray(content)) {
                              const item1 = content.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== content.type) {
                                if ("channelMention" !== content.type) {
                                  if (null != content.content) {
                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(content);
                              } else {
                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                              }
                            }
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(type);
                      } else {
                        diff = tmp - 1;
                        closure_0 = diff;
                        closure_1 = tmp2;
                        const _Array2 = Array;
                        if (Array.isArray(type)) {
                          const item2 = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                getLinkNodeAtIndex(type.content, diff, tmp2);
                              }
                            }
                          }
                          if (0 === diff) {
                            tmp2(type);
                          } else {
                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                          }
                        }
                      }
                    }
                    return type;
                  });
                } else {
                  if ("link" !== type.type) {
                    if ("channelMention" !== type.type) {
                      if (null != type.content) {
                        const content = type.content;
                        closure_0 = tmp;
                        closure_1 = tmp2;
                        const _Array = Array;
                        if (Array.isArray(content)) {
                          const item1 = content.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== content.type) {
                            if ("channelMention" !== content.type) {
                              if (null != content.content) {
                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(content);
                          } else {
                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                          }
                        }
                      }
                    }
                  }
                  if (0 === tmp) {
                    tmp2(type);
                  } else {
                    diff = tmp - 1;
                    closure_0 = diff;
                    closure_1 = tmp2;
                    const _Array2 = Array;
                    if (Array.isArray(type)) {
                      const item2 = type.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            getLinkNodeAtIndex(type.content, diff, tmp2);
                          }
                        }
                      }
                      if (0 === diff) {
                        tmp2(type);
                      } else {
                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                      }
                    }
                  }
                }
                return type;
              });
            } else {
              if ("link" !== type.type) {
                if ("channelMention" !== type.type) {
                  if (null != type.content) {
                    getLinkNodeAtIndex(type.content, diff, tmp2);
                  }
                }
              }
              if (0 === diff) {
                tmp2(type);
              } else {
                getLinkNodeAtIndex(type, diff - 1, tmp2);
              }
            }
          }
        }
        return type;
      });
    } else {
      if ("link" !== type.type) {
        if ("channelMention" !== type.type) {
          if (null != type.content) {
            let content = type.content;
            author = linkIndex;
            closure_1 = closure_11;
            let _Array = Array;
            if (Array.isArray(content)) {
              let item1 = content.forEach((type) => {
                closure_0 = diff;
                if (Array.isArray(type)) {
                  const item = type.forEach((type) => {
                    closure_0 = diff;
                    if (Array.isArray(type)) {
                      const item = type.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            const content = type.content;
                            closure_0 = tmp;
                            closure_1 = tmp2;
                            const _Array = Array;
                            if (Array.isArray(content)) {
                              const item1 = content.forEach((type) => {
                                closure_0 = diff;
                                if (Array.isArray(type)) {
                                  const item = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        const content = type.content;
                                        closure_0 = tmp;
                                        closure_1 = tmp2;
                                        const _Array = Array;
                                        if (Array.isArray(content)) {
                                          const item1 = content.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== content.type) {
                                            if ("channelMention" !== content.type) {
                                              if (null != content.content) {
                                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(content);
                                          } else {
                                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(type);
                                  } else {
                                    diff = tmp - 1;
                                    closure_0 = diff;
                                    closure_1 = tmp2;
                                    const _Array2 = Array;
                                    if (Array.isArray(type)) {
                                      const item2 = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            getLinkNodeAtIndex(type.content, diff, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === diff) {
                                        tmp2(type);
                                      } else {
                                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                                return type;
                              });
                            } else {
                              if ("link" !== content.type) {
                                if ("channelMention" !== content.type) {
                                  if (null != content.content) {
                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(content);
                              } else {
                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                              }
                            }
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(type);
                      } else {
                        diff = tmp - 1;
                        closure_0 = diff;
                        closure_1 = tmp2;
                        const _Array2 = Array;
                        if (Array.isArray(type)) {
                          const item2 = type.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                getLinkNodeAtIndex(type.content, diff, tmp2);
                              }
                            }
                          }
                          if (0 === diff) {
                            tmp2(type);
                          } else {
                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                          }
                        }
                      }
                    }
                    return type;
                  });
                } else {
                  if ("link" !== type.type) {
                    if ("channelMention" !== type.type) {
                      if (null != type.content) {
                        const content = type.content;
                        closure_0 = tmp;
                        closure_1 = tmp2;
                        const _Array = Array;
                        if (Array.isArray(content)) {
                          const item1 = content.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach((type) => {
                                closure_0 = diff;
                                if (Array.isArray(type)) {
                                  const item = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        const content = type.content;
                                        closure_0 = tmp;
                                        closure_1 = tmp2;
                                        const _Array = Array;
                                        if (Array.isArray(content)) {
                                          const item1 = content.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== content.type) {
                                            if ("channelMention" !== content.type) {
                                              if (null != content.content) {
                                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(content);
                                          } else {
                                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(type);
                                  } else {
                                    diff = tmp - 1;
                                    closure_0 = diff;
                                    closure_1 = tmp2;
                                    const _Array2 = Array;
                                    if (Array.isArray(type)) {
                                      const item2 = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            getLinkNodeAtIndex(type.content, diff, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === diff) {
                                        tmp2(type);
                                      } else {
                                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                                return type;
                              });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach((type) => {
                                        closure_0 = diff;
                                        if (Array.isArray(type)) {
                                          const item = type.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== type.type) {
                                            if ("channelMention" !== type.type) {
                                              if (null != type.content) {
                                                const content = type.content;
                                                closure_0 = tmp;
                                                closure_1 = tmp2;
                                                const _Array = Array;
                                                if (Array.isArray(content)) {
                                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                                } else {
                                                  if ("link" !== content.type) {
                                                    if ("channelMention" !== content.type) {
                                                      if (null != content.content) {
                                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                      }
                                                    }
                                                  }
                                                  if (0 === tmp) {
                                                    tmp2(content);
                                                  } else {
                                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                                  }
                                                }
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(type);
                                          } else {
                                            diff = tmp - 1;
                                            closure_0 = diff;
                                            closure_1 = tmp2;
                                            const _Array2 = Array;
                                            if (Array.isArray(type)) {
                                              const item2 = type.forEach(/* F121585 */ function() { ... });
                                            } else {
                                              if ("link" !== type.type) {
                                                if ("channelMention" !== type.type) {
                                                  if (null != type.content) {
                                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                                  }
                                                }
                                              }
                                              if (0 === diff) {
                                                tmp2(type);
                                              } else {
                                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                                              }
                                            }
                                          }
                                        }
                                        return type;
                                      });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach((type) => {
                                    closure_0 = diff;
                                    if (Array.isArray(type)) {
                                      const item = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            const content = type.content;
                                            closure_0 = tmp;
                                            closure_1 = tmp2;
                                            const _Array = Array;
                                            if (Array.isArray(content)) {
                                              const item1 = content.forEach(/* F121585 */ function() { ... });
                                            } else {
                                              if ("link" !== content.type) {
                                                if ("channelMention" !== content.type) {
                                                  if (null != content.content) {
                                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                  }
                                                }
                                              }
                                              if (0 === tmp) {
                                                tmp2(content);
                                              } else {
                                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                              }
                                            }
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(type);
                                      } else {
                                        diff = tmp - 1;
                                        closure_0 = diff;
                                        closure_1 = tmp2;
                                        const _Array2 = Array;
                                        if (Array.isArray(type)) {
                                          const item2 = type.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== type.type) {
                                            if ("channelMention" !== type.type) {
                                              if (null != type.content) {
                                                getLinkNodeAtIndex(type.content, diff, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === diff) {
                                            tmp2(type);
                                          } else {
                                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                    return type;
                                  });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== content.type) {
                            if ("channelMention" !== content.type) {
                              if (null != content.content) {
                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(content);
                          } else {
                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                          }
                        }
                      }
                    }
                  }
                  if (0 === tmp) {
                    tmp2(type);
                  } else {
                    diff = tmp - 1;
                    closure_0 = diff;
                    closure_1 = tmp2;
                    const _Array2 = Array;
                    if (Array.isArray(type)) {
                      const item2 = type.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach((type) => {
                                    closure_0 = diff;
                                    if (Array.isArray(type)) {
                                      const item = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            const content = type.content;
                                            closure_0 = tmp;
                                            closure_1 = tmp2;
                                            const _Array = Array;
                                            if (Array.isArray(content)) {
                                              const item1 = content.forEach(/* F121585 */ function() { ... });
                                            } else {
                                              if ("link" !== content.type) {
                                                if ("channelMention" !== content.type) {
                                                  if (null != content.content) {
                                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                  }
                                                }
                                              }
                                              if (0 === tmp) {
                                                tmp2(content);
                                              } else {
                                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                              }
                                            }
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(type);
                                      } else {
                                        diff = tmp - 1;
                                        closure_0 = diff;
                                        closure_1 = tmp2;
                                        const _Array2 = Array;
                                        if (Array.isArray(type)) {
                                          const item2 = type.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== type.type) {
                                            if ("channelMention" !== type.type) {
                                              if (null != type.content) {
                                                getLinkNodeAtIndex(type.content, diff, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === diff) {
                                            tmp2(type);
                                          } else {
                                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                    return type;
                                  });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach((type) => {
                                closure_0 = diff;
                                if (Array.isArray(type)) {
                                  const item = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        const content = type.content;
                                        closure_0 = tmp;
                                        closure_1 = tmp2;
                                        const _Array = Array;
                                        if (Array.isArray(content)) {
                                          const item1 = content.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== content.type) {
                                            if ("channelMention" !== content.type) {
                                              if (null != content.content) {
                                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(content);
                                          } else {
                                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(type);
                                  } else {
                                    diff = tmp - 1;
                                    closure_0 = diff;
                                    closure_1 = tmp2;
                                    const _Array2 = Array;
                                    if (Array.isArray(type)) {
                                      const item2 = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            getLinkNodeAtIndex(type.content, diff, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === diff) {
                                        tmp2(type);
                                      } else {
                                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                                return type;
                              });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            getLinkNodeAtIndex(type.content, diff, tmp2);
                          }
                        }
                      }
                      if (0 === diff) {
                        tmp2(type);
                      } else {
                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                      }
                    }
                  }
                }
                return type;
              });
            } else {
              if ("link" !== content.type) {
                if ("channelMention" !== content.type) {
                  if (null != content.content) {
                    getLinkNodeAtIndex(content.content, linkIndex, closure_11);
                  }
                }
              }
              if (0 === linkIndex) {
                closure_11(content);
              } else {
                getLinkNodeAtIndex(content, linkIndex - 1, closure_11);
              }
            }
          }
        }
      }
      if (0 === linkIndex) {
        closure_11(type);
      } else {
        let diff = linkIndex - 1;
        author = diff;
        closure_1 = closure_11;
        let _Array2 = Array;
        if (Array.isArray(type)) {
          let item2 = type.forEach((type) => {
            closure_0 = diff;
            if (Array.isArray(type)) {
              const item = type.forEach((type) => {
                closure_0 = diff;
                if (Array.isArray(type)) {
                  const item = type.forEach((type) => {
                    closure_0 = diff;
                    if (Array.isArray(type)) {
                      const item = type.forEach(/* F121585 */ function() { ... });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            const content = type.content;
                            closure_0 = tmp;
                            closure_1 = tmp2;
                            const _Array = Array;
                            if (Array.isArray(content)) {
                              const item1 = content.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== content.type) {
                                if ("channelMention" !== content.type) {
                                  if (null != content.content) {
                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(content);
                              } else {
                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                              }
                            }
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(type);
                      } else {
                        diff = tmp - 1;
                        closure_0 = diff;
                        closure_1 = tmp2;
                        const _Array2 = Array;
                        if (Array.isArray(type)) {
                          const item2 = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                getLinkNodeAtIndex(type.content, diff, tmp2);
                              }
                            }
                          }
                          if (0 === diff) {
                            tmp2(type);
                          } else {
                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                          }
                        }
                      }
                    }
                    return type;
                  });
                } else {
                  if ("link" !== type.type) {
                    if ("channelMention" !== type.type) {
                      if (null != type.content) {
                        const content = type.content;
                        closure_0 = tmp;
                        closure_1 = tmp2;
                        const _Array = Array;
                        if (Array.isArray(content)) {
                          const item1 = content.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== content.type) {
                            if ("channelMention" !== content.type) {
                              if (null != content.content) {
                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(content);
                          } else {
                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                          }
                        }
                      }
                    }
                  }
                  if (0 === tmp) {
                    tmp2(type);
                  } else {
                    diff = tmp - 1;
                    closure_0 = diff;
                    closure_1 = tmp2;
                    const _Array2 = Array;
                    if (Array.isArray(type)) {
                      const item2 = type.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            getLinkNodeAtIndex(type.content, diff, tmp2);
                          }
                        }
                      }
                      if (0 === diff) {
                        tmp2(type);
                      } else {
                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                      }
                    }
                  }
                }
                return type;
              });
            } else {
              if ("link" !== type.type) {
                if ("channelMention" !== type.type) {
                  if (null != type.content) {
                    const content = type.content;
                    closure_0 = tmp;
                    closure_1 = tmp2;
                    const _Array = Array;
                    if (Array.isArray(content)) {
                      const item1 = content.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach((type) => {
                                    closure_0 = diff;
                                    if (Array.isArray(type)) {
                                      const item = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            const content = type.content;
                                            closure_0 = tmp;
                                            closure_1 = tmp2;
                                            const _Array = Array;
                                            if (Array.isArray(content)) {
                                              const item1 = content.forEach(/* F121585 */ function() { ... });
                                            } else {
                                              if ("link" !== content.type) {
                                                if ("channelMention" !== content.type) {
                                                  if (null != content.content) {
                                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                                  }
                                                }
                                              }
                                              if (0 === tmp) {
                                                tmp2(content);
                                              } else {
                                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                              }
                                            }
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(type);
                                      } else {
                                        diff = tmp - 1;
                                        closure_0 = diff;
                                        closure_1 = tmp2;
                                        const _Array2 = Array;
                                        if (Array.isArray(type)) {
                                          const item2 = type.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== type.type) {
                                            if ("channelMention" !== type.type) {
                                              if (null != type.content) {
                                                getLinkNodeAtIndex(type.content, diff, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === diff) {
                                            tmp2(type);
                                          } else {
                                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                    return type;
                                  });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach((type) => {
                                closure_0 = diff;
                                if (Array.isArray(type)) {
                                  const item = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        const content = type.content;
                                        closure_0 = tmp;
                                        closure_1 = tmp2;
                                        const _Array = Array;
                                        if (Array.isArray(content)) {
                                          const item1 = content.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== content.type) {
                                            if ("channelMention" !== content.type) {
                                              if (null != content.content) {
                                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(content);
                                          } else {
                                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(type);
                                  } else {
                                    diff = tmp - 1;
                                    closure_0 = diff;
                                    closure_1 = tmp2;
                                    const _Array2 = Array;
                                    if (Array.isArray(type)) {
                                      const item2 = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            getLinkNodeAtIndex(type.content, diff, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === diff) {
                                        tmp2(type);
                                      } else {
                                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                                return type;
                              });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== content.type) {
                        if ("channelMention" !== content.type) {
                          if (null != content.content) {
                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(content);
                      } else {
                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                      }
                    }
                  }
                }
              }
              if (0 === tmp) {
                tmp2(type);
              } else {
                diff = tmp - 1;
                closure_0 = diff;
                closure_1 = tmp2;
                const _Array2 = Array;
                if (Array.isArray(type)) {
                  const item2 = type.forEach((type) => {
                    closure_0 = diff;
                    if (Array.isArray(type)) {
                      const item = type.forEach((type) => {
                        closure_0 = diff;
                        if (Array.isArray(type)) {
                          const item = type.forEach(/* F121585 */ function() { ... });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                const content = type.content;
                                closure_0 = tmp;
                                closure_1 = tmp2;
                                const _Array = Array;
                                if (Array.isArray(content)) {
                                  const item1 = content.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== content.type) {
                                    if ("channelMention" !== content.type) {
                                      if (null != content.content) {
                                        getLinkNodeAtIndex(content.content, tmp, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(content);
                                  } else {
                                    getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                  }
                                }
                              }
                            }
                          }
                          if (0 === tmp) {
                            tmp2(type);
                          } else {
                            diff = tmp - 1;
                            closure_0 = diff;
                            closure_1 = tmp2;
                            const _Array2 = Array;
                            if (Array.isArray(type)) {
                              const item2 = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    getLinkNodeAtIndex(type.content, diff, tmp2);
                                  }
                                }
                              }
                              if (0 === diff) {
                                tmp2(type);
                              } else {
                                getLinkNodeAtIndex(type, diff - 1, tmp2);
                              }
                            }
                          }
                        }
                        return type;
                      });
                    } else {
                      if ("link" !== type.type) {
                        if ("channelMention" !== type.type) {
                          if (null != type.content) {
                            const content = type.content;
                            closure_0 = tmp;
                            closure_1 = tmp2;
                            const _Array = Array;
                            if (Array.isArray(content)) {
                              const item1 = content.forEach((type) => {
                                closure_0 = diff;
                                if (Array.isArray(type)) {
                                  const item = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        const content = type.content;
                                        closure_0 = tmp;
                                        closure_1 = tmp2;
                                        const _Array = Array;
                                        if (Array.isArray(content)) {
                                          const item1 = content.forEach(/* F121585 */ function() { ... });
                                        } else {
                                          if ("link" !== content.type) {
                                            if ("channelMention" !== content.type) {
                                              if (null != content.content) {
                                                getLinkNodeAtIndex(content.content, tmp, tmp2);
                                              }
                                            }
                                          }
                                          if (0 === tmp) {
                                            tmp2(content);
                                          } else {
                                            getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                          }
                                        }
                                      }
                                    }
                                  }
                                  if (0 === tmp) {
                                    tmp2(type);
                                  } else {
                                    diff = tmp - 1;
                                    closure_0 = diff;
                                    closure_1 = tmp2;
                                    const _Array2 = Array;
                                    if (Array.isArray(type)) {
                                      const item2 = type.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== type.type) {
                                        if ("channelMention" !== type.type) {
                                          if (null != type.content) {
                                            getLinkNodeAtIndex(type.content, diff, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === diff) {
                                        tmp2(type);
                                      } else {
                                        getLinkNodeAtIndex(type, diff - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                                return type;
                              });
                            } else {
                              if ("link" !== content.type) {
                                if ("channelMention" !== content.type) {
                                  if (null != content.content) {
                                    getLinkNodeAtIndex(content.content, tmp, tmp2);
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(content);
                              } else {
                                getLinkNodeAtIndex(content, tmp - 1, tmp2);
                              }
                            }
                          }
                        }
                      }
                      if (0 === tmp) {
                        tmp2(type);
                      } else {
                        diff = tmp - 1;
                        closure_0 = diff;
                        closure_1 = tmp2;
                        const _Array2 = Array;
                        if (Array.isArray(type)) {
                          const item2 = type.forEach((type) => {
                            closure_0 = diff;
                            if (Array.isArray(type)) {
                              const item = type.forEach(/* F121585 */ function() { ... });
                            } else {
                              if ("link" !== type.type) {
                                if ("channelMention" !== type.type) {
                                  if (null != type.content) {
                                    const content = type.content;
                                    closure_0 = tmp;
                                    closure_1 = tmp2;
                                    const _Array = Array;
                                    if (Array.isArray(content)) {
                                      const item1 = content.forEach(/* F121585 */ function() { ... });
                                    } else {
                                      if ("link" !== content.type) {
                                        if ("channelMention" !== content.type) {
                                          if (null != content.content) {
                                            getLinkNodeAtIndex(content.content, tmp, tmp2);
                                          }
                                        }
                                      }
                                      if (0 === tmp) {
                                        tmp2(content);
                                      } else {
                                        getLinkNodeAtIndex(content, tmp - 1, tmp2);
                                      }
                                    }
                                  }
                                }
                              }
                              if (0 === tmp) {
                                tmp2(type);
                              } else {
                                diff = tmp - 1;
                                closure_0 = diff;
                                closure_1 = tmp2;
                                const _Array2 = Array;
                                if (Array.isArray(type)) {
                                  const item2 = type.forEach(/* F121585 */ function() { ... });
                                } else {
                                  if ("link" !== type.type) {
                                    if ("channelMention" !== type.type) {
                                      if (null != type.content) {
                                        getLinkNodeAtIndex(type.content, diff, tmp2);
                                      }
                                    }
                                  }
                                  if (0 === diff) {
                                    tmp2(type);
                                  } else {
                                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                                  }
                                }
                              }
                            }
                            return type;
                          });
                        } else {
                          if ("link" !== type.type) {
                            if ("channelMention" !== type.type) {
                              if (null != type.content) {
                                getLinkNodeAtIndex(type.content, diff, tmp2);
                              }
                            }
                          }
                          if (0 === diff) {
                            tmp2(type);
                          } else {
                            getLinkNodeAtIndex(type, diff - 1, tmp2);
                          }
                        }
                      }
                    }
                    return type;
                  });
                } else {
                  if ("link" !== type.type) {
                    if ("channelMention" !== type.type) {
                      if (null != type.content) {
                        getLinkNodeAtIndex(type.content, diff, tmp2);
                      }
                    }
                  }
                  if (0 === diff) {
                    tmp2(type);
                  } else {
                    getLinkNodeAtIndex(type, diff - 1, tmp2);
                  }
                }
              }
            }
            return type;
          });
        } else {
          if ("link" !== type.type) {
            if ("channelMention" !== type.type) {
              if (null != type.content) {
                getLinkNodeAtIndex(type.content, diff, closure_11);
              }
            }
          }
          if (0 === diff) {
            closure_11(type);
          } else {
            getLinkNodeAtIndex(type, diff - 1, closure_11);
          }
        }
      }
    }
    return type;
  }, items2);
  const items3 = [stateFromStores, postProcessor];
  const items4 = [first, tmp.tapToSee];
  const memo = messageId.useMemo(() => {
    if (null == stateFromStores) {
      const intl = util.intl;
      return intl.string(util.t.mE3KJN);
    } else {
      const obj2 = { postProcessor };
      const obj3 = { pointerEvents: "none", children: null };
      const obj4 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", lineClamp: 1, children: renderMessageMarkup.renderMessageMarkupWithParser(SearchResultLinkPreviewMarkup.NativeSearchResultLinkPreviewParser, tmp, obj2).content };
      obj3.children = refs(Text_Text.Text, obj4);
      return refs(React4, obj3);
    }
  }, items3);
  let target;
  const memo1 = messageId.useMemo(() => {
    if (null != first) {
      if ("link" === first.type) {
        if (null != first.target) {
          if ("" !== first.target) {
            const obj2 = { variant: "body-xs/normal", color: "text-link", lineClamp: 1, children: first.target };
            return refs(Text_Text.Text, obj2);
          }
        }
      }
    }
    if (null != first) {
      let type;
      if (first != null) {
        type = first.type;
      }
      if ("channelMention" === type) {
        const obj3 = { variant: "body-xs/normal", color: "text-link", lineClamp: 1, children: first.originalLink };
        return refs(Text_Text.Text, obj3);
      }
    }
    const obj = { variant: "body-xs/normal", color: "interactive-text-default", lineClamp: 1, style: tapToSee.tapToSee, children: null };
    const intl = util.intl;
    obj.children = intl.string(util.t.q2IIoP);
    return refs(Text_Text.Text, obj);
  }, items4);
  if (first != null) {
    target = first.target;
  }
  const items5 = [target, ];
  let type;
  if (first != null) {
    type = first.type;
  }
  items5[1] = type;
  const items6 = [channelId, messageId, first, onPress, onPressGuildVoiceChannelMention, onPressSearchLink];
  const memo2 = messageId.useMemo(() => {
    let type;
    if (first != null) {
      type = first.type;
    }
    if ("channelMention" === type) {
      return refs(ChatIcon.ChatIcon, { size: "lg" });
    } else if ("link" === type) {
      return refs(SearchPlatformUtils.getUrlIcon(first.target), { size: "lg" });
    } else {
      return refs(LinkIcon.LinkIcon, { size: "lg" });
    }
  }, items5);
  const items7 = [author, ];
  let guild_id;
  const callback1 = obj3.useCallback(() => {
    if (null == first) {
      const obj2 = { channelId, messageId };
      onPress(obj2);
    } else if ("link" === first.type) {
      const obj3 = { url: first.target, trusted: MarkupReactLinkUtils.isLinkTrusted(first), messageId, channelId };
      onPressSearchLink(obj3);
    } else if ("channelMention" === first.type) {
      channelId = first.channelId;
      const channel = ChannelStore.getChannel(channelId);
      let isGuildVocalResult;
      if (channel != null) {
        isGuildVocalResult = channel.isGuildVocal();
      }
      if (isGuildVocalResult) {
        const obj5 = { channelId, messageId, mentionedChannelId: channelId };
        onPressGuildVoiceChannelMention(obj5);
      } else {
        const obj = { url: first.originalLink, trusted: true, messageId, channelId };
        onPressSearchLink(obj);
      }
    }
  }, items6);
  if (stateFromStores1 != null) {
    guild_id = stateFromStores1.guild_id;
  }
  items7[1] = guild_id;
  const items8 = [channelId, messageId, onPress];
  const memo3 = obj3.useMemo(() => {
    let guild_id;
    if (stateFromStores1 != null) {
      guild_id = stateFromStores1.guild_id;
    }
    return author.getAvatarSource(guild_id);
  }, items7);
  const callback2 = obj3.useCallback(() => {
    onPress({ channelId, messageId });
  }, items8);
  let obj4 = { containerStyle, onPress: callback1, children: null };
  let obj5 = { thumbnail: null };
  const obj6 = { style: null, children: memo2 };
  const items9 = [tmp.iconContainer, imageStyle];
  obj6.style = items9;
  obj5.thumbnail = first(onPressSearchLink, obj6);
  const items10 = [first(author(linkIndex[17]).SearchListCardThumbnail, obj5), first(author(linkIndex[17]).SearchListCardContent, { label: memo, subLabel: memo1 }), ];
  let obj2 = author(linkIndex[8]);
  items10[2] = first(author(linkIndex[18]).PressableHighlight, { onPress: callback2, children: first(author(linkIndex[17]).SearchListCardFooter, { author, avatarSource: memo3, channel: stateFromStores1 }) });
  obj4.children = items10;
  return closure_11(author(linkIndex[17]).SearchListCardContainer, obj4);
}
function LinkEmbedGridItem(containerStyle) {
  const embed = containerStyle.embed;
  const sources = containerStyle.sources;
  const author = containerStyle.author;
  const channelId = containerStyle.channelId;
  const messageId = containerStyle.messageId;
  const onPressSearchLink = containerStyle.onPressSearchLink;
  const onPress = containerStyle.onPress;
  const imageStyle = containerStyle.imageStyle;
  let url2;
  const tmp = url2();
  closure_8 = tmp;
  items = [imageStyle];
  const stateFromStores = embed(sources[8]).useStateFromStores(items, () => SearchMessageStore.getMessage(messageId));
  let obj = embed(sources[8]);
  const items1 = [onPress];
  const stateFromStores1 = embed(sources[8]).useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  const scale = onPressSearchLink().scale;
  let url = embed.url;
  url2 = embed.rawTitle;
  if (url2 == null) {
    const author2 = embed.author;
    let name;
    if (author2 != null) {
      name = author2.name;
    }
    url2 = name;
  }
  if (url2 == null) {
    url2 = embed.url;
  }
  const items2 = [author.id, channelId, embed, imageStyle, messageId, scale, sources, tmp.iconContainer];
  const items3 = [author, ];
  let guild_id;
  const memo = channelId.useMemo(() => refs(SearchMediaImage.SearchEmbedMediaImage, {
    messageId,
    channelId,
    authorId: author.id,
    sources,
    embed,
    containerStyle: imageStyle,
    renderFallback() {
      const obj = { style: null, children: scale(embed(sources[15]).LinkIcon, { size: "md" }) };
      items = [iconContainer.iconContainer, imageStyle];
      obj.style = items;
      return scale(messageId, obj);
    },
    scale,
    containerHeight: imageStyle.height + React5,
    containerWidth: imageStyle.width + React5
  }), items2);
  if (stateFromStores1 != null) {
    guild_id = stateFromStores1.guild_id;
  }
  items3[1] = guild_id;
  const items4 = [url, onPressSearchLink, url2, channelId, messageId, onPress];
  const memo1 = channelId.useMemo(() => {
    let guild_id;
    if (stateFromStores1 != null) {
      guild_id = stateFromStores1.guild_id;
    }
    return author.getAvatarSource(guild_id);
  }, items3);
  const items5 = [channelId, messageId, onPress];
  const callback = obj3.useCallback(() => {
    if (null != url) {
      if ("" !== url) {
        const obj2 = { url, trusted: MaskedLinkUtils.isLinkTrusted(url, url2), messageId, channelId };
        onPressSearchLink(obj2);
      }
    }
    onPress({ channelId, messageId });
    const obj = { channelId, messageId };
  }, items4);
  const callback1 = obj3.useCallback(() => {
    onPress({ channelId, messageId });
  }, items5);
  const obj4 = { containerStyle: containerStyle.containerStyle, onPress: callback, children: null };
  const items6 = [scale(embed(sources[17]).SearchListCardThumbnail, { thumbnail: memo }), , ];
  if (null == stateFromStores) {
    const intl = tmp2(tmp3[9]).intl;
    url2 = intl.string(tmp2(tmp3[9]).t.mE3KJN);
  }
  const obj5 = { label: url2, subLabel: null };
  if (null == url) {
    const intl2 = tmp2(tmp3[9]).intl;
    url = intl2.string(tmp2(tmp3[9]).t.q2IIoP);
  }
  obj5.subLabel = scale(embed(sources[12]).Text, { variant: "body-xs/normal", color: "text-link", lineClamp: 1, children: url });
  items6[1] = scale(embed(sources[17]).SearchListCardContent, obj5);
  let obj2 = embed(sources[8]);
  const tmp12 = url;
  items6[2] = scale(embed(sources[18]).PressableHighlight, { onPress: callback1, children: scale(embed(sources[17]).SearchListCardFooter, { author, avatarSource: memo1, channel: stateFromStores1 }) });
  obj4.children = items6;
  return tmp12(embed(sources[17]).SearchListCardContainer, obj4);
}
get_ActivityIndicator = fn(17);
({ View: closure_4, useWindowDimensions: hasOwnProperty } = get_ActivityIndicator);
const SearchConstants = fn(9216);
({ FILE_OR_LINK_IMAGE_BUFFER: closure_8, SearchLinkTypes: closure_9 } = SearchConstants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5327);
let closure_12 = createStyles.createStyles({ iconContainer: { alignItems: "center", justifyContent: "center" }, tapToSee: { fontStyle: "italic" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/components/list/rows/LinkGridItem.tsx");

export default noop.memo(function LinkGridItem(arg0) {
  ({ data, onPressSearchLink, onPress, imageStyle, containerStyle } = arg0);
  const type = data.type;
  if (constants.EMBED === type) {
    const obj3 = { embed: null, sources: null, messageId: null, channelId: null, author: null, linkIndex: null, onPressSearchLink: null, onPress: null, imageStyle: null, containerStyle: null };
    ({ embed: obj2.embed, sources: obj2.sources, messageId: obj2.messageId, channelId: obj2.channelId, author: obj2.author, linkIndex: obj2.linkIndex } = data);
    obj3.onPressSearchLink = onPressSearchLink;
    obj3.onPress = onPress;
    obj3.imageStyle = imageStyle;
    obj3.containerStyle = containerStyle;
    return refs(LinkEmbedGridItem, obj3);
  } else if (tmp2.TEXT === type) {
    const obj = { messageId: null, channelId: null, author: null, linkIndex: null, onPressSearchLink: null, onPressGuildVoiceChannelMention: null, onPress: null, imageStyle: null, containerStyle: null };
    ({ messageId: obj.messageId, channelId: obj.channelId, author: obj.author, linkIndex: obj.linkIndex } = data);
    obj.onPressSearchLink = onPressSearchLink;
    obj.onPressGuildVoiceChannelMention = tmp;
    obj.onPress = onPress;
    obj.imageStyle = imageStyle;
    obj.containerStyle = containerStyle;
    return refs(LinkParsedGridItem, obj);
  } else {
    return null;
  }
});