import { Box } from "@chakra-ui/react";

// Destaca palabras clave dentro de un texto de copy: **así** va en negrilla blanca y ==así== en
// negrilla verde (el color de la marca). Sin otras marcas el texto sale tal cual.
const MARKS = /(\*\*[^*]+\*\*|==[^=]+==)/g;

export default function Highlighted({ text }) {
  return text.split(MARKS).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return (
        <Box as="strong" key={i} color="white" fontWeight="700">
          {part.slice(2, -2)}
        </Box>
      );
    if (part.startsWith("==") && part.endsWith("=="))
      return (
        <Box as="strong" key={i} color="accent.cyan" fontWeight="700">
          {part.slice(2, -2)}
        </Box>
      );
    return part;
  });
}
