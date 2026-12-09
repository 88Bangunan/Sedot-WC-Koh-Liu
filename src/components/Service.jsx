import { useContext, useEffect, useRef } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { generateTextTemplate } from "../utils/generateTextTemplate";
import { Ri24HoursFill } from "react-icons/ri";
import { IoPricetagsOutline } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";

export const Service = ({
  service,
  wcDetail,
  septicTankDetail,
  sinkDetail,
  cloggedDetail,
  customerServiceDetail,
}) => {
  const { theme } = useContext(ThemeContext);
  const ref = useRef(null);

  const textTemplate = `Hallo KohLiu, saya ingin bertanya-tanya soal harga layanan ${service.name}`;
  const encodedTextContact = generateTextTemplate(textTemplate);

  useEffect(() => {
    if (service.check) {
        ref.current.classList.remove('hidden')
        ref.current.classList.remove('opacity-0')
      if (
        ref.current.className.includes('animate-slideUp')
      ) {
        ref.current.classList.remove('animate-slideUp')
      }
      ref.current.classList.add('animate-slideDown');
    }

    if(!service.check) {
        if(ref.current.classList.contains('animate-slideDown')) {
            ref.current.classList.remove("animate-slideDown");
            ref.current.classList.add("animate-slideUp");
            ref.current.classList.add('hidden');
            ref.current.classList.add('opacity-0');
        }
    }
  }, [
    wcDetail,
    septicTankDetail,
    sinkDetail,
    cloggedDetail,
    customerServiceDetail,
  ]);

  return (
    <div
      className={`${theme == "dark" && "bg-white text-black"} border border-gray-300 rounded-2xl p-3 box-border shadow-2xl cursor-pointer hover:scale-105 transition duration-500 ease-in-out`}
    >
      <div className="img-section relative">
        <img
          className="w-full rounded-t-2xl md:h-70 md:object-cover"
          src={`/img/${service.image}`}
          alt=""
        />
        <div className="absolute top-3/4 left-0 right-0 sm:top-5/6 md:top-6/7">
          <div className="flex justify-between items-center border-2 rounded-lg shadow-xl py-5 px-3 box-border text-lg text-primary font-bold bg-white">
            <h3>{service.name}</h3>
            {service.icon}
          </div>
        </div>
      </div>

      <div className="service-text flex items-center gap-x-1 justify-between p-2 box-border bg-primary/15 rounded-lg text-sm mt-10 md:mt-15">
        <span>Layanan:</span>
        <div className="flex items-center gap-x-1">
          <Ri24HoursFill className="text-xl text-primary" />
          <span>24 Jam</span>
        </div>
        <div className="flex items-center gap-x-1">
          <IoPricetagsOutline className="text-xl text-primary" />
          <span>Murah</span>
        </div>
        <div className="flex items-center gap-x-1">
          <VscWorkspaceTrusted className="text-xl text-primary" />
          <span>Garansi</span>
        </div>
      </div>

      <div className="detail-section my-3 cursor-pointer">
        <div
          className="flex items-center gap-x-1 text-lg font-semibold"
          onClick={service.action}
        >
          {service.check ? (
            <IoIosArrowDropdownCircle />
          ) : (
            <IoIosArrowDroprightCircle />
          )}

          <h3>Detail</h3>
        </div>

        <p ref={ref} className={`mt-3 hidden opacity-0`}>
          {service.description}
        </p>

        <hr className="my-5" />

        <a
          href={`https://wa.me/6282117058812?text=${encodedTextContact}`}
          target="_blank"
        >
          <button className="p-2 box-border bg-primary transition duration-500 ease-in-out hover:shadow-xl text-white font-semibold rounded-lg w-full cursor-pointer">
            Info harga
          </button>
        </a>
      </div>
    </div>
  );
};
