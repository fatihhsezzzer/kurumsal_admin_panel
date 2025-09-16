import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";
import RichTextEditor from "../SingleComponents/RichTextEditor";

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

    const convertRawToHtml = (rawString) => {
      if (!rawString) return "";
      let raw;
      try {
        raw = JSON.parse(rawString);
      } catch (err) {
        return rawString; // zaten HTML olabilir veya düz metin
      }

      const blocks = raw.blocks || [];
      const entityMap = raw.entityMap || {};

      const html = [];
      let listStack = [];

      const openList = (type) => {
        if (listStack[listStack.length - 1] !== type) {
          closeList();
          listStack.push(type);
          html.push(type === "ordered-list-item" ? "<ol>" : "<ul>");
        }
      };
      const closeList = () => {
        while (listStack.length) {
          const t = listStack.pop();
          html.push(t === "ordered-list-item" ? "</ol>" : "</ul>");
        }
      };

      const applyInlineStyles = (text, inlineStyleRanges = []) => {
        if (!text) return "";
        // basit stil uygulama: bold/italic/underline/strikethrough
        const markers = [];
        inlineStyleRanges.forEach(({ style, offset, length }) => {
          markers.push({ pos: offset, type: "start", style });
          markers.push({ pos: offset + length, type: "end", style });
        });
        markers.sort((a, b) => a.pos - b.pos || (a.type === "end" ? -1 : 1));
        const stack = [];
        let out = "";
        let idx = 0;
        const openTag = (s) =>
          s === "BOLD"
            ? "<strong>"
            : s === "ITALIC"
            ? "<em>"
            : s === "UNDERLINE"
            ? "<u>"
            : s === "STRIKETHROUGH"
            ? "<s>"
            : "";
        const closeTag = (s) =>
          s === "BOLD"
            ? "</strong>"
            : s === "ITALIC"
            ? "</em>"
            : s === "UNDERLINE"
            ? "</u>"
            : s === "STRIKETHROUGH"
            ? "</s>"
            : "";
        markers.forEach((m) => {
          if (m.pos > idx) {
            out += text.substring(idx, m.pos);
            idx = m.pos;
          }
          if (m.type === "start") {
            stack.push(m.style);
            out += openTag(m.style);
          } else {
            // end: pop last matching
            const i = stack.lastIndexOf(m.style);
            if (i !== -1) {
              // close all above, then reopen
              const toReopen = stack.splice(i + 1);
              out += closeTag(m.style);
              stack.splice(i, 1);
              toReopen.forEach((s) => {
                stack.push(s);
                out += openTag(s);
              });
            }
          }
        });
        if (idx < text.length) out += text.substring(idx);
        // close remaining styles
        while (stack.length) out += closeTag(stack.pop());
        return out.replace(/\n/g, "<br/>");
      };

      const renderBlock = (block) => {
        // atomic image
        if (
          block.type === "atomic" &&
          block.entityRanges &&
          block.entityRanges.length
        ) {
          const key = block.entityRanges[0].key;
          const ent = entityMap[key];
          if (ent && ent.type === "IMAGE" && ent.data && ent.data.src) {
            return `<figure><img src="${ent.data.src}" alt=""/></figure>`;
          }
        }
        const content = applyInlineStyles(
          block.text || "",
          block.inlineStyleRanges
        );
        switch (block.type) {
          case "header-one":
            return `<h1>${content}</h1>`;
          case "header-two":
            return `<h2>${content}</h2>`;
          case "header-three":
            return `<h3>${content}</h3>`;
          case "blockquote":
            return `<blockquote>${content}</blockquote>`;
          case "code-block":
            return `<pre><code>${content}</code></pre>`;
          case "unordered-list-item":
          case "ordered-list-item":
            openList(block.type);
            return `<li>${content}</li>`;
          default:
            closeList();
            return `<p>${content}</p>`;
        }
      };

      blocks.forEach((b) => {
        html.push(renderBlock(b));
      });
      closeList();
      return html.join("");
    };

    const data = new FormData();
    data.append("CategoryId", formData.categoryId);
    data.append("TitleTr", formData.titleTr);
    data.append("TitleEn", formData.titleEn);
    data.append("TitleAr", formData.titleAr);
    data.append("DescriptionTr", convertRawToHtml(formData.descriptionTr));
    data.append("DescriptionEn", convertRawToHtml(formData.descriptionEn));
    data.append("DescriptionAr", convertRawToHtml(formData.descriptionAr));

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
                        <RichTextEditor
                          value={formData.descriptionTr}
                          onChange={(val) =>
                            setFormData((p) => ({ ...p, descriptionTr: val }))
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
                        <RichTextEditor
                          value={formData.descriptionEn}
                          onChange={(val) =>
                            setFormData((p) => ({ ...p, descriptionEn: val }))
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
                        <RichTextEditor
                          value={formData.descriptionAr}
                          onChange={(val) =>
                            setFormData((p) => ({ ...p, descriptionAr: val }))
                          }
                          placeholder="الوصف"
                          dir="rtl"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Sağ tarafta resim upload */}
                <div className="col-lg-4">
                  <div className="card sticky-aside">
                    <div className="card-body">
                      <div className="card-section-title">Kapak Resmi</div>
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
