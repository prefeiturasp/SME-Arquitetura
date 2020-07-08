using System;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;

namespace XLSXService.Commons
{
    public interface IXlsxService
    {
        public Task<MemoryStream> ToSimpleTable(IDictionary<String, object> data);

        public Task<MemoryStream> Planilhao(List<object> data);
    }
}
