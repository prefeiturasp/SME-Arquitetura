import "@ckeditor/ckeditor5-build-classic/build/translations/pt-br";

import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import CKEditor from "@ckeditor/ckeditor5-react";
import { Field } from "formik";
import React, { useState } from "react";

import { UploadAdapter } from "./uploadAdapter";

function UploadAdapterPlugin(editor) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
    return new UploadAdapter(loader);
  };
}

export default function EditorSgp(props) {
  const {
    onChange,
    inicial,
    form,
    name,
    label,
    temErro,
    mensagemErro,
    desabilitar,
    removerToolbar,
    validarSeTemErro,
  } = props;

  const [validacaoComErro, setValidacaoComErro] = useState(false);

  const possuiErro = () => {
    return (
      (form && form.errors[name] && form.touched[name]) ||
      temErro ||
      validacaoComErro
    );
  };

  const obterErros = () => {
    return (form && form.touched[name] && form.errors[name]) ||
      temErro ||
      validacaoComErro ? (
      <span>{(form && form.errors[name]) || mensagemErro}</span>
    ) : (
      ""
    );
  };

  const editorSemValidacoes = () => {
    return (
      <div className={validacaoComErro || possuiErro() ? "is-invalid" : ""}>
        <CKEditor
          disabled={desabilitar || false}
          editor={ClassicEditor}
          config={{
            table: { isEnabled: true },
            readOnly: desabilitar || false,
            language: "pt-br",
            extraPlugins: [UploadAdapterPlugin],
          }}
          data={inicial || ""}
          onChange={(event, editor) => {
            const data = editor.getData();
            if (validarSeTemErro) {
              setValidacaoComErro(validarSeTemErro(data));
            }
            onChange && onChange(data);
          }}
        />
      </div>
    );
  };

  return <>{editorSemValidacoes()}</>;
}
