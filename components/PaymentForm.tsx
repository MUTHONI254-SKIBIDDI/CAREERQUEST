
import React, { useState } from 'react';
import DuoButton from './DuoButton';

interface PaymentFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSuccess, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimulatedCardPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);
    
    // Simulate real-world latency for a professional feel
    setTimeout(() => {
      setIsProcessing(false);
      setIsConfirmed(true);
      
      // Auto-transition to success state
      setTimeout(() => {
        onSuccess();
      }, 1500);
    }, 2500);
  };

  if (isConfirmed) {
    return (
      <div className="flex flex-col items-center justify-center py-10 animate-in zoom-in-95">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 border-4 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.4)]">
          <svg className="w-12 h-12 text-green-500 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-black text-gray-800 mb-2">PAYMENT CONFIRMED!</h3>
        <p className="text-gray-500 font-bold">Your Explorer account is now Premium.</p>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center py-10">
        <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mb-6"></div>
        <h3 className="text-xl font-black text-gray-700 mb-2 uppercase tracking-tight text-center">Processing...</h3>
        <p className="text-gray-400 font-bold animate-pulse text-center px-4">Verifying your secure transaction.</p>
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-right-4">
      <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl flex items-center gap-3">
        <span className="text-2xl">⚡</span>
        <div className="text-xs font-black text-yellow-700 uppercase tracking-widest leading-tight">
          Safe Simulator Mode: Enter any details to upgrade your account!
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-600 text-xs font-bold animate-in shake duration-300">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSimulatedCardPayment} className="space-y-4">
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Cardholder Name</label>
          <input required type="text" placeholder="ALEX EXPLORER" className="w-full p-4 rounded-2xl border-2 border-gray-200 outline-none focus:border-yellow-400 font-bold uppercase placeholder:opacity-30" />
        </div>
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Card Number</label>
          <input required type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full p-4 rounded-2xl border-2 border-gray-200 outline-none focus:border-yellow-400 font-mono text-lg font-bold placeholder:opacity-30" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Expiry</label>
            <input required type="text" placeholder="MM/YY" className="w-full p-4 rounded-2xl border-2 border-gray-200 outline-none focus:border-yellow-400 font-bold placeholder:opacity-30 text-center" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">CVV</label>
            <input required type="password" maxLength={3} placeholder="***" className="w-full p-4 rounded-2xl border-2 border-gray-200 outline-none focus:border-yellow-400 font-bold text-center" />
          </div>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <DuoButton 
            size="full" 
            color="#fbbf24" 
            borderColor="#d97706" 
          >
            UPGRADE NOW - $9.99
          </DuoButton>
          <button 
            type="button"
            onClick={onCancel}
            className="font-black text-gray-400 uppercase tracking-widest text-[10px] hover:text-gray-600 transition-colors py-2"
          >
            BACK TO DETAILS
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;
