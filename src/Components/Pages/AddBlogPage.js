import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";
import QuillEditor from "../SingleComponents/QuillEditor";

const AddBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const baseUrl = window.location.origin;

  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);

  const [categories, setCategories] = useState([]);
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
    tags: "",
    isActive: true,
    readingTime: 0,
    // SEO alanları
    seoTitle: "",
    metaDescription: "",
    slug: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [settingsRes, blogRes] = await Promise.all([
          axios.get("/setting"),
          id ? axios.get(`/blog/${id}`) : Promise.resolve(null),
        ]);

        setSettings(settingsRes.data);

        if (settingsRes.data.isBlogCategoryOn) {
          // Kategoriler aktifse kategorileri getir
          const categoriesRes = await axios.get("/categories");
          setCategories(categoriesRes.data || []);
        }

        if (blogRes) {
          const ensureRawJson = (val) => {
            if (!val) return "";
            try {
              const parsed = JSON.parse(val);
              if (parsed && parsed.blocks) return val;
            } catch (e) {}
            // convert plain text to minimal raw content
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
            categoryId: blogRes.data.categoryId || "",
            titleTr: blogRes.data.titleTr || "",
            titleEn: blogRes.data.titleEn || "",
            titleAr: blogRes.data.titleAr || "",
            descriptionTr: ensureRawJson(blogRes.data.descriptionTr || ""),
            descriptionEn: ensureRawJson(blogRes.data.descriptionEn || ""),
            descriptionAr: ensureRawJson(blogRes.data.descriptionAr || ""),
            imagePreview:
              blogRes.data.imageUrl ||
              "assets/plugins/dropify/images/test-image-1.jpg",
            // Blog ayarları
            tags: blogRes.data.tags || "",
            readingTime: blogRes.data.readingTime || 0,
            isActive:
              blogRes.data.isActive !== undefined
                ? blogRes.data.isActive
                : true,
            // SEO bilgileri
            seoTitle: blogRes.data.seoTitle || "",
            metaDescription: blogRes.data.metaDescription || "",
            slug: blogRes.data.slug || "",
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

  // Form verilerindeki değişiklikleri izle
  useEffect(() => {
    // SEO ile ilgili işlemler buraya gelebilir
  }, [formData]);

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
    const { name, value, type, files } = e.target;

    // Form verilerini güncelle
    const newFormData = {
      ...formData,
      [name]: type === "file" ? files[0] : value,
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

    // Zorunlu alan kontrolü
    const requiredFieldsMessages = {
      titleTr: settings.turkish && "Türkçe başlık zorunludur",
      titleEn: settings.english && "İngilizce başlık zorunludur",
      titleAr: settings.arabic && "Arapça başlık zorunludur",
      descriptionTr: settings.turkish && "Türkçe açıklama zorunludur",
      descriptionEn: settings.english && "İngilizce açıklama zorunludur",
      descriptionAr: settings.arabic && "Arapça açıklama zorunludur",
      categoryId: settings.isBlogCategoryOn && "Kategori seçimi zorunludur",
      slug: "SEO URL (Slug) zorunludur",
      seoTitle: "SEO başlığı zorunludur",
      metaDescription: "Meta açıklama zorunludur",
    };

    // Sadece aktif dillere göre zorunlu alanları filtrele
    const validationErrors = Object.entries(requiredFieldsMessages)
      .filter(([_, message]) => message) // false olanları filtrele
      .filter(([field]) => !formData[field]) // boş alanları bul
      .map(([_, message]) => message);

    if (validationErrors.length > 0) {
      AlertService.error(validationErrors.join("\\n"));
      return;
    }

    // Quill editörü direkt HTML çıktısı veriyor, dönüştürmeye gerek yok
    const getContent = (content) => {
      return content || "";
    };

    const data = new FormData();
    data.append("CategoryId", formData.categoryId);
    data.append("TitleTr", formData.titleTr);
    data.append("TitleEn", formData.titleEn);
    data.append("TitleAr", formData.titleAr);
    data.append("DescriptionTr", getContent(formData.descriptionTr));
    data.append("DescriptionEn", getContent(formData.descriptionEn));
    data.append("DescriptionAr", getContent(formData.descriptionAr));
    data.append("Tags", formData.tags);
    data.append("IsActive", formData.isActive);
    data.append("ReadingTime", formData.readingTime);
    data.append("SeoTitle", formData.seoTitle);
    data.append("MetaDescription", formData.metaDescription);

    if (formData.image) {
      data.append("file", formData.image);
    }

    try {
      let response;
      if (id) {
        response = await axios.put(`/blog/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        console.log("Blog güncelleme yanıtı:", response.data);
        AlertService.success("Blog başarıyla güncellendi ✅");
      } else {
        response = await axios.post("/blog", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        console.log("Blog ekleme yanıtı:", response.data);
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
            <form onSubmit={handleSubmit} className="blog-form-container">
              <div className="row">
                <div className="col-lg-8">
                  {settings.isBlogCategoryOn && (
                    <div className="form-group mb-4">
                      <label>
                        Kategori
                        <span className="text-danger">*</span>
                      </label>
                      <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        className="form-control"
                        required
                      >
                        <option value="">Kategori Seçiniz</option>
                        {categories.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {settings.turkish && (
                    <>
                      <div className="form-group mb-3">
                        <label>
                          Başlık (TR)
                          <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="titleTr"
                          value={formData.titleTr}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Türkçe başlık giriniz"
                          required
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
                        <label>
                          Başlık (EN)
                          <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="titleEn"
                          value={formData.titleEn}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="English title"
                          required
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

                {/* Sağ tarafta resim upload ve SEO */}
                <div className="col-lg-4">
                  {/* Kapak Resmi */}
                  <div className="card mb-4">
                    <div className="card-body">
                      <h5 className="card-section-title">Kapak Resmi</h5>
                      <div className="form-group mb-0">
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

                  {/* Blog Ayarları */}
                  <div className="card mb-4">
                    <div className="card-body">
                      <h5 className="card-section-title">Blog Ayarları</h5>
                      {/* Etiketler */}
                      <div className="form-group">
                        <label>Etiketler</label>
                        <input
                          type="text"
                          name="tags"
                          value={formData.tags}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Etiketleri virgülle ayırarak girin"
                        />
                        <small className="form-text text-muted">
                          Örnek: teknoloji, yazılım, web
                        </small>
                      </div>
                      {/* Okuma Süresi */}
                      <div className="form-group">
                        <label>Okuma Süresi (dakika)</label>
                        <input
                          type="number"
                          name="readingTime"
                          value={formData.readingTime}
                          onChange={handleChange}
                          className="form-control"
                          min="1"
                          placeholder="Dakika cinsinden okuma süresi"
                        />
                      </div>
                      {/* Aktif/Pasif */}
                      <div className="form-group">
                        <div className="custom-control custom-switch">
                          <input
                            type="checkbox"
                            className="custom-control-input"
                            id="isActive"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                isActive: e.target.checked,
                              }))
                            }
                          />
                          <label
                            className="custom-control-label"
                            htmlFor="isActive"
                          >
                            Blog Aktif
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SEO Ayarları */}
                  <div className="card sticky-aside">
                    <div className="card-body">
                      <h5 className="card-section-title">SEO Ayarları</h5>
                      {/* SEO URL (Slug) */}
                      <div className="form-group">
                        <label>
                          SEO URL (Slug)
                          <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="slug"
                          value={formData.slug}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="ornek-blog-yazisi"
                          required
                        />
                        <small className="form-text text-muted">
                          URL'de görünecek benzersiz tanımlayıcı
                        </small>
                      </div>
                      {/* SEO Başlık */}
                      <div className="form-group">
                        <label>
                          SEO Başlık
                          <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="seoTitle"
                          value={formData.seoTitle}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="SEO için başlık (50-60 karakter)"
                          maxLength="60"
                          required
                        />
                        <small className="form-text text-muted">
                          {formData.seoTitle.length}/60 karakter
                        </small>
                      </div>
                      {/* SEO Açıklama */}
                      <div className="form-group">
                        <label>
                          Meta Açıklama
                          <span className="text-danger">*</span>
                        </label>
                        <textarea
                          name="metaDescription"
                          value={formData.metaDescription}
                          onChange={handleChange}
                          className="form-control"
                          rows="3"
                          placeholder="SEO için açıklama (150-160 karakter)"
                          maxLength="160"
                          required
                        />
                        <small className="form-text text-muted">
                          {formData.metaDescription.length}/160 karakter
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Modal */}
              {previewMode && (
                <div
                  className="modal fade show"
                  style={{ display: "block" }}
                  tabIndex="-1"
                >
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Google Önizleme</h5>
                        <button
                          type="button"
                          className="close"
                          onClick={() => setPreviewMode(false)}
                        >
                          <span>&times;</span>
                        </button>
                      </div>
                      <div className="modal-body">
                        <div className="preview-section">
                          <div className="google-preview p-3 border rounded">
                            <div
                              className="title text-primary"
                              style={{ fontSize: "18px", marginBottom: "4px" }}
                            >
                              {formData.seoTitle ||
                                formData.titleTr ||
                                formData.titleEn}
                            </div>
                            <div
                              className="url text-success"
                              style={{ fontSize: "14px" }}
                            >
                              {baseUrl}/blog/{formData.slug}
                            </div>
                            <div
                              className="description text-muted"
                              style={{ fontSize: "13px" }}
                            >
                              {formData.metaDescription}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="d-flex justify-content-between mt-4">
                <div>
                  <button
                    type="button"
                    className="btn btn-info px-4"
                    onClick={() => setPreviewMode(true)}
                  >
                    SEO Önizleme
                  </button>
                </div>
                <div>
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
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
