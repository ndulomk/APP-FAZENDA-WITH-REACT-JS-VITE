import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

const categoriesData = [
    { id: 1, name: 'Vegetais', productCount: 15 },
    { id: 2, name: 'Verduras', productCount: 10 },
    { id: 3, name: 'Ovos', productCount: 5 },
    { id: 4, name: 'Laticínios', productCount: 8 },
];

const AdminCategories = () => {
    const [categories, setCategories] = useState(categoriesData);

    return (
         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gerenciar Categorias</h1>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2">
                    <PlusCircle size={20} />
                    Nova Categoria
                </motion.button>
            </div>
            
             <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <table className="w-full text-left">
                     <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="p-4 font-semibold">Nome da Categoria</th>
                            <th className="p-4 font-semibold">Qtd. de Produtos</th>
                            <th className="p-4 font-semibold">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(category => (
                            <tr key={category.id} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="p-4">{category.name}</td>
                                <td className="p-4">{category.productCount}</td>
                                <td className="p-4 flex gap-2">
                                    <button className="text-blue-600 hover:text-blue-800"><Edit size={20}/></button>
                                    <button className="text-red-600 hover:text-red-800"><Trash2 size={20}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};

export default AdminCategories;
