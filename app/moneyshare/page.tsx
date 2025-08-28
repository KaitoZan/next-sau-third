'use client';
import Image from 'next/image';
import Link from 'next/link';
import Head from 'next/head';
import moneyshareImg from "../images/pay.png";
import { useState } from 'react';
export default function Page() {
  const [money , setMoney] = useState('');
  const [people , setPeople] = useState('');
  const [moneyShare , setMoneyShare] = useState('0.00');

const handleCalClick = () => {
  // validate
  if(money === '' || money <= '0'){
    alert('กรุณาป้อนจำนวนเงินให้มากกว่า 0')
    return;
  }

  if(people === '' || people <= '0'){
    alert('กรุณาป้อนจำนวนคนให้มากกว่า 0')
    return;
  }

  const result = parseFloat(money) / parseInt(people)
  setMoneyShare(result.toFixed(2))
}
const handleClearClick = () => {
  setMoney('');
  setPeople('');
  setMoneyShare('0.00');
}

 return (
    <div className="bg-gray-800 flex items-center justify-center min-h-screen flex-col">
      <Head>
        <title>Money Share Calculator</title>
      </Head>

      {/* คอนเทนเนอร์หลักสำหรับเนื้อหาทั้งหมด (กรอบสีขาว) */}
      <div className="bg-gradient-to-br from-black-400 via-white to-black-400 rounded-3xl shadow-xl p-8 md:p-12 lg:p-16 w-full max-w-7xl mx-4 my-8">
        
        {/* ส่วนหัวของหน้าเว็บ (โลโก้และข้อความ) - ลบรูปภาพออกจาก header นี้ */}
        <header className="flex flex-col items-center justify-center text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Money Share Calculator</h1>
          <p className="text-lg md:text-xl text-gray-600 mt-2">คำนวณเงินที่ต้องหารกัน</p>
        </header>

        <main className="flex flex-col items-center justify-center gap-6 md:gap-8">
          
          {/* การ์ดคำนวณ Money Share - เพิ่มรูปภาพและปุ่มย้อนกลับภายในนี้ */}
          <div className="bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-600 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center w-full max-w-md relative">
            
            {/* ปุ่มย้อนกลับภายใน card */}
            <div className="absolute top-4 left-4">
              <Link href="/" className="flex items-center text-gray-100 hover:text-white transition-colors duration-300">
                
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  ย้อนกลับ
                
              </Link>
            </div>

            {/* รูปภาพ Money Share ตรงกลางของการ์ด */}
            <div className="w-24 h-24 md:w-28 md:h-28 mb-4 md:mb-6 mt-8"> {/* เพิ่ม mt-8 เพื่อเลี่ยงปุ่มย้อนกลับ */}
              <Image src={moneyshareImg} alt="Money Share" className="rounded-full w-full h-full object-cover" />
            </div>

            <h2 className="text-xl md:text-2xl font-semibold mb-4">คำนวณเงินที่ต้องหารกัน</h2>
            
            {/* ช่องป้อนจำนวณเงิน */}
            <div className="w-full mb-4">
              <label htmlFor="amount" className="block text-sm font-medium text-gray-100 mb-1">ป้อนจำนวณเงิน</label>
              <input 
                id="amount" 
                type="number" 
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500" 
                placeholder="จำนวนเงิน"
                value={money}
                onChange={(e) => setMoney(e.target.value)}

              />
            </div>

            {/* ช่องป้อนจำนวณคน */}
            <div className="w-full mb-6">
              <label htmlFor="people" className="block text-sm font-medium text-gray-100 mb-1">ป้อนจำนวณคน</label>
              <input 
                id="people" 
                type="number" 
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500" 
                placeholder="จำนวนคน"
                 value={people}
                onChange={(e) => setPeople(e.target.value)}
              />
            </div>

            {/* ปุ่ม 2 ปุ่ม */}
             <div className="flex gap-4 w-full">
              <button 
                className="flex-1 py-2 px-4 rounded-md font-bold text-white bg-green-500 hover:bg-green-600 transition-colors duration-300"
                onClick={handleCalClick}
              >
                คำนวณ
              </button>
              <button 
                className="flex-1 py-2 px-4 rounded-md font-bold text-white bg-red-500 hover:bg-red-600 transition-colors duration-300"
                onClick={handleClearClick}
              >
                ล้างข้อมล
              </button>
            </div>

            {/* แสดงผลการคำนวณ */}
            <div className="mt-6 text-xl md:text-2xl font-semibold text-center w-full">
              <p>หารกันคนละ {moneyShare} บาท</p>
            </div>
          </div>
        </main>
      </div>
      
      {/* ส่วนท้าย (Footer) */}
      <footer className="mt-10 md:mt-16 text-center text-gray-500 text-sm md:text-base">
        <p>Dev by Sirichok SAU Team</p>
      </footer>
      
    </div>
  );
}