import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

const LogoPage = () => {
  const [formData, setFormData] = useState({
    image: null,
    imagePreview: "",
  });
  const [loading, setLoading] = useState(true);
  const [logoId, setLogoId] = useState(null);

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const res = await axios.get("/logo");
        if (res.data && res.data.length > 0) {
          const logo = res.data[0]; // müşteri başına 1 logo
          setLogoId(logo.logoId);
          setFormData({
            image: null,
            imagePreview: `${process.env.REACT_APP_PUBLIC_URL}/${logo.imagePath}`, // <== düzeltildi
          });
        }
      } catch (err) {
        AlertService.error("Logo yüklenemedi ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchLogo();
  }, []);

  useEffect(() => {
    if (window.$) {
      window.$(".dropify").dropify();
    }
  }, [loading]);

  const handleChange = (e) => {
    const { files } = e.target;
    setFormData({
      ...formData,
      image: files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image && !logoId) {
      AlertService.error("Lütfen bir logo seçin ❌");
      return;
    }

    const data = new FormData();
    if (formData.image) {
      data.append("file", formData.image);
    }

    try {
      if (logoId) {
        await axios.put(`/logo/${logoId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        AlertService.success("Logo başarıyla güncellendi ✅");
      } else {
        await axios.post("/logo", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        AlertService.success("Logo başarıyla yüklendi ✅");
      }
      window.location.reload(); // güncel resmi görmek için sayfayı yeniliyoruz
    } catch (err) {
      console.error(err);
      AlertService.error("Logo kaydedilirken hata oluştu ❌");
    }
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-6">
        <div className="card shadow-lg border-0 rounded-lg">
          <div className="card-body p-4">
            <h3 className="mb-4 text-primary font-weight-bold">
              {logoId ? "✏️ Logoyu Güncelle" : "➕ Yeni Logo Yükle"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label>Logo Resmi</label>
                <input
                  type="file"
                  name="image"
                  className="dropify"
                  data-height="250"
                  data-default-file={
                    formData.imagePreview ||
                    "assets/plugins/dropify/images/test-image-1.jpg"
                  }
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex justify-content-end mt-4">
                <button type="submit" className="btn btn-success px-4">
                  {logoId ? "Güncelle" : "Kaydet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoPage;
