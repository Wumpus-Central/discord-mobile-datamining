// === Module 11288: ConjureMarkdownBlocks ===

// Module 11288 (ConjureMarkdownBlocks)
import conjureMarkdownTables from "conjureMarkdownTables" /* 11289 */;
import size from "module_2" /* 2 */;

const re2 = /^( *)([-*]|\d+\.) +(.*)$/;
const result = size.fileFinishedImporting("modules/conjure/chat/ConjureMarkdownBlocks.tsx");

export function splitMarkdownBlocks(source) {
  const parts = source.split("\n");
  items = [];
  let items1 = [];
  let items2 = [];
  let tmp = null;
  let num = 0;
  let tmp2 = null;
  let obj = items1;
  let tmp3 = null;
  if (0 < parts.length) {
    do {
      let str = parts[num];
      if (null == tmp2) {
        let obj3 = conjureMarkdownTables;
        let openingCodeFenceResult = obj3.openingCodeFence(str);
        if (null == openingCodeFenceResult) {
          let tmp15Result = conjureMarkdownTables;
          let parseMarkdownTableAtResult = tmp15Result.parseMarkdownTableAt(parts, num);
          if (null == parseMarkdownTableAtResult) {
            let match = re2.exec(str);
            if (null == match) {
              let items4 = items2;
              let tmp35 = tmp;
              if (null == tmp) {
                let arr = items1.push(str);
                let items3 = items4;
                let tmp12 = tmp35;
                let items7 = items1;
                let diff = num;
                let tmp14 = tmp2;
              } else if ("" === str.trim()) {
                let sum = num + 1;
                let tmp41 = sum;
                if (sum < parts.length) {
                  let str4 = parts[sum];
                  let tmp42 = sum;
                  tmp41 = sum;
                  if ("" === str4.trim()) {
                    let sum1 = tmp42 + 1;
                    tmp41 = sum1;
                    while (sum1 < parts.length) {
                      let str5 = parts[sum1];
                      tmp42 = sum1;
                      tmp41 = sum1;
                      if ("" !== str5.trim()) {
                        break;
                      }
                    }
                  }
                }
                if (tmp41 < parts.length) {
                  if (re2.test(parts[tmp41])) {
                    diff = tmp41 - 1;
                    items7 = items1;
                    items3 = items2;
                    tmp12 = tmp;
                    tmp14 = tmp2;
                  }
                }
                let tmp45 = null != tmp && tmp.length > 0;
                if (tmp45) {
                  let obj4 = { kind: "list", items: tmp };
                  let arr2 = items.push(obj4);
                }
                items3 = [];
                items7 = items1;
                tmp12 = null;
                diff = num;
                tmp14 = tmp2;
              } else {
                let obj16 = /^\s/;
                if (obj16.test(str)) {
                  let tmp39 = tmp[tmp.length - 1];
                  let _HermesInternal2 = HermesInternal;
                  tmp39.text = "" + tmp39.text + " " + str.trim();
                  items7 = items1;
                  items3 = items2;
                  tmp12 = tmp;
                  diff = num;
                  tmp14 = tmp2;
                } else {
                  let tmp36 = null != tmp && tmp.length > 0;
                  if (tmp36) {
                    let obj5 = { kind: "list", items: tmp };
                    let arr3 = items.push(obj5);
                  }
                  items4 = [];
                  tmp35 = null;
                }
              }
            } else {
              let items5 = items1;
              let items6 = tmp;
              if (null == tmp) {
                let str3 = items1.join("\n");
                let trimmed = str3.trim();
                if ("" !== trimmed) {
                  let obj6 = { kind: "text", text: trimmed };
                  let arr4 = items.push(obj6);
                }
                items5 = [];
                items6 = [];
              }
              let _Math = Math;
              let rounded = Math.floor(match[1].length / 2);
              items2.length = rounded + 1;
              let num2 = items2[rounded];
              if (num2 == null) {
                num2 = 0;
              }
              items2[rounded] = num2 + 1;
              let obj7 = { text: match[3], depth: rounded, marker: null };
              let obj11 = /\d/;
              if (obj11.test(match[2])) {
                let _HermesInternal = HermesInternal;
                let combined = "" + items2[rounded] + ".";
              } else {
                let _Math2 = Math;
                combined = length[Math.min(Math, rounded, length.length - 1)];
              }
              obj7.marker = combined;
              let arr5 = items6.push(obj7);
              items7 = items5;
              items3 = items2;
              tmp12 = items6;
              diff = num;
              tmp14 = tmp2;
            }
          } else {
            let tmp22 = null != tmp && tmp.length > 0;
            if (tmp22) {
              let obj8 = { kind: "list", items: tmp };
              let arr6 = items.push(obj8);
            }
            let str2 = items1.join("\n");
            let trimmed1 = str2.trim();
            if ("" !== trimmed1) {
              let obj9 = { kind: "text", text: trimmed1 };
              let arr7 = items.push(obj9);
            }
            items3 = [];
            items7 = [];
            let obj10 = { kind: "table", table: parseMarkdownTableAtResult.table };
            let arr8 = items.push(obj10);
            diff = parseMarkdownTableAtResult.endIndex - 1;
            tmp12 = null;
            tmp14 = tmp2;
          }
        } else {
          let tmp18 = null != tmp && tmp.length > 0;
          if (tmp18) {
            let obj12 = { kind: "list", items: tmp };
            let arr9 = items.push(obj12);
          }
          items3 = [];
          let arr22 = items1.push(str);
          items7 = items1;
          tmp12 = null;
          diff = num;
          tmp14 = openingCodeFenceResult;
        }
      } else {
        let arr23 = items1.push(str);
        let obj2 = conjureMarkdownTables;
        items7 = items1;
        items3 = items2;
        tmp12 = tmp;
        diff = num;
        tmp14 = tmp2;
        if (obj2.closesCodeFence(str, tmp2)) {
          items7 = items1;
          items3 = items2;
          tmp12 = tmp;
          diff = num;
          tmp14 = null;
        }
      }
      num = diff + 1;
      items1 = items7;
      items2 = items3;
      tmp = tmp12;
      tmp2 = tmp14;
      obj = items7;
      tmp3 = tmp12;
    } while (num < parts.length);
  }
  if (tmp47) {
    const obj13 = { kind: "list", items: tmp3 };
    items.push(obj13);
  }
  const trimmed2 = obj.join("\n").trim();
  if ("" !== trimmed2) {
    const obj14 = { kind: "text", text: trimmed2 };
    items.push(obj14);
  }
  return items;
}