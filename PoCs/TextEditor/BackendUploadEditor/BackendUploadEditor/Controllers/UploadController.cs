using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;
using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;

namespace BackendUploadEditor.Controllers
{
    [Route("api/v1/uploads")]
    [ApiController]
    public class UploadController : ControllerBase
    {
        [HttpPost("ckeditor")]
        public async Task<IActionResult> CkEditor([FromForm] IFormFile upload)
        {
            var nomeArquivo = Path.Combine("Imagens", upload.FileName);


            using (var stream = System.IO.File.Create(nomeArquivo))
            {
                await upload.CopyToAsync(stream);
            }

            return Ok(new
            {
                url = $"http://localhost:5000/imagens/{upload.FileName}"
            });
        }
    }



    [ApiController]
    [Route("file/upload")]
    public class JoditUploadController : ControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> Editor()
        {
            var filess = Request.Form.Files;
            var theFile = filess.FirstOrDefault();

            var nomeArquivo = $"{Guid.NewGuid()}-{theFile.FileName}";
            var caminhoArquivo = Path.Combine("Imagens", nomeArquivo);

            FileInfo dir = new FileInfo(caminhoArquivo);
            if (!dir.Exists)
            {
                dir.Directory.Create();
            }
            using (var stream = new FileStream(caminhoArquivo, FileMode.Create))
            {
                await theFile.CopyToAsync(stream);
            }

            string AppBaseUrl = $"{Request.Scheme}://{Request.Host}{Request.PathBase}";

            return Ok(new
            {
                success = true,
                data = new
                {
                    files = new[] { nomeArquivo },
                    baseurl = $"{AppBaseUrl}/imagens/",
                    message = "",
                    error = "",
                    path = $"{AppBaseUrl}/imagens/{nomeArquivo}"
                }
            });
        }
    }
}
