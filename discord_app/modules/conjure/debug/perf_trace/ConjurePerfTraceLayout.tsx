// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceLayout.tsx
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";

let require = fn;
function walkNodes(findPerfTraceNodeResult, fn) {
  fn(findPerfTraceNodeResult);
  while (tmp2 !== undefined) {
    let tmp5 = walkNodes(tmp3, fn);
    continue;
  }
  tmp2 = findPerfTraceNodeResult.children[Symbol.iterator]();
}
function describePerfSpan(nextResult) {
  const name = nextResult.name;
  const searchResult = name.search(/[.:]/);
  const name1 = nextResult.name;
  if (-1 === searchResult) {
    let substr = name1;
  } else {
    substr = name1.slice(0, searchResult);
  }
  let str = "";
  if (-1 !== searchResult) {
    const name2 = nextResult.name;
    str = name2.slice(searchResult + 1);
  }
  const str2 = str.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  const formatted = str
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .toLowerCase();
  const attrs = nextResult.attrs;
  let cmd;
  if (attrs != null) {
    cmd = attrs.cmd;
  }
  if (cmd == null) {
    const attrs2 = nextResult.attrs;
    let model;
    if (attrs2 != null) {
      model = attrs2.model;
    }
    cmd = model;
  }
  if (cmd == null) {
    const attrs3 = nextResult.attrs;
    let label;
    if (attrs3 != null) {
      label = attrs3.label;
    }
    cmd = label;
  }
  if (cmd == null) {
    const attrs4 = nextResult.attrs;
    let summary;
    if (attrs4 != null) {
      summary = attrs4.summary;
    }
    cmd = summary;
  }
  const obj = { service: substr, operation: null };
  let combined = formatted;
  if (typeof cmd === "string") {
    combined = formatted;
    if ("" !== cmd) {
      const _HermesInternal = HermesInternal;
      combined = "" + formatted + " \u00B7 " + cmd;
    }
  }
  obj.operation = combined;
  return obj;
}
function foldKey(attrs) {
  attrs = attrs.attrs;
  let str = "";
  if (null != attrs) {
    const _Object = Object;
    const entries = Object.entries(attrs);
    const mapped = entries.map((item) => {
      [tmp, tmp2] = item;
      combined = tmp;
      if (true !== tmp2) {
        const _String = String;
        const _HermesInternal = HermesInternal;
        combined = "" + tmp + "=" + String(tmp2);
      }
      return combined;
    });
    str = mapped.join(" ");
  }
  return "" + attrs.name + " " + str;
}
function childrenByParent(arg0) {
  const map = new Map();
  const iter = arg0.spans[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    items = map.get(nextResult.parent);
    if (items == null) {
      items = [];
    }
    let arr = items.push(tmp2);
    let result = map.set(tmp2.parent, items);
    continue;
  }
  const values = map.values();
  for (const item10032 of values) {
    let sorted = item10032.sort((start, start2) => start.start - start2.start);
    continue;
  }
  return map;
}
function coveredMs(spans, arr, applyResult, applyResult1) {
  let as_of = spans;
  closure_1 = applyResult;
  closure_2 = applyResult1;
  const mapped = arr.map((start) => {
    items = [Math.max(start.start, closure_1)];
    as_of = start.end;
    if (as_of == null) {
      as_of = as_of.as_of;
    }
    items[1] = Math.min(as_of, closure_2);
    return items;
  });
  const found = mapped.filter((item) => {
    [tmp, tmp2] = item;
    return tmp2 > tmp;
  });
  const sorted = found.sort((arg0, arg1) => arg0[0] - arg1[0]);
  let num = 0;
  let num2 = -Infinity;
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    if (tmp7 > num2) {
      let _Math = Math;
      num = num + (tmp7 - Math.max(tmp6, num2));
      num2 = tmp7;
    }
    continue;
  }
  return num;
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceLayout.tsx");

