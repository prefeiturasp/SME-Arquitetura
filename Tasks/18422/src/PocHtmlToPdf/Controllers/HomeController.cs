using DinkToPdf.Contracts;
using Microsoft.AspNetCore.Mvc;
using PocHtmlToPdf.Models;
using Sme.Sgp.HtmlToPdf;
using Sme.Sgp.RazorReport;
using System.Diagnostics;
using System.Linq;
using System.Text;

namespace PocHtmlToPdf.Controllers
{
    public class HomeController : Controller
    {
        private readonly IConverter converter;

        public HomeController(IConverter converter)
        {
            this.converter = converter;
        }

        public IActionResult Index()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }

        public ActionResult GerarPdfTemplate()
        {
            PdfGenerator pdfGenerator = new PdfGenerator(converter);

            ModelRelatorio model = GenerateModel();

            string html = GerarHtmlCleiton();

            html = html.Replace("logo.png", Constants.LogoSme);

            byte[] bytes = pdfGenerator.ConvertToPdf(html);

            return File(bytes, "application/pdf", "relatorio-template.pdf");
        }

        public ActionResult GerarHtmlTemplate()
        {
            ModelRelatorio model = GenerateModel();

            string html = GerarHtmlCleiton();

            html = html.Replace("logo.png", Constants.LogoSme);

            return Content(html, "text/html");
        }

        public ActionResult GerarPdfDinamico()
        {
            PdfGenerator pdfGenerator = new PdfGenerator(converter);

            ModelRelatorio model = GenerateModel();

            var html = GerarHtml(model, 18, 1);

            html = html.Replace("logo.png", Constants.LogoSme);

            byte[] bytes = pdfGenerator.ConvertToPdf(html);

            return File(bytes, "application/pdf", "relatorio-csharp.pdf");
        }

        public ActionResult GerarHtmlDinamico()
        {
            ModelRelatorio model = GenerateModel();

            var html = GerarHtml(model, 18, 1);

            html = html.Replace("logo.png", Constants.LogoSme);

            return Content(html, "text/html");
        }

        public ActionResult GerarHtmlRazorDinamico()
        {
            ModelRelatorio model = GenerateModel();

            var html = GerarHtmlRazorCleiton(model);

            html = html.Replace("logo.png", Constants.LogoSme);

            return Content(html, "text/html");
        }

        public ActionResult GerarPdfRazorDinamico()
        {
            PdfGenerator pdfGenerator = new PdfGenerator(converter);

            ModelRelatorio model = GenerateModel();

            var html = GerarHtmlRazorCleiton(model);

            html = html.Replace("logo.png", Constants.LogoSme);

            byte[] bytes = pdfGenerator.ConvertToPdf(html);

            return File(bytes, "application/pdf", "relatorio-razor.pdf");
        }

        private string GerarHtmlRazorCleiton(ModelRelatorio model)
        {
            var nomeDoArquivoDoTemplate = "relatorioAta.cshtml";

            var templateBruto = System.IO.File.ReadAllText(nomeDoArquivoDoTemplate);

            var processor = new RazorProcessor();

            var templateProcessado = processor.ProcessarTemplate(model, templateBruto);

            return templateProcessado;
        }

