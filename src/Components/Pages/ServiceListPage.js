import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

const ServiceList = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get("/service");
      // Sıralama numarasına göre sırala
      const sortedServices = response.data.sort(
        (a, b) => a.orderNumber - b.orderNumber
      );
      setServices(sortedServices);
    } catch (err) {
      AlertService.error("Hizmetler yüklenirken hata oluştu ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bu hizmeti silmek istediğinize emin misiniz?")) {
      try {
        await axios.delete(`/service/${id}`);
        AlertService.success("Hizmet başarıyla silindi ✅");
        fetchServices();
      } catch (err) {
        AlertService.error("Hizmet silinirken hata oluştu ❌");
      }
    }
  };

  // Sıralama değiştiğinde çağrılacak fonksiyon
  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(services);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Yeni sıralamayı state'e uygula
    setServices(items);

    // Yeni sıra numaralarını hesapla ve güncelle
    const updatedServices = items.map((service, index) => ({
      ...service,
      orderNumber: index + 1,
    }));

    try {
      // Backend'e sıralama güncellemesini gönder
      await axios.post("/service/reorder", {
        services: updatedServices.map((s) => ({
          id: s.id,
          orderNumber: s.orderNumber,
        })),
      });
      AlertService.success("Sıralama güncellendi ✅");
    } catch (err) {
      AlertService.error("Sıralama güncellenirken hata oluştu ❌");
      // Hata durumunda orijinal listeyi geri yükle
      fetchServices();
    }
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="card-title">Hizmet Listesi</h4>
              <Link to="/add-service" className="btn btn-primary">
                Yeni Hizmet Ekle
              </Link>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th style={{ width: "50px" }}></th>
                      <th>ID</th>
                      <th>Resim</th>
                      <th>Başlık (TR)</th>
                      <th>Başlık (EN)</th>
                      <th>Başlık (AR)</th>
                      <th>Durum</th>
                      <th>İşlemler</th>
                    </tr>
                  </thead>
                  <Droppable droppableId="services">
                    {(provided) => (
                      <tbody
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                      >
                        {services.map((service, index) => (
                          <Draggable
                            key={service?.id?.toString() || `service-${index}`}
                            draggableId={
                              service?.id?.toString() || `service-${index}`
                            }
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <tr
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={{
                                  ...provided.draggableProps.style,
                                  background: snapshot.isDragging
                                    ? "#f8f9fa"
                                    : "white",
                                }}
                              >
                                <td>
                                  <i
                                    className="mdi mdi-drag-vertical"
                                    style={{ cursor: "move", color: "#666" }}
                                  ></i>
                                </td>
                                <td>{service.id}</td>
                                <td>
                                  <img
                                    src={
                                      service.imageUrl ||
                                      "assets/images/placeholder.jpg"
                                    }
                                    alt={service.titleTr}
                                    className="rounded"
                                    style={{
                                      width: "50px",
                                      height: "50px",
                                      objectFit: "cover",
                                    }}
                                  />
                                </td>
                                <td>{service.titleTr}</td>
                                <td>{service.titleEn}</td>
                                <td>{service.titleAr}</td>
                                <td>
                                  <span
                                    className={`badge badge-${
                                      service.isActive ? "success" : "danger"
                                    }`}
                                  >
                                    {service.isActive ? "Aktif" : "Pasif"}
                                  </span>
                                </td>
                                <td>
                                  <Link
                                    to={`/edit-service/${service.id}`}
                                    className="btn btn-info btn-sm mr-2"
                                  >
                                    Düzenle
                                  </Link>
                                  <button
                                    onClick={() => handleDelete(service.id)}
                                    className="btn btn-danger btn-sm"
                                  >
                                    Sil
                                  </button>
                                </td>
                              </tr>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </tbody>
                    )}
                  </Droppable>
                </table>
              </div>
            </DragDropContext>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceList;
