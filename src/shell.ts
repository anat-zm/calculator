import transcriptMarkdown from "../TRANSCRIPT.md?raw";
import { mountCalculator } from "./app.ts";
import { pathToRoute, titleForRoute, type Route } from "./router.ts";
import { renderTranscript } from "./transcriptView.ts";
import { aboutMarkup, calculatorMarkup } from "./views.ts";

function renderFrame(route: Route): string {
  const back =
    route === "/"
      ? `<p class="brand">Calculator</p>`
      : `<a class="back" href="/" data-link aria-label="Back to calculator">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5.5 9 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>`;

  return `
    <header class="topbar">
      <div class="topbar-start">${back}</div>
      <nav class="topbar-nav" aria-label="Primary">
        <a href="/transcript" data-link class="${route === "/transcript" ? "is-active" : ""}">Transcript</a>
        <a href="/about" data-link class="${route === "/about" ? "is-active" : ""}">About</a>
      </nav>
    </header>
    <main id="view" class="view"></main>
  `;
}

function viewFor(route: Route): string {
  if (route === "/about") {
    return aboutMarkup;
  }
  if (route === "/transcript") {
    return renderTranscript(transcriptMarkdown);
  }
  return calculatorMarkup;
}

export function mountApp(root: HTMLElement, location: Pick<Location, "pathname"> = window.location): () => void {
  let unmountView: (() => void) | undefined;
  let route = pathToRoute(location.pathname);

  function paint(next: Route): void {
    unmountView?.();
    unmountView = undefined;
    route = next;
    document.title = titleForRoute(route);
    root.innerHTML = renderFrame(route);
    const view = root.querySelector("#view");
    if (!(view instanceof HTMLElement)) {
      throw new Error("App view is missing.");
    }
    view.innerHTML = viewFor(route);
    if (route === "/") {
      unmountView = mountCalculator(view);
    }
  }

  function go(nextPath: string, mode: "push" | "replace" = "push"): void {
    const next = pathToRoute(nextPath);
    if (mode === "push") {
      history.pushState({}, "", next);
    } else {
      history.replaceState({}, "", next);
    }
    paint(next);
  }

  function onClick(event: Event): void {
    if (!(event.target instanceof Element)) {
      return;
    }
    const link = event.target.closest("a[data-link]");
    if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented) {
      return;
    }
    if (link.origin !== window.location.origin) {
      return;
    }
    event.preventDefault();
    go(link.pathname);
  }

  function onPopState(): void {
    paint(pathToRoute(window.location.pathname));
  }

  if (location.pathname !== route && location === window.location) {
    history.replaceState({}, "", route);
  }

  paint(route);
  root.addEventListener("click", onClick);
  window.addEventListener("popstate", onPopState);

  return () => {
    unmountView?.();
    root.removeEventListener("click", onClick);
    window.removeEventListener("popstate", onPopState);
  };
}
