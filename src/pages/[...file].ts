import { srcDir } from 'astro:config/server';
import type { GetStaticPaths, InferGetStaticPropsType, APIRoute } from 'astro';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

// Keep published URLs stable while grouping source files by purpose.
export const getStaticPaths = (() => {
  const files = [
    ['favicon-lightning-large-32.png', 'images/favicon.webp', 'image/png'],
    ['social.png', 'images/social.webp', 'image/png'],
    ['fonts/nunito-license.txt', 'fonts/nunito-license.txt', 'text/plain; charset=utf-8'],
    ['robots.txt', null, 'text/plain; charset=utf-8'],
  ] as const;
  return files.map(([file, source, type]) => ({ params: { file }, props: { source, type } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props, site }) => {
  if (props.source === null) {
    const sitemap = new URL('sitemap-index.xml', site);
    return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
      headers: { 'Content-Type': props.type },
    });
  }
  const bytes = await readFile(new URL(`assets/${props.source}`, srcDir));
  const body = props.type === 'image/png' ? await sharp(bytes).png().toBuffer() : bytes;
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': props.type } });
};
