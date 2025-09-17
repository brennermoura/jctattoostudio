import React, { useEffect } from "react";

export default function Portfolio() {
  // Apenas para garantir que o script do Elfsight seja carregado
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Portfólio</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Confira nosso trabalho mais recente e inspire-se para a sua próxima
            tatuagem!
          </p>
        </div>

        {/* Widget do Elfsight */}
        <div
          className="elfsight-app-92300dc1-6eda-44ce-ac17-91d243f5c0a1"
          data-elfsight-app-lazy
        ></div>
      </div>
    </section>
  );
}
