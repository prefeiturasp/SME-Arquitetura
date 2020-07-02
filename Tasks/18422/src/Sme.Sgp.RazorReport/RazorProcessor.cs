using RazorEngine;
using RazorEngine.Templating;

namespace Sme.Sgp.RazorReport
{
    public class RazorProcessor
    {
        public string ProcessarTemplate<T>(T model, string template)
        {
            var result = Engine.Razor.RunCompile(template, "templateKey", typeof(T), model);

            return result;
        }
    }
}
