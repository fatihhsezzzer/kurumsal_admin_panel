import React from "react";

export default function StarterPage() {
  return (
    <div className="page-content-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12">
            <div className="page-title-box">
              <div className="btn-group float-right">
                <ol className="breadcrumb hide-phone p-0 m-0">
                  <li className="breadcrumb-item">
                    <a href="#">Annex</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="#">Pages</a>
                  </li>
                  <li className="breadcrumb-item active">starter</li>
                </ol>
              </div>
              <h4 className="page-title">starter</h4>
            </div>
          </div>
        </div>
        {/* end page title end breadcrumb */}
      </div>
      {/* container */}
    </div>
  );
}
