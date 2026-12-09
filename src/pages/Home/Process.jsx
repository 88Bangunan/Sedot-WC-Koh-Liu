import { useContext } from "react";
import ScrollFadeIn from "../../components/ScrollFadeIn";
import { ThemeContext } from "../../context/ThemeContext";
import { FaWhatsapp } from "react-icons/fa";

export const Process = () => {
  const {theme} = useContext(ThemeContext);

  return (
    <ScrollFadeIn>
      <div className="process-container p-5 box-border my-15 xl:my-30 xl:w-12/13 xl:mx-auto">
        <div className="process-top text-center text-primary text-lg lg:text-2xl xl:text-3xl font-bold">
          <h1>Proses Mudah dan Cepat !</h1>
        </div>
        <div className={`process-bottom flex mt-15`}>
          <div className="flex flex-col gap-y-8">
            <div className="flex flex-col gap-y-5">
              <div className={`process-bottom grid grid-cols-5`}>
                <div className="contact">
                  <div className="top relative h-50 w-2/3 mx-auto dark:shadow-white dark:shadow-xl">
                    <div className="rectangle-numbering-container bg-orange-500 text-black p-5 box-border flex items-center justify-center h-full inset-shadow-sm/50 inset-shadow-white">
                      <span className="text-5xl font-semibold">01</span>
                    </div>
                    <FaWhatsapp className="absolute -top-8 left-1/2 -translate-x-1/2 text-7xl text-green-500 bg-white rounded-full p-3 box-border" />
                  </div>
                </div>
                <div className="consultation">
                  <div className="top relative h-50 w-2/3 mx-auto dark:shadow-white dark:shadow-xl">
                    <div className="rectangle-numbering-container bg-orange-500 text-black p-5 box-border flex items-center justify-center h-full inset-shadow-sm/50 inset-shadow-white">
                      <span className="text-5xl font-semibold">02</span>
                    </div>
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 box-border">
                      <img
                        src="/img/consultation.png"
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
                <div className="technician">
                  <div className="top relative h-50 w-2/3 mx-auto dark:shadow-white dark:shadow-xl">
                    <div className="rectangle-numbering-container bg-orange-500 text-black p-5 box-border flex items-center justify-center h-full inset-shadow-sm/50 inset-shadow-white">
                      <span className="text-5xl font-semibold">03</span>
                    </div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 box-border">
                      <img
                        src="/img/technician.png"
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
                <div className="working">
                  <div className="top relative h-50 w-2/3 mx-auto dark:shadow-white dark:shadow-xl">
                    <div className="rectangle-numbering-container bg-orange-500 text-black p-5 box-border flex items-center justify-center h-full inset-shadow-sm/50 inset-shadow-white">
                      <span className="text-5xl font-semibold">04</span>
                    </div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 box-border">
                      <img src="/img/working.png" className="w-full h-full" />
                    </div>
                  </div>
                </div>
                <div className="result">
                  <div className="top relative h-50 w-2/3 mx-auto dark:shadow-white dark:shadow-xl">
                    <div className="rectangle-numbering-container bg-orange-500 text-black p-5 box-border flex items-center justify-center h-full inset-shadow-sm/50 inset-shadow-white">
                      <span className="text-5xl font-semibold">05</span>
                    </div>
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white rounded-full p-3 box-border">
                      <img src="/img/result.png" className="w-full h-full" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="status-process flex items-center">
                <div className="status-process-1 flex items-center justify-center w-1/5">
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                  <div className="bg-yellow-400 p-5 box-border rounded-full"></div>
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                </div>
                <div className="status-process-2 flex items-center w-1/5">
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                  <div className="bg-orange-300 p-5 box-border rounded-full"></div>
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                </div>
                <div className="status-process-3 flex items-center w-1/5">
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                  <div className="bg-red-500 p-5 box-border rounded-full"></div>
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                </div>
                <div className="status-process-4 flex items-center w-1/5">
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                  <div className="bg-blue-500 p-5 box-border rounded-full"></div>
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                </div>
                <div className="status-process-5 flex items-center w-1/5">
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                  <div className="bg-green-500 p-5 box-border rounded-full"></div>
                  <span className="text-gray-500 font-semibold">
                    - - - - - - - - - - - -
                  </span>
                </div>
              </div>
            </div>
            <div className="process-desc grid grid-cols-5 gap-x-5 text-primary font-semibold">
              <div className="process-desc-1 flex items-center justify-center text-2xl text-center">
                <span className="capitalize">
                  Hubungi / Telfon Armada Sedot WC Modern
                </span>
              </div>
              <div className="process-desc-2 flex items-center justify-center text-2xl text-center">
                <span className="capitalize">Konsultasi Masalah WC Anda</span>
              </div>
              <div className="process-desc-3 flex items-center justify-center text-2xl text-center">
                <span className="capitalize">Teknisi Menuju Lokasi</span>
              </div>
              <div className="process-desc-4 flex items-center justify-center text-2xl text-center">
                <span className="capitalize">Pengerjaan Cepat & Bersih</span>
              </div>
              <div className="process-desc-5 flex items-center justify-center text-2xl text-center">
                <span className="capitalize">WC kembali normal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollFadeIn>
  );
};
