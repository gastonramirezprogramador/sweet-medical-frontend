"use client";

import { Input } from "@heroui/react/input";
import { Label } from "@heroui/react/label";
import { TextField } from "@heroui/react/textfield";
import { FieldError } from "@heroui/react/field-error";

export const FormTextField = ({ label, placeholder, errorMessage, ...textFieldProps }) => {
    return (
        <TextField
            variant="bordered"
            radius="xl"
            className="flex flex-col gap-1.5"
            {...textFieldProps}
        >
            <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {label}
            </Label>
            <Input placeholder={placeholder} className="bg-slate-50/50 hover:bg-slate-50 focus:bg-white" />
            <FieldError className="text-xs text-red-600">{errorMessage}</FieldError>
        </TextField>
    );
};
