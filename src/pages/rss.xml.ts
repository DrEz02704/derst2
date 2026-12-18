import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { numeroFmt } from '../utils';

export async function GET(context: APIContext) {
  const expedientes = (await getCollection('expedientes')).sort(
    (a, b) => b.data.numero - a.data.numero,
  );
  return rss({
    title: SITE.nome,
    description: SITE.descricao,
    site: context.site!,
    items: expedientes.map((e) => ({
      title: `Expediente ${numeroFmt(e.data.numero)} — ${e.data.titulo}`,
      description: e.data.resumo,
      link: `/expedientes/${e.id}/`,
      pubDate: e.data.data,
      author: e.data.autor,
      categories: e.data.tags,
    })),
    customData: '<language>pt-br</language>',
  });
}
