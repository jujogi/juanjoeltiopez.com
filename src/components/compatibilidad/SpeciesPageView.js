"use client";

import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Icon,
  Link,
  SimpleGrid,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import Image from "next/image";
import NextLink from "next/link";
import Breadcrumbs from "@/components/article/Breadcrumbs";
import AsesoriaBand from "@/components/AsesoriaBand";
import PostCard from "@/components/PostCard";
import { Preview } from "@/components/home/ArmoniaHomeBand";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { COMPATIBILIDAD_PATH, armoniaHref, compatibilidad, ui } from "@/lib/compatibilidadData";
import { trackArmonia } from "@/lib/gtm";
import { formatRange, getSpeciesById } from "@/lib/speciesData";
import { speciesPageCopy as t } from "@/lib/speciesPages";
import { speciesPhotos } from "@/lib/speciesPhotos";
import { formatNeeded } from "@/lib/tankUnits";
import { LEVELS } from "./levels";
import Highlighted from "./Highlighted";
import { PhotoCredit } from "./SelectedSpeciesCard";
import SpeciesShops from "./SpeciesShops";
import SpeciesThumbnail from "./SpeciesThumbnail";

const facts = s => [
  { label: ui.result.temperature, value: formatRange(s.temp, " °C") },
  { label: "pH", value: formatRange(s.ph, "", 1) },
  { label: "GH", value: formatRange(s.gh) },
  { label: ui.result.minTank, value: formatNeeded(s.minLiters, "l") },
  { label: t.size, value: `${s.sizeCm} cm` },
  { label: t.group, value: s.maxCount === 1 ? t.alone : s.minGroup },
];

// Una especie de la lista: lleva a la herramienta con la pareja ya elegida
const CompanionRow = ({ page, me, item }) => {
  const volume = item.neededLiters && formatNeeded(item.neededLiters, "l");
  return (
    <Link
      as={NextLink}
      href={item.href}
      aria-label={t.pairLabel(page, item.name, volume)}
      onClick={() => trackArmonia("probar_pareja", { especie: me.name, pareja: item.name })}
      display="flex"
      alignItems="center"
      gap={3}
      p={2}
      pr={3}
      h="100%"
      bg="dark.surface"
      border="1px"
      borderColor="dark.border"
      rounded="lg"
      _hover={{ borderColor: "accent.cyan", textDecoration: "none" }}
    >
      <SpeciesThumbnail species={getSpeciesById(item.id)} w="56px" h="42px" />
      <Box flex="1" minW={0}>
        <Flex justify="space-between" align="baseline" gap={2}>
          <Text fontWeight="600" color="white" lineHeight="1.3">
            {item.name}
          </Text>
          {volume && (
            <Text fontSize="xs" color="dark.textMuted" flexShrink={0} whiteSpace="nowrap">
              {t.needs(volume)}
            </Text>
          )}
        </Flex>
        {item.reason && (
          <Text fontSize="sm" color="dark.textSecondary" lineHeight="1.4" mt={0.5}>
            {item.reason}
          </Text>
        )}
      </Box>
    </Link>
  );
};

const countOf = families => families.reduce((sum, f) => sum + f.items.length, 0);

// Tarjeta de un veredicto: hace de pestaña. En el celular solo el ícono, el número y el
// nombre; el resumen (las familias) desde md
const LevelTab = ({ level, families }) => {
  const { icon, color } = LEVELS[level];
  const byCount = [...families].sort((a, b) => b.items.length - a.items.length);
  return (
    <Tab
      flex="1 1 0"
      minW={0}
      display="block"
      textAlign="left"
      p={{ base: 3, md: 5 }}
      bg="dark.surface"
      border="2px"
      borderColor="dark.border"
      rounded="xl"
      color="dark.textSecondary"
      _selected={{ borderColor: color, bg: "dark.surfaceRaised", color: "white" }}
      _disabled={{ opacity: 0.5, cursor: "default" }}
      isDisabled={families.length === 0}
    >
      <Icon as={icon} aria-hidden="true" color={color} boxSize={{ base: 5, md: 6 }} />
      <Text
        fontSize={{ base: "2xl", md: "3xl" }}
        fontWeight="700"
        color="white"
        lineHeight="1.1"
        mt={2}
      >
        {countOf(families)}
      </Text>
      <Text fontWeight="700" fontSize={{ base: "sm", md: "md" }} lineHeight="1.3">
        <Box as="span" display={{ base: "inline", md: "none" }}>
          {t.levelsShort[level]}
        </Box>
        <Box as="span" display={{ base: "none", md: "inline" }}>
          {t.levels[level]}
        </Box>
      </Text>
      <Text display={{ base: "none", md: "block" }} fontSize="sm" color="dark.textMuted" mt={2}>
        {t.summary(byCount.map(f => f.group))}
      </Text>
    </Tab>
  );
};

