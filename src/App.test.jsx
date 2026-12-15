import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
  Object.defineProperty(window.navigator, "clipboard", {
    configurable: true,
    value: undefined,
  });
});

function renderApp() {
  return render(<App />);
}

describe("UnBreakable", () => {
  it("shows a recovery link for an unknown route", () => {
    window.history.replaceState({}, "", "/nao-existe");
    renderApp();
    expect(
      screen.getByRole("heading", { level: 1, name: "Página não encontrada" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Voltar ao início/ }),
    ).toHaveAttribute("href", "/");
    expect(document.title).toBe("Página não encontrada | UnBreakable");
  });

  it("closes the mobile menu with Escape and restores focus", () => {
    renderApp();
    const toggle = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAttribute("aria-controls", "primary-navigation");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("renders the main content landmark and the official channels", () => {
    renderApp();

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "GitHub" })).toHaveLength(2);
    expect(
      screen.getByRole("link", { name: "Pular para o conteúdo principal" }),
    ).toHaveAttribute("href", "#conteudo-principal");
  });

  it("renders navigation links with anchors for scroll spy", () => {
    renderApp();

    const nav = screen.getByRole("navigation", {
      name: "Navegação principal",
    });
    const sobreLink = within(nav).getByRole("link", { name: "Sobre" });
    const metodoLink = within(nav).getByRole("link", { name: "Método" });
    const faqLink = within(nav).getByRole("link", { name: "FAQ" });

    expect(sobreLink).toHaveAttribute("href", "#sobre");
    expect(metodoLink).toHaveAttribute("href", "#metodo");
    expect(faqLink).toHaveAttribute("href", "#faq");

    fireEvent.scroll(window, { target: { scrollY: 300 } });
  });

  it("renders the method section without the terminal", () => {
    renderApp();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "O ataque termina no write-up.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/As sessões usam máquinas do Hack The Box/),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("Exemplo de fluxo de estudo"),
    ).not.toBeInTheDocument();
  });

  it("renders the dedicated official channels page", () => {
    window.history.replaceState({}, "", "/contato");
    renderApp();

    expect(
      screen.getByRole("heading", { level: 1, name: "Canais oficiais" }),
    ).toBeInTheDocument();
    expect(
      screen
        .getAllByRole("link", { name: /Instagram/ })
        .some(
          (link) =>
            link.getAttribute("href") ===
            "https://www.instagram.com/unbreakableunb/",
        ),
    ).toBe(true);
    expect(
      within(
        screen.getByRole("list", {
          name: "Canais oficiais do UnBreakable",
        }),
      ).getAllByRole("listitem"),
    ).toHaveLength(5);
    expect(
      screen.queryByRole("heading", { name: "Quer fazer parte?" }),
    ).not.toBeInTheDocument();
  });

  it("renders the identity visual gallery page", () => {
    window.history.replaceState({}, "", "/identidade-visual");
    renderApp();

    expect(
      screen.getByRole("heading", { level: 1, name: "Identidade Visual" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", {
        name: "Categorias de identidade visual",
      }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Fontes" }),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Versão preferida")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "canais oficiais" }),
    ).toHaveAttribute("href", "/contato");
    expect(
      screen
        .getAllByRole("link", { name: /^Baixar / })
        .every((link) => link.hasAttribute("download")),
    ).toBe(true);
  });

  it("updates the identity category and exposes accessible action feedback", () => {
    window.history.replaceState({}, "", "/identidade-visual");
    renderApp();

    expect(
      screen.queryByRole("button", { name: "Ícones" }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cores" }));

    expect(
      screen.getByRole("heading", { level: 2, name: "Cores" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Exibindo a categoria Cores.",
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: "Copiar código #FFFFFF de Branco",
      }),
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Não foi possível copiar automaticamente #FFFFFF. Copie o código exibido.",
    );
    expect(screen.getByDisplayValue("#FFFFFF")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Circuitos" }));

    expect(
      screen.getByRole("heading", { level: 2, name: "Circuitos" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Baixar SVG" })).toHaveLength(4);
    expect(screen.getAllByRole("link", { name: "Baixar PNG" })).toHaveLength(3);

    fireEvent.click(screen.getAllByRole("link", { name: "Baixar SVG" })[0]);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Solicitação de download de Circuito colorido em SVG acionada.",
    );
  });

  it("copies a color code when the clipboard is available", async () => {
    const writeText = vi.fn().mockResolvedValue();
    Object.defineProperty(window.navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    window.history.replaceState({}, "", "/identidade-visual");
    renderApp();

    fireEvent.click(screen.getByRole("button", { name: "Cores" }));
    fireEvent.click(
      screen.getByRole("button", {
        name: "Copiar código #FFFFFF de Branco",
      }),
    );

    expect(writeText).toHaveBeenCalledWith("#FFFFFF");
    expect(await screen.findByRole("status")).toHaveTextContent(
      "Código #FFFFFF de Branco copiado.",
    );
  });

  it("opens the command palette with Ctrl+K, filters and restores focus", () => {
    renderApp();
    const trigger = screen.getByRole("button", {
      name: "Abrir paleta de comandos",
    });
    trigger.focus();

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const dialog = screen.getByRole("dialog", { name: "Paleta de comandos" });
    const input = within(dialog).getByRole("combobox");
    expect(input).toHaveFocus();

    fireEvent.change(input, { target: { value: "identidade" } });
    const options = within(dialog).getAllByRole("option");
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent("Identidade Visual");
    expect(input).toHaveAttribute("aria-activedescendant", options[0].id);

    fireEvent.change(input, { target: { value: "zzzz" } });
    expect(within(dialog).getByRole("status")).toHaveTextContent(
      "command not found: zzzz",
    );

    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("opens the palette with / but not while typing in a field", () => {
    renderApp();
    fireEvent.keyDown(window, { key: "/" });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });

    window.history.replaceState({}, "", "/identidade-visual");
    cleanup();
    renderApp();
    fireEvent.click(screen.getByRole("button", { name: "Cores" }));
    fireEvent.keyDown(screen.getByDisplayValue("#FFFFFF"), { key: "/" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("runs the easter egg from the palette", () => {
    renderApp();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "sudo" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText(/ACCESS GRANTED/)).toBeInTheDocument();
  });

  it("presents the 404 as a terminal with links back to the site", () => {
    window.history.replaceState({}, "", "/nao-existe");
    renderApp();
    expect(
      screen.getByRole("list", { name: "Diretórios do site" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "equipe/" })).toHaveAttribute(
      "href",
      "/equipe",
    );
  });

  it("renders the hero prompt without the config window or the pipeline", () => {
    renderApp();
    expect(
      screen.getByLabelText("unbreakable@unb:~$ whoami"),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText("Conteúdo de ~/unbreakable.conf"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("list", { name: "Fluxo de trabalho do grupo" }),
    ).not.toBeInTheDocument();
  });

  it("renders the CTF Pink Hat event page from the site content", () => {
    window.history.replaceState({}, "", "/eventos/ctf-pink-hat");
    renderApp();

    expect(
      screen.getByRole("heading", { level: 1, name: /CTF\s+Pink\s+Hat/ }),
    ).toBeInTheDocument();
    expect(document.title).toMatch(/^CTF Pink Hat/);
    expect(screen.getByText("Evento realizado")).toBeInTheDocument();
    expect(screen.getByText("Desafios")).toBeInTheDocument();
    const panel = screen.getByRole("region", { name: "Realização e apoio" });
    expect(within(panel).getByRole("img")).toHaveAttribute(
      "alt",
      expect.stringMatching(/UnBreakable.*Neospace/),
    );
    expect(
      screen.getByRole("link", { name: /Todos os eventos/ }),
    ).toHaveAttribute("href", "/eventos");
    expect(screen.queryByText(/inscrições|inscreva/i)).not.toBeInTheDocument();
  });

  it("links the events page to the Pink Hat page and keeps the menu active", () => {
    window.history.replaceState({}, "", "/eventos");
    renderApp();
    expect(
      screen
        .getAllByRole("link", { name: /Ver página do evento/ })
        .map((link) => link.getAttribute("href")),
    ).toContain("/eventos/ctf-pink-hat");

    cleanup();
    window.history.replaceState({}, "", "/eventos/ctf-pink-hat");
    renderApp();
    const nav = screen.getByRole("navigation", {
      name: "Navegação principal",
    });
    expect(within(nav).getByRole("link", { name: "Eventos" })).toHaveClass(
      "is-active",
    );
  });

  it("lists upcoming events first, soonest open, then the history", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-10-25T12:00:00-03:00"));
    try {
      window.history.replaceState({}, "", "/eventos");
      const { container } = renderApp();
      const titles = [...container.querySelectorAll(".event-accordion")].map(
        (accordion) => [
          accordion.querySelector(".event-summary-title").textContent,
          accordion.hasAttribute("open"),
        ],
      );

      expect(titles.slice(0, 4)).toEqual([
        ["Como Ganhar a Vida Hackeando", true],
        [
          "O que é Cyber Threat Intelligence e como a IA está mudando a área",
          false,
        ],
        ["CTF do UnBreakable no WPOS-26", false],
        ["CTF Pink Hat — Pwning Like a Girl", true],
      ]);
      titles.slice(4).forEach(([, open]) => expect(open).toBe(false));
    } finally {
      vi.useRealTimers();
    }
  });

  it("filters the events page by talks and CTFs", () => {
    window.history.replaceState({}, "", "/eventos");
    renderApp();

    const categoryFilter = screen.getByRole("group", {
      name: "Filtrar eventos por categoria",
    });
    const talksButton = within(categoryFilter).getByRole("button", {
      name: "Palestras",
    });
    const ctfsButton = within(categoryFilter).getByRole("button", {
      name: "CTFs",
    });

    fireEvent.click(talksButton);
    expect(talksButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText("Movimentação Lateral utilizando Ligolo-ng"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("CTF do UnBreakable no WPOS-26"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("CTF Pink Hat — Pwning Like a Girl"),
    ).not.toBeInTheDocument();

    fireEvent.click(ctfsButton);
    expect(ctfsButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText("CTF do UnBreakable no WPOS-26"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("CTF Pink Hat — Pwning Like a Girl"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("Movimentação Lateral utilizando Ligolo-ng"),
    ).not.toBeInTheDocument();
  });

  it("orders each category most recent first, with the latest open", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-01T12:00:00-03:00"));
    try {
      window.history.replaceState({}, "", "/eventos");
      const { container } = renderApp();
      const readAccordions = () =>
        [...container.querySelectorAll(".event-accordion")].map((accordion) => [
          accordion.querySelector(".event-summary-title").textContent,
          accordion.hasAttribute("open"),
        ]);
      const categoryFilter = screen.getByRole("group", {
        name: "Filtrar eventos por categoria",
      });

      fireEvent.click(
        within(categoryFilter).getByRole("button", { name: "CTFs" }),
      );
      expect(readAccordions()).toEqual([
        ["CTF do UnBreakable no WPOS-26", true],
        ["CTF Pink Hat — Pwning Like a Girl", false],
      ]);

      fireEvent.click(
        within(categoryFilter).getByRole("button", { name: "Palestras" }),
      );
      expect(readAccordions()).toEqual([
        [
          "O que é Cyber Threat Intelligence e como a IA está mudando a área",
          true,
        ],
        ["Como Ganhar a Vida Hackeando", false],
        ["Método de Detecção de Exfiltração por Tunelamento DNS", false],
        ["Movimentação Lateral utilizando Ligolo-ng", false],
      ]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("renders the Ligolo-ng talk page with the attack chain", () => {
    window.history.replaceState({}, "", "/eventos/ligolo-ng");
    renderApp();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Movimentação Lateral utilizando o Ligolo-ng",
      }),
    ).toBeInTheDocument();
    expect(document.title).toMatch(/^Movimentação Lateral/);
    const steps = within(
      screen.getByRole("region", { name: /do primeiro scan ao root/ }),
    ).getAllByRole("listitem");
    expect(steps).toHaveLength(6);
    expect(steps[4]).toHaveClass("is-highlight");
    expect(document.querySelector(".site-header")).toHaveClass(
      "is-talk",
      "is-ligolo",
    );
    expect(
      screen.getByRole("figure", { name: "Diagrama do pivô com o Ligolo-ng" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Outra palestra: Método de Detecção/ }),
    ).toHaveAttribute("href", "/eventos/tunelamento-dns");
  });

  it("renders the DNS tunnelling talk page with its research", () => {
    window.history.replaceState({}, "", "/eventos/tunelamento-dns");
    renderApp();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Método de Detecção de Exfiltração por Tunelamento DNS",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("10 de junho de 2026")).toHaveAttribute(
      "datetime",
      "2026-06-10",
    );
    expect(screen.getByText("21:00 às 22:00")).toBeInTheDocument();
    expect(
      screen.getByText(
        "A security model for DNS tunnel detection on cloud platform",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Menção Honrosa", { selector: "strong" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByAltText(/Captura da videochamada/),
    ).not.toBeInTheDocument();
  });

  it("links each past talk from the events page", () => {
    window.history.replaceState({}, "", "/eventos");
    renderApp();

    expect(
      screen
        .getAllByRole("link", { name: /Ver página da palestra/ })
        .map((link) => link.getAttribute("href")),
    ).toEqual(["/eventos/tunelamento-dns", "/eventos/ligolo-ng"]);
  });

  it("redirects the /pinkhat alias to the event page", () => {
    const replace = vi.fn();
    const original = window.location;
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...original, pathname: "/pinkhat", replace },
    });
    try {
      renderApp();
      expect(replace).toHaveBeenCalledWith("/eventos/ctf-pink-hat");
      expect(screen.getByRole("link", { name: "siga o link" })).toHaveAttribute(
        "href",
        "/eventos/ctf-pink-hat",
      );
    } finally {
      Object.defineProperty(window, "location", {
        configurable: true,
        value: original,
      });
    }
  });

  it("links the events page to the WPOS CTF page", () => {
    window.history.replaceState({}, "", "/eventos");
    renderApp();
    expect(
      screen
        .getAllByRole("link", { name: /Ver página do evento/ })
        .map((link) => link.getAttribute("href")),
    ).toContain("/eventos/ctf-wpos");
  });

  it("renders the WPOS CTF page with its own theme, mark and gallery", () => {
    window.history.replaceState({}, "", "/eventos/ctf-wpos");
    const { container } = renderApp();

    const main = container.querySelector("main.wpos");
    expect(main).toBeTruthy();
    expect(within(main).getByText("WPOS")).toBeInTheDocument();
    expect(within(main).getByText("Evento realizado")).toBeInTheDocument();

    // Header switches to the WPOS theme and the recoloured wolf mark.
    expect(container.querySelector(".site-header")).toHaveClass("is-wpos");
    expect(container.querySelector(".brand-mark").getAttribute("src")).toMatch(
      /wpos/i,
    );

    // Four event photos, each with a real description.
    const carousel = screen.getByRole("region", {
      name: "Fotos do CTF no WPOS-26",
    });
    const images = within(carousel).getAllByRole("img");
    expect(images).toHaveLength(4);
    images.forEach((image) => {
      expect(image.getAttribute("src")).toMatch(/\.jpe?g$/);
      expect(image.getAttribute("alt").length).toBeGreaterThan(30);
    });
  });

  it("shows every event photo in an accessible carousel", () => {
    window.history.replaceState({}, "", "/eventos/ctf-pink-hat");
    renderApp();

    const carousel = screen.getByRole("region", { name: "Fotos do evento" });
    expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
    const slides = within(carousel).getAllByRole("group", {
      name: /^\d+ de 6$/,
    });
    expect(slides).toHaveLength(6);
    const images = within(carousel).getAllByRole("img");
    expect(images).toHaveLength(6);
    // Every photo resolved to a bundled file and carries a real description.
    images.forEach((image) => {
      expect(image.getAttribute("src")).toMatch(/\.webp$/);
      expect(image.getAttribute("alt").length).toBeGreaterThan(30);
    });
    // The on-screen ranking lists participants by name; it is kept out.
    expect(
      images.some((image) => /top 10|ranking|placar/i.test(image.alt)),
    ).toBe(false);
  });

  it("navigates the carousel by buttons, dots and arrow keys", () => {
    window.history.replaceState({}, "", "/eventos/ctf-pink-hat");
    renderApp();
    const carousel = screen.getByRole("region", { name: "Fotos do evento" });
    const status = () =>
      within(carousel).getByText(/^Foto \d+ de 6:/, { selector: "p" });

    expect(status()).toHaveTextContent("Foto 1 de 6: Equipe do UnBreakable");

    fireEvent.click(
      within(carousel).getByRole("button", { name: "Próxima foto" }),
    );
    expect(status()).toHaveTextContent("Foto 2 de 6: Plateia no auditório");

    fireEvent.click(
      within(carousel).getByRole("button", { name: "Foto anterior" }),
    );
    fireEvent.click(
      within(carousel).getByRole("button", { name: "Foto anterior" }),
    );
    // Wraps around to the last photo.
    expect(status()).toHaveTextContent("Foto 6 de 6: Troféus do pódio");

    fireEvent.click(
      within(carousel).getByRole("button", { name: /^Ir para a foto 3/ }),
    );
    expect(status()).toHaveTextContent("Foto 3 de 6: Conversa no palco");
    expect(
      within(carousel).getByRole("button", { name: /^Ir para a foto 3/ }),
    ).toHaveAttribute("aria-current", "true");

    fireEvent.keyDown(
      within(carousel).getByRole("group", {
        name: /Use as setas do teclado/,
      }),
      { key: "ArrowRight" },
    );
    expect(status()).toHaveTextContent("Foto 4 de 6: Dinâmica do CTF");
  });

  it("lets people stop and resume the automatic rotation", () => {
    window.history.replaceState({}, "", "/eventos/ctf-pink-hat");
    renderApp();
    const carousel = screen.getByRole("region", { name: "Fotos do evento" });
    const toggle = within(carousel).getByRole("button", {
      name: /Pausar/,
    });
    fireEvent.click(toggle);
    expect(
      within(carousel).getByRole("button", { name: /Retomar/ }),
    ).toBeInTheDocument();
    // Announcements switch on once the rotation is no longer automatic.
    expect(
      within(carousel).getByText(/^Foto 1 de 6:/, { selector: "p" }),
    ).toHaveAttribute("aria-live", "polite");
  });

  it("renders the podium with the winners and the extra sections", () => {
    window.history.replaceState({}, "", "/eventos/ctf-pink-hat");
    renderApp();

    const podium = screen.getByRole("list", { name: "Pódio" });
    const places = within(podium).getAllByRole("listitem");
    expect(places).toHaveLength(3);
    expect(places[0]).toHaveTextContent("Primeiro lugar");
    expect(places[0]).toHaveTextContent("Tarsila Marques de Oliveira Alves");
    expect(places[1]).toHaveTextContent("Segundo lugar");
    expect(places[1]).toHaveTextContent("Maria Eduarda Vidal Macedo de Brito");
    expect(places[2]).toHaveTextContent("Terceiro lugar");
    expect(places[2]).toHaveTextContent("Nirva Neves de Macedo");
    expect(
      screen.getByRole("heading", { level: 2, name: "O evento em fotos." }),
    ).toBeInTheDocument();
    const panel = screen.getByRole("region", { name: "Realização e apoio" });
    expect(within(panel).getByRole("img")).toHaveAttribute(
      "src",
      "/eventos/realizacao_apoio.png",
    );
  });

  it("renders the team page with gestão atual and no fundação references", () => {
    window.history.replaceState({}, "", "/equipe");
    renderApp();

    expect(
      screen.getByRole("heading", { level: 2, name: "Gestão atual" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Fundação/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/fundador/i)).not.toBeInTheDocument();
    expect(screen.getByText("Enzo Teles")).toBeInTheDocument();
    expect(
      screen.getByText("Prof. Roberto Rodrigues-Filho"),
    ).toBeInTheDocument();
    expect(screen.getByText("Luisa de Souza")).toBeInTheDocument();
  });
});
