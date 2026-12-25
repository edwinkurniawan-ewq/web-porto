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

  it("renders all 6 project cards with direct GitHub links, demo, and case study actions", () => {
    render(<PortfolioPage />);

    expect(screen.getByRole("heading", { name: "Wowit OS" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tsaritsa: Searching for Gnosis" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Programmer's Nightmare" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sistem Karyawan PT AIYAIYA" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "MABG (My Asisten Belajar Gwej)" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kopi Nusantara" })).toBeInTheDocument();

    expect(screen.getByText("Desktop App / Java")).toBeInTheDocument();
    expect(screen.getByText("In Development / v2 Planned")).toBeInTheDocument();
    expect(screen.getByText("Static Web / Catalog")).toBeInTheDocument();

    const caseButtons = screen.getAllByRole("button", { name: /Buka case study/i });
    expect(caseButtons).toHaveLength(6);

    const demoButtons = screen.getAllByRole("button", { name: /Coba demo/i });
    expect(demoButtons).toHaveLength(3);

    const githubLinks = screen.getAllByRole("link", { name: /^Lihat di GitHub:/i });
    expect(githubLinks).toHaveLength(6);
    expect(githubLinks[0]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/mini-os");
    expect(githubLinks[1]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/Tugas-besar-PKA_B1");
    expect(githubLinks[2]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/Strukdat-kel-1");
    expect(githubLinks[3]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/pbo");
    expect(githubLinks[4]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/MABG");
    expect(githubLinks[5]).toHaveAttribute("href", "https://github.com/edwinkurniawan-ewq/KopiNusantara");
  });

  it("opens case study modal with interactive demo iframe and challenge/solution", async () => {
    render(<PortfolioPage />);

    fireEvent.click(screen.getByRole("button", { name: /Coba demo Wowit OS/i }));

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

  it("opens case study directly for repo-only projects without an iframe", async () => {
    render(<PortfolioPage />);

    fireEvent.click(screen.getByRole("button", { name: /Buka case study Sistem Karyawan PT AIYAIYA/i }));

    expect(screen.getByRole("dialog", { name: /Case study: Sistem Karyawan PT AIYAIYA/i })).toBeInTheDocument();
    expect(await screen.findByText("The Challenge")).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: /Interactive Demo/i })).not.toBeInTheDocument();
  });

  it("opens case study for Kopi Nusantara with GitHub source link", async () => {
    render(<PortfolioPage />);

    fireEvent.click(screen.getByRole("button", { name: /Buka case study Kopi Nusantara/i }));

    expect(screen.getByRole("dialog", { name: /Case study: Kopi Nusantara/i })).toBeInTheDocument();
    expect(await screen.findByText("The Challenge")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /View Source/i })[0]).toHaveAttribute(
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
