import Head from "next/head";
import { loadPageData } from "../lib/site-pages";

function StaticPage({ page }) {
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

export async function getStaticProps() {
  return {
    props: {
      page: loadPageData("")
    }
  };
}

export default StaticPage;
