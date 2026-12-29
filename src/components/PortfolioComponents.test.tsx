import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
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

  it("renders hero identity, profile photo, and primary actions", () => {
    render(<PortfolioPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Edwin Kurniawan/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/@edwinkurniawan-ewq/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Informatika ITK Angkatan 2025/i)).toBeInTheDocument();
    expect(screen.getAllByText(/11251082/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Staf BUMH HMIF ITK/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("button", { name: /Lihat studi kasus/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Say hi/i })[0]).toHaveAttribute(
      "href",
      "https://github.com/edwinkurniawan-ewq",
    );

    const photo = screen.getByAltText("Edwin Kurniawan Eka Julianda");
    expect(photo.tagName).toBe("IMG");
    expect(photo).toHaveAttribute("src", "/profile.jpg");
  });

  it("renders all 4 project cards with thumbnails, GitHub links, and case study actions", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("heading", { name: "Wowit OS" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tsaritsa: Searching for Gnosis" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Programmer's Nightmare" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kopi Nusantara" })).toBeInTheDocument();

    expect(screen.getByAltText("Pratinjau antarmuka Wowit OS")).toHaveAttribute("src", "/thumbnails/mini-os.png");
    expect(screen.getByAltText("Pratinjau antarmuka Tsaritsa: Searching for Gnosis")).toHaveAttribute("src", "/thumbnails/tsaritsa.png");
    expect(screen.getByAltText("Pratinjau antarmuka The Programmer's Nightmare")).toHaveAttribute("src", "/thumbnails/programmers-nightmare.png");
    const mobileThumb = screen.getByAltText("Pratinjau tampilan mobile Kopi Nusantara");
    expect(mobileThumb).toHaveAttribute("src", "/thumbnails/kopi-nusantara.png");
    expect(mobileThumb.className).toContain("aspect-square");
    expect(mobileThumb.className).toContain("object-top");

    const caseButtons = screen.getAllByRole("button", { name: /Buka case study/i });
    expect(caseButtons).toHaveLength(4);

    expect(screen.queryByRole("link", { name: /Buka Situs/i })).not.toBeInTheDocument();

    const githubLinks = screen.getAllByRole("link", { name: /^Lihat di GitHub:/i });
    expect(githubLinks).toHaveLength(4);
    expect(githubLinks[0]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/mini-os");
    expect(githubLinks[1]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/Tugas-besar-PKA_B1");
    expect(githubLinks[2]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/Strukdat-kel-1");
    expect(githubLinks[3]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/KopiNusantara");
  });

  it("opens clean case study modal with thumbnail preview", async () => {
    render(<PortfolioPage />);

    fireEvent.click(screen.getByRole("button", { name: /Buka case study Wowit OS/i }));

    const dialog = screen.getByRole("dialog", { name: /Case study: Wowit OS/i });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByAltText("Pratinjau antarmuka Wowit OS")).toHaveAttribute("src", "/thumbnails/mini-os.png");
    expect(within(dialog).queryByRole("tablist")).not.toBeInTheDocument();

    expect(within(dialog).getByText("Ringkasan Proyek")).toBeInTheDocument();
    expect(within(dialog).getByText("Tech Stack")).toBeInTheDocument();
    expect(await within(dialog).findByText("The Challenge")).toBeInTheDocument();
    expect(within(dialog).getByText("The Solution")).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /Lihat Repository di GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/edwinkurniawan-ewq/mini-os",
    );
    expect(within(dialog).queryByRole("link", { name: /Buka Aplikasi Live/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Tutup modal" })[1]);
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: /Case study: Wowit OS/i })).not.toBeInTheDocument();
    });
  });

  it("opens case study for Kopi Nusantara with mobile thumbnail and GitHub source link", async () => {
    render(<PortfolioPage />);

    fireEvent.click(screen.getByRole("button", { name: /Buka case study Kopi Nusantara/i }));

    const dialog = screen.getByRole("dialog", { name: /Case study: Kopi Nusantara/i });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByAltText("Pratinjau tampilan mobile Kopi Nusantara")).toHaveAttribute(
      "src",
      "/thumbnails/kopi-nusantara.png",
    );
    expect(await within(dialog).findByText("The Challenge")).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /Lihat Repository di GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/edwinkurniawan-ewq/KopiNusantara",
    );
  });

  it("renders 11 verified credentials, PDF archive, contacts, milestones, and keyboard help", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<PortfolioPage />);

    expect(screen.getByRole("heading", { name: /S1 Informatika ITK/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Staf BUMH HMIF ITK/i).length).toBeGreaterThan(0);
    expect(screen.getByText("11 Sertifikat Terverifikasi")).toBeInTheDocument();
    expect(screen.getByText("Belajar Membuat Aplikasi Android untuk Pemula")).toBeInTheDocument();
    expect(screen.getByText("Spec-Driven Development dengan Kiro")).toBeInTheDocument();
    expect(screen.getByText("Belajar Dasar Cloud dan Gen AI di AWS")).toBeInTheDocument();
    expect(screen.getByText("01 September 2026")).toBeInTheDocument();

    const archiveLinks = screen.getAllByRole("link", { name: /Arsip PDF Drive/i });
    expect(archiveLinks[0]).toHaveAttribute(
      "href",
      "https://drive.google.com/drive/folders/1lYuHFId_FbLxYtvJ8JDDghVnh5pWtaLn?usp=sharing",
    );
    expect(screen.getAllByRole("link", { name: /^Verifikasi sertifikat/i })).toHaveLength(11);
    expect(screen.getByRole("link", { name: /Verifikasi sertifikat Belajar Dasar AI/i })).toHaveAttribute(
      "href",
      "https://www.dicoding.com/certificates/GRX5W4M7YZ0M",
    );

    expect(screen.getByRole("link", { name: /@fang_sanz/i })).toHaveAttribute(
      "href",
      "https://instagram.com/fang_sanz",
    );
    expect(screen.getByRole("link", { name: /Buka WhatsApp/i })).toHaveAttribute(
      "href",
      "https://wa.me/6285754562100",
    );
    fireEvent.click(screen.getByRole("button", { name: /Salin nomor WhatsApp/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("6285754562100"));

    expect(screen.getByRole("heading", { name: /Perjalanan yang/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Buka bantuan navigasi keyboard/i }));
    expect(screen.getByRole("dialog", { name: /Keyboard shortcuts/i })).toBeInTheDocument();
  });
});
