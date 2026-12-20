import { expect, it } from "vite-plus/test";
import { createSecondAccountLauncher } from "./second-account";

it("opens only the hosted client and allows reopening after dismissal", async () => {
  const urls: string[] = [];
  const pending = Promise.withResolvers<{ type: string }>();
  const launch = createSecondAccountLauncher((url) => {
    urls.push(url);
    return pending.promise;
  });
  const first = launch();
  expect(await launch()).toBe("busy");
  expect(urls).toEqual(["https://app.t3.codes"]);
  pending.resolve({ type: "dismiss" });
  expect(await first).toBe("opened");
  expect(await launch()).toBe("opened");
  expect(urls).toHaveLength(2);
});

it.each(["locked", "error"])("allows retry after browser %s", async (failure) => {
  let attempts = 0;
  const launch = createSecondAccountLauncher(async () => {
    if (++attempts > 1) return { type: "cancel" };
    if (failure === "locked") return { type: "locked" };
    throw new Error("unavailable");
  });
  expect(await launch()).toBe("failed");
  expect(await launch()).toBe("opened");
});
