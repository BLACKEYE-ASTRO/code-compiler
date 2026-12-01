
import { useRef, useState } from "react";
import { Box, Flex } from "@chakra-ui/react";
import { Editor } from "@monaco-editor/react";
import LanguageSelector from "./LanguageSelector";
import { CODE_SNIPPETS } from "../constants";
import Output from "./Output";

const CodeEditor = () => {
  const editorRef = useRef(null);
  const [value, setValue] = useState(CODE_SNIPPETS.javascript);
  const [language, setLanguage] = useState("javascript");

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelect = (language) => {
    setLanguage(language);
    setValue(CODE_SNIPPETS[language]);
  };

  return (
    <Box w="100%" p={{ base: 2, md: 4 }}>
      <Flex
        direction={{ base: "column", lg: "row" }}
        gap={4}
        align="stretch"
        w="100%"
      >
        {/* Code Editor */}
        <Box w={{ base: "100%", lg: "50%" }} minW={0}>
          <LanguageSelector
            language={language}
            onSelect={onSelect}
          />

          <Box
            overflow="hidden"
            borderRadius="md"
            border="1px solid"
            borderColor="gray.700"
          >
            <Editor
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                wordWrap: "on",
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
              height="70vh"
              theme="vs-dark"
              language={language}
              value={value}
              onMount={onMount}
              onChange={(value) => setValue(value || "")}
            />
          </Box>
        </Box>

        {/* Output */}
        <Box w={{ base: "100%", lg: "50%" }} minW={0}>
          <Output
            editorRef={editorRef}
            language={language}
          />
        </Box>
      </Flex>
    </Box>
  );
};

export default CodeEditor;
