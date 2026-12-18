"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { FaUserMd, FaIdCard, FaStethoscope, FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import { ProfileInfoRow } from "./InfoRow";

export function DoctorProfileCard({ profile, contact }) {
  return (
    <Card className="border border-slate-100 shadow-sm">
      <CardHeader className="p-5 border-b border-slate-100">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <FaUserMd className="text-blue-500" size={16} aria-hidden="true" />
          Información de Médico
        </h2>
      </CardHeader>
      <CardContent className="p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProfileInfoRow icon={<FaIdCard size={16} aria-hidden="true" />} label="Matrícula" value={profile.tuition} />
          <ProfileInfoRow icon={<FaEnvelope size={16} aria-hidden="true" />} label="Email" value={contact.email} />
          <ProfileInfoRow icon={<FaPhone size={16} aria-hidden="true" />} label="Teléfono" value={contact.phone} />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <FaStethoscope size={12} aria-hidden="true" /> Especialidades
          </span>
          <p className="text-sm text-slate-700">{profile.specialties.join(", ")}</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <FaMapMarkerAlt size={12} aria-hidden="true" /> Sedes
          </span>
          <p className="text-sm text-slate-700">{profile.locations.join(", ")}</p>
        </div>
      </CardContent>
    </Card>
  );
}
