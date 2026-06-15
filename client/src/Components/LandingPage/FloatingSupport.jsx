import { FaWhatsapp } from "react-icons/fa";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

const FloatingSupport = () => {
  const [open, setOpen] = useState(false);

  const whatsappNumber = "919344482370";

  return (
    <>
      {/* Floating Buttons */}
      <div className="fixed bottom-2 right-3 z-[9999] flex flex-col gap-3">

        {/* Live Chat */}
        {/* <button
          onClick={() => setOpen(!open)}
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#0f172a] text-white shadow-2xl transition-all duration-300 hover:scale-110"
        >
          <MessageCircle size={28} />

   
          <span className="absolute inset-0 rounded-full animate-ping bg-[#0f172a]/40"></span>

      
          <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            1
          </span>
        </button> */}


        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110"
        >
          <FaWhatsapp size={34} />

      
          <span className="absolute inset-0 rounded-full animate-ping bg-green-500/40"></span>
        </a>
      </div>

      {/* Chat Popup */}
      {open && (
        <div className="fixed bottom-28 right-5 z-[9999] w-[340px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#559e83] to-[#3d705e] p-4 text-white">
            <h3 className="font-bold">
              OnlineShop4U Support
            </h3>

            <div className="mt-1 flex items-center gap-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-green-300"></span>
              Online Now
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-3 p-4">
            <div className="max-w-[80%] rounded-2xl bg-gray-100 p-3 text-sm">
              👋 Welcome to OnlineShop4U.
              How can we help you today?
            </div>
          </div>

          {/* Actions */}
          <div className="border-t p-4">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-xl bg-[#25D366] py-3 text-center font-semibold text-white transition hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingSupport;