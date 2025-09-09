import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

/**
 * FAQ List Component (Bootstrap classnames preserved)
 * - Arama, sıralama, sayfalama
 * - Çoklu site/tenant desteği: settings.siteId varsa tüm isteklerde parametre olarak gönderilir
 * - Dil sütunları dinamik olarak settings.* bayraklarına göre görünür
 */
export default function FaqList() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sort, setSort] = useState({ field: "sortOrder", dir: "asc" });

  const siteId = settings?.siteId || null; // Çoklu site desteği

  const params = useMemo(() => {
    const p = { page, size, q, sort: `${sort.field}:${sort.dir}` };
    if (siteId) p.siteId = siteId;
    return p;
  }, [page, size, q, sort, siteId]);

  useEffect(() => {
    const init = async () => {
      try {
        const settingsRes = await axios.get("/setting");
        setSettings(settingsRes.data);
      } catch (e) {
        AlertService.error("Ayarlar yüklenemedi ❌");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  useEffect(() => {
    if (!settings) return;
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, settings]);

  const fetchData = async () => {
    try {
      const res = await axios.get("/faq", { params });
      setItems(res.data.items || res.data || []);
      setTotal(res.data.total || 0);
    } catch (e) {
      AlertService.error("SSS listesi yüklenemedi ❌");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bu SSS kaydını silmek istediğinize emin misiniz?"))
      return;
    try {
      await axios.delete(`/faq/${id}`, {
        params: siteId ? { siteId } : undefined,
      });
      AlertService.success("Kayıt silindi ✅");
      fetchData();
    } catch (e) {
      AlertService.error("Silme sırasında hata oluştu ❌");
    }
  };

  if (loading) return <p>Yükleniyor...</p>;
  if (!settings) return <p>Ayarlar bulunamadı.</p>;

  return (
    <div className="row">
      <div className="col-12">
        <div className="card m-b-30">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="mt-0 header-title">SSS Listesi</h4>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/faq-add")}
              >
                Yeni SSS
              </button>
            </div>

            {/* Arama ve boyut seçimi */}
            <div className="form-group row mt-3">
              <label className="col-sm-1 control-label">Ara</label>
              <div className="col-sm-5">
                <input
                  type="text"
                  className="form-control"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Soru içinde ara"
                />
              </div>
              <label className="col-sm-2 control-label">Sayfa Boyutu</label>
              <div className="col-sm-2">
                <select
                  className="form-control"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                >
                  {[10, 20, 50].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-sm-2 text-right">
                <button
                  className="btn btn-secondary"
                  onClick={() => setPage(1)}
                >
                  Uygula
                </button>
              </div>
            </div>

            {/* Tablo */}
            <div className="table-responsive">
              <table className="table table-striped mb-0">
                <thead>
                  <tr>
                    <ThSort
                      label="#"
                      field="sortOrder"
                      sort={sort}
                      setSort={setSort}
                    />
                    {settings.turkish && <th>Soru (TR)</th>}
                    {settings.english && <th>Soru (EN)</th>}
                    {settings.arabic && <th>Soru (AR)</th>}
                    <th className="text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 && (
                    <tr>
                      <td
                        colSpan={
                          4 +
                          (settings.turkish ? 1 : 0) +
                          (settings.english ? 1 : 0) +
                          (settings.arabic ? 1 : 0)
                        }
                      >
                        Kayıt bulunamadı
                      </td>
                    </tr>
                  )}
                  {items.map((it) => (
                    <tr key={it.id}>
                      <td>{it.sortOrder}</td>
                      {settings.turkish && <td>{it.questionTr}</td>}
                      {settings.english && <td>{it.questionEn}</td>}
                      {settings.arabic && <td>{it.questionAr}</td>}
                      <td className="text-right">
                        <button
                          className="btn btn-sm btn-primary mr-2"
                          onClick={() => navigate(`/faq/${it.id}`)}
                        >
                          Düzenle
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(it.id)}
                        >
                          Sil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Sayfalama */}
            <div className="form-group row mt-3">
              <div className="col-sm-6">
                <span>Toplam: {total}</span>
              </div>
              <div className="col-sm-6 text-right">
                <nav>
                  <ul className="pagination justify-content-end mb-0">
                    <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                      <button
                        className="page-link"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                      >
                        Önceki
                      </button>
                    </li>
                    <li className="page-item">
                      <span className="page-link">{page}</span>
                    </li>
                    <li
                      className={`page-item ${
                        items.length < size ? "disabled" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setPage((p) => p + 1)}
                      >
                        Sonraki
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Basit sıralama başlığı */
function ThSort({ label, field, sort, setSort }) {
  const active = sort.field === field;
  const dir = active ? sort.dir : undefined;
  const toggle = () =>
    setSort({ field, dir: active && dir === "asc" ? "desc" : "asc" });
  return (
    <th role="button" onClick={toggle}>
      {label} {active && (dir === "asc" ? "▲" : "▼")}
    </th>
  );
}

/**
 * Add/Edit FAQ Form (Bootstrap classnames preserved)
 * - sortOrder alanı eklendi
 * - Çoklu site/tenant için body'ye/params'e siteId dahil edilir
 * Not: Route olarak
 *   - Yeni kayıt: "/faq-add" (id yok)
 *   - Düzenleme: "/faq/:id"
 */
export function AddEditFaq() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState(null);

  const [formData, setFormData] = useState({
    sortOrder: 0,
    questionTr: "",
    questionEn: "",
    questionAr: "",
    answerTr: "",
    answerEn: "",
    answerAr: "",
  });

  useEffect(() => {
    const init = async () => {
      try {
        const settingsRes = await axios.get("/setting");
        setSettings(settingsRes.data);
      } catch (e) {
        AlertService.error("Ayarlar yüklenemedi ❌");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  useEffect(() => {
    // URL'den id almak için manuel çözüm (react-router v6 useParams kullanmak yerine)
    const match = window.location.pathname.match(/\/faq\/(\d+)/);
    const foundId = match ? match[1] : null;
    setId(foundId);
    if (foundId) {
      (async () => {
        try {
          const res = await axios.get(`/faq/${foundId}`);
          setFormData({
            sortOrder: res.data.sortOrder || 0,
            questionTr: res.data.questionTr || "",
            questionEn: res.data.questionEn || "",
            questionAr: res.data.questionAr || "",
            answerTr: res.data.answerTr || "",
            answerEn: res.data.answerEn || "",
            answerAr: res.data.answerAr || "",
          });
        } catch (e) {
          AlertService.error("Kayıt getirilemedi ❌");
        }
      })();
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const siteId = settings?.siteId;
      const payload = siteId ? { ...formData, siteId } : { ...formData };
      if (id) {
        await axios.put(`/faq/${id}`, payload);
        AlertService.success("SSS başarıyla güncellendi ✅");
      } else {
        await axios.post("/faq", payload);
        AlertService.success("SSS başarıyla eklendi ✅");
      }
      navigate("/faq-list");
    } catch (e) {
      AlertService.error("Kayıt sırasında hata oluştu ❌");
    }
  };

  if (loading) return <p>Yükleniyor...</p>;
  if (!settings) return <p>Ayarlar bulunamadı.</p>;

  return (
    <div className="row">
      <div className="col-12">
        <div className="card m-b-30">
          <div className="card-body">
            <h4 className="mt-0 header-title">
              {id ? "SSS Düzenle" : "Yeni SSS Ekle"}
            </h4>

            <form onSubmit={handleSubmit} className="form-horizontal">
              {/* Sıra */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Sıra</label>
                <div className="col-sm-10">
                  <input
                    type="number"
                    name="sortOrder"
                    value={formData.sortOrder}
                    onChange={handleChange}
                    className="form-control"
                    min={0}
                  />
                </div>
              </div>

              {settings.turkish && (
                <LangFields
                  prefix="TR"
                  qName="questionTr"
                  aName="answerTr"
                  formData={formData}
                  onChange={handleChange}
                />
              )}

              {settings.english && (
                <LangFields
                  prefix="EN"
                  qName="questionEn"
                  aName="answerEn"
                  formData={formData}
                  onChange={handleChange}
                />
              )}

              {settings.arabic && (
                <LangFields
                  prefix="AR"
                  qName="questionAr"
                  aName="answerAr"
                  formData={formData}
                  onChange={handleChange}
                />
              )}

              <div className="form-group row">
                <div className="col-sm-10 offset-sm-2">
                  <button type="submit" className="btn btn-primary">
                    {id ? "Güncelle" : "Ekle"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary ml-2"
                    onClick={() => navigate("/faq-list")}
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
}

/** Dil alanı grup componenti (Bootstrap classnames) */
function LangFields({ prefix, qName, aName, formData, onChange }) {
  return (
    <>
      <div className="form-group row">
        <label className="col-sm-2 control-label">Soru ({prefix})</label>
        <div className="col-sm-10">
          <input
            type="text"
            name={qName}
            value={formData[qName]}
            onChange={onChange}
            className="form-control"
          />
        </div>
      </div>
      <div className="form-group row">
        <label className="col-sm-2 control-label">Cevap ({prefix})</label>
        <div className="col-sm-10">
          <textarea
            name={aName}
            value={formData[aName]}
            onChange={onChange}
            className="form-control"
            rows={4}
          />
        </div>
      </div>
    </>
  );
}
