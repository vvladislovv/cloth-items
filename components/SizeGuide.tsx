'use client';

interface SizeGuideProps {
  onClose: () => void;
}

export default function SizeGuide({ onClose }: SizeGuideProps) {
  const sizeTable = [
    { size: 'XS', chest: '84-88', waist: '64-68', hips: '88-92', height: '158-164' },
    { size: 'S', chest: '88-92', waist: '68-72', hips: '92-96', height: '164-170' },
    { size: 'M', chest: '92-96', waist: '72-76', hips: '96-100', height: '170-176' },
    { size: 'L', chest: '96-100', waist: '76-80', hips: '100-104', height: '176-182' },
    { size: 'XL', chest: '100-104', waist: '80-84', hips: '104-108', height: '182-188' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 modal-backdrop" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto modal-content animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Таблица размеров</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200 active:scale-90"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-4 py-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Как определить размер?</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>1. Измерьте обхват груди на уровне подмышек</p>
              <p>2. Измерьте обхват талии в самом узком месте</p>
              <p>3. Измерьте обхват бедер в самом широком месте</p>
              <p>4. Сравните результаты с таблицей ниже</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-semibold text-gray-800">Размер</th>
                  <th className="text-left py-3 px-2 font-semibold text-gray-800">Грудь (см)</th>
                  <th className="text-left py-3 px-2 font-semibold text-gray-800">Талия (см)</th>
                  <th className="text-left py-3 px-2 font-semibold text-gray-800">Бедра (см)</th>
                </tr>
              </thead>
              <tbody>
                {sizeTable.map((row, index) => (
                  <tr 
                    key={row.size} 
                    className="border-b border-gray-100 animate-fadeIn hover:bg-pink-50 transition-colors duration-200"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <td className="py-3 px-2 font-semibold text-gray-800">{row.size}</td>
                    <td className="py-3 px-2 text-gray-600">{row.chest}</td>
                    <td className="py-3 px-2 text-gray-600">{row.waist}</td>
                    <td className="py-3 px-2 text-gray-600">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-pink-50 rounded-xl">
            <p className="text-sm text-gray-700">
              <strong>Совет:</strong> Если ваши мерки находятся между размерами, выбирайте больший размер для более свободной посадки.
            </p>
          </div>
        </div>

        <div className="px-4 pb-4">
          <button
            onClick={onClose}
            className="w-full px-4 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}

