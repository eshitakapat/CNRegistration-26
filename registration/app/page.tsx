"use client";

import Image from "next/image";
import { useState } from "react";

type Member = {
  name: string;
  email: string;
};

type FormData = {
  teamName: string;
  password: string;
  leaderName: string;
  leaderEmail: string;
};

export default function Register() {

  const [members, setMembers] = useState<Member[]>([{ name: "", email: "" }]);

  const [formData, setFormData] = useState<FormData>({
    teamName: "",
    password: "",
    leaderName: "",
    leaderEmail: "",
  });

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | null;
  }>({
    message: "",
    type: null,
  });

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbz29yW-M75IJa0uFpZVqOu77lhNG7-e2ppC_LMvVV5wKZ6r3jWtFWscJYy8BGbpj6duMA/exec";

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: null });
    }, 3000);
  };

  const addMember = () => {
    if (members.length >= 4) {
      showToast("🚫 Maximum 4 members allowed", "error");
      return;
    }

    setMembers([...members, { name: "", email: "" }]);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMemberChange = (
    index: number,
    field: "name" | "email",
    value: string
  ) => {
    const updatedMembers = [...members];
    updatedMembers[index][field] = value;
    setMembers(updatedMembers);
  };

  const handleSubmit = async () => {

    if (
      !formData.teamName ||
      !formData.password ||
      !formData.leaderName ||
      !formData.leaderEmail
    ) {
      showToast("⚠️ Please fill all leader details", "error");
      return;
    }

    if (!members[0].name || !members[0].email) {
      showToast("👥 At least one team member is required", "error");
      return;
    }

    const payload = {
      ...formData,
      members,
    };

    try {

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });

      showToast("🎉 Registration Submitted Successfully!", "success");

      setFormData({
        teamName: "",
        password: "",
        leaderName: "",
        leaderEmail: "",
      });

      setMembers([{ name: "", email: "" }]);

    } catch (error) {
      console.error(error);
      showToast("❌ Submission Failed. Try again.", "error");
    }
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
              <label className="block font-bold mb-1 font-space">Team Name</label>
              <input
                type="text"
                name="teamName"
                value={formData.teamName}
                onChange={handleChange}
                placeholder="Coding Ninjas"
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.70)" }}
              />
            </div>

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
              />
            </div>

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space">Leader Name</label>
              <input
                type="text"
                name="leaderName"
                value={formData.leaderName}
                onChange={handleChange}
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
              />
            </div>

            <div className="mb-4">
              <label className="block font-bold mb-1 font-space">Leader Email ID</label>
              <input
                type="email"
                name="leaderEmail"
                value={formData.leaderEmail}
                onChange={handleChange}
                className="w-full px-4 py-1 rounded-full text-black outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
              />
            </div>

            {members.map((member, index) => (
              <div key={index}>
                <div className="mb-4">
                  <label className="block font-bold mb-1 font-space">Member Name</label>
                  <input
                    type="text"
                    value={member.name}
                    onChange={(e) =>
                      handleMemberChange(index, "name", e.target.value)
                    }
                    className="w-full px-4 py-1 rounded-full text-black outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
                  />
                </div>

                <div className="mb-4">
                  <label className="block font-bold mb-1 font-space">Member Email ID</label>
                  <input
                    type="email"
                    value={member.email}
                    onChange={(e) =>
                      handleMemberChange(index, "email", e.target.value)
                    }
                    className="w-full px-4 py-1 rounded-full text-black outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.88)" }}
                  />
                </div>
              </div>
            ))}

            <div className="flex justify-between mt-6 btn-row">
              <button
                type="button"
                onClick={addMember}
                className="px-6 py-2 rounded-full text-white shadow-md font-bungee cursor-pointer"
                style={{ backgroundColor: "#9F5547", fontSize: "1rem" }}
              >
                ADD MEMBER
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2 rounded-full text-white shadow-md font-bungee cursor-pointer"
                style={{ backgroundColor: "#C08619", fontSize: "1rem" }}
              >
                REGISTER
              </button>
            </div>

          </div>
        </div>

        {toast.message && (
          <div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl text-white shadow-lg font-space"
            style={{
              backgroundColor: toast.type === "success" ? "#16a34a" : "#dc2626",
              zIndex: 999,
            }}
          >
            {toast.message}
          </div>
        )}
      </div>
    </>
  );
}