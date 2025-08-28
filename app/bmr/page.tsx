"use client";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import bmrImg from "../images/bmr.png";
import { useState } from "react";

export default function Page() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [bmrResult, setBmrResult] = useState("0.00");

  const handleCalClick = () => {
    if (
      weight === "" ||
      weight <= "0" ||
      height === "" ||
      height <= "0" ||
      age === "" ||
      age <= "0"
    ) {
      alert("กรุณาป้อนข้อมูลให้ครบถ้วนและถูกต้อง");
      return;
    }

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);
    const ageNum = parseInt(age);
    let result;

    if (gender === "male") {
      result = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      result = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    setBmrResult(result.toFixed(2));
  };

  const handleClearClick = () => {
    setWeight("");
    setHeight("");
    setAge("");
    setGender("male");
    setBmrResult("0.00");
  };
  return (
    <div className="bg-gray-800 flex items-center justify-center min-h-screen flex-col">
      <Head>
        <title>BMR Calculator</title>
      </Head>

      {/* คอนเทนเนอร์หลักสำหรับเนื้อหาทั้งหมด (กรอบสีขาว) */}
      <div className="bg-gradient-to-br from-black-400 via-white to-black-400 rounded-3xl shadow-xl p-8 md:p-12 lg:p-16 w-full max-w-7xl mx-4 my-8">
        {/* ส่วนหัวของหน้าเว็บ (โลโก้และข้อความ) */}
        <header className="flex flex-col items-center justify-center text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            BMR Calculator
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-2">คำนวณ BMR</p>
        </header>

        {/* ส่วนของเมนูลิงก์ไปยังเพจต่างๆ */}
        <main className="flex flex-col items-center justify-center gap-6 md:gap-8">
          {/* การ์ดสำหรับคำนวณ BMR - เพิ่ม relative และปุ่มย้อนกลับภายในนี้ */}
          <div className="bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 text-white rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center justify-center text-center w-full max-w-md relative">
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

            {/* รูปภาพ BMR ตรงกลาง */}
            <div className="w-24 h-24 md:w-28 md:h-28 mb-4 md:mb-6 mt-8">
              {" "}
              {/* เพิ่ม mt-8 เพื่อเลี่ยงปุ่มย้อนกลับ */}
              <Image
                src={bmrImg}
                alt="BMR"
                className="rounded-full w-full h-full object-cover"
              />
            </div>

            <h2 className="text-xl md:text-2xl font-semibold mb-6">
              คำนวณ BMR
            </h2>

            {/* ช่องป้อนน้ำหนัก */}
            <div className="w-full mb-4 text-left">
              <label
                htmlFor="weight"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                ป้อนน้ำหนัก (กิโลกรัม)
              </label>
              <input
                id="weight"
                type="number"
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-300"
                placeholder="น้ำหนัก (kg)"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>

            {/* ช่องป้อนส่วนสูง */}
            <div className="w-full mb-4 text-left">
              <label
                htmlFor="height"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                ป้อนส่วนสูง (เซนติเมตร)
              </label>
              <input
                id="height"
                type="number"
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-300"
                placeholder="ส่วนสูง (cm)"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            {/* ช่องป้อนอายุ */}
            <div className="w-full mb-6 text-left">
              <label
                htmlFor="age"
                className="block text-sm font-medium text-gray-100 mb-1"
              >
                ป้อนอายุ (ปี)
              </label>
              <input
                id="age"
                type="number"
                className="w-full p-2 rounded text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-300"
                placeholder="อายุ (ปี)"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            {/* ตัวเลือกเพศ */}
            <div className="w-full mb-6 text-left">
              <span className="block text-sm font-medium text-gray-100 mb-2">
                เพศ:
              </span>
              <div className="flex flex-col space-y-2">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-500"
                    name="gender"
                    value="male"
                    checked={gender === "male"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span className="ml-2 text-white">ชาย</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-pink-500"
                    name="gender"
                    value="female"
                    checked={gender === "female"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  <span className="ml-2 text-white">หญิง</span>
                </label>
              </div>
            </div>

            {/* ปุ่ม 2 ปุ่ม */}
            <div className="flex gap-4 w-full mb-6">
              <button
                className="flex-1 py-2 px-4 rounded-md font-bold text-white bg-green-500 hover:bg-green-600 transition-colors duration-300"
                onClick={handleCalClick}
              >
                คำนวณ BMR
              </button>
              <button
                className="flex-1 py-2 px-4 rounded-md font-bold text-white bg-red-500 hover:bg-red-600 transition-colors duration-300"
                onClick={handleClearClick}
              >
                รีเซ็ต
              </button>
            </div>
            <div className="text-xl md:text-2xl font-semibold text-center w-full">
              <p>ค่า BMR ที่คำนวณได้: {bmrResult}</p>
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
