'use client';

import { PaymentMethod } from '@/types';
import { paymentMethods } from '@/lib/data';

interface PaymentMethodsProps {
  selectedMethod: string | null;
  onSelectMethod: (methodId: string) => void;
}

export default function PaymentMethods({
  selectedMethod,
  onSelectMethod,
}: PaymentMethodsProps) {
  return (
    <div className="mb-6 animate-fadeIn">
      <h3 className="font-semibold text-gray-800 mb-3">Способ оплаты</h3>
      <div className="space-y-2">
        {paymentMethods.map((method, index) => (
          <button
            key={method.id}
            onClick={() => onSelectMethod(method.id)}
            className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left active:scale-95 ${
              selectedMethod === method.id
                ? 'border-pink-500 bg-pink-50 scale-105 shadow-md'
                : 'border-gray-200 hover:border-pink-300 hover:scale-105'
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">{method.icon}</div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800">{method.name}</div>
                <div className="text-sm text-gray-500">{method.description}</div>
              </div>
              {selectedMethod === method.id && (
                <div className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center animate-scaleIn">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

