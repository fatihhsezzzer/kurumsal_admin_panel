import React, { useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import axios from "axios";

// ✨ Resim boyutlandırma için CKEditor pluginleri
import {
  Image,
  ImageResize,
  ImageStyle,
  ImageToolbar,
} from "@ckeditor/ckeditor5-image";

export default function BlogAdd() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("TitleTr", title);
    formData.append("DescriptionTr", content);
    if (image) {
      formData.append("file", image);
    }

    await axios.post("/api/blog", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    alert("Blog kaydedildi");
  };

  function uploadAdapter(loader) {
    return {
      upload: () => {
        return loader.file.then((file) => {
          const data = new FormData();
          data.append("upload", file);

          return fetch("https://api.softana.com.tr/api/blog/upload", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: data,
          })
            .then((res) => res.json())
            .then((result) => {
              if (result.uploaded) {
                return { default: result.url };
              } else {
                return Promise.reject("Yükleme hatası");
              }
            });
        });
      },
    };
  }

  function uploadPlugin(editor) {
    editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
      return uploadAdapter(loader);
    };
  }

  return (
    <div className="container-fluid">
      <h4 className="page-title">Blog Ekle</h4>
      <form onSubmit={handleSubmit}>
        {/* Genel blog resmi */}
        <div className="form-group">
          <label>Kapak Resmi</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <div className="form-group">
          <label>Başlık</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Blog başlığı giriniz"
          />
        </div>

        <div className="form-group">
          <label>İçerik</label>
          <CKEditor
            editor={ClassicEditor}
            data={content}
            config={{
              extraPlugins: [uploadPlugin],
              plugins: [Image, ImageResize, ImageStyle, ImageToolbar],
              toolbar: [
                "heading",
                "|",
                "bold",
                "italic",
                "link",
                "bulletedList",
                "numberedList",
                "|",
                "uploadImage",
                "blockQuote",
                "undo",
                "redo",
              ],
              image: {
                resizeOptions: [
                  {
                    name: "resizeImage:original",
                    label: "Orijinal",
                    value: null,
                  },
                  {
                    name: "resizeImage:50",
                    label: "50%",
                    value: "50",
                  },
                  {
                    name: "resizeImage:75",
                    label: "75%",
                    value: "75",
                  },
                ],
                toolbar: [
                  "imageStyle:inline",
                  "imageStyle:block",
                  "imageStyle:side",
                  "|",
                  "resizeImage",
                ],
              },
            }}
            onChange={(event, editor) => {
              setContent(editor.getData());
            }}
          />
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          Kaydet
        </button>
      </form>
    </div>
  );
}
