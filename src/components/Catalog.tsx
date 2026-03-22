import { useState } from 'react';
import { PRODUCTS } from '../config';

interface CatalogProps {
  onOpenModal: (product?: string) => void;
}

export default function Catalog({ onOpenModal }: CatalogProps) {
  const [activeTab, setActiveTab] = useState<'rent' | 'buy'>('rent');

  return (
    <section id="catalog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Каталог</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
            Опалубка в наличии на складе
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Полный ассортимент для монолитного строительства. 
            Готова к отгрузке в течение 2 часов.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white rounded-xl p-1 shadow-sm inline-flex">
            <button
              onClick={() => setActiveTab('rent')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'rent'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              🏷️ Аренда
            </button>
            <button
              onClick={() => setActiveTab('buy')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'buy'
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              💰 Покупка
            </button>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.inStock && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    В наличии
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-end justify-between pt-4 border-t">
                  <div>
                    <div className="text-gray-500 text-sm">
                      {activeTab === 'rent' ? 'Аренда от' : 'Покупка от'}
                    </div>
                    <div className="text-2xl font-extrabold text-gray-900">
                      {activeTab === 'rent' 
                        ? `${product.priceRent.toLocaleString()} ₽`
                        : `${product.priceBuy.toLocaleString()} ₽`
                      }
                      <span className="text-sm font-normal text-gray-500">
                        {activeTab === 'rent' ? '/м²/мес' : '/м²'}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenModal(product.name)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                  >
                    Заказать
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Не нашли нужную опалубку? Свяжитесь с нами — подберём решение под ваш проект
          </p>
          <button
            onClick={() => onOpenModal()}
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-bold transition-colors"
          >
            Получить консультацию
          </button>
        </div>
      </div>
    </section>
  );
}
