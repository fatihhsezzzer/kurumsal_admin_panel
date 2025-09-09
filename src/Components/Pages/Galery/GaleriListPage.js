import React, { useEffect, useState } from "react";
import axios from "../../../api/axios";
import AlertService from "../../common/AlertService";

const GaleriList = () => {
  const [items, setItems] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    try {
      const res = await axios.get("/galeri");
      setItems(res.data);
    } catch (err) {
      AlertService.error("Galeriler yüklenemedi ❌");
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const res = await axios.get("/galeritag");
      setTags(res.data);
    } catch (err) {
      AlertService.error("Etiketler alınamadı ❌");
    }
  };

  useEffect(() => {
    fetchTags();
    fetchImages();
  }, []);

  const handleDelete = (id) => {
    AlertService.confirm(
      "Silme Onayı",
      "Bu resmi silmek istediğinize emin misiniz?",
      async () => {
        try {
          await axios.delete(`/galeri/${id}`);
          AlertService.success("Resim silindi ✅");
          setItems((prev) => prev.filter((x) => x.galeriId !== id));
        } catch {
          AlertService.error("Resim silinemedi ❌");
        }
      }
    );
  };

  const filteredItems = selectedTag
    ? items.filter((x) => x.tagName === selectedTag)
    : items;

  return (
    <>
      {/* Filtre alanı */}
      <div className="form-group mb-4">
        <label>Etikete Göre Filtrele</label>
        <select
          className="form-control"
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
        >
          <option value="">Tümü</option>
          {tags.map((tag) => (
            <option key={tag.galeriTagId} value={tag.tagName}>
              {tag.tagName}
            </option>
          ))}
        </select>
      </div>

      {/* Resim kartları */}
      <div className="row">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div key={item.galeriId} className="col-md-4 col-lg-3 mb-4">
              <div className="card border-0 shadow-sm h-100 position-relative">
                <img
                  src={item.galeriImagePath}
                  alt={item.imageTitle}
                  className="card-img-top rounded-top"
                  style={{ objectFit: "cover", height: "200px" }}
                />
                <div className="card-body d-flex flex-column">
                  <h6 className="text-truncate mb-2">{item.imageTitle}</h6>
                  <small className="text-muted mb-3">
                    {item.tagName || "Etiket yok"}
                  </small>
                  <button
                    className="btn btn-outline-danger btn-sm mt-auto"
                    onClick={() => handleDelete(item.galeriId)}
                  >
                    🗑 Sil
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-info text-center">
              {loading ? "Yükleniyor..." : "Görüntülenecek resim bulunamadı."}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GaleriList;
