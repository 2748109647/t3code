import { expect, it } from "@effect/vitest";

import { normalizeAcpRegistryAuthMethods } from "./probe.ts";

it("shows terminal auth args in place of the agent launch args", () => {
  const methods = normalizeAcpRegistryAuthMethods(
    [
      {
        id: "command-code-login",
        name: "Sign in with Command Code",
        type: "terminal" as const,
        args: ["login"],
      },
    ],
    { command: "command-code", args: ["acp"] },
  );
  expect(methods[0]?.command).toBe("command-code login");
});

it("keeps the agent launch args when a terminal method declares none", () => {
  const methods = normalizeAcpRegistryAuthMethods(
    [{ id: "signin", name: "Sign in", type: "terminal" as const }],
    { command: "my-agent", args: ["serve", "--acp"] },
  );
  expect(methods[0]?.command).toBe("my-agent serve --acp");
});