        private string GerarHtmlCleiton()
        {
            string html = @"<!DOCTYPE html><html lang='pt-BR'> <head> <meta charset='UTF-8' /> <meta name='viewport' content='width=device-width, initial-scale=1.0' /> <link rel='stylesheet' href='relatorioAta.css' /> <title>Realtório Atas de Conselho</title> </head> <style> @page { size: landscape;}.body-rel-atas { font-family: Roboto, sans-serif; color: #42474a;}.margin-rel-atas { margin: 10px;}.titulo-sgp { text-align: right; font-size: 14px; font-weight: bold;}.titulo-ata { text-align: right; font-size: 14.5px; margin-top: 7px;}.img-logo-sgp { height: 64px; float: left;}.header-pagina { margin-top: 33px; margin-bottom: 22px;}.header-pagina td { text-align: left;}.campo-dre { width: 395px;}.campo-ue { width: 485px;}.campo-turma { width: 188px;}.campo-data-ano { width: 188px; border-top: none;}.campo-ciclo { width: 692px; border-top: none;}table { display: table; width: 100%; border-color: #42474a; empty-cells: show; border: none; border-collapse: collapse;}thead { background-color: #f3f3f3;}th { border: 1px solid #42474a; font-weight: normal;}td { border: 1px solid #42474a; text-align: center;}.tabela-alunos tr { font-size: 7px; height: 28px;}.fonte-10 { font-size: 10px !important;}.fonte-8 { font-size: 8px !important;}.fonte-14 { font-size: 14px !important;}.tamanho-30 { width: 30px !important;}.tamanho-175 { width: 175px !important;}.alinhar-esquerda { text-align: left;}.alinhar-centro { text-align: center;}.rodape-rel-atas { margin-top: 10px; font-size: 9px; font-weight: bold;}.titulo-sgp-rodape { float: left;}.contador-pagina { float: right; font-size: 15px;} </style> <body class='body-rel-atas'> <div class='margin-rel-atas'> <div> <img class='img-logo-sgp' src='logo.png' alt='Logo SGP' /> </div> <div class='titulo-sgp'>SGP - Sistema de gestão Pedagógica</div> <div class='titulo-ata'>ATA FINAL DE RESULTADOS</div> <div class='fonte-14 header-pagina'> <table> <tbody> <tr> <td class='campo-dre'>DRE:</td> <td class='campo-ue'>UE:</td> <td class='campo-turma'>TURMA:</td> </tr> </tbody> </table> <table> <tbody> <tr> <td class='campo-ciclo'>CICLO:</td> <td class='campo-data-ano'>ANO LETIVO:</td> <td class='campo-data-ano'>DATA:</td> </tr> </tbody> </table> </div> <table class='tabela-alunos'> <thead> <tr class='fonte-10'> <th rowspan='2' colspan='2'></th> <th colspan='58'>BASE NACIONAL</th> </tr> <tr class='fonte-10'> <th colspan='8'>Língua Portuguesa</th> <th colspan='8'>Matemática</th> <th colspan='8'>Ciência</th> <th colspan='8'>Geografia</th> <th colspan='8'>História</th> <th colspan='8'>Filosofia</th> <th colspan='8'>Física</th> </tr> <tr> <!--------------------Língua Portuguesa----------------------> <th class='fonte-10 tamanho-30 alinhar-centro'>Nº</th> <th class='fonte-10 tamanho-175 alinhar-esquerda'>Nome</th> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> <!---------------------Matemática--------------------> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> <!---------------------Ciência--------------------> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> <!---------------------Geografia--------------------> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> <!---------------------História--------------------> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> <!---------------------Filosofia--------------------> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> <!---------------------Física--------------------> <th>1º</th> <th>2º</th> <th>3º</th> <th>4º</th> <th>SF</th> <th>F</th> <th>CA</th> <th>%</th> </tr> </thead> <tbody> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> <tr> <td class='alinhar-centro'>1</td> <td class='alinhar-esquerda fonte-8'>Antonio Amaral</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> <td>10,0</td> </tr> </tbody> </table> <footer class='rodape-rel-atas'> <div class='titulo-sgp-rodape'> SGP - SISTEMA DE GESTÃO PEDAGÓGICA | ATA FINAL DE RESULTADOS </div> <div class='contador-pagina'>1/3</div> </footer> </div> </body></html>";

            return html;
        }

