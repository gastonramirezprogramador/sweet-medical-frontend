"use client";

import { Button } from "@heroui/react/button";

export const NavigationActions = ({ onLogin, onRegister }) => {
    return (
        <div className="flex items-center gap-4">
            <Button
                onClick={onLogin}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white text-sm font-semibold shadow-md shadow-blue-100"
            >
                Ingresar
            </Button>

            {/*<Button
                onClick={onRegister}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white text-sm font-semibold shadow-md shadow-blue-100"
                radius="xl"
            >
                Asociarme
            </Button>*/}
        </div>
    );
};
