const RECORD_KEY = "RecordKey";
const MIN_SKOR = 0;
const MAX_SKOR = 99;

//baru
const tombolSkor = document.querySelectorAll("button[data-status][data-delta]");

function muatRekor() {
	try {
		const tersimpan = JSON.parse(localStorage.getItem(RECORD_KEY));
		return {
			menang: Number(tersimpan?.menang) || 0,
			kalah: Number(tersimpan?.kalah) || 0
		};
	} catch {
		return { menang: 0, kalah: 0 };
	}
}

let rekor = muatRekor();

function simpanRekor() {
	localStorage.setItem(RECORD_KEY, JSON.stringify(rekor));
	renderRekor();
}

function renderRekor() {
	document.getElementById("record").innerText =
		`Menang: ${rekor.menang} | Kalah: ${rekor.kalah}`;
}

function Skor(status, x = 1) {
	const kunci = String(status ?? '').toLowerCase();
	if (!Object.hasOwn(rekor, kunci)) return;

	const nilai = Number(x);
	if (!Number.isFinite(nilai) || nilai === 0) return;
	
	//baru --> Cegah nilai melewati batas MIN_SKOR / MAX_SKOR
	const temporaryNilai = Math.min(MAX_SKOR, Math.max(MIN_SKOR, rekor[kunci] + nilai));
	if (temporaryNilai === rekor[kunci]) return;

	rekor[kunci] = temporaryNilai;
	//sampai atas ini
	simpanRekor();
}

//baru
function updateTombolSkor() {
	tombolSkor.forEach((button) => {
		const status = button.dataset.status;
		const delta = Number(button.dataset.delta);
		const nilaiSekarang = rekor[status];

		if (nilaiSekarang === undefined || !Number.isFinite(delta)) return;

		// Disable jika tombol ini tidak bisa mengubah skor lagi (sudah mentok / melewati batas)
		const hasil = nilaiSekarang + delta;
		//button.disabled = hasil < MIN_SKOR || hasil > MAX_SKOR;
		button.disabled = (delta < 0 && nilaiSekarang <= MIN_SKOR) || (delta > 0 && nilaiSekarang >= MAX_SKOR);
	});
}

function ubahSkor(status, x = 1) {
	Skor(status, x);
	if (typeof log_Skor === "function") {
		log_Skor(status, x);
	}
	cekTombol();
}

function resetRekor() {
	rekor = { menang: 0, kalah: 0 };
	simpanRekor();
	cekTombol();
}

const btn = document.getElementById("btn");

function cekTombol() {
	btn.disabled = !(rekor.menang !== 0 || rekor.kalah !== 0);
	
	//baru
	updateTombolSkor();
}

renderRekor();
cekTombol();