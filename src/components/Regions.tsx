import { REGIONS } from '../config';

interface RegionsProps {
  onOpenModal: () => void;
}

export default function Regions({ onOpenModal }: RegionsProps) {
  const mainRegions = REGIONS.filter(r => r.isMain);
  const otherRegions = REGIONS.filter(r => !r.isMain);

  return (
    <section id="regions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">География</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            Регионы доставки
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Доставляем опалубку по всей России. Собственный автопарк и надёжные партнёры-перевозчики.
          </p>
        </div>

        {/* Main regions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {mainRegions.map((region) => (
            <div
              key={region.id}
              className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white overflow-hidden group hover:scale-[1.02] transition-transform"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">{region.name}</h3>
                <div className="flex items-center gap-2 text-white/90">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Доставка: {region.deliveryDays}
                </div>
                <div className="absolute top-4 right-4 bg-white/20 rounded-full px-3 py-1 text-sm">
                  Приоритет
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other regions */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Также доставляем:
          </h3>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {otherRegions.map((region) => (
              <div
                key={region.id}
                className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="font-semibold text-gray-900">{region.name}</div>
                  <div className="text-sm text-gray-500">{region.deliveryDays}</div>
                </div>
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-orange-50 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🚚</span>
              <div>
                <div className="font-semibold text-gray-900">Нет вашего региона в списке?</div>
                <div className="text-sm text-gray-600">Свяжитесь с нами — обсудим доставку!</div>
              </div>
            </div>
            <button
              onClick={onOpenModal}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              Уточнить доставку
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
