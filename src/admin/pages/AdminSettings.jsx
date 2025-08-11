import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';

const AdminSettings = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            farmName: 'Fazenda Fresca',
            farmEmail: 'contato@fazendafresca.com',
            farmPhone: '(11) 98765-4321'
        }
    });

    const onSubmit = (data) => {
        console.log(data);
        alert('Configurações salvas!');
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Configurações</h1>

            <div className="max-w-2xl">
                <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-xl shadow-lg space-y-6">
                    <div>
                        <label htmlFor="farmName" className="block text-sm font-medium text-gray-700">Nome da Fazenda</label>
                        <input
                            id="farmName"
                            {...register('farmName', { required: 'Nome é obrigatório' })}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                         {errors.farmName && <p className="text-red-500 text-xs mt-1">{errors.farmName.message}</p>}
                    </div>

                     <div>
                        <label htmlFor="farmEmail" className="block text-sm font-medium text-gray-700">Email de Contato</label>
                        <input
                            id="farmEmail"
                            type="email"
                            {...register('farmEmail', { required: 'Email é obrigatório' })}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                         {errors.farmEmail && <p className="text-red-500 text-xs mt-1">{errors.farmEmail.message}</p>}
                    </div>

                     <div>
                        <label htmlFor="farmPhone" className="block text-sm font-medium text-gray-700">Telefone</label>
                        <input
                            id="farmPhone"
                            {...register('farmPhone')}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div className="pt-4">
                         <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-green-600 text-white font-semibold py-3 px-4 rounded-lg">
                            Salvar Alterações
                        </motion.button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
};

export default AdminSettings;
