// Páginas por especie de Armonía Acuática (/armonia-acuatica/<id>): "¿Con qué peces puede vivir…?".
// Solo tienen página las especies que más se consultan en la herramienta (Analytics). Para
// agregar una, suma su entrada a `speciesPages` con el mismo id de speciesData.js.
// El veredicto de cada pareja sale de checkCompatibility, así la página nunca contradice a la
// herramienta. Estas páginas son solo en español: no tienen versión en inglés.

import { checkCompatibility } from "./compatibility";
import { COMPATIBILIDAD_PATH, armoniaHref } from "./compatibilidadData";
import { getSpeciesById, species } from "./speciesData";

// withName: el nombre con su artículo, para las frases ("el Betta macho", "las Neocaridinas")
// plural: true si withName es plural, para conjugar ("puede" / "pueden")
// text: lo que se ve en la práctica con otros peces. **negrilla** y ==verde== destacan palabras
// clave (Highlighted.js). PENDIENTE DE REVISIÓN por JuanJo
// posts: artículos del blog sobre la especie y sus compañeros (slugs de blogData.js)
export const speciesPages = [
  {
    id: "betta",
    withName: "el Betta macho",
    text: "Cada Betta tiene ==su propio temperamento==: algunos ni miran a sus compañeros y otros persiguen todo lo que se mueve. Por eso casi todos los peces tranquilos salen **con cuidado**: se pueden juntar, pero obsérvalo los primeros días y ten un ==plan B== por si las cosas no salen como queremos. Lo que sí es un no: **otro Betta, los guramis, peces de colas largas y los que muerden aletas**.",
    posts: ["cuidado-pez-betta", "betta-y-gambitas-pueden-convivir"],
  },
  {
    id: "neocaridina",
    withName: "las Neocaridinas",
    plural: true,
    text: "Lo ideal es tenerlas ==solas en un gambario==: es la única forma de verlas en su estado natural, sin estrés. En un acuario comunitario, casi todos los peces pequeños y pacíficos salen **con cuidado**: no se meten con las adultas, pero ==se pueden comer las crías==. Dales mucho musgo y plantas para que se escondan. Lo que sí es un no: **los cíclidos, casi todos los guramis y cualquier pez al que le quepa una gamba en la boca**.",
    posts: [
      "gambitas-acuario-cuidados",
      "betta-y-gambitas-pueden-convivir",
      "planarias-gambario-como-eliminarlas",
    ],
  },
  {
    id: "tetra-neon",
    withName: "el Tetra neón",
    text: "Es de los peces más fáciles de juntar: ==se lleva bien con casi todos== los peces pequeños y pacíficos, y entre más neones tengas, más tranquilos viven. Con un Betta macho va **con cuidado**, porque sus colores y cola larga le pueden llamar la atención, y con gambitas ten en cuenta que ==se puede comer las crías==. Lo que sí es un no: **los peces grandes que se lo pueden comer, como el Escalar, el Oscar o la Arawana**.",
    posts: [
      "plantas-naturales-acuario",
      "paisajismo-acuatico-guia",
      "mantenimiento-acuario-rutina",
    ],
  },
  {
    id: "guppy",
    withName: "el Guppy",
    text: "Se lleva bien con ==casi todos los peces tranquilos== y comparte agua con platys, mollys y espadas. Lo que lo complica son sus colas largas: **nada de Betta macho ni de peces que muerden aletas**, como el Barbo sumatrano o el Tetra serpae. Ojo también con los peces de agua blanda: varios tetras y rasboras ==no comparten parámetros== con él.",
    posts: [
      "plantas-naturales-acuario",
      "cambios-de-agua-o-solo-rellenar",
      "mantenimiento-acuario-rutina",
    ],
  },
  {
    id: "betta-hembra",
    withName: "la Betta hembra",
    text: "Es mucho más fácil de juntar que el macho: ==se lleva bien con casi todos== los peces pacíficos. Con guramis va **con cuidado**, porque los laberíntidos pueden pelear entre ellos. Lo que sí es un no: **el Betta macho, salvo para reproducirlos, y los peces grandes que se la pueden comer**.",
    posts: ["cuidado-pez-betta", "betta-y-gambitas-pueden-convivir", "plantas-naturales-acuario"],
  },
  {
    id: "corydoras",
    withName: "los Corydoras",
    plural: true,
    text: "Son de los compañeros más fáciles: ==se llevan bien con casi todo== el acuario comunitario. Tenlos en grupo y sobre arena. Con gambitas van **con cuidado**, porque se pueden comer las crías. Lo que sí es un no: **los peces grandes que se los pueden comer, como el Oscar o la Arawana, y los de agua fría, como el Goldfish**.",
    posts: [
      "plantas-naturales-acuario",
      "mantenimiento-acuario-rutina",
      "cambios-de-agua-o-solo-rellenar",
    ],
  },
  {
    id: "escalar",
    withName: "el Escalar",
    text: "Es tranquilo mientras ==los demás no le quepan en la boca==: de adulto se come los neones, los guppys, las rasboras y las gambitas. Con peces medianos, como Corydoras, Apistogrammas o guramis, se lleva bien, y prefiere el ==agua un poco ácida==. Lo que sí es un no: **los peces que muerden aletas, el Betta macho y el Oscar**.",
    posts: [
      "paisajismo-acuatico-guia",
      "plantas-naturales-acuario",
      "mantenimiento-acuario-rutina",
    ],
  },
  {
    id: "goldfish",
    withName: "el Goldfish",
    text: "Es de agua fría, así que ==no comparte temperatura== con casi ningún pez tropical. Lo ideal es tenerlo **solo con otros Goldfish**, en un acuario grande y con buen filtro. Si quieres compañía, los caracoles grandes, como los Neritina o el Caracol manzano, pueden ser una ==buena opción==.",
    posts: [
      "mantenimiento-filtro-algas",
      "mantenimiento-acuario-rutina",
      "cambios-de-agua-o-solo-rellenar",
    ],
  },
  {
    id: "amano",
    withName: "la Gamba Amano",
    text: "Por su tamaño, ==se lleva bien con casi todos== los peces pequeños y pacíficos, y como no se reproduce en agua dulce, no tienes crías que cuidar. Con un Betta macho va **con cuidado**: depende del temperamento de tu Betta. Lo que sí es un no: **los cíclidos, casi todos los guramis y cualquier pez al que le quepa en la boca**.",
    posts: ["gambitas-acuario-cuidados", "mantenimiento-filtro-algas", "plantas-naturales-acuario"],
  },
  {
    id: "otocinclus",
    withName: "los Otocinclus",
    plural: true,
    text: "Son de los peces más pacíficos que hay: ==se llevan bien con casi todos==, incluso con gambitas. Con un Betta macho van **con cuidado**, según el temperamento de tu Betta. Lo que sí es un no: **los peces grandes que se los pueden comer y los de agua fría, como el Goldfish**.",
    posts: [
      "mantenimiento-filtro-algas",
      "plantas-naturales-acuario",
      "mantenimiento-acuario-rutina",
    ],
  },
  {
    id: "tetra-cardenal",
    withName: "el Tetra cardenal",
    text: "Se lleva bien con ==casi todos los peces tranquilos== de agua blanda y caliente, como el Disco, el Ramirezi o los Apistogrammas. Por el agua, **no comparte parámetros** con guppys, platys y mollys. Lo que sí es un no: **los peces grandes que se lo pueden comer, como el Escalar**.",
    posts: [
      "osmosis-inversa-vs-agua-de-la-llave",
      "plantas-naturales-acuario",
      "paisajismo-acuatico-guia",
    ],
  },
  {
    id: "ramirezi",
    withName: "el Ramirezi",
    text: "Es un cíclido tranquilo, pero ==pide agua caliente y blanda==, así que muchas parejas salen **con cuidado** por la temperatura o el pH. Con otros cíclidos de fondo, como los Apistogrammas, ==compite por el territorio==. Lo que sí es un no: **las gambitas, porque se las come, y los peces grandes que se lo pueden comer**.",
    posts: [
      "osmosis-inversa-vs-agua-de-la-llave",
      "cambios-de-agua-o-solo-rellenar",
      "mantenimiento-acuario-rutina",
    ],
  },
];

