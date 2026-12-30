# Lord Shen — Merak Putih

Website 3D scroll bergerak satu karakter: Lord Shen, merak putih berjubah hitam-putih-merah dengan ekor panjang bermata bulu. Dibangun bertiga oleh Kimberly, Glenn, dan Wazowski, masing-masing membawa lima sub-agent.

Gerakan mengikuti scroll dalam lima bab: ekor mulai terbuka, langkah penguasa, tarian bulu, serangan merak, lalu pergi dengan anggun. Scroll ke atas, semua gerakan mundur halus.

## Teknologi

- React untuk kerangka halaman dan teks.
- React Three Fiber untuk adegan 3D, dengan Three.js di dalamnya.
- drei untuk alat bantu 3D siap pakai.
- GSAP ScrollTrigger untuk gerakan mengikuti scroll.
- Lenis untuk scroll halus.

Model Lord Shen dibuat prosedural dengan kode, bukan aset film. Karakter Lord Shen milik DreamWorks; website ini pajangan penggemar, bukan untuk dijual.

## Menjalankan

```bash
npm install
npm run dev
```

## Membangun hasil akhir

```bash
npm run build
```

Hasil build ada di folder `dist` dan bisa dibuka sebagai website statis.

## Tim

- Kimberly — koordinator, integrasi, koreografi.
- Glenn — performa, aksesibilitas, pengujian.
- Wazowski — desain visual, kenyamanan HP, bug hunt.
