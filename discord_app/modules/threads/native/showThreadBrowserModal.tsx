// === Module 10987: showThreadBrowserModal ===

// Module 10987 (showThreadBrowserModal)
import RootNavigationRef from "RootNavigationRef" /* 5479 */;
import ThreadUtils from "ThreadUtils" /* 8383 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10756 */;
import size from "module_2" /* 2 */;

const constants = ChannelDetailsConstants.ChannelDetailsNavigatorScreens;
let result = size.fileFinishedImporting("modules/threads/native/showThreadBrowserModal.tsx");

export default function showThreadBrowserModal(id) {
  const result = ThreadUtils.trackThreadBrowserOpened();
  const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
  if (tmp2) {
    const obj3 = { channelId: id.id, initialRouteName: constants.THREADS };
    rootNavigationRef.navigate("sidebar", obj3);
  }
  tmp2 = null != rootNavigationRef && rootNavigationRef.isReady();
};