'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { roomTypes } from '@/data/hotelData';
import Footer from '@/components/Footer';

export default function RoomSelectPage() {
  const [filters, setFilters] = useState({
    arrivalDate: '2 AVQUST 2025',
    departureDate: '3 AVQUST 2025',
    guests: '2 BÖYÜK',
    bedType: '',
    windowView: '',
    hasBalcony: false
  });

  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const handleRoomSelect = (roomId: string) => {
    setSelectedRoom(roomId);
    // Redirect to room details page
    window.location.href = `/reservation/room-details?room=${roomId}`;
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
            Otaq Seçimi
          </h2>
          <p className="text-[#3A2C0C] text-sm">
            Əsas rezervasiya səhifəsindən buraya yönləndirildiniz
          </p>
        </div>
      </div>

      {/* Sticky decorative strips */}
      <div className="fixed left-0 top-0 w-2 sm:w-4 md:w-6 lg:w-8 h-full z-0 pointer-events-none">
        <div className="w-full h-full bg-[#BCB09C]/10"></div>
      </div>
      <div className="fixed right-0 top-0 w-2 sm:w-4 md:w-6 lg:w-8 h-full z-0 pointer-events-none">
        <div className="w-full h-full bg-[#BCB09C]/10"></div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 max-w-7xl">
        {/* Search Filters */}
        <div className="bg-white rounded-lg p-4 sm:p-6 md:p-8 mb-8">
          {/* Date and Guest Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
            {/* Arrival Date */}
            <div>
              <label className="block text-[#3A2C0C] font-medium text-sm mb-2">
                Gəliş tarixi
              </label>
              <div className="relative bg-gray-100 rounded-lg border border-gray-200 hover:border-[#3A2C0C] transition-colors">
                <div className="p-2 flex flex-row">
                  <div className="text-[37px] font-semibold text-[#3A2C0C]">
                    2
                  </div>
                  <div className="ml-2 flex flex-col text-[#3A2C0C]">
                    <p className='text-base'>AVQUST 2025</p>
                    <p>12:00</p>
                  </div>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <Image src="/calendar-icon-dark.svg" alt="Calendar" width={20} height={20} />
                </div>
              </div>
            </div>

            {/* Departure Date */}
            <div>
              <label className="block text-[#3A2C0C] font-medium text-sm mb-2">
                Çıxış tarixi
              </label>
              <div className="relative bg-gray-100 rounded-lg border border-gray-200 hover:border-[#3A2C0C] transition-colors">
                <div className="p-2 flex flex-row">
                  <div className="text-[37px] font-semibold text-[#3A2C0C]">
                    3
                  </div>
                  <div className="ml-2 flex flex-col text-[#3A2C0C]">
                    <p className='text-base'>AVQUST 2025</p>
                    <p>12:00</p>
                  </div>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <Image src="/calendar-icon-dark.svg" alt="Calendar" width={20} height={20} />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-[#3A2C0C] font-medium text-sm mb-2">
                Qonaqlar
              </label>
              <div className="relative bg-gray-100 rounded-lg border border-gray-200 hover:border-[#3A2C0C] transition-colors">
                <div className="p-2 flex flex-row">
                  <div className="text-[37px] font-semibold text-[#3A2C0C]">
                    2
                  </div>
                  <div className="ml-2 flex flex-col text-[#3A2C0C]">
                    <p className='text-base'>BÖYÜK:</p>
                    <p className='text-sm text-gray-500'>Uşaq: 1</p>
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

          {/* Additional Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Bed Type */}
            <div>
              <div className="relative">
                <select
                  value={filters.bedType}
                  onChange={(e) => setFilters({...filters, bedType: e.target.value})}
                  className="w-full pl-12 pr-10 py-3 border border-[#3A2C0C] text-[#3A2C0C] bg-white focus:outline-none focus:ring-2 focus:ring-[#BCB09C] focus:border-transparent appearance-none text-sm sm:text-base"
                >
                  <option value="">Yataq növü</option>
                  <option value="twin">Twin Beds</option>
                  <option value="queen">Queen Bed</option>
                  <option value="king">King Bed</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-[#3A2C0C]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 7h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"/>
                    <path d="M2 5h20v2H2V5zm0 4h20v2H2V9zm0 4h20v2H2v-2z"/>
                    <rect x="1" y="4" width="22" height="3" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <rect x="1" y="8" width="22" height="3" fill="none" stroke="currentColor" strokeWidth="1"/>
                    <rect x="1" y="12" width="22" height="3" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </svg>
                </div>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-[#3A2C0C]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Window View */}
            <div>
              <div className="relative">
                <select
                  value={filters.windowView}
                  onChange={(e) => setFilters({...filters, windowView: e.target.value})}
                  className="w-full pl-12 pr-10 py-3 border border-[#3A2C0C] text-[#3A2C0C] bg-white focus:outline-none focus:ring-2 focus:ring-[#BCB09C] focus:border-transparent appearance-none text-sm sm:text-base"
                >
                  <option value="">Pəncərədən mənzərə</option>
                  <option value="garden">Garden View</option>
                  <option value="pool">Pool View</option>
                  <option value="mountain">Mountain View</option>
                </select>
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-[#3A2C0C]" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"/>
                    <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="2"/>
                    <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="2"/>
                    <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="2"/>
                    <line x1="3" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-[#3A2C0C]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Balcony */}
            <div>
              <div className="relative border border-[#3A2C0C] bg-white py-3 px-4 flex items-center">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.hasBalcony}
                    onChange={(e) => setFilters({...filters, hasBalcony: e.target.checked})}
                    className="h-4 w-4 text-[#3A2C0C] focus:ring-[#BCB09C] border-[#3A2C0C] rounded"
                  />
                  <span className="ml-3 text-[#3A2C0C] text-sm sm:text-base">Eyvan</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 gap-y-12 sm:gap-y-16">
          {roomTypes.map((room) => (
            <div key={room.id} className="relative bg-[#ECE7DF]">
              {/* Image positioned above and to the left */}
              <div className="absolute -top-6 sm:-top-8 -left-6 sm:-left-8 h-[200px] sm:h-[250px] md:h-[280px] lg:h-[320px] w-full bg-[#ECE7DF] z-20">
                <Image src={room.image} alt={room.name} fill className="object-cover" />
              </div>

              {/* Text Card */}
              <div className="bg-[#F8F8F8] shadow-lg overflow-hidden">
                <div className='w-full h-[200px] sm:h-[250px] md:h-[280px] lg:h-[320px] bg-[#F8F8F8]'></div>
                <div className="p-4 sm:p-6">
                  {/* Header with room name and price */}
                  <div className="flex flex-row justify-between items-start mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-[#3A2C0C] leading-tight">
                      {room.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-lg sm:text-xl font-bold text-[#3A2C0C]">
                        ₼ {room.price}
                      </div>
                      <div className="text-xs text-[#8B7355]">
                      /gecə
                      </div>
                    </div>
                  </div>

                  {/* Decorative line */}
                  <div className="flex h-[1px] w-full bg-white relative mb-4">
                    <div className="absolute rounded-full bg-white w-[8px] h-[8px] right-2 -top-3"></div>
                  </div>

                  {/* Room details */}
                  <div className="space-y-2 mb-6">
                    <div className="text-sm text-[#8B7355]">
                      <span className="font-medium">Tutumu :</span> {room.capacity} qonağa qədər
                    </div>
                    <div className="text-sm text-[#8B7355]">
                      <span className="font-medium">Sahə :</span> {room.area} m²
                    </div>
                    <div className="flex justify-between items-center text-sm text-[#8B7355]">
                      <span><span className="font-medium">Otaq sayı :</span> {room.roomCount}</span>
                      <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>

                  {/* Select Button */}
                  <div className="border-[1px] border-white px-3 sm:px-4 py-2 text-center hover:bg-white/10 transition-colors cursor-pointer"
                       onClick={() => handleRoomSelect(room.id)}>
                    <span className={`text-base sm:text-lg font-medium ${
                      selectedRoom === room.id ? 'text-[#BCB09C]' : 'text-[#3A2C0C]'
                    }`}>
                      Seçmək
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Back to Reservation Button */}
        <div className="mt-8 text-center">
          <Link
            href="/reservation"
            className="inline-flex items-center px-6 py-3 bg-[#BCB09C] text-white font-medium rounded-lg hover:bg-[#A69B8A] transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Rezervasiya səhifəsinə qayıt
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}



