import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EventPopup } from "./EventPopup";

const post = vi.fn();
vi.mock("@/lib/api/client", () => ({ browserApi: () => ({ POST: post }) }));

describe("EventPopup", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    post.mockReset().mockResolvedValue({ response: { ok: true, status: 201 } });
  });
  afterEach(cleanup);

  it("se ferme et ne revient pas pendant la visite", async () => {
    render(<EventPopup />);
    await userEvent.click(screen.getByRole("button", { name: "Fermer" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    cleanup();
    render(<EventPopup />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("envoie la demande avec l'occasion choisie par la pastille", async () => {
    render(<EventPopup />);
    await userEvent.click(screen.getByRole("button", { name: "Baptême" }));
    await userEvent.type(screen.getByLabelText("Nom"), "Awa");
    await userEvent.type(screen.getByLabelText("Téléphone"), "0612345678");
    await userEvent.type(screen.getByLabelText("Date de l'événement"), "2099-01-15");
    await userEvent.type(screen.getByLabelText("Nombre de personnes"), "30");
    await userEvent.click(screen.getByRole("button", { name: "Être rappelé" }));

    expect(post).toHaveBeenCalledWith("/api/v1/event-requests", {
      body: expect.objectContaining({ name: "Awa", event_type: "bapteme", guests: 30, budget_eur: null }),
    });
    expect(await screen.findByRole("status")).toBeTruthy();
  });
});
