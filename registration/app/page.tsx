"use client";

import Image from "next/image";
import { useState } from "react";

export default function Register() {
  const [members, setMembers] = useState([{ name: "", email: "" }]);

  const addMember = () => {
    setMembers([...members, { name: "", email: "" }]);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bungee&family=Space+Grotesk:wght@400;600&display=swap');
        
        .font-bungee { font-family: 'Bungee', cursive; }
        .font-space { font-family: 'Space Grotesk', sans-serif; }

        .form-card {
          width: 420px;
          padding: 40px 40px 40px 40px;
        }

        .title-img {
          width: 460px;
          height: auto;
        }

        @media (max-width: 480px) {
          .form-card {
            width: 92vw;
            padding: 32px 20px 28px 20px;
          }
          .title-img {
            width: 88vw;
          }
          .form-card h2 {
            font-size: 1.15rem !important;
          }
          .btn-row {
            flex-direction: column;
            gap: 12px;
            align-items: stretch;
          }
          .btn-row button {
            text-align: center;
          }
        }

        @media (min-width: 481px) and (max-width: 768px) {
          .form-card {
            width: 78vw;
            max-width: 480px;
            padding: 36px 32px 32px 32px;
          }
          .title-img {
            width: 75vw;
            max-width: 480px;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .form-card {
            width: 460px;
          }
          .title-img {
            width: 480px;
          }
        }
      `}</style>

      <div
        className="min-h-screen w-full flex items-center justify-center bg-cover bg-center font-space"
        style={{ backgroundImage: "url('/registrationBG.png')", padding: "60px 16px" }}
      >
        <div className="flex flex-col items-center">

          {/* Title */}
          <div style={{ zIndex: 10, marginBottom: "-40px" }}>
            <Image
              src="/mainTitle.png"
              alt="Ninja's Got Talent"
              width={460}
              height={130}
              priority
              className="title-img"
              style={{ width: "100%", height: "auto" }}
            />
          </div>

          {/* Form Card */}
          <div
            className="form-card backdrop-blur-md rounded-2xl text-white shadow-xl font-space"
            style={{
              backgroundColor: "rgba(0,0,0,0.55)",
              position: "relative",
              zIndex: 5,
            }}
          >
            <h2
              className="text-center mb-5 text-white font-bungee"
              style={{ fontSize: "1.5rem" }}
            >
              REGISTRATION FORM
            </h2>

            <hr style={{ borderColor: "rgba(255,255,255,0.25)", marginBottom: "20px" }} />

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space" style={{ fontSize: "0.95rem" }}>
                Team Name
              </label>
              <input
                type="text"
                placeholder="Coding Ninjas"
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.70)" }}
              />
            </div>

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space" style={{ fontSize: "0.95rem" }}>
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
              />
            </div>

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space" style={{ fontSize: "0.95rem" }}>
                Leader Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
              />
            </div>

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space" style={{ fontSize: "0.95rem" }}>
                Leader Email ID
              </label>
              <input
                type="email"
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
              />
            </div>

            {members.map((_, index) => (
              <div key={index}>
                <div className="mb-4">
                  <label className="block font-bold mb-1 font-space" style={{ fontSize: "0.95rem" }}>
                    Member Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-1 rounded-full text-black outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
                  />
                </div>
                <div className="mb-4">
                  <label className="block font-bold mb-1 font-space" style={{ fontSize: "0.95rem" }}>
                    Member Email ID
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-1 rounded-full text-black outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
                  />
                </div>
              </div>
            ))}

            <div className="flex justify-between mt-6 btn-row">
              <button
                onClick={addMember}
                className="px-6 py-2 rounded-full text-white shadow-md font-bungee"
                style={{ backgroundColor: "#9F5547", fontSize: "1rem", letterSpacing: "0.05em" }}
              >
                ADD MEMBER
              </button>
              <button
                className="px-6 py-2 rounded-full text-white shadow-md font-bungee"
                style={{ backgroundColor: "#C08619", fontSize: "1rem", letterSpacing: "0.05em" }}
              >
                REGISTER
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}