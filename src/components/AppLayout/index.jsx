"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { AppLayoutHeader } from "./Header";
import { RouteGuard } from "./RouteGuard";
import { PreselectionPanel } from "@/components/PreselectionPanel";
import { usePreselection } from "@/hooks/usePreselection";

export const AppLayout = ({ children, title = "Dashboard" }) => {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const {
        preselectedAppointments,
        isDrawerOpen,
        closeDrawer,
        handleRemove,
        handleConfirm,
        isConfirming,
    } = usePreselection();

    return (
        <div className="min-h-screen flex bg-slate-50/30">
            {/* Sidebar */}
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Contenedor derecho */}
            <div className="flex-1 flex flex-col lg:pl-66 min-w-0">
                <AppLayoutHeader title={title} onOpenSidebar={() => setSidebarOpen(true)} />

                {/* Contenido */}
                <main id="main-content" className="p-6 flex-1 max-w-7xl w-full mx-auto">
                    <RouteGuard>{children}</RouteGuard>
                </main>
            </div>

            <PreselectionPanel
                isOpen={isDrawerOpen}
                onClose={closeDrawer}
                appointments={preselectedAppointments}
                onRemove={handleRemove}
                onConfirm={handleConfirm}
                isConfirming={isConfirming}
            />
        </div>
    );
};