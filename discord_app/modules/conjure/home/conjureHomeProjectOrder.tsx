// discord_app/modules/conjure/home/conjureHomeProjectOrder.tsx
import SnowflakeUtilsDefault from "../../../utils/SnowflakeUtils.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const frozen = Object.freeze({ NEEDS_INPUT: 0, UNREAD: 1, WORKING: 2, IDLE: 3 });
const result = size.fileFinishedImporting("modules/conjure/home/conjureHomeProjectOrder.tsx");

export const ConjureProjectPriority = frozen;
export function conjureProjectActivityAt(arg0) {
  ({ project, turnStartedAt, finishedAt } = arg0);
  let num = 0;
  if (obj.test(project.id)) {
    num = SnowflakeUtilsDefault.extractTimestamp(project.id);
  }
  const updated_at = project.updated_at;
  let num2 = 0;
  if (null != updated_at) {
    const _Date = Date;
    num2 = Date.parse(updated_at);
  }
  let num3 = 0;
  if (!Number.isNaN(num2)) {
    num3 = num2;
  }
  if (turnStartedAt == null) {
    turnStartedAt = 0;
  }
  if (finishedAt == null) {
    finishedAt = 0;
  }
  return Math.max(num, num3, turnStartedAt, finishedAt);
}
export function conjureProjectRecordActivityAt(item10091) {
  let num = 0;
  if (obj.test(item10091.id)) {
    num = SnowflakeUtilsDefault.extractTimestamp(item10091.id);
  }
  const updated_at = item10091.updated_at;
  let num2 = 0;
  if (null != updated_at) {
    const _Date = Date;
    num2 = Date.parse(updated_at);
  }
  let num3 = 0;
  if (!Number.isNaN(num2)) {
    num3 = num2;
  }
  const num4 = 0;
  const num5 = 0;
  return Math.max(num, num3, num4, num5);
}
export function sortConjureProjectsByActivity(arr) {
  const mapped = arr.map((project) => {
    const obj = { project: project.project, priority: null, time: null };
    let IDLE = project.priority;
    if (IDLE == null) {
      IDLE = constants.IDLE;
    }
    obj.priority = IDLE;
    ({ project, turnStartedAt, finishedAt } = project);
    let num = 0;
    if (obj2.test(project.id)) {
      num = SnowflakeUtilsDefault.extractTimestamp(project.id);
    }
    const updated_at = project.updated_at;
    let num2 = 0;
    if (null != updated_at) {
      const _Date = Date;
      num2 = Date.parse(updated_at);
    }
    let num3 = 0;
    if (!Number.isNaN(num2)) {
      num3 = num2;
    }
    if (turnStartedAt == null) {
      turnStartedAt = 0;
    }
    if (finishedAt == null) {
      finishedAt = 0;
    }
    obj.time = Math.max(num, num3, turnStartedAt, finishedAt);
    return obj;
  });
  const sorted = mapped.sort((priority, priority2) => {
    if (priority.priority !== priority2.priority) {
      let num = priority.priority - priority2.priority;
    } else if (priority.time !== priority2.time) {
      num = priority2.time - priority.time;
    } else {
      const id = priority.project.id;
      const id1 = priority2.project.id;
      if (id.length !== id1.length) {
        num = id1.length - id.length;
      } else {
        num = 1;
        if (id >= id1) {
          let num2 = 0;
          if (id > id1) {
            num2 = -1;
          }
          num = num2;
        }
      }
    }
    return num;
  });
  return sorted.map((project) => project.project);
}
