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

            {/* Hizmetler Menüsü */}
            <li
              className={`has_sub ${openMenu === "services" ? "active" : ""}`}
            >
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("services");
                }}
              >
                <i className="mdi mdi-briefcase"></i> <span>Hizmetler</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "services"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "services" ? "block" : "none" }}
              >
                <li>
                  <Link to="/service-list">Hizmetleri Listele</Link>
                </li>
                <li>
                  <Link to="/add-service">Hizmet Ekle</Link>
                </li>
              </ul>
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
            {/* Referanslar */}
            <li
              className={`has_sub ${openMenu === "referans" ? "active" : ""}`}
            >
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("referans");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>Referanslar</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "referans"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "referans" ? "block" : "none" }}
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
            <li className={`has_sub ${openMenu === "faq" ? "active" : ""}`}>
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("faq");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>SSS</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "faq"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "faq" ? "block" : "none" }}
              >
                <li>
                  <Link to="/faq-list">SSS Listele</Link>
                </li>
                <li>
                  <Link to="/faq-add">SSS Ekle</Link>
                </li>
              </ul>
            </li>

            {/* Galeri */}
            <li className={`has_sub ${openMenu === "galeri" ? "active" : ""}`}>
              <a
                href="#"
                className="waves-effect"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu("galeri");
                }}
              >
                <i className="mdi mdi-layers"></i> <span>Galeri</span>
                <span className="float-right">
                  <i
                    className={
                      openMenu === "galeri"
                        ? "mdi mdi-chevron-down"
                        : "mdi mdi-chevron-right"
                    }
                  ></i>
                </span>
              </a>

              <ul
                className="list-unstyled"
                style={{ display: openMenu === "galeri" ? "block" : "none" }}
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
            <li className={`has_sub ${openMenu === "ui" ? "active" : ""}`}>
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
