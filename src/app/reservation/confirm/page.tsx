'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';

export default function ReservationConfirmPage() {
  const [formData, setFormData] = useState({
    // Guest Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Azerbaijan',
    // Additional Requests
    arrivalDate: '1 sentyabr 2025',
    departureDate: '2 sentyabr 2025',
    specialRequests: '',
    // Payment Method
    paymentMethod: 'Yerləşdikdə ödəyəcəyəm'
  });

  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <>
      {/* Header with Logo */}
      <div className="relative" style={{ height: '50vh', minHeight: '300px' }}>
        <Link href="/" className="absolute inset-x-0 top-4 sm:top-6 md:top-8 lg:top-11 z-10 mx-auto block w-fit">
          <Image 
            className="block mx-auto w-48 sm:w-64 md:w-80 lg:w-[471px] h-auto" 
            src="/images/logo_small.png" 
            alt="Francischiello Logo" 
            width={471} 
            height={247} 
          />
        </Link>
        <Image className="object-cover" src="/images/main.png" alt="francischiello_itinerari_top" fill />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Sticky decorative strips */}
      <div className="fixed left-0 top-0 w-2 sm:w-4 md:w-6 lg:w-8 h-full z-0 pointer-events-none">
        <div className="w-full h-full bg-[#BCB09C]/10"></div>
      </div>
      <div className="fixed right-0 top-0 w-2 sm:w-4 md:w-6 lg:w-8 h-full z-0 pointer-events-none">
        <div className="w-full h-full bg-[#BCB09C]/10"></div>
      </div>

      {/* Date and Guest Summary - Top Section */}
      <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 max-w-7xl">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Arrival Date */}
            <div>
              <div className="relative bg-gray-100 rounded-lg border border-[#3A2C0C]">
                <div className="p-4">
                  <div className="text-lg font-bold text-[#3A2C0C] mb-1">
                    2 AVQUST 2025
                  </div>
                  <div className="text-sm text-[#8B7355]">
                    Gəliş tarixi
                  </div>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <Image src="/calendar-icon-dark.svg" alt="Calendar" width={20} height={20} />
                </div>
              </div>
            </div>

            {/* Departure Date */}
            <div>
              <div className="relative bg-gray-100 rounded-lg border border-[#3A2C0C]">
                <div className="p-4">
                  <div className="text-lg font-bold text-[#3A2C0C] mb-1">
                    3 AVQUST 2025
                  </div>
                  <div className="text-sm text-[#8B7355]">
                    Çıxış tarixi
                  </div>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <Image src="/calendar-icon-dark.svg" alt="Calendar" width={20} height={20} />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div>
              <div className="relative bg-gray-100 rounded-lg border border-[#3A2C0C]">
                <div className="p-4">
                  <div className="text-lg font-bold text-[#3A2C0C] mb-1">
                    2 BÖYÜK
                  </div>
                  <div className="text-sm text-[#8B7355]">
                    Qonaqlar
                  </div>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-[#3A2C0C]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Guest Information Section */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-medium text-[#8B7355] mb-4">Məlumatlarınızı daxil edin</h3>
                
                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>
                
                {/* Reservation Method */}
                <div className="mb-8">
                  <h4 className="text-sm font-medium text-[#8B7355] mb-2">Rezervasiya edilən</h4>
                  <p className="text-xs text-gray-600 mb-4">Əsas qonağın məlumatlarını göstərin. Qalan qonaqlar → qeydiyyat zamanı</p>
                  
                  <div className="flex gap-0 mb-6 rounded overflow-hidden border border-gray-200">
                    <button type="button" className="px-6 py-3 bg-[#F5F3F0] text-[#8B7355] hover:bg-[#E8E2D5] transition-colors flex-1 text-sm font-medium border-r border-gray-200">
                      Özüm üçün
                    </button>
                    <button type="button" className="px-6 py-3 bg-white text-[#8B7355] hover:bg-gray-50 transition-colors flex-1 text-sm font-medium">
                      Başqası üçün
                    </button>
                  </div>

                  <div className="bg-white border border-gray-200 rounded p-4 mb-6 flex items-start">
                    <div className="w-10 h-10 mr-4 flex-shrink-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">G</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#8B7355] leading-relaxed mb-3">
                        Sizə rahat olan üsul ilə qeydiyyatdan keçin — məlumat avtomatik olaraq doldurulacaq. Və ya onları əl ilə daxil edin.
                      </p>
                      <p className="text-sm text-[#8B7355] leading-relaxed">
                        Sistemə daxil olub və ya qeydiyyatdan keçərək, <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">şəxsi məlumatların işlənməsinə razılığınızı</a> verir və <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">onlayn rezervasiya qaydalari</a> və <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">gizlilik siyasəti</a> ilə tanış olduğunuzu təsdiqləyirsiniz
                      </p>
                    </div>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Ad"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] placeholder-gray-400 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Soyad"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] placeholder-gray-400 bg-white text-sm"
                    />
                  </div>
                </div>

                {/* Phone and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Phone with Icon */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Telefon nömrəsi"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] placeholder-gray-400 bg-white text-sm"
                    />
                  </div>
                  
                  {/* Email with Icon */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder="E-poçt"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] placeholder-gray-400 bg-white text-sm"
                    />
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-full h-px bg-gray-300 mb-8"></div>

                {/* Country Selection */}
                <div className="mb-8">
                  <div className="flex items-center gap-4">
                    <span className="text-base font-medium text-[#8B7355] min-w-[120px]">Vətəndaşlıq</span>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] bg-white text-sm min-w-[180px]"
                    >
                      <option value="Azerbaijan">🇦🇿 Azerbaijan</option>
                    </select>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-full h-px bg-gray-300 mb-6"></div>

                {/* Terms Checkbox */}
                <div className="flex items-start">
                  <div className="flex items-center h-5 mt-1">
                    <input
                      type="checkbox"
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border border-gray-300 rounded"
                    />
                  </div>
                  <span className="ml-3 text-xs text-[#8B7355] leading-relaxed">
                    Mən xüsusi təkliflər və xəbərləri almağa <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">razılıq</a> verirəm
                  </span>
                </div>
              </div>

              {/* Additional Requests Section */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-medium text-[#8B7355] mb-4">Əlavə olunaq</h3>
                
                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-[#8B7355] font-medium text-xs mb-2 uppercase tracking-wide">YERLƏŞMƏ TARİXİ</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="arrivalDate"
                        value={formData.arrivalDate}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] bg-white text-sm pr-10"
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#8B7355] font-medium text-xs mb-2 uppercase tracking-wide">ÇIXIŞ TARİXİ</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="departureDate"
                        value={formData.departureDate}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] bg-white text-sm pr-10"
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>

                {/* Special Requests */}
                <div className="mb-6">
                  <label className="block text-[#8B7355] font-medium text-xs mb-2 uppercase tracking-wide">İSTƏKLƏR</label>
                  <p className="text-xs text-gray-600 mb-3">Xüsusi istəklərinizi qeyd edərək sizə uyğun zaman və ya bimərək</p>
                  <div className="relative">
                    <select
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] bg-white appearance-none text-sm pr-10"
                    >
                      <option value="">Vacib deyil</option>
                      <option value="early-checkin">Erkən giriş</option>
                      <option value="late-checkout">Geç çıxış</option>
                      <option value="room-view">Otaq mənzərəsi</option>
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>

                {/* Message */}
                <div>
                  <label className="block text-[#8B7355] font-medium text-xs mb-2 uppercase tracking-wide">RƏY</label>
                  <textarea
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-[#8B7355] resize-none bg-white text-sm"
                    placeholder=""
                  ></textarea>
                </div>
              </div>

              {/* Payment Method Section */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-medium text-[#8B7355] mb-4">Ödəniş üsulu seçin</h3>
                
                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-6"></div>
                
                {/* Info Text */}
                <div className="mb-4">
                  <p className="text-xs text-[#8B7355]">
                    Rezervasiya etmək ilə, <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">şəxsi məlumatların işlənməsinə razılığınızı</a> verir və <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">onlayn rezervasiya qaydalari</a> və <a href="#" className="text-[#D4AF37] underline hover:text-[#B8941F]">qizlilik siyasəti</a> ilə tanış olduğunuzu təsdiqləyirsiniz
                  </p>
                </div>

                {/* Info Box */}
                <div className="mb-6 p-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-2">
                      <div className="w-5 h-5 bg-[#2196F3] rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-xs text-[#1976D2] leading-relaxed">
                      Hazırda rezervasiya üçün heç nə ödəmirsiniz! Bronun təqib etmə qaydalari
                    </p>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="space-y-3 mb-6">
                  {/* Selected Payment Method */}
                  <div className="border border-[#D4AF37] rounded bg-white">
                    <div className="flex items-start p-3">
                      <div className="flex-shrink-0 mr-3">
                        <div className="w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center mt-0.5">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-[#8B7355]">Yerləşdikdə ödəyəcəyəm</h4>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 text-xs bg-[#D4AF37] text-white rounded hover:bg-[#B8941F] transition-colors">
                              Sonra ödə
                            </button>
                            <button className="px-3 py-1.5 text-xs bg-white text-[#8B7355] border border-[#8B7355] rounded hover:bg-gray-50 transition-colors">
                              Bron etmək
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-[#8B7355] leading-relaxed">
                          Bu ödəniş üsulunu seçdiyiniz zaman, siz bronun qiyərini otelin kasasında ödəyəcəksiniz. Bronlaşmada göstərdiyiniz elektron poçtuna bronun təsdiqi alacaqsınız və yerləşən zaman onu təqdim edəcəksiniz
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider Line */}
                <div className="w-full h-px bg-gray-200 mb-4"></div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-between items-center bg-white rounded-lg shadow-lg p-6">
                <div className="text-[#D4AF37] text-lg font-bold">
                  ₼ 208
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="px-6 py-3 bg-[#D4AF37] text-white rounded-lg font-medium hover:bg-[#B8941F] transition-colors"
                  >
                    Sonrə ödə
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#3A2C0C] text-white rounded-lg font-medium hover:bg-[#5D4E37] transition-colors"
                  >
                    Bron etmək
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white border border-gray-200 shadow-lg">
                {/* Header */}
                <div className="bg-[#F5F5F5] px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-bold text-[#8B7355]">MƏNİM BRONUM</h3>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  {/* Booking Period */}
                  <div className="mb-6 pb-4 border-b border-gray-200">
                    <div className="text-lg font-bold text-[#8B7355] mb-2">1 gecə</div>
                    <div className="text-sm text-[#8B7355] mb-1">1 sentyabr 14:00 - 2 sentyabr 12:00</div>
                  </div>

                  {/* Room Details */}
                  <div className="mb-6 pb-4 border-b border-gray-200">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-medium text-[#8B7355]">Otaq</div>
                        <div className="text-sm text-[#D4AF37]">Superior</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[#8B7355]">₼ 208</div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-sm text-[#8B7355]">2 böyük əsas çarpayıda</div>
                      <div className="text-xs text-gray-400">Rate plan with free check-up</div>
                      <div className="text-right text-sm text-[#8B7355]">₼ 208</div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="mb-6 pb-4 border-b border-gray-200">
                    <div className="text-sm font-medium text-[#8B7355] mb-3">Xidmətlər</div>
                    <div className="space-y-2">
                      {['Tam pansion', 'Wi-Fi', 'Parking', 'Açıq və qapalı hovuzlar', 'NAFTALAN VANNASI', 'PHYSIOTHERAPY', 'Check up'].map((service) => (
                        <div key={service} className="flex justify-between items-center text-sm">
                          <span className="text-[#8B7355]">{service}</span>
                          <span className="text-[#8B7355]">Daxildir</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total Price */}
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-[#D4AF37]">₼ 208</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
