"use client";

import { Box, Flex, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ChevronRightIcon } from "@chakra-ui/icons";
import NextLink from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeading";
import { trackArmonia } from "@/lib/gtm";
import { getSpeciesById } from "@/lib/speciesData";
import { speciesPageCopy as t, speciesPagePath, speciesPages } from "@/lib/speciesPages";
import SpeciesThumbnail from "./SpeciesThumbnail";

// "Las especies más consultadas": enlaces a las páginas por especie (/armonia-acuatica/<id>).
// Esas páginas son solo en español, así que el bloque no se traduce (como la banda de asesorías).
export default function PopularSpecies() {
  return (
    <Box as="section" aria-labelledby="especies-consultadas" lang="es">
      <SectionHeader
        eyebrow={t.popularEyebrow}
        id="especies-consultadas"
        title={t.popularTitle}
        description={t.popularText}
      />
      <SimpleGrid as="ul" columns={{ base: 1, sm: 2, lg: 3 }} spacing={3} listStyleType="none">
        {speciesPages.map(page => {
          const species = getSpeciesById(page.id);
          return (
            <Box as="li" key={page.id}>
              <Link
                as={NextLink}
                href={speciesPagePath(page.id)}
                onClick={() =>
                  trackArmonia("pagina_especie", { especie: species.name, origen: "lista" })
                }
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
                <SpeciesThumbnail species={species} w="72px" h="52px" />
                <Box flex="1" minW={0}>
                  <Text fontWeight="700" color="white" lineHeight="1.3">
                    {species.name}
                  </Text>
                  <Text fontSize="sm" color="dark.textSecondary" lineHeight="1.4">
                    {t.title(page)}
                  </Text>
                </Box>
                <Flex color="accent.cyan" aria-hidden="true">
                  <ChevronRightIcon boxSize={5} />
                </Flex>
              </Link>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}
