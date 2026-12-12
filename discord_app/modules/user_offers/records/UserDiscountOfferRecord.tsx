// discord_app/modules/user_offers/records/UserDiscountOfferRecord.tsx
import Record from "../../../lib/Record.tsx";
import DiscountRecord from "../../billing/records/DiscountRecord.tsx";

let UserDiscountOfferRecord;
class UserDiscountOfferRecord extends tmp2 {
  constructor(arg0) {
    tmp = new UserDiscountOfferRecord(new.target, new.target, global);
    ({ id: tmp.id, discountId: tmp.discountId, discount: tmp.discount, userId: tmp.userId, appliedAt } = global);
    if (appliedAt == null) {
      appliedAt = null;
    }
    tmp.appliedAt = appliedAt;
    deletedAt = global.deletedAt;
    if (deletedAt == null) {
      deletedAt = null;
    }
    tmp.deletedAt = deletedAt;
    expiresAt = global.expiresAt;
    if (expiresAt == null) {
      expiresAt = null;
    }
    tmp.expiresAt = expiresAt;
    flag = global.isGeneric;
    if (flag == null) {
      flag = false;
    }
    tmp.isGeneric = flag;
    return tmp;
  }
}
const prototype = UserDiscountOfferRecord.prototype;
UserDiscountOfferRecord["createFromServer"] = function createFromServer(discount) {
  ({ id, discount_id } = discount);
  const fromServer = DiscountRecord.createFromServer(discount.discount);
  const user_id = discount.user_id;
  let date = null;
  if (null != discount.applied_at) {
    const _Date = Date;
    date = new Date(discount.applied_at);
  }
  let date1 = null;
  if (null != discount.deleted_at) {
    let _Date2 = Date;
    date1 = new Date(discount.deleted_at);
  }
  let date2 = null;
  if (null != discount.expires_at) {
    _Date2 = new.target;
    const _Date3 = Date;
    date2 = new Date(discount.expires_at);
  }
  let flag = discount.is_generic;
  if (flag == null) {
    flag = false;
  }
  if (typeof UserDiscountOfferRecord === "function") {
    const tmp18 = new UserDiscountOfferRecord(
      tmp5,
      _Date3,
      _Date2,
      UserDiscountOfferRecord,
      new.target,
      id,
      discount_id,
      fromServer,
      user_id,
      date,
      date1,
    );
    tmp18.id = id;
    tmp18.discountId = discount_id;
    tmp18.discount = fromServer;
    tmp18.userId = user_id;
    if (date == null) {
      date = null;
    }
    tmp18.appliedAt = date;
    if (date1 == null) {
      date1 = null;
    }
    tmp18.deletedAt = date1;
    if (date2 == null) {
      date2 = null;
    }
    tmp18.expiresAt = date2;
    if (flag == null) {
      flag = false;
    }
    tmp18.isGeneric = flag;
    return tmp18;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
};
prototype["hasExpired"] = function hasExpired() {
  let tmp2 = null != this.expiresAt;
  if (tmp2) {
    const _Date = Date;
    const expiresAt = tmp.expiresAt;
    const timestamp = Date.now();
    tmp2 = timestamp > expiresAt.getTime();
  }
  return tmp2;
};
prototype["isApplied"] = function isApplied() {
  return null != this.appliedAt;
};
prototype["isDeleted"] = function isDeleted() {
  return null != this.deletedAt;
};
prototype["hasAcknowledged"] = function hasAcknowledged() {
  return null != this.expiresAt;
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_offers/records/UserDiscountOfferRecord.tsx");

export default UserDiscountOfferRecord;
