import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PortfolioPage } from "@/components/PortfolioPage";

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}

describe("Portfolio page (editorial bento)", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    // jsdom canvas getContext is not implemented; portfolio only uses it for decorative backdrop.
    HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    // theme init script expects matchMedia
    window.matchMedia = window.matchMedia || ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders hero identity and primary actions", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("heading", { name: /Edwin Kurniawan/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/@edwinkurniawan-ewq/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Informatika ITK Angkatan 2025/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Lihat studi kasus/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Say hi/i })[0]).toHaveAttribute(
      "href",
      "https://github.com/edwinkurniawan-ewq",
    );
  });

  it("renders all 4 project cards with repo links and inspect buttons", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("heading", { name: "Wowit OS" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "N-Queens Visual Novel" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kernel Chaos" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "HashMap NIM Dictionary" })).toBeInTheDocument();

    const inspectButtons = screen.getAllByRole("button", { name: /Buka case study/i });
    expect(inspectButtons).toHaveLength(4);

    const repoLinks = screen.getAllByRole("link", { name: /^Source$/i });
    expect(repoLinks.length).toBeGreaterThanOrEqual(4);
    expect(repoLinks[0]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/mini-os");
  });

  it("opens case study modal with interactive demo iframe and challenge/solution", async () => {
    render(<PortfolioPage />);

    fireEvent.click(screen.getAllByRole("button", { name: /Buka case study/i })[0]);

    expect(screen.getByRole("dialog", { name: /Case study: Wowit OS/i })).toBeInTheDocument();
    const iframe = screen.getByTitle("Demo interaktif Wowit OS") as HTMLIFrameElement;
    expect(iframe).toHaveAttribute("src", "/demos/wowit-os.html");
    expect(iframe.getAttribute("sandbox")).toContain("allow-scripts");

    fireEvent.click(screen.getByRole("tab", { name: /The Challenge & Solution/i }));
    expect(await screen.findByText("The Challenge")).toBeInTheDocument();
    expect(screen.getByText("The Solution")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Tutup modal" })[1]);
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: /Case study: Wowit OS/i })).not.toBeInTheDocument();
    });
  });

  it("renders credentials, milestones, and keyboard help", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("heading", { name: /S1 Informatika ITK/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Staf BUMH HMIF ITK/i).length).toBeGreaterThan(0);
    expect(screen.getByText("Belajar Membuat Aplikasi Android untuk Pemula")).toBeInTheDocument();
    expect(screen.getByText(/Spec-Driven Development with Kiro/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Perjalanan yang/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Buka bantuan navigasi keyboard/i }));
    expect(screen.getByRole("dialog", { name: /Keyboard shortcuts/i })).toBeInTheDocument();
  });
});
