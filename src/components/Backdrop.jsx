"use client";

export const Backdrop = ({
    as: Tag = "div",
    onClose,
    className = "fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300",
    ...props
}) => {
    return <Tag className={className} onClick={onClose} {...props} />;
};
