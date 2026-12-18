const SHORT_DAYS_ES_AR = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const DAYS_ES_AR = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

/**
 * Formats backend appointment slots using UTC parts.
 *
 * The backend exposes slot instants with `dateAtUtcMinutes`, so rendering with
 * local timezone helpers can shift the visible time depending on the browser.
 */
export function formatSlotDateParts(isoDateString) {
	const date = new Date(isoDateString);

	if (Number.isNaN(date.getTime())) {
		return {
			dateLabel: "Fecha inválida",
			dayLabel: "Fecha inválida",
			timeLabel: "--:-- hs",
		};
	}

	const day = SHORT_DAYS_ES_AR[date.getUTCDay()];
	const dd = String(date.getUTCDate()).padStart(2, "0");
	const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
	const yyyy = date.getUTCFullYear();
	const hh = String(date.getUTCHours()).padStart(2, "0");
	const min = String(date.getUTCMinutes()).padStart(2, "0");

	return {
		dateLabel: `${dd}/${mm}/${yyyy}`,
		dayLabel: `${day} ${dd}/${mm}`,
		timeLabel: `${hh}:${min} hs`,
	};
}

/**
 * Formats an ISO date string to dd/mm/yyyy using UTC parts to avoid timezone mismatch.
 */
export function formatDateOnlyDeterministic(isoDateString) {
	const date = new Date(isoDateString);
	if (Number.isNaN(date.getTime())) return "Fecha inválida";

	const dd = String(date.getUTCDate()).padStart(2, "0");
	const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
	const yyyy = date.getUTCFullYear();

	return `${dd}/${mm}/${yyyy}`;
}

/**
 * Formats time from an ISO string to 24h hh:mm using UTC parts.
 */
export function formatTimeDeterministic(isoDateString) {
	const date = new Date(isoDateString);
	if (Number.isNaN(date.getTime())) return "--:--";

	const hh = String(date.getUTCHours()).padStart(2, "0");
	const min = String(date.getUTCMinutes()).padStart(2, "0");

	return `${hh}:${min}`;
}

/**
 * Formats date and time to: dd/mm/yyyy, hh:mm a. m./p. m. using UTC parts.
 */
export function formatDateTimeDeterministic(isoDateString) {
	const date = new Date(isoDateString);
	if (Number.isNaN(date.getTime())) return "Fecha inválida";

	const dd = String(date.getUTCDate()).padStart(2, "0");
	const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
	const yyyy = date.getUTCFullYear();

	let hours = date.getUTCHours();
	const minutes = String(date.getUTCMinutes()).padStart(2, "0");
	const ampm = hours >= 12 ? "p. m." : "a. m.";
	hours = hours % 12;
	hours = hours ? hours : 12;
	const hh = String(hours).padStart(2, "0");

	return `${dd}/${mm}/${yyyy}, ${hh}:${minutes} ${ampm}`;
}

/**
 * Formats full date and time for detail views:
 * full: "weekday, dd/mm/yyyy"
 * time: "hh:mm a. m./p. m."
 */
export function formatFullDateDeterministic(isoDateString) {
	const date = new Date(isoDateString);
	if (Number.isNaN(date.getTime())) {
		return {
			full: "Fecha inválida",
			time: "--:--",
		};
	}

	const dayName = DAYS_ES_AR[date.getUTCDay()];
	const dd = String(date.getUTCDate()).padStart(2, "0");
	const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
	const yyyy = date.getUTCFullYear();

	let hours = date.getUTCHours();
	const minutes = String(date.getUTCMinutes()).padStart(2, "0");
	const ampm = hours >= 12 ? "p. m." : "a. m.";
	hours = hours % 12;
	hours = hours ? hours : 12;
	const hh = String(hours).padStart(2, "0");

	return {
		full: `${dayName}, ${dd}/${mm}/${yyyy}`,
		time: `${hh}:${minutes} ${ampm}`,
	};
}

/**
 * Labels a date relative to today ("Hoy", "Mañana") or falls back to "Día dd/mm"
 * using UTC parts, consistent with the other deterministic formatters here.
 */
export function formatRelativeDayLabel(isoDateString) {
	const target = new Date(isoDateString);
	if (Number.isNaN(target.getTime())) return "Fecha inválida";

	const targetUTC = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate());
	const now = new Date();
	const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
	const diffDays = Math.round((targetUTC - todayUTC) / 86400000);

	if (diffDays === 0) return "Hoy";
	if (diffDays === 1) return "Mañana";

	return formatSlotDateParts(isoDateString).dayLabel;
}

/**
 * Formats date and time long format: "weekday, dd/mm/yyyy, hh:mm a. m./p. m."
 */
export function formatDateTimeLongDeterministic(isoDateString) {
	const date = new Date(isoDateString);
	if (Number.isNaN(date.getTime())) return "Fecha inválida";

	const dayName = DAYS_ES_AR[date.getUTCDay()];
	const dd = String(date.getUTCDate()).padStart(2, "0");
	const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
	const yyyy = date.getUTCFullYear();

	let hours = date.getUTCHours();
	const minutes = String(date.getUTCMinutes()).padStart(2, "0");
	const ampm = hours >= 12 ? "p. m." : "a. m.";
	hours = hours % 12;
	hours = hours ? hours : 12;
	const hh = String(hours).padStart(2, "0");

	return `${dayName}, ${dd}/${mm}/${yyyy}, ${hh}:${minutes} ${ampm}`;
}
