'use client';

import { useState } from 'react';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import styles from './styles.module.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-dm-serif',
});

const topics = [
  { icon: '📦', title: 'Lacak Pesanan', desc: 'Cek status pesanan kamu secara real-time.' },
  { icon: '💳', title: 'Pembayaran & Refund', desc: 'Masalah transaksi atau minta pengembalian dana.' },
  { icon: '🎁', title: 'Promo & HokBen Card', desc: 'Poin, cashback, dan voucher spesial.' },
  { icon: '🍱', title: 'Menu & Alergi', desc: 'Info kandungan gizi dan alergen tiap menu.' },
  { icon: '📍', title: 'Lokasi & Jam Buka', desc: 'Cari outlet terdekat dan jam operasionalnya.' },
  { icon: '🛵', title: 'Pengiriman', desc: 'Estimasi waktu dan area layanan delivery.' },
];

const articles = [
  'Cara membatalkan pesanan yang sudah dikonfirmasi',
  'Cara redeem voucher HokBen Card di aplikasi',
  'Kenapa refund belum masuk ke dompet digital saya?',
  'Estimasi waktu pengiriman dan cara melacak pesanan',
  'Lupa password atau tidak bisa masuk ke akun HokBen',
  'Daftar menu yang bebas gluten dan ramah alergi',
];

const faqs = [
  {
    q: 'Apakah pesanan bisa diubah setelah dikonfirmasi?',
    a: 'Pesanan yang sudah masuk ke dapur tidak dapat diubah. Jika belum diproses, hubungi tim CS kami segera lewat Live Chat.',
  },
  {
    q: 'Bagaimana cara mendapatkan HokBen Card?',
    a: 'Tersedia di semua outlet dengan registrasi dan pembelian perdana minimal Rp50.000. Bisa juga lewat aplikasi HokBen.',
  },
  {
    q: 'Berapa lama proses refund berlangsung?',
    a: 'Dompet digital 1–3 hari kerja. Kartu kredit/debit 5–14 hari kerja tergantung bank penerbit.',
  },
  {
    q: 'Apakah HokBen menerima katering untuk acara?',
    a: 'Ya, mulai dari 50 porsi. Hubungi kami minimal 3 hari sebelum acara untuk penawaran khusus.',
  },
];

export default function BantuanPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  return (
    <div className={`${dmSans.variable} ${dmSerif.variable} ${styles.body}`}>

      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.logo}>HokBen</div>
        <div className={styles.navRight}>
          <a href="#">Menu</a>
          <a href="#">Promo</a>
          <a href="#">Lokasi</a>
          <a href="#" className={styles.navOrder}>Pesan Sekarang</a>
        </div>
      </nav>

      {/* HERO */}
      <div className={styles.hero}>
        <h1>Ada yang bisa kami bantu?</h1>
        <p>Cari jawaban atau hubungi tim kami langsung.</p>
        <div className={styles.searchWrap}>
          <input type="text" placeholder="Cari topik bantuan…" />
          <button>🔍</button>
        </div>
      </div>

      {/* MAIN */}
      <main className={styles.main}>

        {/* TOPICS */}
        <section>
          <p className={styles.sectionTitle}>Topik Bantuan</p>
          <div className={styles.topics}>
            {topics.map((t) => (
              <div key={t.title} className={styles.topic}>
                <span className={styles.topicIcon}>{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ARTICLES */}
        <section className={styles.articles}>
          <p className={styles.sectionTitle}>Artikel Populer</p>
          {articles.map((a) => (
            <div key={a} className={styles.articleLink}>
              {a} <span>›</span>
            </div>
          ))}
        </section>

        {/* CONTACT */}
        <section className={styles.contact}>
          <p className={styles.sectionTitle}>Hubungi Kami</p>
          <div className={styles.contactCards}>
            <div className={styles.contactCard}>
              <div className={styles.icon}>💬</div>
              <h3>Live Chat</h3>
              <p>Senin–Jumat, 08.00–21.00 WIB. Respons langsung dari tim kami.</p>
              <a href="#">Mulai Chat →</a>
            </div>
            <div className={styles.contactCard}>
              <div className={styles.icon}>📱</div>
              <h3>WhatsApp</h3>
              <p>Balas dalam &lt;30 menit di jam kerja. Santai dan mudah.</p>
              <a href="https://wa.me/6281234567890">Chat di WA →</a>
            </div>
            <div className={styles.contactCard}>
              <div className={styles.icon}>✉️</div>
              <h3>Email</h3>
              <p>Untuk laporan lengkap. Dibalas dalam 1×24 jam kerja.</p>
              <a href="mailto:cs@hokben.co.id">Kirim Email →</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <p className={styles.sectionTitle}>Pertanyaan Umum</p>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className={styles.faqItem}>
                  <button className={styles.faqBtn} onClick={() => toggleFaq(i)}>
                    {faq.q}
                    <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ''}`}>⌄</span>
                  </button>
                  <div className={`${styles.faqBody} ${isOpen ? styles.faqBodyOpen : ''}`}>
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <span>© 2025 HokBen (PT Eka Bogainti)</span>
        <div className={styles.footerLinks}>
          <a href="#">Kebijakan Privasi</a>
          <a href="#">Syarat &amp; Ketentuan</a>
          <a href="#">Karir</a>
        </div>
      </footer>

    </div>
  );
}
