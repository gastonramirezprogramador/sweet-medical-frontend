import notificationsReducer, {
    markAsRead,
    markAsUnread,
    markAllAsRead,
    setNotifications,
} from "@/store/notificationsSlice";

const mockNotifications = [
    { id: "1", message: "Nueva solicitud", isRead: false, createdAt: "2026-01-01T10:00:00.000Z" },
    { id: "2", message: "Turno confirmado", isRead: true, createdAt: "2026-01-02T10:00:00.000Z" },
];

describe("notificationsSlice", () => {
    it("estado inicial no trae notificaciones mock precargadas", () => {
        const state = notificationsReducer(undefined, { type: "" });
        expect(state.notifications).toEqual([]);
    });

    it("setNotifications hidrata notificaciones reales desde la API", () => {
        const state = notificationsReducer(undefined, setNotifications(mockNotifications));
        expect(state.notifications).toEqual(mockNotifications);
    });

    it("markAsRead marca como leida la notificacion con el id indicado", () => {
        const state = notificationsReducer(undefined, setNotifications(mockNotifications));
        const next = notificationsReducer(state, markAsRead("1"));
        expect(next.notifications.find((n) => n.id === "1").isRead).toBe(true);
    });

    it("markAsRead con id inexistente no cambia ninguna notificacion", () => {
        const state = notificationsReducer(undefined, setNotifications(mockNotifications));
        const next = notificationsReducer(state, markAsRead("id-inexistente"));
        expect(next.notifications).toEqual(state.notifications);
    });

    it("markAsUnread marca como no leida la notificacion indicada", () => {
        const state = notificationsReducer(undefined, setNotifications(mockNotifications));
        const next = notificationsReducer(state, markAsUnread("2"));
        expect(next.notifications.find((n) => n.id === "2").isRead).toBe(false);
    });

    it("markAsUnread con id inexistente no cambia ninguna notificacion", () => {
        const state = notificationsReducer(undefined, setNotifications(mockNotifications));
        const next = notificationsReducer(state, markAsUnread("id-inexistente"));
        expect(next.notifications).toEqual(state.notifications);
    });

    it("markAllAsRead marca todas como leidas", () => {
        const state = notificationsReducer(undefined, setNotifications(mockNotifications));
        const next = notificationsReducer(state, markAllAsRead());
        next.notifications.forEach((n) => {
            expect(n.isRead).toBe(true);
        });
    });
});
