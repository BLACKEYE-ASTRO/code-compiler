
import { useState } from "react";
import {
  Box,
  Button,
  Text,
  useToast,
} from "@chakra-ui/react";
import { executeCode } from "../api";

const Output = ({ editorRef, language }) => {
  const toast = useToast();

  const [output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const runCode = async () => {
    const sourceCode = editorRef.current?.getValue();

    if (!sourceCode?.trim()) return;

    try {
      setIsLoading(true);
      setOutput(null);
      setIsError(false);

      const { run: result } = await executeCode(
        language,
        sourceCode
      );

      setOutput(result.output.split("\n"));
      setIsError(Boolean(result.stderr));

    } catch (error) {
      console.error(error);

      toast({
        title: "An error occurred.",
        description: error.message || "Unable to run code",
        status: "error",
        duration: 6000,
        isClosable: true,
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box w="100%" minW={0}>
      <Text mb={2} fontSize="lg" fontWeight="semibold">
        Output
      </Text>

      <Button
        w={{ base: "100%", sm: "auto" }}
        variant="outline"
        colorScheme="green"
        mb={4}
        isLoading={isLoading}
        onClick={runCode}
      >
        Run Code
      </Button>

      <Box
        minH={{ base: "250px", md: "70vh" }}
        maxH={{ base: "400px", md: "70vh" }}
        overflowY="auto"
        overflowX="auto"
        p={3}
        bg="#0d0d0d"
        color={isError ? "red.400" : "gray.100"}
        border="1px solid"
        borderRadius="md"
        borderColor={isError ? "red.500" : "gray.700"}
        fontFamily="monospace"
        fontSize="sm"
        whiteSpace="pre-wrap"
        wordBreak="break-word"
      >
        {output
          ? output.map((line, i) => (
              <Text key={i} whiteSpace="pre-wrap">
                {line || " "}
              </Text>
            ))
          : 'Click "Run Code" to see the output here'}
      </Box>
    </Box>
  );
};

export default Output;
