export const SidebarIcon = ({ icon, isActive = false }) => {
    return (
        <span
            className={`min-w-[20px] text-lg ${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-500"}`}
        >
            {icon}
        </span>
    )
}