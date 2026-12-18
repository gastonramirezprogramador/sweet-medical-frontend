"use client";

import { ListBox } from "@heroui/react/list-box";
import {
    FaCalendarAlt,
    FaCalendarPlus,
    FaHome,
    FaStethoscope,
    FaUserInjured,
    FaCalendarCheck,
    FaClock,
    FaUserMd,
} from "react-icons/fa";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { Backdrop } from "@/components/Backdrop";
import { ROLES } from "@/store/authSlice";
import { SidebarHeader } from "./Header";
import { SidebarRoleSwitcher } from "./RoleSwitcher";
import { SidebarItem } from "./Item";
import { SidebarUser } from "./User";

export const Sidebar = ({ isOpen, onClose }) => {
    const pathname = usePathname();
    const activeRole = useSelector((state) => state.auth.activeRole);

    const menuItems = [
        { key: "home", label: "Inicio", icon: <FaHome aria-hidden="true" />, path: "/home", shared: true, roles: [ROLES.DOCTOR, ROLES.PATIENT] },
        {
            key: "pacientes",
            label: "Pacientes",
            icon: <FaUserInjured aria-hidden="true" />,
            path: "/patients",
            roles: [ROLES.DOCTOR, ROLES.ADMIN],
        },
        {
            key: "turnos",
            label: "Turnos",
            icon: <FaCalendarPlus aria-hidden="true" />,
            path: "/appointments",
            roles: [ROLES.PATIENT],
        },
        {
            key: "appointments",
            label: "Historial de turnos",
            icon: <FaCalendarCheck aria-hidden="true" />,
            path: "/appointments/history",
            roles: [ROLES.PATIENT],
        },
        {   key: "schedule",
            label: "Agenda",
            icon: <FaCalendarAlt aria-hidden="true" />,
            path: "/schedule",
            roles: [ROLES.DOCTOR],
        },
        {   key: "services",
            label: "Servicios",
            icon: <FaStethoscope aria-hidden="true" />,
            path: "/services",
            roles: [ROLES.DOCTOR],
        },
        {   key: "availability",
            label: "Disponibilidad",
            icon: <FaClock aria-hidden="true" />,
            path: "/availability",
            roles: [ROLES.DOCTOR],
        },
        {
            key: "admin-doctors",
            label: "Médicos",
            icon: <FaUserMd aria-hidden="true" />,
            path: "/doctors",
            roles: [ROLES.ADMIN],
        },
    ];

    const visibleItems = menuItems.filter((item) => item.shared || item.roles.includes(activeRole));

    return (
        <>
            {/* Backdrop Mobile Sidebar */}
            {isOpen && <Backdrop onClose={onClose} />}

            {/* Sidebar contenedor */}
            <aside
                className={`
					fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-100
					transition-transform duration-300 ease-in-out
					bg-white/95 backdrop-blur-md
					w-66 lg:translate-x-0
					${isOpen ? "translate-x-0" : "-translate-x-full"}
				`}
            >
                {/* Header */}
                <SidebarHeader />

                {/* Switcher de perfil */}
                <SidebarRoleSwitcher />

                {/* Menu */}
                <ListBox aria-label="Menu" className="flex-1 px-3 py-6">
                    {visibleItems.map((item) => {
                        const isActive = pathname === item.path;

                        return (
                            <SidebarItem
                                key={item.key}
                                item={item}
                                isActive={isActive}
                            />
                        );
                    })}
                </ListBox>

                <SidebarUser />
            </aside>
        </>
    );
};
