using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using XLSXService.Commons;

namespace XLSXService.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class XLSXController : ControllerBase
    {
        private readonly string XLSX_MIME_NAME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

        private readonly ILogger<XLSXController> _logger;

        private IXlsxService _xlsxService;

        public XLSXController(ILogger<XLSXController> logger, IXlsxService xlsxService)
        {
            _logger = logger;
            _xlsxService = xlsxService;
        }

        [HttpPost("simple-table")]
        public async Task<IActionResult> ToSimpleTable([FromBody] IDictionary<string, object> data)
        {
            MemoryStream stream = await _xlsxService.ToSimpleTable(data);
            return File(stream.ToArray(), XLSX_MIME_NAME, "report.xlsx");
        }

        [HttpPost("complex-table")]
        public async Task<IActionResult> ToComplexTable([FromBody] List<object> data)
        {
            MemoryStream stream = await _xlsxService.Planilhao(data);
            return File(stream.ToArray(), XLSX_MIME_NAME, "report.xlsx");
        }
    }
}
