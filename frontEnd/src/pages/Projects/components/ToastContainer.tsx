import React from 'react';
import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';

interface ToastMessage {
    id: number;
    message: string;
    type?: 'success' | 'info' | 'error';
}

interface ToastContainerProps {
    toasts: ToastMessage[];
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts }) => {
    if (toasts.length === 0) return null;

    const getToastStyle = (type?: string) => {
        switch (type) {
            case 'success':
                return {
                    icon: <FaCheckCircle className="text-green-500" />,
                    style: 'bg-white border-l-4 border-green-500'
                };
            case 'error':
                return {
                    icon: <FaInfoCircle className="text-red-500" />,
                    style: 'bg-white border-l-4 border-red-500'
                };
            default:
                return {
                    icon: <FaInfoCircle className="text-indigo-500" />,
                    style: 'bg-white border-l-4 border-indigo-500'
                };
        }
    };

    return (
        <div className="fixed bottom-5 right-5 flex flex-col gap-3 z-50">

            {toasts.map((toast) => {
                const { icon, style } = getToastStyle(toast.type);

                return (
                    <div
                        key={toast.id}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg min-w-[250px] animate-slideInRight ${style}`}
                    >
                        {icon}

                        <span className="text-sm text-slate-700 font-medium">
                            {toast.message}
                        </span>
                    </div>
                );
            })}

        </div>
    );
};