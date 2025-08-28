// import Image from "next/image";
import Image from 'next/image';
import moneyshareImg from "./images/pay.png";
import bmiImg from "./images/bmi.png";
import bmrImg from "./images/bmr.png";
import carinstallmentImg from "./images/carin.png";
import calcu from "./images/calculater.png";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-gray-800 flex items-center justify-center min-h-screen flex-col">
      {/* คอนเทนเนอร์หลักสำหรับเนื้อหาทั้งหมด (กรอบสีขาว) */}
      <div className="bg-gradient-to-br from-black-400 via-white to-black-400 rounded-3xl shadow-xl p-8 md:p-12 lg:p-16 w-full max-w-7xl mx-4 my-8">
        
        {/* ส่วนหัวของหน้าเว็บ (โลโก้และข้อความ) */}
        <header className="flex flex-col items-center justify-center text-center mb-10 md:mb-16">
          {/* โลโก้เว็บ: ใช้แท็ก img ธรรมดาตามโค้ดเดิมของคุณ */}
          <Image src={calcu} alt="Calculator Logo" className="w-20 h-20 md:w-24 md:h-24 mb-4 md:mb-6 " />
          {/* ข้อความส่วนหัว */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Calculator Varity</h1>
          <p className="text-lg md:text-xl text-gray-600 mt-2">คำนวณ By DTI-SAU</p>
        </header>

        {/* ส่วนของเมนูลิงก์ไปยังเพจต่างๆ */}
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          
          {/* การ์ดสำหรับลิงก์แต่ละหน้า */}
          {/* การ์ดคำนวณ Money Share */}
          <Link href="/moneyshare" className="block transform transition-all duration-300 hover:scale-105">
            <div className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-600 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center h-full">
              <span className="text-4xl mb-4"><Image src={moneyshareImg} alt="Money Share" className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-6 " /></span>
              <h2 className="text-xl md:text-2xl font-semibold">คำนวณ Money Share</h2>
            </div>
          </Link>

          {/* การ์ดคำนวณ BMI */}
          <Link href="/bmi" className="block transform transition-all duration-300 hover:scale-105">
            <div className="bg-gradient-to-r from-orange-500 via-red-500 to-cyan-500 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center h-full">
              <span className="text-4xl mb-4"><Image src={bmiImg} alt="BMI" className="w-12 h-12 md:w-16 md:h-16  mb-4 md:mb-6 " /></span>
              <h2 className="text-xl md:text-2xl font-semibold">คำนวณ BMI</h2>
            </div>
          </Link>

          {/* การ์ดคำนวณ BMR */}
          <Link href="/bmr" className="block transform transition-all duration-300 hover:scale-105">
            <div className="bg-gradient-to-r from-green-400 via-teal-500 to-blue-600 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center h-full">
              <span className="text-4xl mb-4"><Image src={bmrImg} alt="BMR" className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-6 " /></span>
              <h2 className="text-xl md:text-2xl font-semibold">คำนวณ BMR</h2>
            </div>
          </Link>

          {/* การ์ดคำนวณ Car Installment */}
          <Link href="/carinstallment" className="block transform transition-all duration-300 hover:scale-105">
            <div className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center h-full">
              <span className="text-4xl mb-4"><Image src={carinstallmentImg} alt="Car Installment" className="w-12 h-12 md:w-16 md:h-16  mb-4 md:mb-6 " /></span>
              <h2 className="text-xl md:text-2xl font-semibold">คำนวณ Car Installment</h2>
            </div>
          </Link>

        </main>

      </div>
      
      {/* ส่วนท้าย (Footer) ที่อยู่ข้างนอกกรอบสีขาว */}
      <footer className="mt-10 md:mt-16 text-center text-gray-500 text-sm md:text-base">
        <p>Dev by Sirichok SAU Team</p>
      </footer>
      
    </div>
  );
}