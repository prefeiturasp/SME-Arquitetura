using Microsoft.CodeAnalysis.CSharp.Syntax;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace PocHtmlToPdf
{
    public class ModelRelatorio
    {
        public Cabecalho Cabecalho { get; set; }

        public List<GrupoMatriz> GruposMatriz { get; set; }

        public List<Linha> Linhas { get; set; }

        public ModelRelatorio()
        {
            List<Coluna> colunas = GerarColunasPadrao();

            Cabecalho = new Cabecalho
            {
                Dre = "Nome da Dre",
                Ue = "Nome da UE",
                Turma = "1A",
                Ciclo = "Ciclo XPTO",
                AnoLetivo = "2020",
                Data = DateTime.Now.ToShortDateString()
            };

            GruposMatriz = new List<GrupoMatriz>();

            GruposMatriz.Add(new GrupoMatriz
            {
                Id = 1,
                Nome = "Base Nacional",
                ComponentesCurriculares = GerarDisciplinasBaseNacional(colunas)
            });
            Linhas = GerarLinhas(18);
        }

        private List<Linha> GerarLinhas(int quantidade)
        {
            var linhas = new List<Linha>();

            for (int i = 0; i < quantidade; i++)
            {
                var aluno = new Linha
                {
                    Nome = $"Aluno {i}",
                    Celulas = GerarCelulas(56)
                };

                linhas.Add(aluno);
            };

            return linhas;
        }

        private List<Celula> GerarCelulas(int quantidade)
        {
            var r = new Random(Guid.NewGuid().GetHashCode());

            var list = new List<Celula>();

            for (int i = 1; i <= quantidade; i++)
            {
                var celula = new Celula
                {
                    GrupoMatriz = 1,
                    ComponenteCurricular = 1,
                    Coluna = i,
                    Valor = r.Next(0, 10).ToString("n1")
                };

                list.Add(celula);
            }

            return list;
        }

        private List<ComponenteCurricular> GerarDisciplinasBaseNacional(List<Coluna> colunas)
        {
            return new List<ComponenteCurricular>
                {
                    new ComponenteCurricular
                    {
                        Id = 1,
                        Nome = "Português",
                        Colunas = colunas
                    },
                    new ComponenteCurricular
                    {
                        Id = 2,
                        Nome = "Matemática",
                        Colunas = colunas
                    },
                    new ComponenteCurricular
                    {
                        Id = 3,
                        Nome = "Ciência",
                        Colunas = colunas
                    },
                    new ComponenteCurricular
                    {
                        Id = 4,
                        Nome = "Geografia",
                        Colunas = colunas
                    },
                    new ComponenteCurricular
                    {
                        Id = 5,
                        Nome = "História",
                        Colunas = colunas
                    },
                    new ComponenteCurricular
                    {
                        Id = 6,
                        Nome = "Filosofia",
                        Colunas = colunas
                    },
                    new ComponenteCurricular
                    {
                        Id = 7,
                        Nome = "Física",
                        Colunas = colunas
                    }
                };
        }

        private List<Coluna> GerarColunasPadrao()
        {
            return new List<Coluna>{
                            new Coluna
                            {
                                Id = 1,
                                Nome = "1º"
                            },
                            new Coluna
                            {
                                Id = 2,
                                Nome = "2º"
                            },
                            new Coluna
                            {
                                Id = 3,
                                Nome = "3º"
                            },
                            new Coluna
                            {
                                Id = 4,
                                Nome = "4º"
                            },
                            new Coluna
                            {
                                Id = 5,
                                Nome = "SF"
                            },
                            new Coluna
                            {
                                Id = 6,
                                Nome = "F"
                            },
                            new Coluna
                            {
                                Id = 7,
                                Nome = "CA"
                            },
                            new Coluna
                            {
                                Id = 8,
                                Nome = "%"
                            },
            };
        }
    }

    public class Cabecalho
    {
        public string Dre { get; set; }
        public string Ue { get; set; }
        public string Turma { get; set; }
        public string Ciclo { get; set; }
        public string AnoLetivo { get; set; }
        public string Data { get; set; }
    }

    public class GrupoMatriz
    {
        public int Id { get; set; }
        public string Nome { get; set; }

        public List<ComponenteCurricular> ComponentesCurriculares { get; set; }
    }

    public class ComponenteCurricular
    {
        public int Id { get; set; }
        public string Nome { get; set; }
        public List<Coluna> Colunas { get; set; }
    }

    public class Coluna
    {
        public int Id { get; set; }
        public string Nome { get; set; }
    }

    public class Linha
    {
        public string Nome { get; set; }
        public List<Celula> Celulas { get; set; }
    }

    public class Celula
    {
        public int GrupoMatriz { get; set; }

        public int ComponenteCurricular { get; set; }

        public int Coluna { get; set; }

        public string Valor { get; set; }
    }
}