// Conjuga según la especie: verb(page, "puede", "pueden")
const verb = (page, singular, plural) => (page.plural ? plural : singular);

export const speciesPagePath = id => `${COMPATIBILIDAD_PATH}/${id}`;

export const getSpeciesPage = id => speciesPages.find(page => page.id === id);

// Las demás especies, por veredicto y, dentro de cada uno, por familia (el `group` de
// speciesData.js, en el mismo orden): { ok: [{ group, items }], caution: […], bad: […] }.
// item: { id, name, reason, neededLiters, href }. Cada especie va en su grupo mínimo, y el
// veredicto se calcula sin litros: habla del agua y el temperamento, no del tamaño del acuario.
// reason es el aviso que decide el veredicto (null si es "sí"); neededLiters, lo que piden
// juntas (null si una es de estanque).
export function getCompanions(id) {
  const me = getSpeciesById(id);
  const levels = { ok: [], caution: [], bad: [] };

  for (const other of species) {
    if (other.id === id) continue;
    const result = checkCompatibility(
      [
        { id, qty: me.minGroup },
        { id: other.id, qty: other.minGroup },
      ],
      null
    );
    const families = levels[result.level];
    let family = families.find(f => f.group === other.group);
    if (!family) {
      family = { group: other.group, items: [] };
      families.push(family);
    }
    family.items.push({
      id: other.id,
      name: other.name,
      // Los avisos vienen de peor a mejor: el primero es el que decide el veredicto
      reason: result.level === "ok" ? null : result.checks[0].title,
      // Con un pez de estanque no hay acuario que recomendar
      neededLiters: me.pondFish || other.pondFish ? null : result.neededLiters,
      href: armoniaHref([id, other.id]),
    });
  }

  return levels;
}

