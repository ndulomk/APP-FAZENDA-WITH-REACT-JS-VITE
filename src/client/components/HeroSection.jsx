import { ArrowRight } from "lucide-react";
import HeroImage from "/back.jpg"; // imagem da fazenda, gado, lavoura, etc

export default function HeroSection() {
  return (
    <section id="home" className="relative h-[95vh] min-h-[600px] md:h-screen flex items-center justify-center text-white overflow-hidden">
      
      <div className="absolute inset-0 z-0">
        <img 
          src={HeroImage} 
          alt="Fazenda com pastos verdes e gado nelore" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/70 via-green-700/60 to-green-500/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight shadow-lg">
          Fazenda Filomena
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto font-light">
          Produzindo com qualidade e sustentabilidade há mais de 20 anos.  
          Gado de corte, grãos e turismo rural com excelência e compromisso com a terra.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#produtos"
            className="flex items-center justify-center gap-2 bg-white text-green-700 px-8 py-3 rounded-full font-bold text-lg shadow-xl hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            Ver Produtos
            <ArrowRight size={20} />
          </a>
          <a
            href="#contato"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 w-full sm:w-auto"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </section>
  );
}
