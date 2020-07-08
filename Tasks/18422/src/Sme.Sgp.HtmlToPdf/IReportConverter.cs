using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Sme.Sgp.HtmlToPdf
{
    public interface IReportConverter
    {
        byte[] ConvertToPdf(string html);
    }
}
