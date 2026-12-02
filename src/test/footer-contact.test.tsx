import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { address, phone } from "@/lib/ciatec";

async function renderApp(path: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
    defaultPreload: false,
  });

  await router.load();

  return render(<RouterProvider router={router} />);
}

describe("Rodapé e endereço de contato", () => {
  it("mostra o rodapé na página inicial", async () => {
    await renderApp("/");

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Serviços" }),
    ).toBeInTheDocument();
  });

  it("mostra o endereço completo na página de contato", async () => {
    await renderApp("/contato");

    expect(screen.getAllByText(address).length).toBeGreaterThan(0);
    expect(screen.getAllByText(phone).length).toBeGreaterThan(0);
  });
});
