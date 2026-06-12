import Head from "next/head";
import { PAGE_DEFS, loadPageData } from "../lib/site-pages";

export default function StaticPage({ page }) {
  return (
    <>
      <Head>
        <title>{page.title}</title>
        {page.description ? <meta name="description" content={page.description} /> : null}
        {page.robots ? <meta name="robots" content={page.robots} /> : null}
        <link rel="canonical" href={page.canonical} />
        {page.ogTitle ? <meta property="og:title" content={page.ogTitle} /> : null}
        {page.ogDescription ? (
          <meta property="og:description" content={page.ogDescription} />
        ) : null}
        <meta property="og:url" content={page.canonical} />
        {page.ogType ? <meta property="og:type" content={page.ogType} /> : null}
        {page.ogImage ? <meta property="og:image" content={page.ogImage} /> : null}
        {page.twitterCard ? <meta name="twitter:card" content={page.twitterCard} /> : null}
        {page.jsonLd.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: schema }}
          />
        ))}
      </Head>
      <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: PAGE_DEFS.filter((page) => page.slug && page.slug !== "404").map((page) => ({
      params: { slug: page.slug }
    })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  return {
    props: {
      page: loadPageData(params.slug)
    }
  };
}
