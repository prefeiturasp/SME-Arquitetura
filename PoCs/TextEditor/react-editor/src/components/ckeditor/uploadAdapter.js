export class UploadAdapter {
  constructor(loader) {
    this.loader = loader;
  }

  upload() {
    return this.loader.file.then(
      (file) =>
        new Promise((resolve, reject) => {
          const data = new FormData();
          data.append("upload", file);
          var request = {
            method: "POST",
            mode: "cors",
            cache: "default",
            body: data,
          };

          fetch("http://localhost:5000/api/v1/uploads/ckeditor", request)
            .then((r) => {
              r.json().then((j) =>
                resolve({
                  default: j.url,
                })
              );
            })
            .catch((e) => {
              console.log("Erro ao enviar arquivo.");
            });
        })
    );
  }
  abort() {
    if (this.xhr) {
      this.xhr.abort();
    }
  }

  initRequest() {
    const xhr = (this.xhr = new XMLHttpRequest());
    xhr.open("POST", "https://localhost:5001/api/v1/uploads", true);
    xhr.responseType = "json";
  }

  initListeners(resolve, reject, file) {
    const { xhr } = this;
    const { loader } = this;
    const genericErrorText = `Couldn't upload file: ${file.name}.`;

    xhr.addEventListener("error", () => reject(genericErrorText));
    xhr.addEventListener("abort", () => reject());
    xhr.addEventListener("load", () => {
      const { response } = xhr;
      if (!response || response.error) {
        return reject(
          response && response.error ? response.error.message : genericErrorText
        );
      }
      resolve({
        default: response.url,
      });
    });

    if (xhr.upload) {
      xhr.upload.addEventListener("progress", (evt) => {
        if (evt.lengthComputable) {
          loader.uploadTotal = evt.total;
          loader.uploaded = evt.loaded;
        }
      });
    }
  }

  sendRequest(file) {
    const data = new FormData();
    data.append("upload", file);
    this.xhr.send(data);
  }
}
