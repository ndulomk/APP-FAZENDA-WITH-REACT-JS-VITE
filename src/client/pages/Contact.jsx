import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800">Entre em Contato</h1>
                <p className="text-gray-600 mt-2">Adoraríamos ouvir de você!</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-lg">
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Envie uma mensagem</h2>
                    <form className="space-y-4">
                        <input type="text" placeholder="Seu Nome" className="w-full p-3 border rounded-md"/>
                        <input type="email" placeholder="Seu Email" className="w-full p-3 border rounded-md"/>
                        <textarea placeholder="Sua Mensagem" rows="6" className="w-full p-3 border rounded-md"></textarea>
                        <button type="submit" className="w-full p-3 bg-green-600 text-white rounded-md font-bold hover:bg-green-700">Enviar Mensagem</button>
                    </form>
                </div>
                 <div className="space-y-6">
                    <h2 className="text-2xl font-semibold mb-4">Informações de Contato</h2>
                    <div className="flex items-start space-x-4">
                        <MapPin className="text-green-600 mt-1 h-6 w-6"/>
                        <div>
                            <h3 className="font-semibold">Endereço</h3>
                            <p className="text-gray-600">Estrada da Fazenda, 123, Zona Rural</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <Mail className="text-green-600 mt-1 h-6 w-6"/>
                        <div>
                            <h3 className="font-semibold">Email</h3>
                            <p className="text-gray-600">contato@fazendafilomena.com</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <Phone className="text-green-600 mt-1 h-6 w-6"/>
                        <div>
                            <h3 className="font-semibold">Telefone</h3>
                            <p className="text-gray-600">(11) 98765-4321</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
export default Contact;
