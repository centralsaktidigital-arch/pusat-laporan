# Pusat Laporan Central Sakti

Aplikasi web laporan mingguan PIC, Kapos, dan staff Head Office Central Sakti Group.

- Satu file: `index.html`. Data tersimpan di Supabase dengan aturan akses per peran, dan hanya email terdaftar yang bisa membuka data.
- Kunci di `index.html` adalah kunci publik Supabase (`sb_publishable_…`) yang memang boleh berada di halaman web. Jangan pernah menaruh `service_role key` di repo ini.
- Pembaruan cukup dengan mengganti `index.html`; GitHub Pages menayangkannya otomatis.
