"use client";
import { useState } from "react";
import { FaTimes, FaUserCircle } from "react-icons/fa";

export default function LoginModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "12345") {
        setIsLoggedIn(true);
        setIsOpen(false);
        alert(`Welcome, ${username}!`);
      } else {
        alert("Username: admin, Pass: 12345");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm transition-all ${isLoggedIn
            ? "bg-green-500/20 text-green-400 border border-green-500/50"
            : "bg-white text-black hover:bg-blue-500 hover:text-white"
          }`}
      >
        <FaUserCircle className="text-lg" />
        {isLoggedIn ? "ADMIN" : "LOGIN"}
      </button>

      {isOpen && !isLoggedIn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="bg-[#0f172a] p-8 rounded-2xl border border-blue-900 w-full max-w-sm relative shadow-2xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <FaTimes />
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">SYSTEM ACCESS</h2>
              <p className="text-slate-500 text-sm">Masukkan kredensial admin</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs text-blue-500 font-mono mb-1 block">USERNAME</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs text-blue-500 font-mono mb-1 block">PASSWORD</label>
                <input
                  type="password"
                  className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                  placeholder="12345"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 py-3 rounded-lg font-bold text-white hover:bg-blue-500 transition-all mt-4"
              >
                {loading ? "PROCESSING..." : "UNLOCK SYSTEM"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}