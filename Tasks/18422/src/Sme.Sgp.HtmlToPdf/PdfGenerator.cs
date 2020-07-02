using DinkToPdf;
using DinkToPdf.Contracts;
using System;

namespace Sme.Sgp.HtmlToPdf
{
    public class PdfGenerator: IReportConverter
    {

        public readonly IConverter converter;

        public PdfGenerator(IConverter converter)
        {
            this.converter = converter;
        }

        public byte[] ConvertToPdf(string html)
        {
            var doc = new HtmlToPdfDocument()
            {
                GlobalSettings = {
                ColorMode = ColorMode.Color,
                Orientation = Orientation.Landscape,
                PaperSize = PaperKind.A4Plus,
            },
                Objects = {
                    new ObjectSettings() {
                        HtmlContent = html,
                        WebSettings = { DefaultEncoding = "utf-8" }
                    }
                }
            };

            byte[] pdf = converter.Convert(doc);

            return pdf;
        }
    }
}
