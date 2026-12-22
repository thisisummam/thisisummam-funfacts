import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

const funfactsRewrite = {
  input: ({ url }: { url: URL }) => {
    if (url.pathname === "/funfacts") url.pathname = "/";
    else if (url.pathname.startsWith("/funfacts/")) {
      url.pathname = url.pathname.slice("/funfacts".length) || "/";
    }
    return url;
  },
  output: ({ url }: { url: URL }) => {
    if (url.pathname === "/funfacts" || url.pathname.startsWith("/funfacts/")) return url;
    url.pathname = `/funfacts${url.pathname.startsWith("/") ? "" : "/"}${url.pathname}`;
    return url;
  },
};

export function getRouter() {
  return createRouter({
    routeTree,
    trailingSlash: "preserve",
    rewrite: previewPathRewrite() ?? funfactsRewrite,
    defaultErrorComponent: AppErrorComponent,
  });
}
