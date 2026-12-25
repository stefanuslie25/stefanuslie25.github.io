// Helper format tanggal & waktu
function getTimestamp() {
	const now = new Date();
	return now.toLocaleString('id-ID', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit'
	});
}

const MAX_LOG = 40;

function tambahLog(
	pesan,
	{ gantiTerakhir = false, bersihkan = false, warna = "#0f0" } = {}
) {
	const logEl = document.getElementById("log");
	if (!logEl) return;

	if (bersihkan) {
		logEl.innerHTML = "";
	}
	
	let target;
	
	if (gantiTerakhir && logEl.lastElementChild) {
		target = logEl.lastElementChild;
		target.textContent = `[${getTimestamp()}] ${pesan}`;
	} else {
		target = document.createElement("p");
		target.className = "log";
		target.textContent = `[${getTimestamp()}] ${pesan}`;
		logEl.appendChild(target);
	}
	
	target.style.color = warna;
	
	while (logEl.children.length > MAX_LOG) {
		logEl.removeChild(logEl.firstElementChild);
	}
	
	logEl.scrollTop = logEl.scrollHeight;
}

function log_Skor(status, x = 1) {
	const nilai = Number(x);

	if (!Number.isFinite(nilai)) {
		tambahLog(`Gagal: nilai skor "${x}" tidak valid.`, { bersihkan: false });
		return;
	}
	if (nilai === 0) {
		tambahLog(`Skor ${status.toUpperCase()} tidak berubah (0).`, { bersihkan: false });
		return;
	}
	const verb = x >= 0 ? 'menambah' : 'mengurang';
	const sign = x >= 0 ? `+${x}` : `${x}`;
	tambahLog(
		`Berhasil ${verb} skor ${status.toUpperCase()} ${sign}!`,
		{ bersihkan: false }
	);
}

function log_resetRekor() {
	tambahLog(
		`Berhasil menghapus skor!`,
		{ warna: "orange" }
	);
}

function cekLocalStorage() {
	console.log({ ...localStorage });
}

function log_clearLocalStorage() {
	localStorage.clear();
	
	tambahLog(
		`Local Storage berhasil dibersihkan total!`,
		{ warna: "green" }
	);
}