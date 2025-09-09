import React, { useEffect, useState } from "react";
import axios from "../../../api/axios";
import AlertService from "../../common/AlertService";

const ReferenceList = () => {
  const [references, setReferences] = useState([]);

  const fetchReferences = async () => {
    try {
      const res = await axios.get("/reference");
      setReferences(res.data);
    } catch {
      AlertService.error("Referanslar yüklenemedi ❌");
    }
  };

  useEffect(() => {
    fetchReferences();
  }, []);

  const handleDelete = (id) => {
    AlertService.confirm("Silme Onayı", "Referans silinsin mi?", async () => {
      try {
        await axios.delete(`/reference/${id}`);
        AlertService.success("Referans silindi ✅");
        setReferences((prev) => prev.filter((r) => r.referenceId !== id));
      } catch {
        AlertService.error("Referans silinemedi ❌");
      }
    });
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="mb-4">Referans Listesi</h4>

        <div className="row">
          {references.length > 0 ? (
            references.map((ref) => (
              <div key={ref.referenceId} className="col-md-3 mb-4">
                <div className="card shadow-sm text-center p-3">
                  <img
                    src={ref.referenceLogo}
                    alt={ref.referenceName}
                    className="img-fluid mb-2"
                    style={{ maxHeight: "100px", objectFit: "contain" }}
                  />
                  <h6 className="mb-1">{ref.referenceName}</h6>
                  <a
                    href={ref.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="small text-primary d-block mb-2"
                  >
                    {ref.referenceUrl}
                  </a>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(ref.referenceId)}
                  >
                    Sil
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-info text-center">
                Henüz referans eklenmemiş.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReferenceList;
