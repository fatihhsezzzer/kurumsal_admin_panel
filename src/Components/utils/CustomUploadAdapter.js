// src/utils/CustomUploadAdapter.js
import api from "./../../api/axios";

export default class CustomUploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  async upload() {
    const data = new FormData();
    const file = await this.loader.file;
    data.append("file", file);

    return api
      .post("/api/blog/upload", data, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        return {
          default: res.data.url, // backend resim URL'ini döndürecek
        };
      });
  }

  abort() {
    // gerekirse cancel token ile implement edebilirsin
  }
}
