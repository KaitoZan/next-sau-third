"use client";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import carinstallmentImg from "../images/carin.png";
import { useState } from "react";

export default function Page() {
  const [calculatorName, setCalculatorName] = useState("");
  const [carPrice, setCarPrice] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [downPayment, setDownPayment] = useState("15");
  const [installmentMonths, setInstallmentMonths] = useState("24");
  const [monthlyPayment, setMonthlyPayment] = useState("0.00");

  const handleCalClick = () => {
    // validate
    if (carPrice === "" || carPrice <= "0" || interestRate === "") {
      alert("กรุณาป้อนข้อมูลให้ครบถ้วนและถูกต้อง");
      return;
    }

    const priceNum = parseFloat(carPrice);
    const downPaymentNum = parseFloat(downPayment) / 100;
    const interestRateNum = parseFloat(interestRate) / 100 / 12;
    const monthsNum = parseInt(installmentMonths);

    const principal = priceNum - priceNum * downPaymentNum;
    let payment;

    if (interestRateNum === 0) {
      payment = principal / monthsNum;
    } else {
      payment =
        (principal * interestRateNum) /
        (1 - Math.pow(1 + interestRateNum, -monthsNum));
    }

    setMonthlyPayment(payment.toFixed(2));
  };

  const handleClearClick = () => {
    setCalculatorName("");
    setCarPrice("");
    setInterestRate("");
    setDownPayment("15");
    setInstallmentMonths("24");
    setMonthlyPayment("0.00");
  };
  return (
    <div className="bg-gray-800 flex items-center justify-center min-h-screen flex-col">
      <Head>
        <title>Car Installment Calculator</title>
      </Head>

      {/* คอนเทนเนอร์หลักสำหรับเนื้อหาทั้งหมด (กรอบสีขาว) */}
      <div className="bg-gradient-to-br from-black-400 via-white to-black-400 rounded-3xl shadow-xl p-8 md:p-12 lg:p-16 w-full max-w-7xl mx-4 my-8">
        {/* ส่วนหัวของหน้าเว็บ (โลโก้และข้อความ) */}
        <header className="flex flex-col items-center justify-center text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Car Installment Calculator
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-2">
            คำนวณ Car Installment
          </p>
        </header>

        {/* ส่วนของเมนูลิงก์ไปยังเพจต่างๆ */}
        <main className="flex flex-col items-center justify-center gap-6 md:gap-8">
          {/* การ์ดสำหรับคำนวณ Car Installment */}
          <div className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center w-full max-w-md relative">
            {/* ปุ่มย้อนกลับภายใน card */}
            <div className="absolute top-4 left-4">
              <Link
                href="/"
                className="flex items-center text-gray-100 hover:text-white transition-colors duration-300"
              >
                {" "}
                {/* สมมติว่าหน้าหลักคือ "/" คุณสามารถเปลี่ยนได้ตามต้องการ */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                ย้อนกลับ
              </Link>
            </div>

            {/* รูปภาพ CAR ตรงกลาง */}
            <div className="w-24 h-24 md:w-28 md:h-28 mb-4 md:mb-6 mt-8">
              {" "}
              {/* เพิ่ม mt-8 เพื่อเลี่ยงปุ่มย้อนกลับ */}
              <Image
                src={carinstallmentImg}
                alt="Car Installment"
                className="rounded-full w-full h-full object-cover"
              />
            </div>

            <h2 className="text-xl md:text-2xl font-semibold mb-6">
              คำนวณ Car Installment
            </h2>

            {/* ช่องป้อนชื่อผู้คำนวณ */}
            <div className="w-full mb-4 text-left">
              <label
                htmlFor="calculatorName"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                ชื่อผู้คำนวณ
              </label>
              <input
                id="calculatorName"
                type="text"
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="ชื่อของคุณ"
                value={calculatorName}
                onChange={(e) => setCalculatorName(e.target.value)}
              />
            </div>

            {/* ช่องป้อนราคารถ */}
            <div className="w-full mb-4 text-left">
              <label
                htmlFor="carPrice"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                ราคารถ (บาท)
              </label>
              <input
                id="carPrice"
                type="number"
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="ราคารถ"
                value={carPrice}
                onChange={(e) => setCarPrice(e.target.value)}
              />
            </div>

            {/* ช่องป้อนดอกเบี้ยต่อปี */}
            <div className="w-full mb-6 text-left">
              <label
                htmlFor="interestRate"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                ดอกเบี้ยต่อปี (%)
              </label>
              <input
                id="interestRate"
                type="number"
                step="0.01"
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="ดอกเบี้ย (%)"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </div>

            {/* ตัวเลือกเงินดาวน์ */}
            <div className="w-full mb-6 text-left">
              <span className="block text-sm font-medium text-gray-100 mb-2">
                เงินดาวน์ (%):
              </span>
              <div className="flex flex-wrap gap-4 justify-center">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-500"
                    name="downPayment"
                    value="15"
                    checked={downPayment === "15"}
                    onChange={(e) => setDownPayment(e.target.value)}
                  />
                  <span className="ml-2 text-white">15%</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-500"
                    name="downPayment"
                    value="20"
                    checked={downPayment === "20"}
                    onChange={(e) => setDownPayment(e.target.value)}
                  />
                  <span className="ml-2 text-white">20%</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-500"
                    name="downPayment"
                    value="25"
                    checked={downPayment === "25"}
                    onChange={(e) => setDownPayment(e.target.value)}
                  />
                  <span className="ml-2 text-white">25%</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-500"
                    name="downPayment"
                    value="30"
                    checked={downPayment === "30"}
                    onChange={(e) => setDownPayment(e.target.value)}
                  />
                  <span className="ml-2 text-white">30%</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-500"
                    name="downPayment"
                    value="35"
                    checked={downPayment === "35"}
                    onChange={(e) => setDownPayment(e.target.value)}
                  />
                  <span className="ml-2 text-white">35%</span>
                </label>
              </div>
            </div>

            {/* ตัวเลือกจำนวนเดือนที่ผ่อน */}
            <div className="w-full mb-6 text-left">
              <label
                htmlFor="installmentMonths"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                จำนวนเดือนที่ผ่อน
              </label>
              <select
                id="installmentMonths"
                className="w-full p-2 rounded text-white border border-gray-300 bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
                value={installmentMonths}
                onChange={(e) => setInstallmentMonths(e.target.value)}
              >
                <option value="24">24 เดือน</option>
                <option value="36">36 เดือน</option>
                <option value="48">48 เดือน</option>
                <option value="60">60 เดือน</option>
                <option value="72">72 เดือน</option>
              </select>
            </div>

            {/* ปุ่ม 2 ปุ่ม */}
            <div className="flex gap-4 w-full mb-6">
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
                ล้างข้อมูล
              </button>
            </div>
            <div className="text-xl md:text-2xl font-semibold text-center w-full">
              <p>ผ่อนชำระต่อเดือน: {monthlyPayment} บาท</p>
            </div>
          </div>
        </main>
      </div>

      {/* ส่วนท้าย (Footer) ที่อยู่ข้างนอกกรอบสีขาว */}
      <footer className="mt-10 md:mt-16 text-center text-gray-500 text-sm md:text-base">
        <p>Dev by Sirichok SAU Team</p>
      </footer>
    </div>
  );
}
