import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PortfolioPage } from "@/components/PortfolioPage";

describe("Portfolio page (revamp)", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders hero identity and primary actions", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("heading", { name: /Edwin Kurniawan/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/@edwinkurniawan-ewq/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /LIHAT_PROYEK/i }),
    ).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: /^GITHUB$/i })).toHaveAttribute(
      "href",
      "https://github.com/edwinkurniawan-ewq",
    );
  });

  it("renders all 4 project cards with repo links and demo buttons", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("heading", { name: "Wowit OS" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "N-Queens Visual Novel" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kernel Chaos" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "HashMap NIM Dictionary" }),
    ).toBeInTheDocument();

    const demoButtons = screen.getAllByRole("button", { name: /COBA_DEMO/i });
    expect(demoButtons).toHaveLength(4);

    const repoLinks = screen.getAllByRole("link", { name: /REPO/i });
    expect(repoLinks).toHaveLength(4);
    expect(repoLinks[0]).toHaveAttribute(
      "href",
      "https://github.com/edwinkurniawan-ewq/mini-os",
    );
  });

  it("opens and closes an interactive demo modal", async () => {
    render(<PortfolioPage />);

    const demoButtons = screen.getAllByRole("button", { name: /COBA_DEMO/i });
    fireEvent.click(demoButtons[0]);

    expect(
      screen.getByRole("dialog", { name: /Demo: Wowit OS/i }),
    ).toBeInTheDocument();
    const iframe = screen.getByTitle("Demo interaktif Wowit OS");
    expect(iframe).toHaveAttribute("src", "/demos/wowit-os.html");
    expect(iframe.getAttribute("sandbox")).toContain("allow-scripts");

    fireEvent.click(screen.getByRole("button", { name: /Tutup modal demo/i }));

    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /Demo: Wowit OS/i }),
      ).not.toBeInTheDocument();
    });
  });

  it("renders certifications and about/stack sections", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("heading", { name: /Sertifikasi/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Belajar Membuat Aplikasi Android untuk Pemula"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Spec-Driven Development with Kiro"),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /Membangun dari level rendah ke antarmuka/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Staf BUMH HMIF ITK Kabinet SOURCE")).toBeInTheDocument();
    expect(screen.getByText(/Memperdalam systems programming/i)).toBeInTheDocument();
  });
});
