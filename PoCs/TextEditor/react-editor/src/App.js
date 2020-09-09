import React, { useEffect, useRef } from "react";
import { useState } from "react";
import Editor from "./components/editor/editor";
import EditorSgp from "./components/ckeditor/ckeditor";

function App() {
  const [conteudo, setEditor] = useState("");

  useEffect(() => {
    console.log("pai: ", conteudo);
  }, [conteudo]);

  useEffect(() => {
    console.log("render");
  }, []);

  const salvar = (editor) => {
    console.log(editor);
  };
  const [content, setContent] = useState("");
  const config = {
    buttons: [
      "bold",
      "italic",
      "underline",
      "strikethrough",
      "|",
      "ul",
      "ol",
      "|",
      "center",
      "left",
      "right",
      "justify",
      "|",
      "link",
      "image",
    ],
    uploader: { insertImageAsBase64URI: true },
    removeButtons: ["brush", "file"],
    showXPathInStatusbar: false,
    showCharsCounter: false,
    showWordsCounter: false,
    toolbarAdaptive: false,
  };
  const editor = useRef(null);

  return (
    <div className="App">
      {/* <Editor inicial={conteudo} onChange={e=>setEditor(e)} name="poc-editor" label="Meu Editor"/> */}
      <h1>Editor Jodit</h1><br/>
      <Editor
        value={content}
        ref={editor}
        config={config}
        onChange={(content) => setContent(content)}
      />
      <h1>Editor atual do Sgp</h1><br/>
      <EditorSgp
        mensagemErro="Campo obrigatório"
        id="ckEditor1"
        inicial={conteudo}
        desabilitar={false}
      />
    </div>
  );
}

export default App;
