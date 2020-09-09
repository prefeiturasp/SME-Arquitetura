using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;

namespace BackendUploadEditor
{
    public class Startup
    {
        // This method gets called by the runtime. Use this method to add services to the container.
        // For more information on how to configure your application, visit https://go.microsoft.com/fwlink/?LinkID=398940
        public void ConfigureServices(IServiceCollection services)
        {
            services.Configure<ApiBehaviorOptions>(options =>
            {
                options.SuppressModelStateInvalidFilter = true;
            });
            services.AddMvc(options =>
            {
                options.EnableEndpointRouting = true;
            })
                .SetCompatibilityVersion(CompatibilityVersion.Version_3_0);
            services.AddCors(options => options.AddDefaultPolicy(
              builder =>
              {
                  builder.WithOrigins("*");
              })
          );

            services.AddControllers();
        }

        // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            if (env.IsDevelopment())
            {
                app.UseDeveloperExceptionPage();
            }

            app
                     .UseCors(x => x
                         .AllowAnyOrigin()
                         .AllowAnyHeader()
                         .AllowAnyMethod())
                     // .UseHttpsRedirection()
                     .UseAuthentication()
                     .UseRouting()
                     .UseAuthorization()
                     .UseEndpoints(endpoints =>
                     {
                         endpoints.MapControllers();
                     });

            app.UseStaticFiles(new StaticFileOptions()
            {
                FileProvider = new PhysicalFileProvider(
                         Path.Combine(Directory.GetCurrentDirectory(), @"Imagens")),
                RequestPath = new PathString("/imagens"),
                ServeUnknownFileTypes = true
            });

        }
    }
}
