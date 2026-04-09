import React from "react";

const Donate: React.FC = () => {
  return (
    <section
      id="donate"
      className="py-16 px-6 bg-gradient-to-br from-purple-50 to-pink-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
          Donate Now
        </h2>

        <p className="text-center text-gray-500 mt-3">
          Support the service of the Lord and be a part of divine seva.
        </p>

        {/* Content */}
        <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
          {/* Left - QR Code */}
          <div className="flex flex-col items-center">
            <img
              src="/pay.jpeg" // put your QR image in public folder
              alt="Paytm QR"
              className="w-64 h-64 object-contain rounded-lg shadow-md"
            />
            <p className="mt-4 text-sm text-gray-600">
              Scan to donate via Paytm
            </p>
          </div>

          {/* Right - Image */}
          <div className="flex justify-center">
            <img
              src="/darshan5.jpeg" // any temple/devotional image
              alt="Donation"
              className="rounded-2xl shadow-lg w-full max-w-md object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;