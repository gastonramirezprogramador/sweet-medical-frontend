"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { FaUserInjured, FaIdCard, FaEnvelope, FaPhone, FaShieldAlt } from "react-icons/fa";
import { ProfileInfoRow } from "./InfoRow";

export function PatientProfileCard({ profile, contact }) {
  return (
    <Card className="border border-slate-100 shadow-sm">
      <CardHeader className="p-5 border-b border-slate-100">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <FaUserInjured className="text-blue-500" size={16} aria-hidden="true" />
          Información de Paciente
        </h2>
      </CardHeader>
      <CardContent className="p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProfileInfoRow icon={<FaIdCard size={16} aria-hidden="true" />} label="DNI" value={profile.dni} />
          <ProfileInfoRow icon={<FaEnvelope size={16} aria-hidden="true" />} label="Email" value={contact.email} />
          <ProfileInfoRow icon={<FaPhone size={16} aria-hidden="true" />} label="Teléfono" value={contact.phone} />
          <ProfileInfoRow icon={<FaShieldAlt size={16} aria-hidden="true" />} label="Cobertura" value={profile.coverage} />
        </div>
      </CardContent>
    </Card>
  );
}
