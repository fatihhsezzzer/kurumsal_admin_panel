import React, { useMemo } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const QuillEditor = ({ value, onChange, placeholder, dir = "ltr" }) => {
  // Quill modülleri ve formatları
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ font: [] }],
          [{ size: ["small", false, "large", "huge"] }],
          ["bold", "italic", "underline", "strike"],
          [{ color: [] }, { background: [] }],
          [{ script: "sub" }, { script: "super" }],
          [{ align: [] }],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          [{ direction: "rtl" }],
          ["link", "image", "video"],
          ["code-block", "blockquote"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
      clipboard: {
        matchVisual: false,
      },
    }),
    []
  );

  const formats = [
    "header",
    "font",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "script",
    "align",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
    "video",
    "code-block",
    "blockquote",
    "direction",
  ];

  // Resim yükleme işleyicisi
  function imageHandler() {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (file) {
        try {
          const formData = new FormData();
          formData.append("file", file);

          // TODO: Backend entegrasyonu için resim yükleme API'si eklenecek
          // const response = await axios.post('/api/upload', formData);
          // const imageUrl = response.data.url;

          // Şimdilik dosyayı base64 olarak ekleyelim
          const reader = new FileReader();
          reader.onload = (e) => {
            const range = this.quill.getSelection(true);
            this.quill.insertEmbed(range.index, "image", e.target.result);
          };
          reader.readAsDataURL(file);
        } catch (error) {
          console.error("Resim yüklenirken hata oluştu:", error);
        }
      }
    };
  }

  return (
    <div className={`quill-editor ${dir === "rtl" ? "rtl" : "ltr"}`}>
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        bounds=".quill-editor"
      />
      <style jsx global>{`
        .quill-editor {
          margin-bottom: 20px;
        }
        .quill-editor .ql-container {
          min-height: 200px;
          border-bottom-left-radius: 4px;
          border-bottom-right-radius: 4px;
        }
        .quill-editor .ql-toolbar {
          border-top-left-radius: 4px;
          border-top-right-radius: 4px;
          background: #f8f9fa;
        }
        .quill-editor.rtl {
          direction: rtl;
          text-align: right;
        }
        .quill-editor.rtl .ql-toolbar {
          direction: rtl;
        }
        .ql-snow .ql-toolbar button,
        .ql-snow .ql-picker {
          margin: 2px;
        }
      `}</style>
    </div>
  );
};

export default QuillEditor;