// Ejemplo para la vista previa de la herramienta: la especie con la primera compañera que sí
// le sirve (o, si no hay, la primera con cuidado), cada una en su grupo mínimo, en el acuario
// que piden juntas. companions: lo que devuelve getCompanions
export function getExample(id, companions) {
  const item = (companions.ok[0] || companions.caution[0])?.items[0];
  if (!item?.neededLiters) return null;
  return {
    liters: item.neededLiters,
    selection: [id, item.id].map(sid => ({ id: sid, qty: getSpeciesById(sid).minGroup })),
  };
}

// Textos de la página. PENDIENTES DE REVISIÓN por JuanJo
export const speciesPageCopy = {
  // <title> (el sitio le suma "| JuanJo El Tío Pez") y H1
  title: page => `Peces compatibles con ${page.withName}`,
  heading: page => `¿Con qué peces ${verb(page, "puede", "pueden")} vivir ${page.withName}?`,
  description: (page, total) =>
    `¿Con qué peces ${verb(page, "puede", "pueden")} vivir ${page.withName}? Revisamos ${total} peces, gambitas y caracoles: con cuáles sí, con cuáles con cuidado y con cuáles no, y por qué.`,
  needsTitle: page => `Lo que ${verb(page, "necesita", "necesitan")}`,
  size: "Tamaño adulto",
  group: "Grupo mínimo",
  alone: "Solo uno",
  // Segundo párrafo de la cabecera: lo que viene en la página
  lead: page =>
    `A continuación te mostramos en detalle lo que ${verb(page, "necesita", "necesitan")} ${page.withName} y cómo se ${verb(page, "comporta", "comportan")} con las demás especies que podrías tener en tu acuario.`,
  companionsTitle: page => `Con quién se ${verb(page, "lleva", "llevan")} y con quién no`,
  companionsIntro: (page, total) =>
    `Comparamos ${page.withName} con las ==otras ${total} especies== de Armonía Acuática, cada una en su grupo mínimo. **Elige un veredicto** y **toca cualquier especie** para revisar la pareja con los litros de tu acuario.`,
  // Las tarjetas que hacen de pestañas: label, y en las grandes, un resumen con las familias
  levels: {
    ok: "Sí",
    caution: "Con cuidado",
    bad: "No te lo recomendamos",
  },
  // En el celular, donde las tres tarjetas van en una fila de 90 px cada una
  levelsShort: { ok: "Sí", caution: "Con cuidado", bad: "No" },
  // groups: las familias de ese veredicto, de la que más especies tiene a la que menos
  summary: groups =>
    groups.length > 3
      ? `${groups.slice(0, 3).join(", ")} y ${groups.length - 3} ${groups.length - 3 === 1 ? "familia" : "familias"} más`
      : groups.join(", ").replace(/, ([^,]*)$/, " y $1"),
  species: n => (n === 1 ? "1 especie" : `${n} especies`),
  // Lo que piden las dos juntas, junto al nombre de cada especie
  needs: volume => `desde ${volume}`,
  pairLabel: (page, name, volume) =>
    `Revisar ${page.withName} con ${name} en Armonía Acuática${volume ? `: piden desde ${volume}` : ""}`,
  cta: page => `Arma tu acuario con ${page.withName}`,
  ctaTitle: "¿Ya sabes de cuántos litros es tu acuario?",
  ctaText:
    "En Armonía Acuática eliges las especies y las cantidades, nos cuentas los litros y te decimos si pueden vivir juntas.",
  postsTitle: page => `Conoce más sobre ${page.withName}`,
  // "¿Dónde comprar…?" al final de la página (SpeciesShops.js). El resto del copy de las tiendas
  // está en speciesShops.js, compartido con la ficha
  // "Las especies más consultadas" en /armonia-acuatica (PopularSpecies.js)
  popularEyebrow: "Por especie",
  popularTitle: "Las especies más consultadas",
  popularText:
    "Mira de una vez con qué peces se lleva cada una, con cuáles va con cuidado y con cuáles no.",
  // Enlace en la ficha de la herramienta (solo en español)
  fichaLink: page => `¿Con qué peces ${verb(page, "puede", "pueden")} vivir ${page.withName}?`,
  shopsTitle: page => `¿Dónde comprar ${page.withName}?`,
  shopsIntro: page => `Estas son las tiendas aliadas donde puedes conseguir ${page.withName}.`,
  shopsEmpty: page => `Todavía no tenemos tiendas aliadas que vendan ${page.withName}.`,
  shopCta: "Ver en la tienda",
  shopsInviteText: "Escríbeme por WhatsApp y te cuento cómo aparecer en esta página.",
};
