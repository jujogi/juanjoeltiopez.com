import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import SpeciesPageView from "@/components/compatibilidad/SpeciesPageView";
import { getPostBySlug } from "@/lib/blogData";
import { COMPATIBILIDAD_PATH, compatibilidad } from "@/lib/compatibilidadData";
import { SITE_URL } from "@/lib/siteConfig";
import { getSpeciesById, species } from "@/lib/speciesData";
import { speciesPhotos } from "@/lib/speciesPhotos";
import {
  getCompanions,
  getExample,
  getSpeciesPage,
  speciesPageCopy,
  speciesPagePath,
  speciesPages,
} from "@/lib/speciesPages";

// Solo existen las especies de speciesPages: cualquier otro id da 404
export const dynamicParams = false;

export function generateStaticParams() {
  return speciesPages.map(page => ({ especie: page.id }));
}

const OTHERS = species.length - 1;

export async function generateMetadata({ params }) {
  const { especie } = await params;
  const page = getSpeciesPage(especie);
  if (!page) return {};
  const title = speciesPageCopy.title(page);
  const description = speciesPageCopy.description(page, OTHERS);
  const image = speciesPhotos[page.id]?.src || `${COMPATIBILIDAD_PATH}/opengraph-image.jpg`;

  return {
    title,
    description,
    alternates: { canonical: speciesPagePath(page.id) },
    // Al definir openGraph aquí, la imagen de la carpeta (opengraph-image.jpg) ya no se hereda:
    // va la foto de la especie, o la de Armonía Acuática si no tiene
    openGraph: {
      title: `${title} | JuanJo El Tío Pez`,
      description,
      url: speciesPagePath(page.id),
      siteName: "JuanJo El Tío Pez",
      locale: "es_CO",
      type: "website",
      images: [{ url: image, alt: getSpeciesById(page.id).name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | JuanJo El Tío Pez`,
      description,
      images: [image],
    },
  };
}

// Componente de servidor: las listas se calculan aquí y llegan completas en el HTML inicial
export default async function SpeciesPage({ params }) {
  const { especie } = await params;
  const page = getSpeciesPage(especie);
  if (!page) notFound();

  const url = `${SITE_URL}${speciesPagePath(page.id)}`;
  const companions = getCompanions(page.id);
  // Solo lo que usa PostCard
  const posts = page.posts
    .map(getPostBySlug)
    .filter(Boolean)
    .map(({ slug, title, excerpt, image, category, categoryColor, level, readTime }) => ({
      slug,
      title,
      excerpt,
      image,
      category,
      categoryColor,
      level,
      readTime,
    }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: compatibilidad.name,
        item: `${SITE_URL}${COMPATIBILIDAD_PATH}`,
      },
      { "@type": "ListItem", position: 3, name: getSpeciesById(page.id).name, item: url },
    ],
  };

  return (
    <>
      <SpeciesPageView
        page={page}
        companions={companions}
        example={getExample(page.id, companions)}
        others={OTHERS}
        posts={posts}
      />
      <JsonLd data={schema} />
    </>
  );
}
