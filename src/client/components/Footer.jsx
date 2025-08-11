import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-green-700">Fazenda Filomena</h3>
            <p className="mt-2 text-gray-600">Produtos frescos e orgânicos, direto da fazenda para a sua mesa.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Links Rápidos</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/sobre" className="text-gray-600 hover:text-green-700">Sobre Nós</Link></li>
              <li><Link to="/produtos" className="text-gray-600 hover:text-green-700">Produtos</Link></li>
              <li><Link to="/contato" className="text-gray-600 hover:text-green-700">Contato</Link></li>
              <li><Link to="#" className="text-gray-600 hover:text-green-700">Política de Privacidade</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Siga-nos</h3>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-600"><Facebook /></a>
              <a href="#" className="text-gray-500 hover:text-pink-500"><Instagram /></a>
              <a href="#" className="text-gray-500 hover:text-blue-400"><Twitter /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-4 text-center text-gray-500">
          &copy; {new Date().getFullYear()} Fazenda Filomena. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
