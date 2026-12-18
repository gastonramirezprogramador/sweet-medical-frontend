"use client";

import { Select, Label, Description, ListBox } from "@heroui/react";
import { FieldError } from "@heroui/react/field-error";

const Item = ({ children, ...props }) => (
    <ListBox.Item
        className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 cursor-pointer outline-none hover:bg-slate-50 data-[selected]:bg-blue-50 data-[selected]:text-blue-700 data-[focused]:bg-slate-50"
        {...props}
    >
        {children}
        <ListBox.ItemIndicator className="text-blue-600" />
    </ListBox.Item>
);

export const FormSelectField = ({
    label,
    placeholder,
    description,
    errorMessage,
    isRequired,
    isLoading,
    children,
    ...selectProps
}) => {
    return (
        <Select
            className="flex flex-col gap-1.5"
            isDisabled={isLoading}
            {...selectProps}
        >
            {label && (
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {label}
                    {isRequired && (
                        <span aria-hidden="true" className="text-red-500 ml-0.5">*</span>
                    )}
                </Label>
            )}

            <Select.Trigger className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 text-sm text-slate-700 outline-none data-[focused]:border-blue-500 data-[focused]:ring-2 data-[focused]:ring-blue-100 transition-all">
                <Select.Value className="flex-1 text-left">
                    {({ selectedText, isPlaceholder }) =>
                        isPlaceholder
                            ? <span className="text-slate-400">{isLoading ? "Cargando..." : placeholder}</span>
                            : selectedText
                    }
                </Select.Value>
                <Select.Indicator className="text-slate-400 ml-2 shrink-0" />
            </Select.Trigger>

            {description && (
                <Description className="text-xs text-slate-400">{description}</Description>
            )}
            {errorMessage && (
                <FieldError className="text-xs text-red-600">{errorMessage}</FieldError>
            )}

            <Select.Popover className="z-50 w-[var(--trigger-width)] rounded-xl border border-slate-100 bg-white shadow-lg shadow-slate-100/50 outline-none">
                <ListBox className="p-1.5 max-h-60 overflow-y-auto outline-none">
                    {children}
                </ListBox>
            </Select.Popover>
        </Select>
    );
};

FormSelectField.Item = Item;
