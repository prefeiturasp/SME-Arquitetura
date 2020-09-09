import React, { useEffect, useRef } from "react";
import { useState } from "react";
import Editor from "./components/editor/editor";
import EditorSgp from "./components/ckeditor/ckeditor";

function App() {
  const [conteudoCkEditor, setEditor] = useState("");

  const [conteudoJodit, setContent] = useState("");
 
  const editor = useRef(null);

  return (
    <div className="App">
      <h1>Editor Jodit</h1><br/>
      <Editor
        value={conteudoJodit}
        ref={editor}
        onChange={(content) => setContent(content)}
      />
      <h1>Editor atual do Sgp</h1><br/>
      <EditorSgp
        mensagemErro="Campo obrigatório"
        id="ckEditor1"
        inicial={conteudoCkEditor}
        desabilitar={false}
      />
    </div>
  );
}

export default App;
