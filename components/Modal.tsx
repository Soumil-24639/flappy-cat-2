
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  children: React.ReactNode;
  title: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 w-11/12 max-w-sm text-center shadow-2xl border-4 border-white/50">
        <h2 className="text-4xl font-bold text-slate-700 dark:text-white mb-4">{title}</h2>
        <div className="space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
