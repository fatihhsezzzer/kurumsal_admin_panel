import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className="left side-menu">
      <button
        type="button"
        className="button-menu-mobile button-menu-mobile-topbar open-left waves-effect"
      >
        <i className="ion-close"></i>
      </button>

      {/* LOGO */}
      <div className="topbar-left">
        <div className="text-center">
          <Link to="/" className="logo">
            <img
              src="/assets/images/softanabuyuk.png" // PNG yolunu buraya yaz
              alt="Logo"
              style={{ height: "40px" }} // yüksekliği ihtiyacına göre ayarla
            />
          </Link>
        </div>
      </div>

      <div className="sidebar-inner slimscrollleft">
        <div id="sidebar-menu">
          <ul>
            <li className="menu-title">Main</li>
            <li>
              <Link to="/" className="waves-effect">
                <i className="mdi mdi-airplay"></i>
                <span>Anasayfa</span>
              </Link>
            </li>
            <li>
              <Link to="/settings" className="waves-effect">
                <i className="mdi mdi-airplay"></i>
                <span>Site Ayarları</span>
              </Link>
            </li>
            <li>
              <Link to="/logo" className="waves-effect">
                <i className="mdi mdi-airplay"></i>
                <span>Logo</span>
              </Link>
            </li>

            {/* Blog */}
            <li className={`has_sub ${openMenu === "blog" ? "active" : ""}`}>
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("blog");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>Blog</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "blog"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "blog" ? "block" : "none" }}
              >
                <li>
                  <Link to="/blog-list">Blogları Listele</Link>
                </li>
                <li>
                  <Link to="/blog-add">Blog Ekle</Link>
                </li>
              </ul>
            </li>
            {/* Blog */}
            <li className={`has_sub ${openMenu === "blog" ? "active" : ""}`}>
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("blog");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>Referanslar</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "blog"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "blog" ? "block" : "none" }}
              >
                <li>
                  <Link to="/add-reference">Referans Ekle Listele</Link>
                </li>
                <li>
                  <Link to="/reference-list">Referanslar</Link>
                </li>
              </ul>
            </li>

            {/* Faq */}
            <li className={`has_sub ${openMenu === "blog" ? "active" : ""}`}>
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("blog");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>SSS</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "SSS"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "blog" ? "block" : "none" }}
              >
                <li>
                  <Link to="/faq-list">SSS Listele</Link>
                </li>
                <li>
                  <Link to="/faq-add">SSS Ekle</Link>
                </li>
              </ul>
            </li>

            {/* Galeri Tag */}
            {/* Faq */}
            <li className={`has_sub ${openMenu === "blog" ? "active" : ""}`}>
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("blog");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>Galeri</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "Galeri"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "blog" ? "block" : "none" }}
              >
                <li>
                  <Link to="/upload-galeri">Resim Ekle</Link>
                </li>
                <li>
                  <Link to="/galeri-list">Resimleri Listele</Link>
                </li>
                <li>
                  <Link to="/galeri-tag-list">Etiket Ekle</Link>
                </li>
              </ul>
            </li>

            {/* UI Elements */}
            <li className="has_sub">
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("ui");
                }}
              >
                <i className="mdi mdi-bullseye"></i> <span>UI Elements</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "ui"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              {openMenu === "ui" && (
                <ul className="list-unstyled">
                  <li>
                    <Link to="/ui-buttons">Buttons</Link>
                  </li>
                  <li>
                    <Link to="/ui-cards">Cards</Link>
                  </li>
                  <li>
                    <Link to="/ui-tabs-accordions">Tabs & Accordions</Link>
                  </li>
                  <li>
                    <Link to="/ui-modals">Modals</Link>
                  </li>
                  {/* diğer UI menüleri */}
                </ul>
              )}
            </li>
          </ul>
        </div>
        <div className="clearfix"></div>
      </div>
    </div>
  );
}
