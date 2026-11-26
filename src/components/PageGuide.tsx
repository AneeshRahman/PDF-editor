import { useMemo, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { renderGuideHtml } from "../lib/prerender";

/**
 * The "how to", questions and links to other tools under a page. Rendered from the same
 * HTML the build pre-renders for search engines, so both always say the same thing.
 */
export const PageGuide = ({ path, wide, steps, tools }: { path: string; wide?: boolean; steps?: boolean; tools?: boolean }) => {
  const navigate = useNavigate();
  const html = useMemo(() => renderGuideHtml(path, { wide, steps, tools }), [path, wide, steps, tools]);

  // The links are plain <a> tags; open other pages inside the app instead of reloading it.
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!href?.startsWith("/") || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
    window.scrollTo(0, 0);
  };

  if (!html) return null;
  return <div onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
};
