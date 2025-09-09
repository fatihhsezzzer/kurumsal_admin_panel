import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

const AddFaq = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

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
    const fetchData = async () => {
      try {
        const [settingsRes, faqRes] = await Promise.all([
          axios.get("/setting"),
          id ? axios.get(`/faq/${id}`) : Promise.resolve(null),
        ]);

        setSettings(settingsRes.data);

        if (faqRes) {
          setFormData({
            sortOrder: faqRes.data.sortOrder || 0,
            questionTr: faqRes.data.questionTr || "",
            questionEn: faqRes.data.questionEn || "",
            questionAr: faqRes.data.questionAr || "",
            answerTr: faqRes.data.answerTr || "",
            answerEn: faqRes.data.answerEn || "",
            answerAr: faqRes.data.answerAr || "",
          });
        }
      } catch (err) {
        AlertService.error("Veriler yüklenemedi ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await axios.put(`/faq/${id}`, formData);
        AlertService.success("SSS başarıyla güncellendi ✅");
      } else {
        await axios.post("/faq", formData);
        AlertService.success("SSS başarıyla eklendi ✅");
      }
      navigate("/faq-list");
    } catch (err) {
      console.error(err);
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
              {/* Türkçe alanlar */}
              {settings.turkish && (
                <>
                  <div className="form-group row">
                    <label className="col-sm-2 control-label">Soru (TR)</label>
                    <div className="col-sm-10">
                      <input
                        type="text"
                        name="questionTr"
                        value={formData.questionTr}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label className="col-sm-2 control-label">Cevap (TR)</label>
                    <div className="col-sm-10">
                      <textarea
                        name="answerTr"
                        value={formData.answerTr}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* İngilizce alanlar */}
              {settings.english && (
                <>
                  <div className="form-group row">
                    <label className="col-sm-2 control-label">Soru (EN)</label>
                    <div className="col-sm-10">
                      <input
                        type="text"
                        name="questionEn"
                        value={formData.questionEn}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label className="col-sm-2 control-label">Cevap (EN)</label>
                    <div className="col-sm-10">
                      <textarea
                        name="answerEn"
                        value={formData.answerEn}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Arapça alanlar */}
              {settings.arabic && (
                <>
                  <div className="form-group row">
                    <label className="col-sm-2 control-label">Soru (AR)</label>
                    <div className="col-sm-10">
                      <input
                        type="text"
                        name="questionAr"
                        value={formData.questionAr}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <label className="col-sm-2 control-label">Cevap (AR)</label>
                    <div className="col-sm-10">
                      <textarea
                        name="answerAr"
                        value={formData.answerAr}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Butonlar */}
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
};

export default AddFaq;
