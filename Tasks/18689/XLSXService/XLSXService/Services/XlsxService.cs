using System;
using System.IO;
using System.Collections.Generic;
using ClosedXML.Excel;
using XLSXService.Commons;
using System.Threading.Tasks;
using System.Reflection;
using System.Reflection.Metadata;

namespace XLSXService.Services
{
    public class XlsxService : IXlsxService
    {
        public XlsxService() : base()
        {

        }

        public async Task<MemoryStream> ToSimpleTable(IDictionary<string, object> data)
        {
            var stream = new MemoryStream();

            using (var workbook = new XLWorkbook())
            {
                foreach (var key in data.Keys)
                {
                    ProcessSheet(data, key, workbook);
                }

                workbook.SaveAs(stream);
            }

            return stream;
        }

        private void ProcessSheet(IDictionary<string, object> data, string key, XLWorkbook workbook)
        {
            var worksheet = workbook.Worksheets.Add(key);
            var sheetData = data[key];

            if(sheetData is System.Text.Json.JsonValueKind.Array)
            {
                ProcessSheetArrayData(((Array)sheetData), worksheet);
            }
        }

        private void ProcessSheetArrayData(Array sheetData, IXLWorksheet worksheet)
        {
            for (var index = 0; index < sheetData.Length; index++)
            {
                worksheet.Cells($"A{index}").Value = sheetData.GetValue(index);
            }
        }

        public async Task<MemoryStream> Planilhao(List<object> data)
        {
            var stream = new MemoryStream();

            using (var workbook = new XLWorkbook())
            {
                var worksheet = workbook.Worksheets.Add("PlanilhaoMalandra");

                if(data.Count == 0)
                {
                    throw new Exception("Can't be null either empty");
                }

                // TODO Build sheet header
                //var names = new List<string>();
                //foreach (PropertyInfo property in propertiesInfo)
                //{
                //    names.Add(property.Name);
                //}
                //return names;

                var properties = ExtractClassPropertyNames(data[0]);

                for (var rowIndex = 0; rowIndex < data.Count; rowIndex++)
                {
                    var row = data[rowIndex];
                    for (var column = 0; column < properties.Length; column++)
                    {
                        // TODO Convert index to letter. E.g: 1 -> A, 2 -> B, 3 -> C, etc...
                        worksheet.Cells($"{column}{rowIndex}").Value =
                            properties.GetValue(column);
                    }
                }

                workbook.SaveAs("caminho_do_arquivo.xlsx");
            }

            return stream;
        }

        private PropertyInfo[] ExtractClassPropertyNames(object item)
        {
            var metadataItem = item;
            var propertiesInfo = metadataItem.GetType().GetProperties();
            return propertiesInfo;
        }
    }
}
