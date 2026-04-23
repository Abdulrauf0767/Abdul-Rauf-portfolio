import React from 'react';

const Contact = () => {
  return (
    <div id='contact' className="w-full min-h-screen bg-black py-12 ">
      <div className="max-w-[90%] mx-auto border border-[#7cc1b7] rounded-xl p-8">
        <h2 className="text-4xl font-bold text-center text-white mb-10 font-title">Contact Us</h2>
        
        <form className="flex flex-col lg:flex-row gap-8">
          {/* Left side inputs */}
          <div className="flex flex-col w-full lg:w-1/2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="bg-transparent border border-[#7cc1b7] text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7cc1b7]"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent border border-[#7cc1b7] text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7cc1b7]"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="bg-transparent border border-[#7cc1b7] text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7cc1b7]"
            />
            <input
              type="text"
              placeholder="Subject"
              className="bg-transparent border border-[#7cc1b7] text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7cc1b7]"
            />
          </div>

          {/* Right side textarea + button */}
          <div className="flex flex-col w-full lg:w-1/2 gap-4">
            <textarea
              rows="10"
              placeholder="Your Message"
              className="bg-transparent border border-[#7cc1b7] text-white px-4 py-3 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-[#7cc1b7]"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-[#7cc1b7] text-black font-semibold py-3 rounded-md hover:bg-transparent hover:text-[#7cc1b7] hover:border hover:border-[#7cc1b7] transition duration-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
