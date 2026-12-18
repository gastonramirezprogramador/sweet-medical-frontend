"use client";

import { FaUserCircle } from "react-icons/fa";

export function ProfileHeader({ name }) {
  return (
    <header className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-100 shrink-0">
        <FaUserCircle size={36} aria-hidden="true" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{name}</h1>
        <p className="text-slate-500 text-sm">Mi Perfil</p>
      </div>
    </header>
  );
}
