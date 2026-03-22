import { useState } from 'react';
import { PRODUCTS, REGIONS } from '../config';

interface CalculatorProps {
  onOpenModal: (details?: string) => void;
}

export default function Calculator({ onOpenModal }: CalculatorProps) {
  const [formData, setFormData] = useState({
    productType: '',
    area: '',
    duration: '1',
    region: '',
  });

  const selectedProduct = PRODUCTS.find(p => p.name === formData.productType);
  const area = parseFloat(formData.area) || 0;
  const duration = parseInt(formData.duration) || 1;

  let discount = 0;
  if (duration >= 6) discount = 15;
  else if (duration >= 3) discount = 10;

  const pricePerMonth = selectedProduct ? selectedProduct.priceRent * area : 0;
  const totalBeforeDiscount = pricePerMonth * duration;
  const discountAmount = totalBeforeDiscount * (discount / 100);
  const totalPrice = totalBeforeDiscount - discountAmount;

  const handleSubmit = () => {
    if (!formData.productType || !formData.area || !formData.region) {
      alert('Пожалуйста, заполните все поля');
      return;
    }
    
    const details = `
Тип опалубки: ${formData.productType}
Площадь: ${formData.area} м²
Срок аренды: ${formData.duration} мес.
Регион: ${formData.region}
Расчётная стоимость: ${totalPrice.toLocaleString()} ₽
${discount > 0 ? `Скидка: ${discount}%` : ''}
    `.trim();
    
    onOpenModal(details);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-orange-100 font-semibold text-sm uppercase tracking-wider">Калькулятор</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Рассчитайте стоимость аренды
          </h2>
          <p className="text-orange-100 max-w-xl mx-auto">
            Получите предварительный расчёт за 30 секунд
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Product type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Тип опалубки
              </label>
              <select
                value={formData.productType}
                onChange={(e) => setFormData({ ...formData, productType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              >
                <option value="">Выберите тип</option>
                {PRODUCTS.map((product) => (
                  <option key={product.id} value={product.name}>
                    {product.name} — от {product.priceRent} ₽/м²/мес
                  </option>
                ))}
              </select>
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Площадь (м²)
              </label>
              <input
                type="number"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                placeholder="Например: 500"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Срок аренды (месяцев)
              </label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              >
                <option value="1">1 месяц</option>
                <option value="2">2 месяца</option>
                <option value="3">3 месяца (скидка 10%)</option>
                <option value="4">4 месяца (скидка 10%)</option>
                <option value="5">5 месяцев (скидка 10%)</option>
                <option value="6">6 месяцев (скидка 15%)</option>
                <option value="12">12 месяцев (скидка 15%)</option>
              </select>
            </div>

            {/* Region */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Регион доставки
              </label>
              <select
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              >
                <option value="">Выберите регион</option>
                {REGIONS.map((region) => (
                  <option key={region.id} value={region.name}>
                    {region.name} — {region.deliveryDays}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result */}
          {area > 0 && selectedProduct && (
            <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="text-gray-500 text-sm mb-1">Предварительная стоимость</div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-extrabold text-gray-900">
                      {totalPrice.toLocaleString()} ₽
                    </span>
                    {discount > 0 && (
                      <>
                        <span className="text-gray-400 line-through text-xl">
                          {totalBeforeDiscount.toLocaleString()} ₽
                        </span>
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium">
                          -{discount}%
                        </span>
                      </>
                    )}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">
                    {pricePerMonth.toLocaleString()} ₽/мес × {duration} мес
                  </div>
                </div>
                <button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg"
                >
                  Оформить заявку
                </button>
              </div>
            </div>
          )}

          {/* Note */}
          <p className="mt-6 text-center text-gray-500 text-sm">
            * Окончательная стоимость может отличаться в зависимости от комплектации и условий доставки. 
            Менеджер уточнит детали после получения заявки.
          </p>
        </div>
      </div>
    </section>
  );
}
