'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { roomTypes, ratePlans, roomAmenities, windowViews } from '@/data/hotelData';
import Footer from '@/components/Footer';

export default function RoomDetailsPage() {
  const [selectedRatePlan, setSelectedRatePlan] = useState<string | null>(null);
  const [selectedWindowView, setSelectedWindowView] = useState<string | null>(null);

  // Get the first room as example (in real app, this would come from URL params)
  const selectedRoom = roomTypes[0];

  const handleRatePlanSelect = (ratePlanId: string) => {
    setSelectedRatePlan(ratePlanId);
  };

  const handleWindowViewSelect = (viewId: string) => {
    setSelectedWindowView(viewId);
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

      {/* Hotel Branding Card */}
      <div className="relative z-10 bg-white px-4 sm:px-6 md:px-8 py-4 sm:py-6 shadow-lg -mt-4 sm:-mt-6 md:-mt-8 mb-8 sm:mb-12 md:mb-16 w-[90%] sm:w-4/5 md:w-2/3 lg:w-1/2 xl:w-1/3 mx-auto">
        <div className="text-center">
          <h2 className="text-[#BCB09C] text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal mb-1 sm:mb-2 leading-tight">
            Otaq Təfərrüatları
          </h2>
        </div>
      </div>

      {/* Sticky decorative strips */}
      <div className="fixed left-0 top-0 w-2 sm:w-4 md:w-6 lg:w-8 h-full z-0 pointer-events-none">
        <div className="w-full h-full bg-[#BCB09C]/10"></div>
      </div>
      <div className="fixed right-0 top-0 w-2 sm:w-4 md:w-6 lg:w-8 h-full z-0 pointer-events-none">
        <div className="w-full h-full bg-[#BCB09C]/10"></div>
      </div>

       {/* Date and Guest Summary - Full Width Container */}
       <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 max-w-7xl">
         <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* Arrival Date */}
             <div>
               <div className="relative bg-gray-100 rounded-lg border border-[#3A2C0C]">
                 <div className="p-4">
                   <div className="text-lg font-bold text-[#3A2C0C] mb-1">
                     1 sentyabr 14:00
                   </div>
                   <div className="text-sm text-[#8B7355]">
                     Bazar ertəsi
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
                     2 sentyabr 12:00
                   </div>
                   <div className="text-sm text-[#8B7355]">
                     Çarşənbə axşamı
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
                     2 böyük əsas çarpayıda
                   </div>
                   <div className="text-sm text-[#8B7355]">
                     Rate plan with free check-up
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
       </div>

       {/* Main Content */}
       <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 max-w-7xl">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Left Column - Main Content */}
           <div className="lg:col-span-2 space-y-8">

              {/* Room Details Card - With Absolute Positioning Like Room Select */}
              <div className="relative bg-[#E8E2D5] shadow-lg rounded-lg">
                {/* Image positioned above and to the left with overlapping effect */}
                <div className="absolute -top-6 sm:-top-8 -left-6 sm:-left-8 w-[300px] h-[200px] sm:h-[220px] z-20">
                  <Image src={selectedRoom.image} alt={selectedRoom.name} fill className="object-cover" />
                  {/* Image slider dots */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`h-1 w-8 rounded-full ${
                          i === 0 ? "bg-[#8B7355]" : "bg-black/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Content area - positioned to the right of image with proper spacing */}
                <div className="pl-[280px] sm:pl-[300px] p-6 pt-12 sm:pt-16 min-h-[200px] sm:min-h-[220px]">
                 {/* Header with room name and Ətraflı button */}
                 <div className="flex items-start justify-between mb-4">
                   <h3 className="text-xl font-bold text-[#3A2C0C]">
                     {selectedRoom.name}
                   </h3>
                   <button className="inline-flex items-center gap-1 text-[#D4AF37] text-sm font-medium">
                     Ətraflı
                     <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                       <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                     </svg>
                   </button>
                 </div>

                 {/* Room specifications with icons */}
                 <div className="flex items-center gap-6 mb-4 text-sm text-[#8B7355]">
                   <div className="flex items-center gap-2">
                     <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                       <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                     </svg>
                     <span>{selectedRoom.capacity} qonağa qədər</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                       <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                     </svg>
                     <span>23 m²</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                       <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" />
                     </svg>
                     <span>1 otaq</span>
                   </div>
                 </div>

                 {/* Amenities chips */}
                 <div className="flex flex-wrap gap-2 mb-4">
                   {[
                     "Kondisioner",
                     "İki təkyataqlı çarpayı", 
                     "Fen",
                     "Düz ekranlı televizor",
                     "Ələktron kilidlər"
                   ].map((amenity) => (
                     <span
                       key={amenity}
                       className="inline-block bg-white/60 rounded px-3 py-1 text-xs text-[#8B7355] border border-white/40"
                     >
                       {amenity}
                     </span>
                   ))}
                 </div>

                 {/* Disclaimer text */}
                 <p className="text-xs text-[#8B7355] mb-6">
                   Xüsusi istəklərin qarşılanacağına zəmanət verə bilmirik
                 </p>

                 {/* Window view section */}
                 <div className="text-right">
                   <div className="text-sm text-[#8B7355] mb-3">Pəncərə mənzərəsi</div>
                   <div className="flex gap-2 justify-end">
                     <button 
                       onClick={() => handleWindowViewSelect('city-view')}
                       className={`inline-flex items-center gap-2 rounded border px-3 py-2 text-xs transition ${
                         selectedWindowView === 'city-view'
                           ? 'border-[#8B7355] bg-[#8B7355] text-white'
                           : 'border-[#8B7355] bg-transparent text-[#8B7355] hover:bg-[#8B7355]/10'
                       }`}
                     >
                       <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                         <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                       </svg>
                       Şəhər mənzərəsi
                     </button>
                     <button 
                       onClick={() => handleWindowViewSelect('pool-view')}
                       className={`inline-flex items-center gap-2 rounded border px-3 py-2 text-xs transition ${
                         selectedWindowView === 'pool-view'
                           ? 'border-[#8B7355] bg-[#8B7355] text-white'
                           : 'border-[#8B7355] bg-transparent text-[#8B7355] hover:bg-[#8B7355]/10'
                       }`}
                     >
                       <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                         <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                       </svg>
                       Hovuz mənzərəsi
                     </button>
                   </div>
                 </div>
               </div>
             </div>

             {/* Rate Plans */}
             <div className="space-y-6">
               {ratePlans.map((ratePlan) => (
                 <div key={ratePlan.id} className="bg-[#E8E2D5] p-6 rounded-lg shadow-lg">
                   {/* Header with rate plan name and Ətraflı button */}
                   <div className="flex justify-between items-start mb-4">
                     <h3 className="text-lg font-bold text-[#8B7355] uppercase">
                       {ratePlan.name}
                     </h3>
                     <button className="inline-flex items-center gap-1 text-[#D4AF37] text-sm font-medium">
                       Ətraflı
                       <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                       </svg>
                     </button>
                   </div>

                   {/* Inclusions with icons */}
                   <div className="space-y-2 mb-4">
                     {ratePlan.inclusions.fullBoard && (
                       <div className="flex items-center text-sm text-[#8B7355]">
                         <svg className="w-4 h-4 mr-3 text-[#8B7355]" fill="currentColor" viewBox="0 0 20 20">
                           <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                         </svg>
                         <span>Tam pansion <strong>DAXİLDİR</strong></span>
                       </div>
                     )}
                     {ratePlan.inclusions.freeCancellation && (
                       <div className="flex items-center text-sm text-[#8B7355]">
                         <svg className="w-4 h-4 mr-3 text-[#8B7355]" fill="currentColor" viewBox="0 0 20 20">
                           <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                         </svg>
                         <span>Bronun <strong>ÖDƏNİŞSİZ</strong> ləğvi</span>
                       </div>
                     )}
                     {ratePlan.inclusions.paymentOnArrival && (
                       <div className="flex items-center text-sm text-[#8B7355]">
                         <svg className="w-4 h-4 mr-3 text-[#8B7355]" fill="currentColor" viewBox="0 0 20 20">
                           <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
                         </svg>
                         <span>Ödəniş: <strong>YERLƏŞƏRKƏN</strong></span>
                       </div>
                     )}
                   </div>

                   {/* Services with different icon */}
                   <div className="mb-6">
                     <div className="flex items-start text-sm text-[#8B7355]">
                       <svg className="w-4 h-4 mr-3 mt-0.5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                         <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                       </svg>
                       <span><strong>DAXİLDİR:</strong> {ratePlan.services.join(', ')}</span>
                     </div>
                   </div>

                   {/* Price and Select Button */}
                   <div className="flex justify-between items-center">
                     <div className="flex items-center gap-4">
                       <div className="flex items-center gap-2">
                         <svg className="w-4 h-4 text-[#8B7355]" fill="currentColor" viewBox="0 0 20 20">
                           <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                         </svg>
                         <svg className="w-4 h-4 text-[#8B7355]" fill="currentColor" viewBox="0 0 20 20">
                           <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                         </svg>
                         <div className="text-right">
                           <div className="text-xl font-bold text-[#8B7355]">
                             208 <span className="text-sm font-normal">gecə</span>
                           </div>
                         </div>
                       </div>
                     </div>
                     <button 
                       onClick={() => handleRatePlanSelect(ratePlan.id)}
                       className={`px-6 py-2 rounded text-sm font-medium transition-colors border ${
                         selectedRatePlan === ratePlan.id
                           ? 'bg-[#8B7355] text-white border-[#8B7355]'
                           : 'bg-white text-[#8B7355] border-[#8B7355] hover:bg-[#8B7355] hover:text-white'
                       }`}
                     >
                       Seçmək
                     </button>
                   </div>
                 </div>
               ))}
             </div>

             {/* Other Services */}
             <div className="space-y-4">
               <h3 className="text-lg font-bold text-[#8B7355] mb-6">DİGƏR XİDMƏTLƏR</h3>
               
               {/* Service Cards */}
               <div className="space-y-4">
                 {/* Late Check-out */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">LATE CHECK-OUT</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Çıxışın sona qədər pulsuz nəhbər və qalan prosedurları əldə edə bilərsiniz</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <button className="px-3 py-1 text-xs text-[#D4AF37] border border-[#D4AF37] rounded hover:bg-[#D4AF37] hover:text-white transition-colors">
                             Ətraflı
                           </button>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Əlavə et
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Wi-Fi */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.07 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">WI-FI</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Sürətli pulsuz Wi-fi</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <span className="text-xs text-gray-500">1 gecə üçün</span>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Parking */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M6,8.5H18V16H16V18A1,1 0 0,1 15,19H13A1,1 0 0,1 12,18V16H8V18A1,1 0 0,1 7,19H5A1,1 0 0,1 4,18V16H2V8.5C2,7.67 2.67,7 3.5,7H4.5L6,3H14L15.5,7H16.5C17.33,7 18,7.67 18,8.5M6.5,10A1.5,1.5 0 0,0 5,11.5A1.5,1.5 0 0,0 6.5,13A1.5,1.5 0 0,0 8,11.5A1.5,1.5 0 0,0 6.5,10M13.5,10A1.5,1.5 0 0,0 12,11.5A1.5,1.5 0 0,0 13.5,13A1.5,1.5 0 0,0 15,11.5A1.5,1.5 0 0,0 13.5,10Z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">PARKING</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Pulsuz parking</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <span className="text-xs text-gray-500">1 gecə üçün</span>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Pool Services */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M2,15C2,15.74 2.4,16.38 3,16.73V17.5C3,17.78 3.22,18 3.5,18H4.5C4.78,18 5,17.78 5,17.5V17H19V17.5C19,17.78 19.22,18 19.5,18H20.5C20.78,18 21,17.78 21,17.5V16.73C21.6,16.38 22,15.74 22,15H2M2,10H22L20,12H4L2,10Z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">AÇIQ VƏ QAPALI HOVUZLAR</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Çıxışın sona qədər pulsuz nəhbər və qalan prosedurları əldə edə bilərsiniz</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <span className="text-xs text-gray-500">1 gecə üçün</span>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Naftalan Vannası */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M9,2V8H7V10H9V11H11V10H13V8H11V2H9M12,13A4,4 0 0,1 16,17C16,18.5 15.2,19.77 14,20.46V22H10V20.46C8.8,19.77 8,18.5 8,17A4,4 0 0,1 12,13Z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">NAFTALAN VANNASI</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Naftalan terapiyası, artmış parafin və təbifiq şəklində təbiqə olunan istiflik müalicəsi ürünlər, bunun nəticəsində təbifiqin dərin istifadəsi boş yeri.</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Parafin Terapiyası */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M12,18.5C16.14,18.5 19.5,15.14 19.5,11C19.5,6.86 16.14,3.5 12,3.5C7.86,3.5 4.5,6.86 4.5,11C4.5,15.14 7.86,18.5 12,18.5M12,2A9,9 0 0,1 21,11A9,9 0 0,1 12,20A9,9 0 0,1 3,11A9,9 0 0,1 12,2M12,6A5,5 0 0,1 17,11A5,5 0 0,1 12,16A5,5 0 0,1 7,11A5,5 0 0,1 12,6M12,8A3,3 0 0,0 9,11A3,3 0 0,0 12,14A3,3 0 0,0 15,11A3,3 0 0,0 12,8Z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">PARAFİN TERAPİYASI</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Parafin terapiyası, artmış parafin və təbifiq şəklində təbiqə olunan istiflik müalicəsi ürünlər, bunun nəticəsində təbifiqin dərin istifadəsi boş yeri.</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <span className="text-xs text-gray-500">1 gecə üçün</span>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Physiotherapy */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M12,2A3,3 0 0,1 15,5A3,3 0 0,1 12,8A3,3 0 0,1 9,5A3,3 0 0,1 12,2M21,9V7L15,13.5V22H13V15.5H11V22H9V13.5L3,7V9H1V6H23V9H21Z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">PHYSIOTHERAPY</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Fizioterapevtik prosedurlar həkim tərəfindən təyin edilir.</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <span className="text-xs text-gray-500">1 gecə üçün</span>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Check Up */}
                 <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center flex-shrink-0">
                       <svg className="w-6 h-6 text-[#8B7355]" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                       </svg>
                     </div>
                     <div className="flex-1">
                       <h4 className="font-bold text-[#8B7355] mb-1">CHECK UP</h4>
                       <p className="text-sm text-[#8B7355] mb-3">Sağlamlığınız üçün tam müayinə. Terapiyaya qədəmindən əvvəl tam müayinədən keçməlisiniz</p>
                       <div className="flex items-center justify-between">
                         <div className="flex items-center text-xs text-gray-500">
                           <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                           </svg>
                           Bütün sonağlar üçün
                         </div>
                         <div className="flex gap-2">
                           <span className="text-xs text-gray-500">1 gecə üçün</span>
                           <button className="px-3 py-1 text-xs text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                             Xidmət Daxildir
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>

               {/* Hotel Transfer Section */}
               <div className="mt-8">
                 <h3 className="text-lg font-bold text-[#8B7355] mb-6">OTELƏ TRANSFER</h3>
                 
                 {/* Single Connected Container */}
                 <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                   {/* Step 1: Yön */}
                   <div className="p-4 border-b border-gray-200">
                     <div className="flex items-start gap-4">
                       <div className="w-8 h-8 bg-[#8B7355] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                         1
                       </div>
                       <div className="flex-1">
                         <h4 className="font-bold text-[#8B7355] mb-2">Yön</h4>
                         <p className="text-sm text-[#8B7355]">Aeroport Gəncə International Airport (GNJ), Gəncə → Otel</p>
                       </div>
                     </div>
                   </div>

                   {/* Step 2: Nəqliyyat */}
                   <div className="p-4 border-b border-gray-200">
                     <div className="flex items-start gap-4">
                       <div className="w-8 h-8 bg-[#8B7355] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                         2
                       </div>
                       <div className="flex-1">
                         <h4 className="font-bold text-[#8B7355] mb-3">Nəqliyyat</h4>
                         
                         {/* Vehicle Options Container */}
                         <div className="border border-gray-200 rounded-lg overflow-hidden">
                           {/* SEDAN Option - Selected */}
                           <div className="bg-[#FFF8E1] p-4 border-b border-gray-200">
                           <div className="flex justify-between items-center mb-2">
                             <div>
                               <h5 className="font-bold text-[#D4AF37] text-sm">SEDAN</h5>
                               <div className="flex items-center text-xs text-[#8B7355]">
                                 <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                   <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                 </svg>
                                 3 nəfərədək
                               </div>
                               </div>
                               <div className="flex items-center gap-4">
                                 <div className="text-right">
                                   <div className="text-lg font-bold text-[#8B7355]">₼ 0</div>
                                   <div className="text-xs text-gray-500">Gediş/Səyahət üçün</div>
                                 </div>
                                 <button className="px-4 py-2 text-xs bg-white text-[#8B7355] border border-[#8B7355] rounded">
                                   Seç
                                 </button>
                               </div>
                           </div>
                           </div>

                         {/* MINIVAN Option */}
                           <div className="bg-white p-4">
                           <div className="flex justify-between items-center mb-2">
                             <div>
                               <h5 className="font-bold text-[#D4AF37] text-sm mb-1">MINIVAN</h5>
                               <div className="flex items-center text-xs text-[#8B7355]">
                                 <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                   <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                 </svg>
                                 7 nəfərədək
                               </div>
                               </div>
                               <div className="flex items-center gap-4">
                                 <div className="text-right">
                                   <div className="text-lg font-bold text-[#8B7355]">₼ 0</div>
                                   <div className="text-xs text-gray-500">Gediş/Səyahət üçün</div>
                                 </div>
                                 <button className="px-4 py-2 text-xs bg-white text-[#8B7355] border border-[#8B7355] rounded hover:bg-[#8B7355] hover:text-white transition-colors">
                                   Seç
                                 </button>
                               </div>
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>

                   {/* Step 3: Gəliş */}
                   <div className="p-4">
                     <div className="flex items-start gap-4">
                       <div className="w-8 h-8 bg-[#8B7355] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                         3
                       </div>
                       <div className="flex-1">
                         <div className="flex justify-between items-center">
                           <div>
                             <h4 className="font-bold text-[#8B7355] mb-2">Gəliş</h4>
                             <div className="flex items-center text-xs text-[#8B7355]">
                               <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                               </svg>
                               Bütün qonaqlar üçün
                             </div>
                           </div>
                           <div className="text-right">
                             <div className="text-lg font-bold text-[#8B7355]">₼ 0 <span className="text-xs font-normal">-dan</span></div>
                             <div className="text-xs text-gray-500">Gediş/Səyahət üçün</div>
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
          </div>

           {/* Right Column - Booking Summary Sidebar */}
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
                     <div className="text-xs text-gray-400">Bazar ertəsi - Çərşənbə axşamı</div>
                   </div>

                   {/* Room Details */}
                   <div className="mb-6 pb-4 border-b border-gray-200">
                     <div className="flex justify-between items-start mb-3">
                       <div>
                         <div className="font-medium text-[#8B7355]">Otaq</div>
                         <div className="text-sm text-[#D4AF37] flex items-center">
                           Superior
                           <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                           </svg>
                         </div>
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

                   {/* Continue Button */}
                   <Link href="/reservation/confirm">
                     <button className="w-full bg-white text-[#8B7355] py-3 px-4 border border-[#8B7355] font-medium hover:bg-[#8B7355] hover:text-white transition-colors flex items-center justify-center">
                       Davam et
                       <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                       </svg>
                     </button>
                   </Link>
                 </div>
               </div>
             </div>
           </div>
        </div>

        {/* Back to Room Selection Button */}
        <div className="mt-8 text-center">
          <Link
            href="/reservation/room-select"
            className="inline-flex items-center px-6 py-3 bg-[#BCB09C] text-white font-medium rounded-lg hover:bg-[#A69B8A] transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Otaq seçiminə qayıt
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}
