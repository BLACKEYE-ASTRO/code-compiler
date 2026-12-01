
import {
  Box,
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react";

import { LANGUAGE_VERSIONS } from "../constants";

const languages = Object.entries(LANGUAGE_VERSIONS);
const ACTIVE_COLOR = "blue.400";

const LanguageSelector = ({ language, onSelect }) => {
  return (
    <Box mb={4}>
      <Text mb={2} fontSize="lg" fontWeight="semibold">
        Language:
      </Text>

      <Menu isLazy>
        <MenuButton
          as={Button}
          w={{ base: "100%", sm: "auto" }}
          textAlign="left"
        >
          {language}
        </MenuButton>

        <MenuList
          bg="#110c1b"
          maxH="60vh"
          overflowY="auto"
          zIndex={10}
        >
          {languages.map(([lang, version]) => (
            <MenuItem
              key={lang}
              color={lang === language ? ACTIVE_COLOR : ""}
              bg={lang === language ? "gray.900" : "transparent"}
              _hover={{
                color: ACTIVE_COLOR,
                bg: "gray.900",
              }}
              onClick={() => onSelect(lang)}
            >
              {lang}
              <Text
                as="span"
                ml={2}
                color="gray.500"
                fontSize="sm"
              >
                ({version})
              </Text>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
    </Box>
  );
};

export default LanguageSelector;
