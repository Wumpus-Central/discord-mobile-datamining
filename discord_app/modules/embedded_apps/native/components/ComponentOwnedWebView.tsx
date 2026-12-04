// discord_app/modules/embedded_apps/native/components/ComponentOwnedWebView.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/embedded_apps/native/components/ComponentOwnedWebView.tsx");

export default function ComponentOwnedWebView(applicationId) {
  const iframeId = applicationId.iframeId;
  const onDisallowedNavigation = applicationId.onDisallowedNavigation;
  const onPageLoaded = applicationId.onPageLoaded;
  const contextSource = applicationId.contextSource;
  const activityUrl = applicationId.activityUrl;
  const merged = Object.assign(
    applicationId,
    Object.assign({
      iframeId: 0,
      onDisallowedNavigation: 0,
      onPageLoaded: 0,
      contextSource: 0,
      activityUrl: 0,
      applicationId: 0,
    }),
  );
  items = [activityUrl];
  const memo = contextSource.useMemo(() => {
    try {
      const _URL = URL;
      const uRL = new URL(activityUrl);
      return uRL.origin;
    } catch (err) {
      return activityUrl;
    }
  }, items);
  contextSource.useRef(contextSource);
  closure_7 = contextSource.useRef(memo);
  closure_8 = contextSource.useRef(onDisallowedNavigation);
  closure_9 = contextSource.useRef(onPageLoaded);
  const effect = contextSource.useEffect(() => {
    closure_9.current = onPageLoaded;
    closure_6.current = contextSource;
    closure_7.current = memo;
    closure_8.current = onDisallowedNavigation;
  });
  const items1 = [iframeId];
  const memo1 = contextSource.useMemo(() => onDisallowedNavigation(onPageLoaded[2])(), items1);
  const items2 = [iframeId, memo1];
  const effect1 = contextSource.useEffect(() => {
    closure_0 = onDisallowedNavigation(onPageLoaded[3])(closure_0, {
      contextSource: ref.current,
      getOrigin() {
        return ref.current;
      },
      onDisallowedNavigation() {
        return ref2.current();
      },
      onPageLoaded() {
        const current = ref3.current;
        let currentResult;
        if (current != null) {
          currentResult = current();
        }
        return currentResult;
      },
      shellBridgeSecret: memo1,
    });
    return () => closure_0.release();
  }, items2);
  const merged1 = Object.assign(merged);
  return activityUrl(iframeId(onPageLoaded[4]).BaseEmbeddedAppWebView, {
    iframeId,
    shellBridgeSecret: memo1,
    activityUrl,
    applicationId: applicationId.applicationId,
  });
}
