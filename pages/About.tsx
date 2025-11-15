import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto p-4 md:p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">
          About Rida
        </h1>
        <div className="bg-gray-900/50 p-8 rounded-lg border border-yellow-500/20 shadow-lg">
          <p className="text-lg text-gray-300 mb-6">
            Rida TradingView Elite is the culmination of a vision to empower global investors with unparalleled access to financial data and insights. Our platform is built on the principles of precision, speed, and innovation, reflecting the trading philosophy of its founder, Rida.
          </p>
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Rida's Trading Journey</h2>
          <div className="relative border-l-2 border-yellow-500/30 ml-3 py-4">
            {/* Timeline Item 1 */}
            <div className="mb-8 pl-8 relative">
              <div className="absolute -left-4 top-1 w-6 h-6 bg-yellow-500 rounded-full border-4 border-gray-900 shadow-[0_0_10px_#D4AF37]"></div>
              <h3 className="text-xl font-semibold text-white">The Spark</h3>
              <p className="text-gray-400 mt-1">
                The journey began with a fascination for the intricate dance of global markets and a desire to create a tool that could demystify its complexities for everyone.
              </p>
            </div>
            {/* Timeline Item 2 */}
            <div className="mb-8 pl-8 relative">
              <div className="absolute -left-4 top-1 w-6 h-6 bg-yellow-500 rounded-full border-4 border-gray-900 shadow-[0_0_10px_#D4AF37]"></div>
              <h3 className="text-xl font-semibold text-white">Forging the Elite</h3>
              <p className="text-gray-400 mt-1">
                Years of development and relentless testing led to the creation of Rida TradingView Elite, a platform designed not just to present data, but to provide a quantum edge in trading strategy.
              </p>
            </div>
            {/* Timeline Item 3 */}
            <div className="pl-8 relative">
              <div className="absolute -left-4 top-1 w-6 h-6 bg-yellow-500 rounded-full border-4 border-gray-900 shadow-[0_0_10px_#D4AF37]"></div>
              <h3 className="text-xl font-semibold text-white">The Future is Golden</h3>
              <p className="text-gray-400 mt-1">
                We are continuously innovating, integrating next-generation AI and predictive analytics to ensure our users stay ahead of the curve. The mission is simple: to build the most epic, detailed financial site ever conceived.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
