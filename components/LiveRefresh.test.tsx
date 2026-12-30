import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LiveRefresh, POLL_MS } from "./LiveRefresh";

const refresh = vi.fn();
const router = { refresh };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

describe("LiveRefresh", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("ne rafraîchit que lorsque la version change", async () => {
    vi.useFakeTimers();
    let version = "a";
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ version })));
    render(<LiveRefresh />);

    await act(() => vi.advanceTimersByTimeAsync(POLL_MS * 2));
    expect(refresh).not.toHaveBeenCalled();

    version = "b";
    await act(() => vi.advanceTimersByTimeAsync(POLL_MS * 2));
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});
