import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    siteUrl: "",
    isActive: false,
    turkish: false,
    english: false,
    arabic: false,
    phoneUrl: "",
    whatsappUrl: "",
    mailTo: "",
    location: "",
  });

  const [loading, setLoading] = useState(true);

  const API_URL = "/setting";

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(API_URL);
        setFormData(res.data);
      } catch (err) {
        AlertService.warning(
          "Henüz ayar bulunamadı. Yeni ayar oluşturabilirsiniz."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(API_URL, formData);
      AlertService.success("Ayarlar başarıyla güncellendi ✅");
      setFormData(res.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        const createRes = await axios.post(API_URL, formData);
        AlertService.success("Ayarlar başarıyla oluşturuldu ✅");
        setFormData(createRes.data);
      } else {
        AlertService.error("Ayarlar kaydedilirken hata oluştu ❌");
      }
    }
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div className="row">
      <div className="col-12">
        <div className="card m-b-30">
          <div className="card-body">
            <h4 className="mt-0 header-title">Site Ayarları</h4>

            <form onSubmit={handleSubmit} className="form-horizontal">
              {/* Site URL */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Site URL</label>
                <div className="col-sm-10">
                  <input
                    type="text"
                    name="siteUrl"
                    value={formData.siteUrl}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* IsActive */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Aktif Mi?</label>
                <div className="col-sm-10">
                  <div className="custom-control custom-checkbox">
                    <input
                      type="checkbox"
                      id="isActive"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="custom-control-input"
                    />
                    <label className="custom-control-label" htmlFor="isActive">
                      Aktif
                    </label>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Diller</label>
                <div className="col-sm-10">
                  <div className="custom-control custom-checkbox">
                    <input
                      type="checkbox"
                      id="turkish"
                      name="turkish"
                      checked={formData.turkish}
                      onChange={handleChange}
                      className="custom-control-input"
                    />
                    <label className="custom-control-label" htmlFor="turkish">
                      Türkçe
                    </label>
                  </div>
                  <div className="custom-control custom-checkbox">
                    <input
                      type="checkbox"
                      id="english"
                      name="english"
                      checked={formData.english}
                      onChange={handleChange}
                      className="custom-control-input"
                    />
                    <label className="custom-control-label" htmlFor="english">
                      İngilizce
                    </label>
                  </div>
                  <div className="custom-control custom-checkbox">
                    <input
                      type="checkbox"
                      id="arabic"
                      name="arabic"
                      checked={formData.arabic}
                      onChange={handleChange}
                      className="custom-control-input"
                    />
                    <label className="custom-control-label" htmlFor="arabic">
                      Arapça
                    </label>
                  </div>
                </div>
              </div>

              {/* Phone URL */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Telefon URL</label>
                <div className="col-sm-10">
                  <input
                    type="text"
                    name="phoneUrl"
                    value={formData.phoneUrl}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Whatsapp URL */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Whatsapp URL</label>
                <div className="col-sm-10">
                  <input
                    type="text"
                    name="whatsappUrl"
                    value={formData.whatsappUrl}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Mail */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Mail</label>
                <div className="col-sm-10">
                  <input
                    type="email"
                    name="mailTo"
                    value={formData.mailTo}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="form-group row">
                <label className="col-sm-2 control-label">Konum</label>
                <div className="col-sm-10">
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="form-group row">
                <div className="col-sm-10 offset-sm-2">
                  <button type="submit" className="btn btn-primary">
                    Ayarları Kaydet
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

export default SettingsPage;
