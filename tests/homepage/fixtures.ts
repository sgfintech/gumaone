import { expect, test as base } from "@playwright/test";

type Fixtures = {
  consoleErrors: string[];
};

/*
  Every homepage test fails on an uncaught page error or console.error.
  That keeps the CI pipeline honest about hydration, resource, and runtime failures.
*/
export const test = base.extend<Fixtures>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];

      const onConsole = (message: { type: () => string; text: () => string }) => {
        if (message.type() === "error") errors.push(message.text());
      };
      const onPageError = (error: Error) => errors.push(error.message);

      page.on("console", onConsole);
      page.on("pageerror", onPageError);

      await use(errors);

      expect(errors, `Homepage console/page errors:\n${errors.join("\n")}`).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
