import React, { useState, useEffect } from "react";
import { useSettings } from "../../context/SettingsContext";

const SiteSettingsPage = () => {
  const { settings, loading, updateSettings } = useSettings();
  const [formData, setFormData] = useState({
    siteUrl: "",
    isActive: true,
    isServiceHasImage: true,
    isBlogCategoryOn: true,
    turkish: true,
    english: false,
    french: false,
    german: false,
    arabic: false,
    phoneNumber: "",
    mailTo: "",
    location: "",
    whatsappNumber: "",
    isLinkedinOn: false,
    linkedinUrl: "",
    isWhatsappOn: false,
    isInstagramOn: false,
    instagramUrl: "",
    isFacebookOn: false,
    facebookUrl: "",
    isTwitterOn: false,
    twitterUrl: "",
    isYoutubeOn: false,
    youtubeUrl: "",
    isTelegramOn: false,
    telegramUrl: "",
    isGithubOn: false,
    githubUrl: "",
    isBehanceOn: false,
    behanceUrl: "",
    isDribbbleOn: false,
    dribbbleUrl: "",
    isMediumOn: false,
    mediumUrl: "",
    isSkypeOn: false,
    skypeUrl: "",
    isDiscordOn: false,
    discordUrl: "",
    isTiktokOn: false,
    tiktokUrl: "",
    isPinterestOn: false,
    pinterestUrl: "",
  });

  useEffect(() => {
    if (settings) setFormData(settings);
  }, [settings]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await updateSettings(formData);
    if (success) window.history.back();
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div
      className="container-fluid d-flex flex-column p-0"
      style={{ height: "100vh" }}
    >
      {/* Sticky Header */}
      <div
        className="sticky-top bg-white shadow-sm py-3 px-4 d-flex justify-content-between align-items-center border-bottom"
        style={{ zIndex: 1050 }}
      >
        <div className="d-flex align-items-center">
          <i className="fas fa-cog fa-2x text-primary mr-3"></i>
          <div>
            <h4 className="mb-0 font-weight-bold text-primary">
              Site Ayarları
            </h4>
            <small className="text-muted">
              Sitenizin genel ayarlarını buradan yönetebilirsiniz
            </small>
          </div>
        </div>
        <div>
          <button
            type="button"
            className="btn btn-outline-secondary mr-2"
            onClick={() => window.history.back()}
          >
            <i className="fas fa-times mr-1"></i> İptal
          </button>
          <button
            form="settingsForm"
            type="submit"
            className="btn btn-primary px-4"
          >
            <i className="fas fa-save mr-1"></i> Kaydet
          </button>
        </div>
      </div>

      {/* Form İçeriği */}
      <div className="flex-grow-1 overflow-auto bg-light py-4 px-3">
        <form
          id="settingsForm"
          onSubmit={handleSubmit}
          className="needs-validation"
          noValidate
        >
          <div className="card border-0 shadow-sm mb-4 bg-white">
            <div className="card-body">
              <h5 className="card-title d-flex align-items-center text-primary">
                <i className="fas fa-sliders-h mr-2"></i>
                Genel Ayarlar
              </h5>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Site URL</label>
                    <div className="input-group">
                      <div className="input-group-prepend">
                        <span className="input-group-text bg-light border-right-0">
                          <i className="fas fa-globe text-primary"></i>
                        </span>
                      </div>
                      <input
                        type="url"
                        name="siteUrl"
                        value={formData.siteUrl}
                        onChange={handleChange}
                        className="form-control border-left-0"
                        style={{ borderRadius: "0 4px 4px 0" }}
                        placeholder="https://example.com"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="custom-control custom-switch mt-4">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="custom-control-input"
                      id="isActive"
                    />
                    <label
                      className="custom-control-label d-flex align-items-center"
                      htmlFor="isActive"
                    >
                      <span className="mr-2">Site Aktif</span>
                      <small className="text-muted">
                        {formData.isActive ? "(Yayında)" : "(Bakım Modu)"}
                      </small>
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="isServiceHasImage"
                      checked={formData.isServiceHasImage}
                      onChange={handleChange}
                      className="form-check-input"
                      id="isServiceHasImage"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="isServiceHasImage"
                    >
                      Hizmetlerde Resim Göster
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="isBlogCategoryOn"
                      checked={formData.isBlogCategoryOn}
                      onChange={handleChange}
                      className="form-check-input"
                      id="isBlogCategoryOn"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="isBlogCategoryOn"
                    >
                      Blog Kategorilerini Aktif Et
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Dil Ayarları */}
          <div className="card border-0 shadow-sm mb-4 bg-white">
            <div className="card-body">
              <h5 className="card-title d-flex align-items-center text-primary">
                <i className="fas fa-language mr-2"></i>
                Dil Ayarları
              </h5>
              <div className="row">
                <div className="col-md-12">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="turkish"
                      checked={formData.turkish}
                      onChange={handleChange}
                      className="form-check-input"
                      id="turkish"
                    />
                    <label className="form-check-label" htmlFor="turkish">
                      Türkçe
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="english"
                      checked={formData.english}
                      onChange={handleChange}
                      className="form-check-input"
                      id="english"
                    />
                    <label className="form-check-label" htmlFor="english">
                      İngilizce
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="french"
                      checked={formData.french}
                      onChange={handleChange}
                      className="form-check-input"
                      id="french"
                    />
                    <label className="form-check-label" htmlFor="french">
                      Fransızca
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="german"
                      checked={formData.german}
                      onChange={handleChange}
                      className="form-check-input"
                      id="german"
                    />
                    <label className="form-check-label" htmlFor="german">
                      Almanca
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="arabic"
                      checked={formData.arabic}
                      onChange={handleChange}
                      className="form-check-input"
                      id="arabic"
                    />
                    <label className="form-check-label" htmlFor="arabic">
                      Arapça
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* İletişim Bilgileri */}
          <div className="card border-0 shadow-sm mb-4 bg-white">
            <div className="card-body">
              <h5 className="card-title d-flex align-items-center text-primary">
                <i className="fas fa-address-card mr-2"></i>
                İletişim Bilgileri
              </h5>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Telefon Numarası</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="+90 xxx xxx xx xx"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>WhatsApp Numarası</label>
                    <input
                      type="tel"
                      name="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="+90 xxx xxx xx xx"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>E-posta</label>
                    <input
                      type="email"
                      name="mailTo"
                      value={formData.mailTo}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="ornek@domain.com"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Adres</label>
                    <textarea
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="form-control"
                      rows="3"
                      placeholder="Firma adresi"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Sosyal Medya */}
          <div className="card border-0 shadow-sm mb-4 bg-white">
            <div className="card-body">
              <h5 className="card-title d-flex align-items-center text-primary">
                <i className="fas fa-share-alt mr-2"></i>
                Sosyal Medya
              </h5>

              {/* LinkedIn */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isLinkedinOn"
                    checked={formData.isLinkedinOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isLinkedinOn"
                  />
                  <label className="form-check-label" htmlFor="isLinkedinOn">
                    LinkedIn
                  </label>
                </div>
                {formData.isLinkedinOn && (
                  <input
                    type="url"
                    name="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="LinkedIn URL"
                  />
                )}
              </div>

              {/* Instagram */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isInstagramOn"
                    checked={formData.isInstagramOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isInstagramOn"
                  />
                  <label className="form-check-label" htmlFor="isInstagramOn">
                    Instagram
                  </label>
                </div>
                {formData.isInstagramOn && (
                  <input
                    type="url"
                    name="instagramUrl"
                    value={formData.instagramUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Instagram URL"
                  />
                )}
              </div>

              {/* Facebook */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isFacebookOn"
                    checked={formData.isFacebookOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isFacebookOn"
                  />
                  <label className="form-check-label" htmlFor="isFacebookOn">
                    Facebook
                  </label>
                </div>
                {formData.isFacebookOn && (
                  <input
                    type="url"
                    name="facebookUrl"
                    value={formData.facebookUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Facebook URL"
                  />
                )}
              </div>

              {/* Twitter */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isTwitterOn"
                    checked={formData.isTwitterOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isTwitterOn"
                  />
                  <label className="form-check-label" htmlFor="isTwitterOn">
                    Twitter
                  </label>
                </div>
                {formData.isTwitterOn && (
                  <input
                    type="url"
                    name="twitterUrl"
                    value={formData.twitterUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Twitter URL"
                  />
                )}
              </div>

              {/* YouTube */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isYoutubeOn"
                    checked={formData.isYoutubeOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isYoutubeOn"
                  />
                  <label className="form-check-label" htmlFor="isYoutubeOn">
                    YouTube
                  </label>
                </div>
                {formData.isYoutubeOn && (
                  <input
                    type="url"
                    name="youtubeUrl"
                    value={formData.youtubeUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="YouTube URL"
                  />
                )}
              </div>

              {/* GitHub */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isGithubOn"
                    checked={formData.isGithubOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isGithubOn"
                  />
                  <label className="form-check-label" htmlFor="isGithubOn">
                    GitHub
                  </label>
                </div>
                {formData.isGithubOn && (
                  <input
                    type="url"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="GitHub URL"
                  />
                )}
              </div>

              {/* Behance */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isBehanceOn"
                    checked={formData.isBehanceOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isBehanceOn"
                  />
                  <label className="form-check-label" htmlFor="isBehanceOn">
                    Behance
                  </label>
                </div>
                {formData.isBehanceOn && (
                  <input
                    type="url"
                    name="behanceUrl"
                    value={formData.behanceUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Behance URL"
                  />
                )}
              </div>

              {/* Dribbble */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isDribbbleOn"
                    checked={formData.isDribbbleOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isDribbbleOn"
                  />
                  <label className="form-check-label" htmlFor="isDribbbleOn">
                    Dribbble
                  </label>
                </div>
                {formData.isDribbbleOn && (
                  <input
                    type="url"
                    name="dribbbleUrl"
                    value={formData.dribbbleUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Dribbble URL"
                  />
                )}
              </div>

              {/* Medium */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isMediumOn"
                    checked={formData.isMediumOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isMediumOn"
                  />
                  <label className="form-check-label" htmlFor="isMediumOn">
                    Medium
                  </label>
                </div>
                {formData.isMediumOn && (
                  <input
                    type="url"
                    name="mediumUrl"
                    value={formData.mediumUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Medium URL"
                  />
                )}
              </div>

              {/* Discord */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isDiscordOn"
                    checked={formData.isDiscordOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isDiscordOn"
                  />
                  <label className="form-check-label" htmlFor="isDiscordOn">
                    Discord
                  </label>
                </div>
                {formData.isDiscordOn && (
                  <input
                    type="url"
                    name="discordUrl"
                    value={formData.discordUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Discord URL"
                  />
                )}
              </div>

              {/* TikTok */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isTiktokOn"
                    checked={formData.isTiktokOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isTiktokOn"
                  />
                  <label className="form-check-label" htmlFor="isTiktokOn">
                    TikTok
                  </label>
                </div>
                {formData.isTiktokOn && (
                  <input
                    type="url"
                    name="tiktokUrl"
                    value={formData.tiktokUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="TikTok URL"
                  />
                )}
              </div>

              {/* Pinterest */}
              <div className="social-media-item mb-3">
                <div className="form-check mb-2">
                  <input
                    type="checkbox"
                    name="isPinterestOn"
                    checked={formData.isPinterestOn}
                    onChange={handleChange}
                    className="form-check-input"
                    id="isPinterestOn"
                  />
                  <label className="form-check-label" htmlFor="isPinterestOn">
                    Pinterest
                  </label>
                </div>
                {formData.isPinterestOn && (
                  <input
                    type="url"
                    name="pinterestUrl"
                    value={formData.pinterestUrl}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Pinterest URL"
                  />
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SiteSettingsPage;
