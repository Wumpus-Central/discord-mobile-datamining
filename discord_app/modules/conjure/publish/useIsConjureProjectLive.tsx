// discord_app/modules/conjure/publish/useIsConjureProjectLive.tsx
import ConjurePublishTypes from "ConjurePublishTypes.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useIsConjureProjectLive.tsx");

export default function useIsConjureProjectLive(id) {
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  let tmp2 = id;
  let isConjureLive = dependencyMap;
  items = [ConjurePublishStatusStore];
  const items1 = [id];
  let stateFromStores = id(504).useStateFromStores(
    items,
    () => {
      let tmp2 = null;
      if (null != id) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
        let publishState;
        if (publishStatus != null) {
          publishState = publishStatus.publishState;
        }
        if (publishState == null) {
          publishState = null;
        }
        tmp2 = publishState;
      }
      return tmp2;
    },
    items1,
  );
  if (null == id) {
    return false;
  } else {
    if (stateFromStores == null) {
      let publishStatus = ConjurePublishStatusStore.getPublishStatus(id.id);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      stateFromStores = publishState;
    }
    if (stateFromStores == null) {
      stateFromStores = null;
    }
    if (null != stateFromStores) {
      tmp2 = tmp2(11059);
      isConjureLive = tmp2.isConjureLive;
      let isConjureLiveResult = isConjureLive(stateFromStores);
    } else {
      const supported_surfaces = id.supported_surfaces;
      let num;
      if (supported_surfaces != null) {
        num = supported_surfaces.length;
      }
      if (num == null) {
        num = 0;
      }
      isConjureLiveResult = num > 0;
    }
  }
  const obj = id(504);
}
export function isConjureProjectLive(project, publishState) {
  if (null == project) {
    return false;
  } else {
    let tmp4 = publishState;
    if (publishState == null) {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
      publishState = undefined;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      tmp4 = publishState;
    }
    if (tmp4 == null) {
      tmp4 = null;
    }
    if (null != tmp4) {
      let isConjureLiveResult = ConjurePublishTypes.isConjureLive(tmp4);
    } else {
      const supported_surfaces = project.supported_surfaces;
      let num;
      if (supported_surfaces != null) {
        num = supported_surfaces.length;
      }
      if (num == null) {
        num = 0;
      }
      isConjureLiveResult = num > 0;
    }
    return isConjureLiveResult;
  }
}
