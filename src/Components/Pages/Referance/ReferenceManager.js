import React, { useEffect, useState } from "react";
import axios from "../../../api/axios";
import AlertService from "../../common/AlertService";

const ReferenceManager = () => {
  const [references, setReferences] = useState([]);
  const [form, setForm] = useState({
    referenceName: "",
    referenceUrl: "",
    file: null,
  });

  const fetchReferences = async () => {
    try {
      const res = await axios.get("/reference");
      setReferences(res.data);
    } catch {
      AlertService.error("Referanslar yüklenemedi ❌");
    }
  };

  useEffect(() => {
    fetchReferences();
  }, []);

  useEffect(() => {
    if (window.$) {
      setTimeout(() => window.$(".dropify").dropify(), 100);
    }
  }, [form.file]);

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.referenceName || !form.referenceUrl || !form.file) {
      AlertService.warn("Tüm alanlar doldurulmalı ve logo seçilmeli ⚠️");
      return;
    }

    const data = new FormData();
    data.append("dto.ReferenceName", form.referenceName);
    data.append("dto.ReferenceUrl", form.referenceUrl);
    data.append("file", form.file);

    try {
      await axios.post("/reference", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      AlertService.success("Referans eklendi ✅");
      setForm({ referenceName: "", referenceUrl: "", file: null });
      fetchReferences();
    } catch (err) {
      AlertService.error(err.response?.data || "Referans eklenemedi ❌");
    }
  };

  const handleDelete = (id) => {
    AlertService.confirm("Silme Onayı", "Referans silinsin mi?", async () => {
      try {
        await axios.delete(`/reference/${id}`);
        AlertService.success("Referans silindi ✅");
        setReferences((prev) => prev.filter((r) => r.referenceId !== id));
      } catch {
        AlertService.error("Referans silinemedi ❌");
      }
    });
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="mb-4">Referanslar</h4>

        <form onSubmit={handleSubmit} className="mb-5">
          <div className="form-group">
            <label>Firma Adı</label>
            <input
              type="text"
              name="referenceName"
              value={form.referenceName}
              onChange={handleChange}
              className="form-control"
              placeholder="Firma adı giriniz"
            />
          </div>

          <div className="form-group">
            <label>Firma URL</label>
            <input
              type="text"
              name="referenceUrl"
              value={form.referenceUrl}
              onChange={handleChange}
              className="form-control"
              placeholder="https://firma.com"
            />
          </div>

          <div className="form-group">
            <label>Logo Yükle</label>
            <input
              type="file"
              name="file"
              className="dropify"
              data-height="150"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-success">
            Kaydet
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReferenceManager;
