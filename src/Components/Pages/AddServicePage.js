import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";
import QuillEditor from "../SingleComponents/QuillEditor";
import "./AddServicePage.css";

const AddService = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    titleTr: "",
    titleEn: "",
    titleAr: "",
    descriptionTr: "",
    descriptionEn: "",
    descriptionAr: "",
    image: null,
    imagePreview: "",
    isActive: true,
    // SEO alanları
    seoTitle: "",
    seoDescription: "",
    slug: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [settingsRes, serviceRes] = await Promise.all([
          axios.get("/setting"),
          id ? axios.get(`/service/${id}`) : Promise.resolve(null),
        ]);

        setSettings(settingsRes.data);

        if (serviceRes) {
          const ensureRawJson = (val) => {
            if (!val) return "";
            try {
              const parsed = JSON.parse(val);
              if (parsed && parsed.blocks) return val;
            } catch (e) {}
            return JSON.stringify({
              blocks: [
                {
                  key: "init",
                  text: String(val),
                  type: "unstyled",
                  depth: 0,
                  inlineStyleRanges: [],
                  entityRanges: [],
                  data: {},
                },
              ],
              entityMap: {},
            });
          };

          setFormData((prev) => ({
            ...prev,
            titleTr: serviceRes.data.titleTr || "",
            titleEn: serviceRes.data.titleEn || "",
            titleAr: serviceRes.data.titleAr || "",
            descriptionTr: ensureRawJson(serviceRes.data.descriptionTr || ""),
            descriptionEn: ensureRawJson(serviceRes.data.descriptionEn || ""),
            descriptionAr: ensureRawJson(serviceRes.data.descriptionAr || ""),
            imagePreview: serviceRes.data.imageUrl || "",
            isActive: serviceRes.data.isActive,
            seoTitle: serviceRes.data.seoTitle || "",
            seoDescription: serviceRes.data.seoDescription || "",
            slug: serviceRes.data.slug || "",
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

  // Başlık değiştiğinde otomatik slug oluştur
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;

    const newFormData = {
      ...formData,
      [name]:
        type === "file" ? files[0] : type === "checkbox" ? checked : value,
    };

    // Başlık değiştiğinde ve slug boşsa, otomatik slug oluştur
    if ((name === "titleTr" || name === "titleEn") && !formData.slug) {
      newFormData.slug = generateSlug(value);
    }

    // SEO başlığı boşsa ve başlık değiştiyse, SEO başlığını güncelle
    if ((name === "titleTr" || name === "titleEn") && !formData.seoTitle) {
      newFormData.seoTitle = value;
    }

    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const getContent = (content) => {
      return content || "";
    };

    const data = new FormData();
    data.append("TitleTr", formData.titleTr);
    data.append("TitleEn", formData.titleEn);
    data.append("TitleAr", formData.titleAr);
    data.append("DescriptionTr", getContent(formData.descriptionTr));
    data.append("DescriptionEn", getContent(formData.descriptionEn));
    data.append("DescriptionAr", getContent(formData.descriptionAr));
    data.append("IsActive", formData.isActive);
    data.append("SeoTitle", formData.seoTitle);
    data.append("SeoDescription", formData.seoDescription);
    data.append("Slug", formData.slug);

    if (formData.image) {
      data.append("file", formData.image);
    }

    try {
      if (id) {
        await axios.put(`/service/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        AlertService.success("Hizmet başarıyla güncellendi ✅");
      } else {
        await axios.post("/service", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        AlertService.success("Hizmet başarıyla eklendi ✅");
      }
      navigate("/service-list");
    } catch (err) {
      console.error(err);
      AlertService.error("Hizmet kaydedilirken hata oluştu ❌");
    }
  };

  if (loading) return <p>Yükleniyor...</p>;
  if (!settings) return <p>Ayarlar bulunamadı.</p>;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-10">
        <div className="card shadow-lg border-0 rounded-lg">
          <div
            className="card-body p-4"
            style={{ maxHeight: "85vh", overflowY: "auto" }}
          >
            <h3
              className="mb-4 text-primary font-weight-bold position-sticky"
              style={{
                top: 0,
                backgroundColor: "white",
                zIndex: 1000,
                paddingTop: "10px",
              }}
            >
              {id ? "✏️ Hizmet Düzenle" : "➕ Yeni Hizmet Ekle"}
            </h3>
            <form onSubmit={handleSubmit} className="service-form-container">
              <div className="row">
                <div className="col-lg-8">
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
                      <div className="form-group mb-4">
                        <label>Açıklama (TR)</label>
                        <QuillEditor
                          value={formData.descriptionTr}
                          onChange={(content) =>
                            setFormData((p) => ({
                              ...p,
                              descriptionTr: content,
                            }))
                          }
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
                      <div className="form-group mb-4">
                        <label>Description (EN)</label>
                        <QuillEditor
                          value={formData.descriptionEn}
                          onChange={(content) =>
                            setFormData((p) => ({
                              ...p,
                              descriptionEn: content,
                            }))
                          }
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
                      <div className="form-group mb-4">
                        <label>الوصف (AR)</label>
                        <QuillEditor
                          value={formData.descriptionAr}
                          onChange={(content) =>
                            setFormData((p) => ({
                              ...p,
                              descriptionAr: content,
                            }))
                          }
                          placeholder="الوصف"
                          dir="rtl"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Sağ tarafta resim ve diğer ayarlar */}
                <div className="col-lg-4">
                  <div
                    style={{
                      position: "sticky",
                      top: "20px",
                      maxHeight: "calc(85vh - 100px)",
                      overflowY: "auto",
                    }}
                  >
                    {/* Hizmet Resmi */}
                    <div className="card mb-4">
                      <div className="card-body">
                        <h5 className="card-section-title">Hizmet Resmi</h5>
                        <div className="form-group mb-0">
                          <label>Görsel</label>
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

                    {/* Diğer Ayarlar */}
                    <div className="card mb-4">
                      <div className="card-body">
                        <h5 className="card-section-title">Hizmet Ayarları</h5>

                        <div className="form-group">
                          <div className="custom-control custom-switch">
                            <input
                              type="checkbox"
                              name="isActive"
                              checked={formData.isActive}
                              onChange={handleChange}
                              className="custom-control-input"
                              id="activeSwitch"
                            />
                            <label
                              className="custom-control-label"
                              htmlFor="activeSwitch"
                            >
                              Aktif
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SEO Ayarları */}
                    <div className="card sticky-aside">
                      <div className="card-body">
                        <h5 className="card-section-title">SEO Ayarları</h5>
                        <div className="form-group">
                          <label>SEO URL (Slug)</label>
                          <input
                            type="text"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="ornek-hizmet"
                          />
                          <small className="form-text text-muted">
                            URL'de görünecek benzersiz tanımlayıcı
                          </small>
                        </div>
                        <div className="form-group">
                          <label>SEO Başlık</label>
                          <input
                            type="text"
                            name="seoTitle"
                            value={formData.seoTitle}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="SEO için başlık (50-60 karakter)"
                            maxLength="60"
                          />
                          <small className="form-text text-muted">
                            {formData.seoTitle.length}/60 karakter
                          </small>
                        </div>
                        <div className="form-group">
                          <label>Meta Açıklama</label>
                          <textarea
                            name="seoDescription"
                            value={formData.seoDescription}
                            onChange={handleChange}
                            className="form-control"
                            rows="3"
                            placeholder="SEO için açıklama (150-160 karakter)"
                            maxLength="160"
                          />
                          <small className="form-text text-muted">
                            {formData.seoDescription.length}/160 karakter
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  {/* Close sticky sidebar container */}
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-end mt-4">
                <button
                  type="button"
                  className="btn btn-secondary mr-2"
                  onClick={() => navigate("/service-list")}
                >
                  İptal
                </button>
                <button type="submit" className="btn btn-success">
                  {id ? "Güncelle" : "Kaydet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddService;
