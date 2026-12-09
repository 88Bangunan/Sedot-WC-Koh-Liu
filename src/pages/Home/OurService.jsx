import { FaSink, FaToilet } from "react-icons/fa";
import ScrollFadeIn from "../../components/ScrollFadeIn";
import { Ri24HoursFill } from "react-icons/ri";
import { IoPricetagsOutline } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import {
  IoIosArrowDropdownCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import { AiFillCustomerService } from "react-icons/ai";
import { MdOutlinePropaneTank } from "react-icons/md";
import { generateTextTemplate } from "../../utils/generateTextTemplate";
import { useContext, useEffect, useRef } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { Service } from "../../components/Service";

export const OurService = ({
  wcDetail,
  setWCDetail,
  septicTankDetail,
  setSepticTankDetail,
  sinkDetail,
  setSinkDetail,
  cloggedDetail,
  setCloggedDetail,
  customerServiceDetail,
  setCustomerServiceDetail,
}) => {

  const services = [
    {
      image: "/sedot-wc-gambar.avif",
      name: "Sedot WC",
      icon: <FaToilet className="text-3xl" />,
      description:
        "Layanan sedot WC profesional untuk mengatasi tangki penuh menggunakan armada truk tangki modern yang siap kirim ke lokasi anda.",
      check: wcDetail,
      action: () => setWCDetail(!wcDetail),
    },
    {
      image: "/sedot-septicTank-gambar.jpg",
      name: "Sedot Septic Tank",
      icon: <MdOutlinePropaneTank className="text-3xl" />,
      description:
        "Layanan kuras septic tank atau sedot sepiteng untuk membersihkan endapan lumpur keras yang menumpuk di dasar tangki.",
      check: septicTankDetail,
      action: () => setSepticTankDetail(!septicTankDetail),
    },
    {
      image: "/sink-drain-cleaning-gambar.avif",
      name: "Sedot Wastafel",
      icon: <FaSink className="text-3xl" />,
      description:
        "Penanganan wastafel dapur atau kamar mandi yang tersumbat lemak, sisa makanan, dan kotoran menumpuk.",
      check: sinkDetail,
      action: () => setSinkDetail(!sinkDetail),
    },
    {
      image: "/clogged-drain-gambar.png",
      name: "Saluran Mampet",
      icon: <FaToilet className="text-3xl" />,
      description:
        "Layanan mengatasi saluran air dan WC mampet tanpa perlu bongkar lantai atau pipa.",
      check: cloggedDetail,
      action: () => setCloggedDetail(!cloggedDetail),
    },
    {
      image: "/customer-service-gambar.jpg",
      name: "Layanan Khusus",
      icon: <AiFillCustomerService className="text-3xl" />,
      description:
        "Konsultasikan masalah sedot WC, septic tank, atau saluran Anda langsung dengan tim ahli kami, tanpa biaya survei.",
      check: customerServiceDetail,
      action: () => setCustomerServiceDetail(!customerServiceDetail),
    },
  ];

  return (
    <ScrollFadeIn>
      <div className="services-container-outer p-5 box-border my-15 xl:my-30 xl:w-12/13 xl:mx-auto">
        <div className="service-header text-center flex flex-col gap-y-2">
          <h1 className="text-primary text-lg lg:text-2xl xl:text-3xl font-bold">
            Layanan Kami
          </h1>
          <h1 className="text-2xl font-semibold">
            Jasa Sedot WC, Septic Tank, Wastafel, dan Saluran Mampet
          </h1>
          <p className="xl:text-lg">
            Dikerjakan dengan alat modern tanpa merusak bangunan.
          </p>
        </div>
        <div className="service-content grid grid-cols-1 my-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {services.map((service, index) => {
            return (
              <Service key={`service-${index+1}`} service={service} wcDetail={wcDetail} septicTankDetail={septicTankDetail} sinkDetail={sinkDetail} cloggedDetail={cloggedDetail} customerServiceDetail={customerServiceDetail} />
            );
          })}
        </div>
      </div>
    </ScrollFadeIn>
  );
};
