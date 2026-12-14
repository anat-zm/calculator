export const routes = ["/", "/about", "/transcript"] as const;

export type Route = (typeof routes)[number];

export function pathToRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/about" || path === "/about.html") {
    return "/about";
  }
  if (path === "/transcript" || path === "/transcript.html") {
    return "/transcript";
  }
  return "/";
}

export function titleForRoute(route: Route): string {
  if (route === "/about") {
    return "About — Calculator";
  }
  if (route === "/transcript") {
    return "Transcript — Calculator";
  }
  return "Calculator";
}
