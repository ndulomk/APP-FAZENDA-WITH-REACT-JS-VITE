import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { CreditCard, User, Mail, MapPin } from 'lucide-react';

const Checkout = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = data => {
        console.log(data);
        alert('Compra finalizada com sucesso! (Simulação)');
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-4xl font-bold text-gray-800 mb-8">Checkout</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-12">
                {/* Informações Pessoais e Endereço */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-semibold">Informações de Entrega</h2>
                    {/* ... (campos para nome, email, endereço) ... */}
                </div>
                {/* Pagamento */}
                <div className="space-y-6 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold">Pagamento</h2>
                    {/* ... (campos para cartão de crédito) ... */}
                    <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-all duration-300">
                        Pagar Agora
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default Checkout;