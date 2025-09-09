import React, { useEffect, useState } from "react";
import axios from "../../../api/axios";
import AlertService from "../../common/AlertService";

const GaleriTagList = () => {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tagName, setTagName] = useState("");

  const fetchTags = async () => {
    try {
      const res = await axios.get("/galeritag");
      setTags(res.data);
    } catch (err) {
      AlertService.error("Etiketler yüklenemedi ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleDelete = (id) => {
    AlertService.confirm(
      "Onay",
      "Bu etiketi silmek istediğinize emin misiniz?",
      async () => {
        try {
          await axios.delete(`/galeritag/${id}`);
          AlertService.success("Etiket silindi ✅");
          setTags(tags.filter((t) => t.galeriTagId !== id));
        } catch (err) {
          AlertService.error(err.response?.data || "Silme işlemi başarısız ❌");
        }
      }
    );
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!tagName.trim()) {
      AlertService.warn("Etiket adı boş olamaz ⚠️");
      return;
    }

    try {
      await axios.post("/galeritag", tagName, {
        headers: { "Content-Type": "application/json" },
      });
      AlertService.success("Etiket eklendi ✅");
      setTagName("");
      fetchTags();
    } catch (err) {
      AlertService.error("Etiket eklenemedi ❌");
    }
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="mb-3">Galeri Etiketleri</h4>

        {/* Etiket Ekleme Formu */}
        <form onSubmit={handleAdd} className="form-inline mb-4">
          <input
            type="text"
            className="form-control mr-2"
            placeholder="Etiket adı girin"
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            ➕ Ekle
          </button>
        </form>

        {/* Etiket Listesi */}
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Etiket Adı</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {tags.length > 0 ? (
              tags.map((tag, i) => (
                <tr key={tag.galeriTagId}>
                  <td>{i + 1}</td>
                  <td>{tag.tagName}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(tag.galeriTagId)}
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center">
                  Etiket bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GaleriTagList;
