// discord_app/modules/user_offers/records/UserDiscountOfferRecord.tsx
import OfferDateUtils from "../OfferDateUtils.tsx";
import Record from "../../../lib/Record.tsx";
import DiscountRecord from "../../billing/records/DiscountRecord.tsx";

require = fn;
let UserDiscountOfferRecord;
class UserDiscountOfferRecord extends tmp2 {
  constructor(arg0) {
    tmp = new UserDiscountOfferRecord(new.target, new.target, global, UserDiscountOfferRecord);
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
    ({ acknowledgedAt: tmp.acknowledgedAt, offerExpiresAt: tmp.offerExpiresAt, isGeneric } = global);
    if (isGeneric == null) {
      isGeneric = false;
    }
    tmp.isGeneric = isGeneric;
    prop = global.paymentGatewayOfferNames;
    if (prop == null) {
      prop = {};
    }
    tmp.paymentGatewayOfferNames = prop;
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
    const _Date2 = Date;
    date1 = new Date(discount.deleted_at);
  }
  let date2 = null;
  if (null != discount.expires_at) {
    const _Date3 = Date;
    date2 = new Date(discount.expires_at);
  }
  const obj = OfferDateUtils;
  const result = obj.parseOptionalOfferDate(discount.acknowledged_at);
  const result1 = OfferDateUtils.parseOptionalOfferDate(discount.offer_expires_at);
  let flag = discount.is_generic;
  if (flag == null) {
    flag = false;
  }
  let prop = discount.payment_gateway_offer_names;
  if (prop == null) {
    prop = {};
  }
  if (typeof UserDiscountOfferRecord === "function") {
    const tmp21 = new UserDiscountOfferRecord(
      tmp5,
      obj,
      UserDiscountOfferRecord,
      new.target,
      id,
      discount_id,
      fromServer,
      user_id,
      date,
      date1,
      date2,
      result,
      result1,
      flag,
    );
    tmp21.id = id;
    tmp21.discountId = discount_id;
    tmp21.discount = fromServer;
    tmp21.userId = user_id;
    if (date == null) {
      date = null;
    }
    tmp21.appliedAt = date;
    if (date1 == null) {
      date1 = null;
    }
    tmp21.deletedAt = date1;
    if (date2 == null) {
      date2 = null;
    }
    tmp21.expiresAt = date2;
    tmp21.acknowledgedAt = result;
    tmp21.offerExpiresAt = result1;
    if (flag == null) {
      flag = false;
    }
    tmp21.isGeneric = flag;
    if (prop == null) {
      prop = {};
    }
    tmp21.paymentGatewayOfferNames = prop;
    return tmp21;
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
let result = size.fileFinishedImporting("modules/user_offers/records/UserDiscountOfferRecord.tsx");

export default UserDiscountOfferRecord;
