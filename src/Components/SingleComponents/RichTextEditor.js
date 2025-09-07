import React, { useState, useEffect } from "react";
import { Editor } from "react-draft-wysiwyg";
import { EditorState, convertToRaw, convertFromRaw } from "draft-js";

function RichTextEditor({ value, onChange, readOnly = false }) {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  useEffect(() => {
    if (value) {
      try {
        const contentState = convertFromRaw(JSON.parse(value));
        setEditorState(EditorState.createWithContent(contentState));
      } catch (e) {
        console.warn("İçerik parse edilemedi, boş editor açıldı.");
        setEditorState(EditorState.createEmpty());
      }
    }
  }, [value]);

  const handleEditorChange = (state) => {
    setEditorState(state);
    const raw = convertToRaw(state.getCurrentContent());
    onChange(JSON.stringify(raw));
  };

  return (
    <Editor
      editorState={editorState}
      onEditorStateChange={handleEditorChange}
      toolbarHidden={readOnly}
      readOnly={readOnly}
      wrapperClassName="editor-wrapper"
      editorClassName="editor-content"
    />
  );
}

export default RichTextEditor;