export function perfTraceRoot(spans) {
  spans = spans.spans;
  let found = spans.find((parent) => null == parent.parent);
  if (found == null) {
    found = null;
  }
  return found;
}
export function perfTraceExtent(trace) {
  const spans = trace.spans;
  items = [1];
  HermesBuiltin.arraySpread(
    spans.map((end) => {
      let as_of = end.end;
      if (as_of == null) {
        as_of = trace.as_of;
      }
      return as_of;
    }),
    1,
  );
  return Math.max.apply(items);
}
export function perfTraceStatus(trace) {
  const spans = trace.spans;
  let str = "error";
  if (!spans.some((error) => null != error.error)) {
    const spans1 = trace.spans;
    let found = spans1.find((parent) => null == parent.parent);
    if (found == null) {
      found = null;
    }
    let ok;
    if (found != null) {
      const attrs = found.attrs;
      if (attrs != null) {
        ok = attrs.ok;
      }
    }
    str = "error";
    if (false !== ok) {
      const live = trace.live;
      let tmp4 = !live;
      if (!live) {
        const spans2 = trace.spans;
        tmp4 = !spans2.every((end) => null != end.end);
      }
      str = "error";
      if (!tmp4) {
        const spans3 = trace.spans;
        let str2 = "running";
        if (spans3.every((end) => null != end.end)) {
          str2 = "ok";
        }
        str = str2;
      }
    }
  }
  return str;
}
export function perfTraceFinished(timingTrace) {
  const spans = timingTrace.spans;
  return spans.every((end) => null != end.end);
}
export function perfTraceInterrupted(live) {
  live = live.live;
  let tmp = !live;
  if (!live) {
    const spans = live.spans;
    tmp = !spans.every((end) => null != end.end);
  }
  return tmp;
}
export function perfTraceTree(spans, arg1) {
  closure_1 = arg1;
  function visibleWork(buildResult) {
    if (buildResult.browserPhase) {
      items = map.get(buildResult.id);
      if (items == null) {
        items = [];
      }
      let flatMapResult = items.flatMap(visibleWork);
    } else {
      flatMapResult = [buildResult];
    }
    return flatMapResult;
  }
  function isFoldable(requestTiming) {
    requestTiming = requestTiming.requestTiming;
    let phases;
    if (requestTiming != null) {
      phases = requestTiming.phases;
    }
    let tmp2 = null == phases;
    if (tmp2) {
      tmp2 = !map.has(requestTiming.id);
    }
    if (tmp2) {
      tmp2 = null != requestTiming.end;
    }
    if (tmp2) {
      tmp2 = null == requestTiming.error;
    }
    return tmp2;
  }
  build(spans);
  spans = spans.spans;
  let found = spans.find((parent) => null == parent.parent);
  if (found == null) {
    found = null;
  }
  if (null == found) {
    return null;
  } else {
    build = function build(items, depth, arg2, arg3) {
      spans = items;
      closure_1 = depth;
      set = arg2;
      const first = items[0];
      items = [...items.map((start) => start.start)];
      const applyResult = Math.min.apply(items);
      const items1 = [
        ...items.map((end) => {
          let as_of = end.end;
          if (as_of == null) {
            as_of = items.as_of;
          }
          return as_of;
        }),
      ];
      const applyResult1 = Math.max.apply(items1);
      let mapped = items.map((end) => {
        let as_of = end.end;
        if (as_of == null) {
          as_of = items.as_of;
        }
        return as_of - end.start;
      });
      if (1 === items.length) {
        let items4 = set.get(first.id);
        if (items4 == null) {
          items4 = [];
        }
        let items2 = items4;
      } else {
        items2 = [];
      }
      let flatMapResult = items2;
      if (null != first.requestTiming) {
        flatMapResult = items2.flatMap(visibleWork);
      }
      visibleWork = flatMapResult;
      let tmp9 = tmp8;
      if (1 === items.length && null != first.marker) {
        tmp9 = null != spans.ended_at;
      }
      if (tmp9) {
        tmp9 = "end" === first.marker;
      }
      ({ service, operation } = isFoldable(first));
      const categorizeResult = closure_1.categorize(first, service);
      if (1 === items.length) {
        const _HermesInternal2 = HermesInternal;
        let combined = "span-" + first.id;
      } else {
        let _HermesInternal = HermesInternal;
        combined = "fold-" + first.id;
      }
      const obj = {
        key: combined,
        depth,
        span: first,
        count: items.length,
        start: applyResult,
        end: applyResult1,
        totalMs: mapped.reduce((acc, item) => acc + item, 0),
        maxMs: null,
        selfMs: null,
        running: null == first.end,
        failed: null != first.error,
        parallel: items.some((item) =>
          set.some((end) => {
            const hasItem = item.includes(end);
            let tmp2 = !hasItem;
            if (!hasItem) {
              let as_of = end.end;
              if (as_of == null) {
                as_of = item.as_of;
              }
              let tmp6 = item.start < as_of;
              if (tmp6) {
                let as_of2 = item.end;
                if (as_of2 == null) {
                  as_of2 = item.as_of;
                }
                tmp6 = end.start < as_of2;
              }
              tmp2 = tmp6;
            }
            return tmp2;
          }),
        ),
        outlivedParent: applyResult1 > arg3 && !(null != spans.ended_at && applyResult >= spans.ended_at),
        service,
        operation,
        category: categorizeResult,
        colorSlot: null,
        significant: false,
        marker: null,
        endMark: null,
        children: null,
        descendants: 0,
      };
      const items3 = [...mapped];
      obj.maxMs = Math.max.apply(items3);
      const diff = applyResult1 - applyResult;
      obj.selfMs = diff - coveredMs(spans, flatMapResult, applyResult, applyResult1);
      const tmp12 = null != spans.ended_at && applyResult >= spans.ended_at;
      const tmp13 = isFoldable(first);
      const tmp14 = closure_1;
      obj.colorSlot = spans(closure_1[1]).perfCategoryColorSlotById(tmp14, categorizeResult);
      obj.marker = 1 === items.length && null != first.marker;
      obj.endMark = tmp9;
      obj.children = [];
      map = new Map();
      for (const item10128 of flatMapResult) {
        if (obj(item10128)) {
          let tmp22 = closure_5(item10128);
          let num = map.get(closure_5(item10128));
          if (num == null) {
            num = 0;
          }
          let result = map.set(tmp22, num + 1);
        }
        continue;
      }
      set = new Set();
      for (const item10154 of flatMapResult) {
        let tmp25Result = tmp25();
        continue;
      }
      let children = obj.children;
      obj.descendants = children.reduce((acc, count) => acc + count.count + count.descendants, 0);
      return obj;
    };
    items = [found];
    const buildResult = build(items, 0, [], Infinity);
    closure_5 = 0.1 * (buildResult.end - buildResult.start);
    visibleWork(buildResult, (marker) => {
      marker = marker.marker;
      if (marker) {
        marker.significant = marker;
      } else if (marker.count > 1) {
        let totalMs = marker.totalMs;
      } else {
        totalMs = marker.end - marker.start;
      }
    });
    return buildResult;
  }
}
export function visiblePerfTraceRows(key, arg1) {
  let collapsed = arg1;
  items = [];
  function walk(key) {
    collapsed = key;
    function flush() {
      if (1 === closure_1.length) {
        walk(closure_1[0]);
      } else if (closure_1.length > 1) {
        const obj = {
          kind: "smaller",
          key: null,
          parentKey: null,
          depth: null,
          count: null,
          start: null,
          end: null,
          totalMs: null,
        };
        const _HermesInternal = HermesInternal;
        obj.key = "smaller-" + closure_1[0].key;
        obj.parentKey = key.key;
        obj.depth = key.depth + 1;
        obj.count = closure_1.reduce((acc, count) => acc + count.count, 0);
        const _Math = Math;
        items = [];
        HermesBuiltin.arraySpread(
          closure_1.map((start) => start.start),
          0,
        );
        const _Math2 = Math;
        obj.start = HermesBuiltin.apply(items, Math);
        const _Math3 = Math;
        const items1 = [];
        HermesBuiltin.arraySpread(
          closure_1.map((end) => end.end),
          0,
        );
        const _Math4 = Math;
        obj.end = HermesBuiltin.apply(items1, Math);
        obj.totalMs = closure_1.reduce((acc, count) => {
          if (count.count > 1) {
            let totalMs = count.totalMs;
          } else {
            totalMs = count.end - count.start;
          }
          return acc + totalMs;
        }, 0);
        items.push(obj);
      }
      closure_1 = [];
    }
    items.push({ kind: "node", key: key.key, node: key });
    collapsed = collapsed.collapsed;
    if (!collapsed.has(key.key)) {
      const revealed = tmp2.revealed;
      items = [];
      const children = key.children;
      const hasItem = revealed.has(key.key);
      const iter = children[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp8 = nextResult;
        if (!hasItem) {
          if (!tmp8.significant) {
            let arr2 = items.push(tmp8);
          }
          continue;
        }
        let flushResult = flush();
        let tmp16 = walk(tmp8);
      }
      flush();
    }
    let obj = { kind: "node", key: key.key, node: key };
    tmp2 = collapsed;
  }
  walk(key);
  return items;
}
export function overviewView(children) {
  const obj = { collapsed: null, revealed: null };
  const f95297 = (depth) => {
    let tmp = depth.depth > 0;
    if (tmp) {
      const children = depth.children;
      tmp = !children.some((significant) => significant.significant);
    }
    return tmp;
  };
  set = new Set();
  function walk(children) {
    let tmp = children.children.length > 0;
    if (tmp) {
      tmp = f95314(children);
    }
    if (tmp) {
      set.add(children.key);
    }
    for (const item10016 of tmp5) {
      let tmp7 = walk(item10016);
      continue;
    }
  }
  walk(children);
  obj.collapsed = set;
  obj.revealed = new Set();
  return obj;
}
export function extendView(collapsed, memo, current) {
  closure_129_0 = (depth) => {
    let tmp = depth.depth > 0;
    if (tmp) {
      const children = depth.children;
      tmp = !children.some((significant) => significant.significant);
    }
    return tmp;
  };
  set = new Set();
  closure_129_1 = set;
  function walk(children) {
    let tmp = children.children.length > 0;
    if (tmp) {
      tmp = f95314(children);
    }
    if (tmp) {
      set.add(children.key);
    }
    for (const item10016 of tmp5) {
      let tmp7 = walk(item10016);
      continue;
    }
  }
  closure_129_2 = walk;
  walk(memo);
  new Set();
  items = [...set];
  const found = items.filter((item) => !set.has(item));
  let tmp4 = collapsed;
  if (0 !== found.length) {
    const obj = {};
    const merged = Object.assign(collapsed);
    const _Set = Set;
    const items1 = [];
    HermesBuiltin.arraySpread(found, HermesBuiltin.arraySpread(collapsed.collapsed, 0));
    const set2 = new Set(items1);
    obj.collapsed = set2;
    tmp4 = obj;
  }
  return tmp4;
}
export function perfTraceKeys(memo) {
  set = new Set();
  walkNodes(memo, (key) => set.add(key.key));
  return set;
}
export function expandedView(children) {
  const obj = { collapsed: new Set(), revealed: null };
  const f95313 = () => true;
  const set1 = new Set();
  function walk(children) {
    let tmp = children.children.length > 0;
    if (tmp) {
      tmp = f95314(children);
    }
    if (tmp) {
      set.add(children.key);
    }
    for (const item10016 of tmp5) {
      let tmp7 = walk(item10016);
      continue;
    }
  }
  walk(children);
  obj.revealed = set1;
  return obj;
}
export function collapsedView(children) {
  const obj = { collapsed: null, revealed: null };
  const f95314 = (depth) => depth.depth > 0;
  set = new Set();
  function walk(children) {
    let tmp = children.children.length > 0;
    if (tmp) {
      tmp = f95314(children);
    }
    if (tmp) {
      set.add(children.key);
    }
    for (const item10016 of tmp5) {
      let tmp7 = walk(item10016);
      continue;
    }
  }
  walk(children);
  obj.collapsed = set;
  obj.revealed = new Set();
  return obj;
}
export function toggleNode(collapsed, findPerfTraceNodeResult) {
  collapsed = collapsed.collapsed;
  if (collapsed.has(findPerfTraceNodeResult.key)) {
    const _Set2 = Set;
    set = new Set(collapsed.collapsed);
    set.delete(findPerfTraceNodeResult.key);
    const obj2 = { collapsed: set, revealed: null };
    const children = findPerfTraceNodeResult.children;
    if (children.some((significant) => significant.significant)) {
      let revealed = collapsed.revealed;
    } else {
      const _Set3 = Set;
      const set1 = new Set(collapsed.revealed);
      revealed = set1.add(findPerfTraceNodeResult.key);
    }
    obj2.revealed = revealed;
    return obj2;
  } else {
    const obj = {};
    const merged = Object.assign(collapsed);
    const _Set = Set;
    const set2 = new Set(collapsed.collapsed);
    obj.collapsed = set2.add(findPerfTraceNodeResult.key);
    return obj;
  }
}
export function expandSubtree(collapsed, findPerfTraceNodeResult) {
  collapsed = new Set(collapsed.collapsed);
  const revealed = new Set(collapsed.revealed);
  walkNodes(findPerfTraceNodeResult, (key) => {
    collapsed.delete(key.key);
    revealed.add(key.key);
  });
  return { collapsed, revealed };
}
export function findPerfTraceNode(findPerfTraceNodeResult, arg1) {
  closure_0 = arg1;
  closure_1 = null;
  walkNodes(findPerfTraceNodeResult, (key) => {
    if (key.key === closure_0) {
      closure_1 = key;
    }
  });
  return closure_1;
}
export function perfSpanSelfTimes(ended_at, sharedTime) {
  function clipped(start) {
    items = [Math.min(start.start, num)];
    let as_of = start.end;
    if (as_of == null) {
      as_of = ended_at.as_of;
    }
    items[1] = Math.min(as_of, num);
    return items;
  }
  function subtree(id) {
    items = [id];
    let items1 = obj.get(id.id);
    if (items1 == null) {
      items1 = [];
    }
    HermesBuiltin.arraySpread(items1.flatMap(subtree), 1);
    return items;
  }
  function share(trailing, arg1, arg2) {
    let length;
    let sum1;
    closure_0 = trailing;
    closure_1 = arg1;
    closure_2 = arg2;
    function line(trailing) {
      value = undefined;
      if (trailing !== closure_0) {
        if (null != trailing.parent) {
          value = map.get(trailing.parent);
        }
      }
      if (null == value) {
        items = [trailing];
        let items1 = items;
      } else {
        items1 = [];
        items1[HermesBuiltin.arraySpread(line(value), 0)] = trailing;
      }
      return items1;
    }
    const arr = line(trailing);
    map = new Map(
      arr.map((id) => {
        items = [id.id, id];
        return items;
      }),
    );
    while (tmp2 !== undefined) {
      let result = sorted.set(tmp3.id, 0);
      continue;
    }
    tmp2 = arr[Symbol.iterator]();
    items = [...new Set(arr.flatMap(map))];
    sorted = items.sort((arg0, arg1) => arg0 - arg1);
    num = 0;
    if (1 < sorted.length) {
      do {
        let tmp7 = (function _loop2(arg0) {
          let as_of = arg0;
          const found = arr.filter((start) => {
            items = [Math.min(start.start, num)];
            as_of = start.end;
            if (as_of == null) {
              as_of = as_of.as_of;
            }
            items[1] = Math.min(as_of, num);
            let tmp6 = _slicedToArray(items, 2)[0] <= sorted[as_of];
            if (tmp6) {
              tmp6 = tmp3 >= tmp4[tmp5 + 1];
            }
            return tmp6;
          });
          new Set(found.map((parent) => parent.parent));
          const found1 = found.filter((id) => !set.has(id.id));
          const reduced = found1.reduce((acc, parent) => {
            let tmp = acc;
            if (null == acc) {
              tmp = parent;
            } else {
              if (tmp37 !== set(tmp)) {
                set(parent) < set(tmp);
                const tmp36Result = set(parent);
              } else {
                value = undefined;
                if (parent !== tmp21) {
                  if (null != parent.parent) {
                    value = map.get(parent.parent);
                  }
                }
                if (null == value) {
                  items = [parent];
                  let items3 = items;
                } else {
                  let value4;
                  if (value !== tmp21) {
                    if (null != value.parent) {
                      value4 = map.get(value.parent);
                    }
                  }
                  if (null == value4) {
                    const items1 = [value];
                    let tmp8 = items1;
                  } else {
                    const items2 = [];
                    items2[HermesBuiltin.arraySpread(line(value4), 0)] = value;
                    tmp8 = items2;
                  }
                  items3 = [];
                  items3[HermesBuiltin.arraySpread(tmp8, 0)] = parent;
                }
                const items4 = [items3];
                let value5;
                if (tmp !== tmp21) {
                  if (null != tmp.parent) {
                    value5 = map.get(tmp.parent);
                  }
                }
                if (null == value5) {
                  const items5 = [tmp];
                  let tmp20 = items5;
                } else {
                  let value6;
                  if (value5 !== tmp21) {
                    if (null != value5.parent) {
                      value6 = map.get(value5.parent);
                    }
                  }
                  if (null == value6) {
                    const items6 = [value5];
                    let tmp17 = items6;
                  } else {
                    const items7 = [];
                    items7[HermesBuiltin.arraySpread(line(value6), 0)] = value5;
                    tmp17 = items7;
                  }
                  const items8 = [];
                  items8[HermesBuiltin.arraySpread(tmp17, 0)] = tmp;
                  tmp20 = items8;
                }
                items4[1] = tmp20;
                [obj, tmp21] = items4;
                const findIndexResult = obj.findIndex((item, index) => item !== tmp21[index]);
                let tmp23 = obj[findIndexResult];
                if (tmp23 == null) {
                  tmp23 = parent;
                }
                const _Math = Math;
                const items9 = [Math.min(tmp23.start, arr)];
                as_of = tmp23.end;
                if (as_of == null) {
                  as_of = tmp21.as_of;
                }
                items9[1] = Math.min(as_of, arr);
                const tmp28 = obj(items9, 2);
                let tmp30 = tmp21[findIndexResult];
                const diff = tmp28[1] - tmp28[0];
                if (tmp30 == null) {
                  tmp30 = tmp;
                }
                const _Math2 = Math;
                const items10 = [Math.min(tmp30.start, arr)];
                let as_of2 = tmp30.end;
                if (as_of2 == null) {
                  as_of2 = tmp21.as_of;
                }
                items10[1] = Math.min(as_of2, arr);
                const tmp27Result = obj(items10, 2);
                const diff1 = diff - (tmp27Result[1] - tmp27Result[0]);
                const _Math3 = Math;
                if (Math.abs(diff1) < 0.001) {
                  closure_1_2(parent) && !closure_1_2(tmp);
                }
              }
              tmp37 = set(parent);
            }
            return tmp;
          }, null);
          if (null != reduced) {
            num = sorted.get(reduced.id);
            if (num == null) {
              num = 0;
            }
            const result = sorted.set(reduced.id, num + sorted[arg0 + 1] - sorted[arg0]);
          }
        })(num);
        let sum = num + 1;
        num = sum;
        length = sorted.length;
        sum1 = sum + 1;
      } while (sum1 < length);
    }
  }
  function walk(item10027) {
    let withinResult;
    if (sharedTime != null) {
      withinResult = sharedTime.within(item10027);
    }
    if (true !== withinResult) {
      items = sharedTime.get(item10027.id);
      if (items == null) {
        items = [];
      }
      const tmp6 = items[Symbol.iterator]();
      while (tmp6 !== undefined) {
        let tmp11 = walk(tmp8);
        continue;
      }
    } else {
      let fn = sharedTime.rank;
      if (fn == null) {
        fn = () => 0;
      }
      let fn2 = sharedTime.wins;
      if (fn2 == null) {
        fn2 = () => false;
      }
      share(item10027, fn, fn2);
    }
  }
  const obj = map(ended_at);
  let num = ended_at.ended_at;
  if (num == null) {
    num = Infinity;
  }
  const spans = ended_at.spans;
  map = new Map(
    spans.map((start) => {
      items = [Math.min(start.start, num)];
      let as_of = start.end;
      if (as_of == null) {
        as_of = ended_at.as_of;
      }
      items[1] = Math.min(as_of, num);
      [tmp4, tmp5] = items;
      const items1 = [start.id];
      const diff = tmp5 - tmp4;
      let items2 = obj.get(start.id);
      if (items2 == null) {
        items2 = [];
      }
      items1[1] = diff - coveredMs(ended_at, items2, tmp4, tmp5);
      return items1;
    }),
  );
  if (null != sharedTime) {
    items = obj.get(null);
    if (items == null) {
      items = [];
    }
    for (const item10027 of items) {
      let walkResult = walk(item10027);
      continue;
    }
  }
  return map;
}
export function perfTimelineTicks(arg0) {
  const result = arg0 / 6;
  require = result;
  closure_1 = 10 ** Math.floor(Math.log10(result));
  items = [1, 2, 5, 10];
  const mapped = items.map((item) => item * closure_1);
  let found = mapped.find((item) => item >= result);
  if (found == null) {
    found = result;
  }
  const items1 = [];
  for (let num = 0; num <= arg0; num = num + found) {
    let arr = items1.push(num);
  }
  return items1;
}
export function formatSpanAttrs(attrs) {
  let str = "";
  if (null != attrs) {
    const _Object = Object;
    const entries = Object.entries(attrs);
    const mapped = entries.map((item) => {
      [tmp, tmp2] = item;
      combined = tmp;
      if (true !== tmp2) {
        const _String = String;
        const _HermesInternal = HermesInternal;
        combined = "" + tmp + "=" + String(tmp2);
      }
      return combined;
    });
    str = mapped.join(" ");
  }
  return str;
}
export { describePerfSpan };
