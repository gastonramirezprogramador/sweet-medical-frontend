"use client";

import { ListBox } from "@heroui/react/list-box";
import { SidebarIcon } from "./Icon";

export const SidebarItem = ({ item, isActive }) => {
    return (
        <ListBox.Item
            textValue={item.label}
            href={item.path}
            className={`
				relative my-1 rounded-xl transition-all duration-250 overflow-hidden py-1
				${
                    isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }
			`}
        >
            <div className="flex items-center gap-4 px-3 py-2">
                {/* Icono */}
                <SidebarIcon icon={item.icon} isActive={isActive} />

                {/* Label */}
                <span className="whitespace-nowrap text-sm">{item.label}</span>
            </div>
        </ListBox.Item>
    );
};
