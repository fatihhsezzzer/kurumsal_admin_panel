import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

const AddBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    categoryId: "",
    titleTr: "",
    titleEn: "",
    titleAr: "",
    descriptionTr: "",
    descriptionEn: "",
    descriptionAr: "",
    image: null,
    imagePreview: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [settingsRes, blogRes] = await Promise.all([
          axios.get("/setting"),
          id ? axios.get(`/blog/${id}`) : Promise.resolve(null),
        ]);

        setSettings(settingsRes.data);

        if (blogRes) {
          setFormData((prev) => ({
            ...prev,
            categoryId: blogRes.data.categoryId || "",
            titleTr: blogRes.data.titleTr || "",
            titleEn: blogRes.data.titleEn || "",
            titleAr: blogRes.data.titleAr || "",
            descriptionTr: blogRes.data.descriptionTr || "",
            descriptionEn: blogRes.data.descriptionEn || "",
            descriptionAr: blogRes.data.descriptionAr || "",
            imagePreview:
              blogRes.data.imageUrl ||
              "assets/plugins/dropify/images/test-image-1.jpg",
          }));
        }
      } catch (err) {
        AlertService.error("Veriler yüklenemedi ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  useEffect(() => {
    if (window.$) {
      window.$(".dropify").dropify();
    }
  }, [loading]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("CategoryId", formData.categoryId);
    data.append("TitleTr", formData.titleTr);
    data.append("TitleEn", formData.titleEn);
    data.append("TitleAr", formData.titleAr);
    data.append("DescriptionTr", formData.descriptionTr);
    data.append("DescriptionEn", formData.descriptionEn);
    data.append("DescriptionAr", formData.descriptionAr);

    if (formData.image) {
      data.append("file", formData.image);
    }

    try {
      if (id) {
        await axios.put(`/blog/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        AlertService.success("Blog başarıyla güncellendi ✅");
      } else {
        await axios.post("/blog", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        AlertService.success("Blog başarıyla eklendi ✅");
      }
      navigate("/blog-list");
    } catch (err) {
      console.error(err);
      AlertService.error("Blog kaydedilirken hata oluştu ❌");
    }
  };

  if (loading) return <p>Yükleniyor...</p>;
  if (!settings) return <p>Ayarlar bulunamadı.</p>;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-10">
        <div className="card shadow-lg border-0 rounded-lg">
          <div className="card-body p-4">
            <h3 className="mb-4 text-primary font-weight-bold">
              {id ? "✏️ Blog Düzenle" : "➕ Yeni Blog Ekle"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-8">
                  {settings.turkish && (
                    <>
                      <div className="form-group mb-3">
                        <label>Başlık (TR)</label>
                        <input
                          type="text"
                          name="titleTr"
                          value={formData.titleTr}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Türkçe başlık giriniz"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label>Açıklama (TR)</label>
                        <textarea
                          name="descriptionTr"
                          value={formData.descriptionTr}
                          onChange={handleChange}
                          className="form-control"
                          rows="3"
                          placeholder="Türkçe açıklama giriniz"
                        />
                      </div>
                    </>
                  )}

                  {settings.english && (
                    <>
                      <div className="form-group mb-3">
                        <label>Başlık (EN)</label>
                        <input
                          type="text"
                          name="titleEn"
                          value={formData.titleEn}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="English title"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label>Description (EN)</label>
                        <textarea
                          name="descriptionEn"
                          value={formData.descriptionEn}
                          onChange={handleChange}
                          className="form-control"
                          rows="3"
                          placeholder="English description"
                        />
                      </div>
                    </>
                  )}

                  {settings.arabic && (
                    <>
                      <div className="form-group mb-3">
                        <label>Başlık (AR)</label>
                        <input
                          type="text"
                          name="titleAr"
                          value={formData.titleAr}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="العنوان"
                        />
                      </div>
                      <div className="form-group mb-3">
                        <label>الوصف (AR)</label>
                        <textarea
                          name="descriptionAr"
                          value={formData.descriptionAr}
                          onChange={handleChange}
                          className="form-control"
                          rows="3"
                          placeholder="الوصف"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Sağ tarafta resim upload */}
                <div className="col-md-4">
                  <div className="form-group mb-3">
                    <label>Kapak Resmi</label>
                    <input
                      type="file"
                      name="image"
                      className="dropify"
                      data-height="250"
                      data-default-file={formData.imagePreview}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-end mt-4">
                <button type="submit" className="btn btn-success px-4">
                  {id ? "Güncelle" : "Kaydet"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary ml-2 px-4"
                  onClick={() => navigate("/blog-list")}
                >
                  İptal
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
