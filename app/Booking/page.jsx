import FormClient from "./FormClient";

export default async function Page() {
   await new Promise((resolve) => {
    setTimeout(() => resolve(), 3000)
  })

  return (
    <div className="bg-black min-h-screen flex items-center">
      <div className="container mx-auto px-4 py-12 md:py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-20 items-center lg:items-start">
          <div className="lg:w-1/2 xl:w-[400px] text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-4 lg:mb-6">
              BOOK YOUR SHOOT
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-6 lg:mb-8 max-w-2xl lg:max-w-none mx-auto lg:mx-0">
              If you have any questions, please do not hesitate to ask us.
            </p>
            <div className="space-y-3 lg:space-y-4 mb-8 lg:mb-12">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="w-10 h-10 bg-yellow-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                </div>
                <span className="text-white text-xl lg:text-2xl font-semibold">
                  +1-2345-2234
                </span>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="w-10 h-10 bg-yellow-400/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                </div>
                <span className="text-white text-lg lg:text-xl">
                  sales@goodlayers.co
                </span>
              </div>
            </div>
            <div className="hidden lg:block border-l-4 border-yellow-400 pl-4">
              <h3 className="text-white font-semibold text-lg mb-2">
                Quick Response Guaranteed
              </h3>
              <p className="text-gray-400">
                We respond to all inquiries within 2 hours during business hours.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 max-w-lg mx-auto lg:mx-0">
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 md:p-8 rounded-2xl shadow-2xl">
              <div className="lg:hidden text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Booking Form</h2>
                <p className="text-gray-400">Fill in your details below</p>
              </div>
              <FormClient />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}