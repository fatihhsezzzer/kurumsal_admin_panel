import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import AlertService from "../common/AlertService";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("/blog");
      setBlogs(res.data);
    } catch (err) {
      AlertService.error("Bloglar yüklenemedi ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = (id) => {
    AlertService.confirm(
      "Onay",
      "Bu blogu silmek istediğinize emin misiniz?",
      async () => {
        try {
          await axios.delete(`/blog/${id}`);
          AlertService.success("Blog başarıyla silindi ✅");
          setBlogs(blogs.filter((b) => b.blogId !== id));
        } catch (err) {
          AlertService.error("Blog silinirken hata oluştu ❌");
        }
      }
    );
  };

  const handleEdit = (id) => {
    navigate(`/blog-add/${id}`);
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div className="page-content-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12">
            <div className="page-title-box">
              <div className="btn-group float-right">
                <ol className="breadcrumb hide-phone p-0 m-0">
                  <li className="breadcrumb-item">
                    <a href="#">Blog</a>
                  </li>
                  <li className="breadcrumb-item active">Liste</li>
                </ol>
              </div>
              <h4 className="page-title">Blog Listesi</h4>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="row">
          <div className="col-12">
            <div className="card m-b-30">
              <div className="card-body">
                <h4 className="mt-0 header-title">Bloglar</h4>
                <p className="text-muted m-b-30 font-14">
                  Blogları buradan düzenleyebilir veya silebilirsiniz.
                </p>

                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Başlık (TR)</th>
                      <th>Yazar</th>
                      <th>Tarih</th>
                      <th>İşlemler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogs.length > 0 ? (
                      blogs.map((blog, index) => (
                        <tr key={blog.blogId}>
                          <td>{index + 1}</td>
                          <td>{blog.titleTr || "-"}</td>
                          <td>{blog.author}</td>
                          <td>{blog.date}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-info mr-2"
                              onClick={() => handleEdit(blog.blogId)}
                            >
                              Düzenle
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(blog.blogId)}
                            >
                              Sil
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center">
                          Kayıt bulunamadı
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        {/* end row */}
      </div>
    </div>
  );
};

export default BlogList;