// Las especies de un veredicto, por familia
const LevelPanel = ({ families, page, me }) => (
  <Stack spacing={8}>
    {families.map(family => (
      <Box as="section" key={family.group} aria-label={family.group}>
        <Eyebrow mb={3}>
          {family.group} · {t.species(family.items.length)}
        </Eyebrow>
        <SimpleGrid as="ul" columns={{ base: 1, md: 2 }} spacing={2} listStyleType="none">
          {family.items.map(item => (
            <Box as="li" key={item.id}>
              <CompanionRow page={page} me={me} item={item} />
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    ))}
  </Stack>
);

const LEVEL_KEYS = ["ok", "caution", "bad"];

// Página de una especie (/armonia-acuatica/<id>): lo que necesita y con quién se lleva.
// companions viene calculado del servidor (getCompanions en speciesPages.js). Solo en español.
export default function SpeciesPageView({ page, companions, example, others, posts }) {
  const me = getSpeciesById(page.id);
  const photo = speciesPhotos[me.id];
  const trackCta = origen => trackArmonia("probar_especie", { especie: me.name, origen });

  return (
    <Container maxW="container.xl" pt={{ base: 6, md: 10 }}>
      <Breadcrumbs
        items={[
          { label: ui.home, href: "/" },
          { label: compatibilidad.name, href: COMPATIBILIDAD_PATH },
          { label: me.name },
        ]}
      />

      <SimpleGrid
        as="header"
        columns={{ base: 1, md: 2 }}
        templateColumns={{ base: "minmax(0, 1fr)", md: "minmax(0, 1.2fr) minmax(0, 1fr)" }}
        spacing={{ base: 8, md: 12 }}
        alignItems="center"
        mt={{ base: 6, md: 8 }}
      >
        <Box>
          <Eyebrow>{compatibilidad.name}</Eyebrow>
          <Heading
            as="h1"
            fontSize={{ base: "3xl", md: "5xl" }}
            lineHeight="1.08"
            color="white"
            mt={3}
            mb={3}
          >
            {t.heading(page)}
          </Heading>
          <Text color="dark.textMuted" fontStyle="italic" mb={5}>
            {me.scientific}
          </Text>
          <Text fontSize={{ base: "md", md: "lg" }} color="dark.textSecondary" lineHeight="1.7">
            {me.intro}
          </Text>
          <Text
            fontSize={{ base: "md", md: "lg" }}
            color="dark.textSecondary"
            lineHeight="1.7"
            mt={4}
          >
            {t.lead(page)}
          </Text>
          <Button
            as={NextLink}
            href={armoniaHref([me.id], { toSearch: true })}
            rightIcon={<ArrowForwardIcon />}
            onClick={() => trackCta("arriba")}
            whiteSpace="normal"
            h="auto"
            py={3}
            mt={6}
          >
            {t.cta(page)}
          </Button>
        </Box>
        {photo && (
          <Box>
            <Box position="relative" aspectRatio={4 / 3} rounded="xl" overflow="hidden">
              <Image
                src={photo.src}
                alt={me.name}
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <PhotoCredit photo={photo} copy={ui.card} />
          </Box>
        )}
      </SimpleGrid>

      <Box
        mt={{ base: 14, md: 20 }}
        display="grid"
        gridTemplateColumns="minmax(0, 1fr)"
        gap={{ base: 14, md: 20 }}
      >
        <Box as="section" aria-labelledby="lo-que-necesita">
          <Heading
            as="h2"
            id="lo-que-necesita"
            fontSize={{ base: "2xl", md: "3xl" }}
            color="white"
            mb={6}
          >
            {t.needsTitle(page)}
          </Heading>
          <SimpleGrid
            as="dl"
            columns={{ base: 2, md: 6 }}
            spacing={4}
            bg="dark.surface"
            border="1px"
            borderColor="dark.border"
            rounded="xl"
            p={{ base: 4, md: 6 }}
          >
            {facts(me).map(fact => (
              <Box key={fact.label}>
                <Text
                  as="dt"
                  fontSize="xs"
                  color="dark.textMuted"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  {fact.label}
                </Text>
                <Text as="dd" fontSize="lg" fontWeight="700" color="white">
                  {fact.value}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>

        <Box as="section" aria-labelledby="compatibles">
          <Heading
            as="h2"
            id="compatibles"
            fontSize={{ base: "2xl", md: "3xl" }}
            color="white"
            mb={3}
          >
            {t.companionsTitle(page)}
          </Heading>
          {/* El temperamento de la especie, en la voz de JuanJo, antes de la lista */}
          <Text color="dark.textSecondary" lineHeight="1.7" maxW="760px" mb={4}>
            <Highlighted text={page.text} />
          </Text>
          <Text color="dark.textSecondary" lineHeight="1.7" maxW="760px" mb={8}>
            <Highlighted text={t.companionsIntro(page, others)} />
          </Text>
          {/* Todas las pestañas quedan en el HTML (ocultas), así Google lee las 86 especies */}
          <Tabs
            variant="unstyled"
            defaultIndex={LEVEL_KEYS.findIndex(level => companions[level].length > 0)}
          >
            <TabList gap={{ base: 2, md: 4 }}>
              {LEVEL_KEYS.map(level => (
                <LevelTab key={level} level={level} families={companions[level]} />
              ))}
            </TabList>
            <TabPanels mt={{ base: 6, md: 8 }}>
              {LEVEL_KEYS.map(level => (
                <TabPanel key={level} p={0}>
                  <LevelPanel families={companions[level]} page={page} me={me} />
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>
          <Text color="dark.textMuted" fontSize="sm" lineHeight="1.6" maxW="760px" mt={8}>
            {ui.howItWorks.disclaimer}
          </Text>
        </Box>

        <Box
          as="section"
          aria-labelledby="probar"
          rounded="2xl"
          border="1px"
          borderColor="dark.border"
          bgGradient="linear(to-br, dark.surfaceRaised, dark.bgAlt)"
          p={{ base: 6, md: 12 }}
        >
          <Grid
            templateColumns={{ base: "minmax(0, 1fr)", lg: "1.2fr 1fr" }}
            gap={{ base: 8, lg: 12 }}
            alignItems="center"
          >
            <Box>
              <Eyebrow mb={3}>{compatibilidad.name}</Eyebrow>
              <Heading
                as="h2"
                id="probar"
                fontSize={{ base: "2xl", md: "4xl" }}
                color="white"
                lineHeight="1.15"
                mb={4}
              >
                {t.ctaTitle}
              </Heading>
              <Text color="dark.textSecondary" fontSize={{ base: "md", md: "lg" }} mb={6}>
                {t.ctaText}
              </Text>
              <Button
                as={NextLink}
                href={armoniaHref([me.id], { toSearch: true })}
                size="lg"
                rightIcon={<ArrowForwardIcon />}
                onClick={() => trackCta("abajo")}
                whiteSpace="normal"
                h="auto"
                py={3.5}
              >
                {t.cta(page)}
              </Button>
            </Box>
            {/* Un resultado real de la herramienta con una compañera que le sirve */}
            {example && <Preview {...example} />}
          </Grid>
        </Box>

        {posts.length > 0 && (
          <Box as="section" aria-labelledby="para-leer">
            <Heading
              as="h2"
              id="para-leer"
              fontSize={{ base: "2xl", md: "3xl" }}
              color="white"
              mb={6}
            >
              {t.postsTitle(page)}
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
              {posts.map(post => (
                <PostCard key={post.slug} post={post} />
              ))}
            </SimpleGrid>
          </Box>
        )}

        {/* Al final: las tiendas aliadas y la invitación para que otras tiendas escriban */}
        <SpeciesShops page={page} species={me} />

        <AsesoriaBand trackingId="armonia_especie_asesoria_band" />
      </Box>
    </Container>
  );
}
