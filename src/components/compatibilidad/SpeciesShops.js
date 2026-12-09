"use client";

import { Box, Button, Flex, Heading, Icon, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";
import { FaMapMarkerAlt, FaStore, FaWhatsapp } from "react-icons/fa";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { trackArmonia } from "@/lib/gtm";
import { speciesPageCopy as t } from "@/lib/speciesPages";
import { getShopContactLink, getShopsFor, whereToBuy } from "@/lib/speciesShops";

const countryName = code => new Intl.DisplayNames(["es"], { type: "region" }).of(code);

// Una tienda aliada: logo, nombre, ciudad y el enlace a la especie en su tienda
const ShopCard = ({ shop, speciesName }) => (
  <Link
    href={shop.url}
    target="_blank"
    rel="sponsored noopener"
    onClick={() =>
      trackArmonia("tienda", {
        especie: speciesName,
        tienda: shop.name,
        pais: shop.country,
        ciudad: shop.city,
      })
    }
    display="flex"
    flexDirection="column"
    alignItems="flex-start"
    gap={3}
    p={{ base: 5, md: 6 }}
    h="100%"
    bg="dark.surface"
    border="1px"
    borderColor="dark.border"
    rounded="xl"
    _hover={{ borderColor: "accent.cyan", textDecoration: "none" }}
  >
    {shop.logo ? (
      <Image src={shop.logo} alt="" boxSize="64px" objectFit="contain" flexShrink={0} />
    ) : (
      <Flex
        boxSize="64px"
        flexShrink={0}
        align="center"
        justify="center"
        rounded="full"
        bg="dark.surfaceRaised"
      >
        <Icon as={FaStore} boxSize={7} color="accent.cyan" aria-hidden="true" />
      </Flex>
    )}
    <Box minW={0} display="flex" flexDirection="column" flex="1">
      <Text fontWeight="700" fontSize="lg" color="white" lineHeight="1.3">
        {shop.name}
      </Text>
      <Flex align="center" gap={1.5} fontSize="sm" color="dark.textSecondary" mt={1}>
        <Icon as={FaMapMarkerAlt} aria-hidden="true" color="dark.textMuted" />
        {shop.city}, {countryName(shop.country)}
      </Flex>
      <Flex
        align="center"
        gap={1.5}
        fontSize="sm"
        fontWeight="600"
        color="accent.cyan"
        mt="auto"
        pt={4}
      >
        {t.shopCta} <ExternalLinkIcon aria-hidden="true" />
      </Flex>
    </Box>
  </Link>
);

// "¿Dónde comprar…?" de la página de una especie: las tiendas aliadas en tarjetas y, siempre, la
// invitación para que otras tiendas escriban por WhatsApp. Misma data y mismos eventos que la
// sección de la ficha (WhereToBuy.js), con el tamaño de las demás secciones de la página.
export default function SpeciesShops({ page, species }) {
  const shops = getShopsFor(species.id);
  const alone = shops.length === 0;

  return (
    <Box as="section" aria-labelledby="donde-comprar">
      <Heading
        as="h2"
        id="donde-comprar"
        fontSize={{ base: "2xl", md: "3xl" }}
        color="white"
        mb={3}
      >
        {t.shopsTitle(page)}
      </Heading>
      <Text color="dark.textSecondary" lineHeight="1.7" maxW="760px" mb={8}>
        {shops.length > 0 ? t.shopsIntro(page) : t.shopsEmpty(page)}
      </Text>

      {shops.length > 0 && <Eyebrow mb={3}>{whereToBuy.sponsored}</Eyebrow>}
      {/* Las tiendas y, como una tarjeta más, la invitación para tiendas: siempre, aunque la
          especie todavía no tenga ninguna */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
        {shops.map(shop => (
          <ShopCard key={shop.id} shop={shop} speciesName={species.name} />
        ))}

        {/* Sin tiendas, la invitación ocupa toda la fila: icono y texto a un lado, botón al otro */}
        <Flex
          direction={alone ? { base: "column", md: "row" } : "column"}
          align={alone ? { base: "flex-start", md: "center" } : "flex-start"}
          gap={alone ? { base: 4, md: 6 } : 3}
          p={{ base: 5, md: alone ? 8 : 6 }}
          rounded="xl"
          border="1px dashed"
          borderColor="dark.border"
          bgGradient="linear(to-br, dark.surfaceRaised, dark.bgAlt)"
          gridColumn={alone ? { md: "span 2", lg: "span 3" } : undefined}
        >
          <Flex
            align="center"
            justify="center"
            boxSize={alone ? "56px" : "auto"}
            rounded="full"
            bg={alone ? "dark.surface" : undefined}
            flexShrink={0}
          >
            <Icon as={FaStore} boxSize={6} color="accent.cyan" aria-hidden="true" />
          </Flex>
          <Box flex="1">
            <Text fontWeight="700" color="white" fontSize="lg" lineHeight="1.3">
              {whereToBuy.shopsInvite(species.name)}
            </Text>
            <Text fontSize="sm" color="dark.textSecondary" mt={1}>
              {t.shopsInviteText}
            </Text>
          </Box>
          <Button
            as="a"
            href={getShopContactLink(species.name)}
            target="_blank"
            rel="noopener noreferrer"
            variant={alone ? "solid" : "outline"}
            leftIcon={<FaWhatsapp />}
            onClick={() => trackArmonia("contacto_tienda", { especie: species.name })}
            whiteSpace="normal"
            h="auto"
            py={2.5}
            mt={alone ? 0 : "auto"}
            flexShrink={0}
          >
            {whereToBuy.shopsInviteCta}
          </Button>
        </Flex>
      </SimpleGrid>
    </Box>
  );
}
