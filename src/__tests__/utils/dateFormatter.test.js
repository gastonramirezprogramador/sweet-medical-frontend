import {
    formatSlotDateParts,
    formatDateOnlyDeterministic,
    formatTimeDeterministic,
    formatDateTimeDeterministic,
    formatFullDateDeterministic,
    formatDateTimeLongDeterministic,
} from "@/utils/dateFormatter";

const ISO = "2026-06-10T14:30:00.000Z";

describe("formatSlotDateParts", () => {
    it("retorna dateLabel en formato dd/mm/yyyy", () => {
        expect(formatSlotDateParts(ISO).dateLabel).toBe("10/06/2026");
    });

    it("retorna timeLabel en formato hh:mm hs", () => {
        expect(formatSlotDateParts(ISO).timeLabel).toBe("14:30 hs");
    });

    it("retorna dayLabel con abreviatura del día", () => {
        expect(formatSlotDateParts(ISO).dayLabel).toMatch(/^(Dom|Lun|Mar|Mié|Jue|Vie|Sáb) \d{2}\/\d{2}$/);
    });

    it("retorna Fecha inválida para string no parseable", () => {
        const result = formatSlotDateParts("no-es-fecha");
        expect(result.dateLabel).toBe("Fecha inválida");
        expect(result.timeLabel).toBe("--:-- hs");
    });
});

describe("formatDateOnlyDeterministic", () => {
    it("retorna dd/mm/yyyy", () => {
        expect(formatDateOnlyDeterministic(ISO)).toBe("10/06/2026");
    });

    it("retorna Fecha inválida para input inválido", () => {
        expect(formatDateOnlyDeterministic("invalid")).toBe("Fecha inválida");
    });

    it("agrega ceros a la izquierda en día y mes de un dígito", () => {
        expect(formatDateOnlyDeterministic("2026-01-05T00:00:00.000Z")).toBe("05/01/2026");
    });
});

describe("formatTimeDeterministic", () => {
    it("retorna hh:mm en formato 24h", () => {
        expect(formatTimeDeterministic(ISO)).toBe("14:30");
    });

    it("retorna --:-- para input inválido", () => {
        expect(formatTimeDeterministic("invalid")).toBe("--:--");
    });

    it("formatea hora de madrugada correctamente", () => {
        expect(formatTimeDeterministic("2026-06-10T00:05:00.000Z")).toBe("00:05");
    });
});

describe("formatDateTimeDeterministic", () => {
    it("retorna dd/mm/yyyy, hh:mm a. m./p. m.", () => {
        expect(formatDateTimeDeterministic(ISO)).toBe("10/06/2026, 02:30 p. m.");
    });

    it("retorna Fecha inválida para input inválido", () => {
        expect(formatDateTimeDeterministic("invalid")).toBe("Fecha inválida");
    });

    it("usa a. m. para horario de mañana", () => {
        expect(formatDateTimeDeterministic("2026-06-10T09:00:00.000Z")).toContain("a. m.");
    });
});

describe("formatFullDateDeterministic", () => {
    it("retorna full con nombre del día y fecha", () => {
        const result = formatFullDateDeterministic(ISO);
        expect(result.full).toMatch(/^[a-záéíóúñ]+, \d{2}\/\d{2}\/\d{4}$/i);
    });

    it("retorna time en formato hh:mm a. m./p. m.", () => {
        const result = formatFullDateDeterministic(ISO);
        expect(result.time).toMatch(/\d{2}:\d{2} [ap]\. m\./);
    });

    it("retorna Fecha inválida para input inválido", () => {
        const result = formatFullDateDeterministic("invalid");
        expect(result.full).toBe("Fecha inválida");
    });
});

describe("formatDateTimeLongDeterministic", () => {
    it("retorna formato completo con día, fecha y hora", () => {
        const result = formatDateTimeLongDeterministic(ISO);
        expect(result).toMatch(/^[a-záéíóúñ]+, \d{2}\/\d{2}\/\d{4}, \d{2}:\d{2} [ap]\. m\.$/i);
    });

    it("retorna Fecha inválida para input inválido", () => {
        expect(formatDateTimeLongDeterministic("invalid")).toBe("Fecha inválida");
    });
});
