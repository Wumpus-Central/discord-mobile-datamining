// discord_app/modules/people/hooks/useFriendRequestActions.tsx
import PeopleUtilsDefault from "../PeopleUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const size = fn(2);
let result = size.fileFinishedImporting("modules/people/hooks/useFriendRequestActions.tsx");

export function useFriendRequestActions(userId) {
  userId = userId.userId;
  const applicationId = userId.applicationId;
  const isGameRelationship = userId.isGameRelationship;
  const _location = userId.location;
  const onConfirm = userId.onConfirm;
  const onSuccess = userId.onSuccess;
  const onCancel = userId.onCancel;
  const onFinally = userId.onFinally;
  items = [applicationId, isGameRelationship, _location, userId];
  const obj = { acceptFriendRequest: null, cancelFriendRequest: null };
  const items1 = [applicationId, isGameRelationship, _location, onCancel, onConfirm, onFinally, onSuccess, userId];
  const callback = isGameRelationship.useCallback(() => {
    const obj2 = { userId, applicationId: null, location: null };
    let tmp = null;
    if (isGameRelationship) {
      tmp = applicationId;
    }
    obj2.applicationId = tmp;
    obj2.location = _location;
    PeopleUtilsDefault.cancelFriendRequest(obj2);
  }, items);
  obj.acceptFriendRequest = isGameRelationship.useCallback(() => {
    const obj2 = {
      userId,
      applicationId: null,
      location: null,
      onConfirm: null,
      onSuccess: null,
      onCancel: null,
      onFinally: null,
    };
    let tmp = null;
    if (isGameRelationship) {
      tmp = applicationId;
    }
    obj2.applicationId = tmp;
    obj2.location = _location;
    obj2.onConfirm = onConfirm;
    obj2.onSuccess = onSuccess;
    obj2.onCancel = onCancel;
    obj2.onFinally = onFinally;
    const result = PeopleUtilsDefault.maybeConfirmFriendRequestAccept(obj2);
  }, items1);
  obj.cancelFriendRequest = callback;
  return obj;
}
