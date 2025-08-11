import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Truck, Heart } from 'lucide-react';

const About = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-16">
      <div className="text-center py-12 bg-green-100 rounded-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-800">Sobre a Fazenda Filomena</h1>
        <p className="mt-4 text-lg text-gray-700 max-w-3xl mx-auto">
          Conectando o campo à sua mesa com amor, frescor e responsabilidade.
        </p>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800">Nossa História</h2>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Fundada em 2010, a Fazenda Filomena nasceu do sonho de uma família de compartilhar os tesouros da terra. Começamos com uma pequena horta e um grande propósito: cultivar alimentos orgânicos, respeitando a natureza e promovendo um estilo de vida mais saudável. Hoje, temos orgulho de servir centenas de famílias com produtos que carregam nossa história e nossos valores.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Nossos Compromissos</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white rounded-lg shadow-md">
                <Leaf className="mx-auto h-12 w-12 text-green-600"/>
                <h3 className="mt-4 text-xl font-semibold">100% Orgânico</h3>
                <p className="mt-2 text-gray-600">Cultivamos sem agrotóxicos ou fertilizantes químicos, garantindo produtos puros e saudáveis.</p>
            </div>
             <div className="p-6 bg-white rounded-lg shadow-md">
                <Heart className="mx-auto h-12 w-12 text-red-500"/>
                <h3 className="mt-4 text-xl font-semibold">Sustentabilidade</h3>
                <p className="mt-2 text-gray-600">Praticamos a agricultura sustentável, cuidando do solo, da água e da biodiversidade local.</p>
            </div>
             <div className="p-6 bg-white rounded-lg shadow-md">
                <Truck className="mx-auto h-12 w-12 text-blue-500"/>
                <h3 className="mt-4 text-xl font-semibold">Frescor na Entrega</h3>
                <p className="mt-2 text-gray-600">Nossos produtos são colhidos e entregues rapidamente para garantir o máximo de frescor e sabor.</p>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
