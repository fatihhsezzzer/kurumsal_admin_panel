import React, { useState, useEffect } from "react";
import { Editor } from "react-draft-wysiwyg";
import { EditorState, convertToRaw, convertFromRaw } from "draft-js";
import api from "../../api/axios";

function RichTextEditor({
  value,
  onChange,
  readOnly = false,
  placeholder = "Metninizi buraya yazın...",
  dir = "ltr",
}) {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  useEffect(() => {
    if (!value) {
      setEditorState(EditorState.createEmpty());
      return;
    }
    try {
      const contentState = convertFromRaw(JSON.parse(value));
      setEditorState(EditorState.createWithContent(contentState));
    } catch (e) {
      console.warn("İçerik parse edilemedi, boş editor açıldı.");
      setEditorState(EditorState.createEmpty());
    }
  }, [value]);

  const handleEditorChange = (state) => {
    setEditorState(state);
    if (typeof onChange === "function") {
      const raw = convertToRaw(state.getCurrentContent());
      onChange(JSON.stringify(raw));
    }
  };

  const uploadImageCallback = async (file) => {
    const data = new FormData();
    data.append("file", file);
    const res = await api.post("/api/blog/upload", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return { data: { link: res?.data?.url } };
  };

  return (
    <div dir={dir === "rtl" ? "rtl" : "ltr"}>
      <Editor
        editorState={editorState}
        onEditorStateChange={handleEditorChange}
        toolbarHidden={readOnly}
        readOnly={readOnly}
        placeholder={placeholder}
        wrapperClassName="editor-wrapper"
        editorClassName={`editor-content${dir === "rtl" ? " editor-rtl" : ""}`}
        textAlignment={dir === "rtl" ? "right" : "left"}
        toolbar={{
          options: ["inline", "list", "link", "image", "history"],
          inline: {
            options: ["bold", "italic", "underline", "strikethrough"],
          },
          list: { options: ["unordered", "ordered", "indent", "outdent"] },
          link: { defaultTargetOption: "_blank" },
          image: {
            urlEnabled: true,
            uploadEnabled: true,
            previewImage: true,
            inputAccept: "image/gif,image/jpeg,image/jpg,image/png,image/svg",
            uploadCallback: uploadImageCallback,
            alt: { present: true, mandatory: false },
          },
        }}
      />
    </div>
  );
}

export default RichTextEditor;
