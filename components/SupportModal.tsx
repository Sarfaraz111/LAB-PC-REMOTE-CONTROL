import React from 'react';
import { X, Heart, Phone, Mail, User } from 'lucide-react';

interface SupportModalProps {
    onClose: () => void;
}

const SupportModal: React.FC<SupportModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden transform transition-all scale-100" onClick={e => e.stopPropagation()}>
                <div className="relative h-32 bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center">
                    <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                    </div>
                </div>

                <div className="p-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Developer Support</h3>
                    <div className="w-12 h-1 bg-rose-500 mx-auto rounded-full mb-6"></div>

                    <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                        THIS APPLICATION IS DEVELOPED BY <br />
                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 text-lg">Sir FARAZ ALI TUNIO</span>
                        <br />(Software Developer)
                    </p>

                    <div className="flex flex-col gap-4">
                        <a href="tel:03453853040" className="flex items-center justify-center gap-3 p-4 bg-gray-50 dark:bg-slate-700 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-600 transition-colors group">
                            <Phone className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Contact Now: 03453853040</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportModal;