        private string GerarHtml(ModelRelatorio model, int quantidadeLinhasPorPagina, int qtdLateral)
        {
            StringBuilder sb = new StringBuilder();

            var qtdPaginasVertical = 100 / quantidadeLinhasPorPagina;
            var qtdPaginasHorizontal = 20 / 7;
            //dividir json em grupos de 18;

            // para cada grupo de 18
            for (int i = 0; i < qtdLateral; i++)
            {
                sb.AppendLine(@"<!DOCTYPE html><html lang=""pt-BR"">");
                sb.AppendLine("<head><meta charset='UTF-8'><meta name='viewport' content='width=device-width, initial-scale=1.0'><title>Realtório Atas de Conselho</title></head>");
                sb.AppendLine(@"<body class=""body-rel-atas""><div class=""margin-rel-atas"">");

                sb.AppendLine(@"<style>@page{size:landscape}.body-rel-atas{font-family:Roboto,sans-serif;width:100%}.margin-rel-atas{margin:10px}.titulo-sgp{text-align:right;font-size:14px;font-weight:700}.titulo-ata{text-align:right;font-size:14.5px;margin-top:7px}.img-logo-sgp{height:64px;float:left}.header-pagina{margin-top:33px;margin-bottom:22px}.header-pagina td{text-align:left}.campo-dre{width:395px}.campo-ue{width:485px}.campo-turma{width:188px}.campo-data-ano{width:188px;border-top:none}.campo-ciclo{width:692px;border-top:none}table{display:table;width:100%;border-color:#42474a;empty-cells:show;border:none;border-collapse:collapse}thead{background-color:#f3f3f3}th{border:1px solid #42474a;font-weight:400}td{border:1px solid #42474a;text-align:center}.tabela-alunos tr{font-size:7px;height:28px}.fonte-10{font-size:10px!important}.fonte-8{font-size:8px!important}.fonte-14{font-size:14px!important}.tamanho-30{width:30px!important}.tamanho-175{width:175px!important}.alinhar-esquerda{text-align:left}.alinhar-centro{text-align:center}.rodape-rel-atas{margin-top:10px;font-size:9px;font-weight:700}.titulo-sgp-rodape{float:left}.contador-pagina{float:right;font-size:15px}</style>");

                sb.AppendLine("<div> <img class='img-logo-sgp' src='logo.png' alt='Logo SGP' /> </div> <div class='titulo-sgp'>SGP - Sistema de gestão Pedagógica</div> <div class='titulo-ata'>ATA FINAL DE RESULTADOS</div> <div class='fonte-14 header-pagina'> <table> <tbody> <tr> <td class='campo-dre'>DRE:</td> <td class='campo-ue'>UE:</td> <td class='campo-turma'>TURMA:</td> </tr> </tbody> </table> <table> <tbody> <tr> <td class='campo-ciclo'>CICLO:</td> <td class='campo-data-ano'>ANO LETIVO:</td> <td class='campo-data-ano'>DATA:</td> </tr> </tbody> </table> </div>");


                sb.AppendLine(@"<table class=""tabela-alunos"">");

                GerarCabecalho(sb, i);

                sb.AppendLine("<tbody>");

                for (int j = 0; j < quantidadeLinhasPorPagina; j++)
                {
                    GerarLinha(i, j, sb, null);
                }

                sb.AppendLine("</tbody>");
                sb.AppendLine("</table>");

                sb.AppendLine(@"</div><div style=""page-break-after: always;""></body>");

                sb.AppendLine("</html>");
            }

            return sb.ToString();
        }

        private static void GerarCabecalho(StringBuilder sb, int paginaHorizontal)
        {
            // cabeçalho da pagina 1
            sb.Append("<thead>");
            sb.Append(@"<tr class=""fonte-10"">");
            sb.AppendLine(@"<th rowspan=""2"" colspan=""2""></th>");
            sb.AppendLine(@"<th colspan=""58"">BASE NACIONAL</th>");
            sb.Append("</tr>");
            sb.Append(@"<tr class=""fonte-10"">");
            sb.AppendLine(@"<th colspan=""8"">Língua Portuguesa</th>");
            sb.AppendLine(@"<th colspan=""8"">Matemática</th>");
            sb.AppendLine(@"<th colspan=""8"">Ciência</th>");
            sb.AppendLine(@"<th colspan=""8"">Geografia</th>");
            sb.AppendLine(@"<th colspan=""8"">História</th>");
            sb.AppendLine(@"<th colspan=""8"">Filosofia</th>");
            sb.AppendLine(@"<th colspan=""8"">Física</th>");
            sb.Append("</tr>");
            sb.Append("</thead>");
        }

        private static void GerarLinha(int indicePagina, int indiceAluno, StringBuilder sb, Linha linha)
        {
            sb.AppendLine($@"<tr>");

            sb.AppendLine($@"<td class=""alinhar-centro"">{indiceAluno}</td>");
            sb.Append($@"<td class=""alinhar-esquerda fonte-8"">Fulano</td>");

            for (int i = 0; i < 56; i++)
            {
                sb.Append($@"<td>10,0</td>");
            }

            sb.AppendLine($@"</tr>");
        }

        private static ModelRelatorio GenerateModel()
        {
            ModelRelatorio model = new ModelRelatorio();

            return model;
        }
    }
}
