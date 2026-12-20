import { DEFAULT_HOSTED_APP_URL } from "@t3tools/shared/connectAuth";

// Use a browser session. Activating another native Clerk session would
// remove the current account's cloud environments.
export function createSecondAccountLauncher(
  openBrowser: (url: string) => Promise<{ readonly type: string }>,
) {
  let presenting = false;
  return async () => {
    if (presenting) return "busy";
    presenting = true;
    try {
      const result = await openBrowser(DEFAULT_HOSTED_APP_URL);
      return result.type === "locked" ? "failed" : "opened";
    } catch {
      return "failed";
    } finally {
      presenting = false;
    }
  };
}
