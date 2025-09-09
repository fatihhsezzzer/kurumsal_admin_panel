import React, { useEffect, useState } from "react";
import axios from "../../../api/axios";
import AlertService from "../../common/AlertService";

const GaleriUploadForm = ({ onUploaded }) => {
  const [tags, setTags] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    galeriTagId: "",
    file: null,
    imagePreview: "", // dropify için
  });

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const res = await axios.get("/galeritag");
        setTags(res.data);
      } catch {
        AlertService.error("Etiketler yüklenemedi ❌");
      }
    };
    fetchTags();
  }, []);

  useEffect(() => {
    if (window.$) {
      setTimeout(() => {
        window.$(".dropify").dropify();
      }, 100);
    }
  }, [formData.imagePreview]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      const file = files[0];
      setFormData((prev) => ({
        ...prev,
        file,
        imagePreview: file ? URL.createObjectURL(file) : "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.file || !formData.title.trim()) {
      AlertService.warn("Başlık ve resim zorunludur ⚠️");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("file", formData.file);
    if (formData.galeriTagId) {
      data.append("galeriTagId", formData.galeriTagId);
    }

    try {
      await axios.post("/galeri", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      AlertService.success("Resim yüklendi ✅");

      setFormData({
        title: "",
        galeriTagId: "",
        file: null,
        imagePreview: "",
      });

      onUploaded?.();
    } catch (err) {
      AlertService.error(err.response?.data || "Yükleme hatası ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 mb-4">
      <h4 className="mb-3">📤 Yeni Galeri Resmi Yükle</h4>

      <div className="form-group mb-3">
        <label>Başlık</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="form-control"
          placeholder="Resim başlığı girin"
        />
      </div>

      <div className="form-group mb-3">
        <label>Etiket (Opsiyonel)</label>
        <select
          name="galeriTagId"
          value={formData.galeriTagId}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Etiketsiz</option>
          {tags.map((tag) => (
            <option key={tag.galeriTagId} value={tag.galeriTagId}>
              {tag.tagName}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group mb-3">
        <label>Resim Yükle</label>
        <input
          type="file"
          name="file"
          className="dropify"
          data-height="250"
          data-default-file={
            formData.imagePreview ||
            "assets/plugins/dropify/images/test-image-1.jpg"
          }
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-success">
        Yükle
      </button>
    </form>
  );
};

export default GaleriUploadForm;
