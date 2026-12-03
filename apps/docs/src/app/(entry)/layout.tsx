import type { ReactNode } from "react";
import { assetPath } from "../../components/site-path.ts";

// The static host cannot redirect by cookie. Choose the language while parsing the HTML.
const redirect = `
  const chinese = document.cookie.split(";").some(value => value.trim() === "NEXT_LOCALE=zh-cn");
  location.replace((chinese ? ${JSON.stringify(assetPath("/zh-cn/"))} : ${JSON.stringify(assetPath("/en/"))}) + location.search + location.hash);
`;

export default function EntryLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head><script dangerouslySetInnerHTML={{ __html: redirect }} /></head><body>{children}</body></html>;
}
