import Head from "next/head";
import { useRouter } from "next/router";

interface SeoProps {
  title?: string; // optional, so it can default
}

export default function Seo({ title }: SeoProps) {
  const router = useRouter();

  // Turn the current route into a human-readable string
  const routeTitle =
    router.pathname === "/"
      ? ""
      : router.pathname
          .replace(/\//g, " ")     // remove slashes
          .replace(/-/g, " ")      // replace hyphens
          .replace(/\b\w/g, (char) => char.toUpperCase()) // capitalize
          .trim();

  // Final page title
  const pageTitle = title ? `${title}  Omololu Babafemi` : `${routeTitle} Omololu Babafemi`;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={`${routeTitle} Portfolio for Omololu Babafemi `} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={`${routeTitle} Portfolio for Omololu Babafemi`} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`https://lolubabafemi.vercel.app/${router.asPath}`} />
    </Head>
  );
}
