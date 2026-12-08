import { pages } from "./pages.generated";

// One redesigned page: its header, content, footer and tab bar exactly as approved in the
// preview. The markup is the site's own static content, generated at build time.
export function SitePage({ name }: { name: keyof typeof pages }) {
  return <div className="site-root" dangerouslySetInnerHTML={{ __html: pages[name].html }} />;
}
