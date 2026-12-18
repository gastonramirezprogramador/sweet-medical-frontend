import { render, screen, fireEvent } from "@testing-library/react";
import { NotificationListItem } from "@/app/notifications/_components/NotificationListItem";

jest.mock("react-icons/fa", () => ({
    FaEye: () => <span>EyeIcon</span>,
    FaEyeSlash: () => <span>EyeSlashIcon</span>,
}));

describe("NotificationListItem", () => {
    const baseNotification = {
        id: "1",
        message: "Tu turno fue confirmado.",
        isRead: false,
        createdAt: "2026-01-01T10:00:00.000Z",
    };

    it("muestra accion de ojo para marcar como leida si esta sin leer", () => {
        const onToggleRead = jest.fn();
        render(<NotificationListItem notification={baseNotification} onToggleRead={onToggleRead} />);

        const button = screen.getByRole("button", { name: /marcar como leída/i });
        fireEvent.click(button);

        expect(onToggleRead).toHaveBeenCalledWith(baseNotification);
    });

    it("muestra accion de ojo tachado para marcar como no leida si esta leida", () => {
        const readNotification = { ...baseNotification, isRead: true };
        const onToggleRead = jest.fn();
        render(<NotificationListItem notification={readNotification} onToggleRead={onToggleRead} />);

        const button = screen.getByRole("button", { name: /marcar como no leída/i });
        fireEvent.click(button);

        expect(onToggleRead).toHaveBeenCalledWith(readNotification);
    });
});
