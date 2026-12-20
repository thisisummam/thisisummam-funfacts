import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import raw from "../../public/thisisummam/index.html?raw";
import "../../public/thisisummam/style.css";

declare module "*.html?raw" {
  const src: string;
  export default src;
}

function bodyMarkup(html: string) {
  const match = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  return (match?.[1] ?? "").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

const markup = bodyMarkup(raw);

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  useEffect(() => {
    const host = window as Window & { __ummamBoot?: boolean };
    if (host.__ummamBoot) return;
    host.__ummamBoot = true;
    const script = document.createElement("script");
    script.src = new URL("thisisummam/script.js", document.baseURI).href;
    script.async = false;
    document.body.appendChild(script);
  }, []);

  return <div className="ummam-root" dangerouslySetInnerHTML={{ __html: markup }} />;
}
