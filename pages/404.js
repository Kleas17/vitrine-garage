import Head from "next/head";
import { loadPageData } from "../lib/site-pages";

export default function Custom404({ page }) {
  return (
    <>
      <Head>
        <title>{page.title}</title>
        {page.robots ? <meta name="robots" content={page.robots} /> : null}
      </Head>
      <div dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      page: loadPageData("404")
    }
  };
}
