Design a clean, modern e-commerce web application for an Indonesian online bookstore called "Toko Buku". The design should follow these global specifications:

COLOR PALETTE:
- Primary: deep navy blue (#1E3A5F) for headers and CTAs
- Accent: warm amber (#F59E0B) for highlights and badges
- Background: off-white (#F8F7F4) for page backgrounds
- Surface: white (#FFFFFF) for cards and panels
- Text: dark charcoal (#1F2937) for body, medium gray (#6B7280) for secondary text
- Success: soft green (#10B981), Error: muted red (#EF4444)

TYPOGRAPHY:
- Use Inter or Plus Jakarta Sans
- Headings: 24–32px, weight 600
- Body: 14–16px, weight 400
- Labels and captions: 12px, weight 500

LAYOUT:
- Max content width: 1280px, centered
- Sticky top navigation bar with logo (left), search bar (center), cart icon + user avatar (right)
- Responsive: mobile-first, breakpoints at 768px and 1024px
- Sidebar width: 240px for filter/category panels

NAVIGATION BAR contains:
- Logo "Toko Buku" (left)
- Search input with search icon (center, 40% width)
- Shopping cart icon with item count badge (right)
- User avatar or "Login" button (right)

FOOTER contains:
- Links: Tentang Kami, Kebijakan Privasi, Kontak
- Copyright text


Design the following customer-facing pages for the Toko Buku e-commerce bookstore:

PAGE 1 — PRODUCT LIST (Daftar Produk):
- Top section: category filter tabs (Semua, Fiksi, Non-Fiksi, Edukasi, Komik, Biografi) displayed as horizontal pill buttons
- Left sidebar: category tree filter with checkboxes, price range slider (Rp 0 – Rp 500.000), and rating filter (stars)
- Main area: responsive product grid (4 columns desktop, 2 mobile)
- Each product card contains:
  * Book cover image (portrait, 3:4 ratio)
  * Book title (max 2 lines, ellipsis overflow)
  * Author name (small, muted gray)
  * Star rating with review count
  * Price in Rupiah format (Rp 85.000)
  * "Tambah ke Keranjang" button (full width, amber accent)
  * Optional: "Stok Habis" badge overlay when unavailable
- Search bar at top returns filtered results in real time
- Pagination or "Load More" button at bottom

PAGE 2 — EMPTY STATE (Halaman Kosong):
- Show when no products match search/filter
- Centered illustration of an empty shelf or sad book icon
- Text: "Produk tidak ditemukan"
- Subtext: "Coba kata kunci lain atau hapus filter yang aktif"
- Button: "Lihat Semua Produk" (resets filters)

PAGE 3 — PRODUCT DETAIL (Detail Produk):
- Breadcrumb: Beranda > Kategori > Judul Buku
- Left column (40%): large book cover image, thumbnail row below
- Right column (60%):
  * Book title (H1, 24px)
  * Author name with link
  * Star rating + "X ulasan" text
  * Price in large type (Rp 120.000)
  * Stock status indicator (Tersedia / Stok Terbatas / Habis)
  * Quantity selector (minus button, number input, plus button)
  * Two CTA buttons: "Tambah ke Keranjang" (outline) + "Beli Sekarang" (filled amber)
  * Divider
  * Tabs: Deskripsi | Spesifikasi | Ulasan
  * Deskripsi tab shows book synopsis (default active)
  * Spesifikasi shows: ISBN, Penerbit, Tahun Terbit, Halaman, Bahasa
  * Ulasan shows user review cards with star ratings
Generate all pages listed in the subsequent prompts using this consistent design system.

Design the following cart and order management pages for Toko Buku:

PAGE 1 — SHOPPING CART (Keranjang Belanja):
- Page title: "Keranjang Belanja" with item count in parentheses
- Left column (65%): list of cart items, each row contains:
  * Book cover thumbnail (60x80px)
  * Book title and author
  * Unit price
  * Quantity selector (- / number / +) — user can update quantity
  * Subtotal price (unit price × qty)
  * Trash/delete icon to remove item from cart (triggers confirmation)
  * Visual separator between items
- Right column (35%): Order summary card:
  * Label "Ringkasan Pesanan"
  * Subtotal (sum of all items)
  * Biaya Pengiriman (shipping fee, e.g. Rp 15.000)
  * Pajak 11% (tax)
  * Divider
  * Total Pembayaran (bold, large)
  * Button "Lanjut ke Pembayaran" (full width, primary navy)
  * Small note: "Harga sudah termasuk semua biaya"

PAGE 2 — EMPTY CART (Keranjang Kosong):
- Shown when cart has 0 items
- Centered empty cart illustration
- Text: "Keranjang belanja kamu masih kosong"
- Button: "Mulai Belanja" → navigates to product list

PAGE 3 — ORDER CONFIRMATION (Konfirmasi Pesanan):
- Shown after checkout button is clicked
- Success checkmark icon (green circle)
- Heading: "Pesanan Berhasil Dibuat!"
- Order ID: #TK-20260001
- Summary table: item names, quantities, total
- Shipping address display
- Payment method selected
- Button: "Lihat Status Pesanan" and "Lanjutkan Belanja"

Design the payment flow pages for Toko Buku with the following specifications:

PAGE 1 — PAYMENT METHOD SELECTION (Pilih Metode Pembayaran):
- Step indicator at top: [1] Keranjang → [2] Pengiriman → [3] Pembayaran → [4] Selesai
- Left column (60%): Payment method selector grouped by type:
  * Section "Transfer Bank": BCA, Mandiri, BNI, BRI — each as a radio card with bank logo + account name
  * Section "E-Wallet": GoPay, OVO, DANA, ShopeePay — radio card with logo
  * Section "Kartu Kredit": card number input, expiry, CVV fields (shown when selected)
  * Active selection highlighted with amber border and checkmark
- Right column (40%): Payment summary card:
  * Order items list (condensed)
  * Subtotal
  * Biaya Pengiriman
  * Pajak 11%
  * Divider
  * Total Pembayaran (large, bold, Rupiah format)
- Button: "Konfirmasi Pembayaran" (primary, full width)
- Note: "Pembayaran aman dan terenkripsi"

PAGE 2 — PAYMENT CODE / INSTRUCTIONS (Kode Pembayaran):
- Shown after method is confirmed (for bank transfer / e-wallet)
- Bank/wallet logo at top
- Virtual Account Number or Payment Code displayed in large monospace font
- Copy button next to the code
- Amount to transfer (exact, in Rupiah)
- Countdown timer: "Selesaikan pembayaran dalam 23:59:00"
- Step-by-step payment instructions (numbered list, e.g. for BCA mobile)
- Status: "Menunggu Pembayaran..." with spinner

PAGE 3a — PAYMENT SUCCESS (Pembayaran Berhasil):
- Large green checkmark animation frame
- Heading: "Pembayaran Berhasil!"
- Transaction ID and timestamp
- Order summary (condensed)
- Button: "Lacak Pesanan" (primary)
- Button: "Kembali ke Beranda" (outline)

PAGE 3b — PAYMENT FAILED / TIMEOUT (Pembayaran Gagal):
- Red X icon
- Heading: "Pembayaran Gagal atau Kedaluwarsa"
- Subtext: "Silakan coba lagi dengan metode pembayaran lain"
- Button: "Coba Lagi" → returns to payment method selection

Design the admin panel pages for Toko Buku with the following specifications:

ADMIN LAYOUT:
- Left sidebar navigation (240px, dark navy background):
  * Logo "Toko Buku Admin" at top
  * Nav items: Dashboard, Kelola Produk, Pesanan, Pengguna, Pengaturan
  * Active item highlighted with amber left border
- Top bar: admin name + avatar, logout button

PAGE 1 — ADMIN DASHBOARD:
- Summary metric cards (4 in a row): Total Produk, Total Pesanan, Pendapatan Hari Ini, Pengguna Aktif
- Recent orders table (5 rows): Order ID, Pelanggan, Total, Status badge, Tanggal
- Quick action buttons: "+ Tambah Produk", "Lihat Semua Pesanan"

PAGE 2 — PRODUCT LIST (Daftar Produk — Admin):
- Search bar + filter by category dropdown at top right
- Data table with columns: No, Cover (thumbnail), Judul, Kategori, Harga, Stok, Status (Aktif/Nonaktif badge), Aksi
- Aksi column: "Edit" button (icon + text, outline style) and "Hapus" button (icon + text, red outline)
- Pagination at bottom (Previous, 1 2 3 ..., Next)
- "+ Tambah Produk" button (top right, primary filled)

PAGE 3 — ADD PRODUCT (Tambah Produk):
- Form layout in a card:
  * Judul Buku (text input, required)
  * Penulis (text input, required)
  * Deskripsi (textarea, 5 rows)
  * Kategori (dropdown: Fiksi, Non-Fiksi, Edukasi, Komik, Biografi)
  * Harga (number input with Rp prefix)
  * Stok (number input)
  * ISBN (text input)
  * Penerbit (text input)
  * Tahun Terbit (year picker)
  * Foto Produk: drag-and-drop upload zone with preview
  * Status toggle: Aktif / Nonaktif
- Form validation: required fields marked with red asterisk
- Buttons: "Simpan Produk" (primary) + "Batal" (outline, gray)
- On validation fail: show inline error messages below each invalid field
- On success: redirect to product list with success toast notification

PAGE 4 — EDIT PRODUCT (Edit Produk):
- Identical to Add Product form but pre-filled with existing data from database
- Page title: "Edit Produk: [Book Title]"
- Same validation rules apply
- Button: "Simpan Perubahan" (primary) + "Batal" (outline)
- On success: success toast "Produk berhasil diperbarui"

PAGE 5 — DELETE CONFIRMATION (Konfirmasi Hapus):
- Modal/dialog overlay (not a separate page)
- Warning icon (amber triangle)
- Text: "Hapus produk ini?"
- Subtext: "Produk '[Judul Buku]' akan dihapus secara permanen dari sistem dan tidak akan ditampilkan kepada pelanggan."
- Buttons: "Ya, Hapus" (red, filled) + "Batal" (outline, gray)
- On confirm: remove from list, show toast "Produk berhasil dihapus"