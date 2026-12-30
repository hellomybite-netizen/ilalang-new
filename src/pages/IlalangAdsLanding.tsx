import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from '../i18n/react';
import { localizedPath, type Locale } from '../i18n/locales';
import Seo, { organizationSchema, breadcrumbSchema } from '../components/seo/Seo';
import { trackWhatsAppLead } from '../lib/analytics';
import './IlalangAdsLanding.css';

const PAGE_PATH = '/arsitek-rumah-mewah';
const WHATSAPP_NUMBER = '628113198800';
const WHATSAPP_MESSAGE = 'Halo Ilalang Architect, saya tertarik konsultasi desain rumah. Lokasi proyek saya di ... dan perkiraan luas lahannya ... m².';
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

function LeadCta({ position, className, children }: { position: string; className: string; children: ReactNode }) {
  return <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer"
    onClick={() => trackWhatsAppLead({ landingPage: 'arsitek_rumah_mewah', ctaPosition: position, includeGoogleAdsConversion: true })}>
    {children}
  </a>;
}

const schemas = [
  organizationSchema,
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Jasa Arsitek Rumah dan Desain Interior',
    serviceType: 'Desain arsitektur dan interior',
    provider: { '@id': 'https://ilalang.id/#organization' },
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    url: 'https://ilalang.id/id/arsitek-rumah-mewah/',
    description: 'Layanan konsultasi, desain arsitektur, interior, dan design & build bersama Ilalang Architect.',
  },
  breadcrumbSchema([{name:'Beranda',path:'/'},{name:'Arsitek Rumah Mewah',path:PAGE_PATH}]),
];

export default function IlalangAdsLanding() {
  const location = useLocation();
  const languageUrl = (locale: Locale) => localizedPath(PAGE_PATH, locale) + location.search + location.hash;
  return (
    <div className="ilalang-ads-v3">
      <Seo title="Jasa Arsitek Rumah & Interior | Ilalang Architect"
        description="Mau bangun rumah? Konsultasikan desain dan estimasi biaya sebelum mulai membangun bersama Ilalang Architect. Konsultasi gratis."
        image="/images/portfolio/dr-sania-house/01.jpg" path={PAGE_PATH} structuredData={schemas} />
<header className="header"><nav className="wrap nav"><Link to="/" aria-label="Beranda Ilalang Architect"><img className="logo" src="/logo.png" alt="Ilalang Architect Corp" /></Link><div className="navlinks"><a href="#portfolio-rumah">Portofolio</a><a href="#layanan">Layanan & biaya</a><a href="#tim">Tim</a><LeadCta position="header" className="btn">Konsultasi Gratis</LeadCta></div></nav></header>
<main>
<div className="wrap"><section className="hero">
<div className="hero-photo"><img fetchPriority="high" loading="eager" src="/images/portfolio/dr-sania-house/01.jpg" alt="Dr. Sania House, Surabaya" /><div className="hero-caption"><strong>Dr. Sania House · Surabaya</strong><p>Portofolio hunian Ilalang Architect</p></div></div>
<div className="hero-copy"><div className="eyebrow">Jasa arsitek rumah & interior</div><h1>Mau Bangun Rumah?<br /><em>Jangan Salah Desain.</em></h1><p>Konsultasikan desain dan estimasi biaya sebelum mulai membangun.</p><div className="actions"><LeadCta position="hero" className="btn"><svg className="wa" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-9 9 8.8 8.8 0 0 1-4-.9L3 21l1.4-4.8A9 9 0 1 1 21 11.5Z" stroke="currentColor" strokeWidth="1.7"/><path d="M9 7.5c-1-.8-2 .4-2 1.5 0 2.8 4.2 7 7 7 1.1 0 2.3-1 1.5-2l-1.7-1.2c-.3-.2-.7-.1-1 .3l-.5.7a7 7 0 0 1-3.1-3.1l.7-.5c.3-.3.5-.7.3-1Z" fill="currentColor"/></svg>Konsultasi Gratis Sekarang</LeadCta><a href="#portfolio-rumah" className="btn outline-cta">Lihat Portofolio</a></div></div></section>
<div className="proof"><div><strong>Sejak 2021</strong><span>Studio arsitektur di Malang</span></div><div><strong>Principal Architect IAI</strong><span>Tim arsitektur & engineering</span></div><div><strong>Melayani berbagai kota</strong><span>Malang, Surabaya, Jakarta & lainnya</span></div></div></div>
<section className="section portfolio-block" id="portfolio-rumah"><div className="wrap"><div className="section-head"><div><span className="eyebrow">Karya pilihan</span><h2>Desain yang bisa Anda lihat.</h2></div><p>Setiap proyek dirancang dari karakter, kebutuhan ruang dan kondisi tapak yang berbeda.</p></div>
<div className="portfolio"><article className="card"><Link to="/portfolio/dr-sania-house"><img src="/images/portfolio/dr-sania-house/02.jpg" alt="Interior Dr. Sania House" loading="lazy" /><div className="card-info"><div><small>Surabaya</small><h3>Dr. Sania House</h3></div><span className="tag">Hunian & interior</span></div></Link></article><article className="card"><Link to="/portfolio/nirwana-house-bogor"><img src="/images/portfolio/nirwana-house-bogor/02.jpg" alt="Nirwana House, Bogor" loading="lazy" /><div className="card-info"><div><small>Bogor</small><h3>Nirwana House</h3></div><span className="tag">Hunian modern</span></div></Link></article><article className="card"><Link to="/portfolio/geoffry-residence-malang"><img src="/images/portfolio/geoffry-residence-malang/02.jpg" alt="Interior Geoffry Residence" loading="lazy" /><div className="card-info"><div><small>Malang</small><h3>Geoffry Residence</h3></div><span className="tag">Hunian mewah</span></div></Link></article><article className="card"><Link to="/portfolio/private-villa-canggu"><img src="/images/portfolio/private-villa-canggu/01.jpg" alt="Private Villa Canggu" loading="lazy" /><div className="card-info"><div><small>Canggu, Bali</small><h3>Private Villa Canggu</h3></div><span className="tag">Vila tropis</span></div></Link></article></div>
<div className="inline-cta"><div><strong>Punya referensi desain sendiri?</strong><p>Ceritakan gaya rumah yang Anda sukai kepada tim kami.</p></div><LeadCta position="portfolio" className="btn">Diskusikan Desain Anda</LeadCta></div></div></section>
<section className="section" id="layanan"><div className="wrap"><div className="section-head"><div><span className="eyebrow">Layanan kami</span><h2>Pilih lingkup yang sesuai kebutuhan.</h2></div><p>Mulai dari perencanaan hingga pendampingan realisasi. Lingkup akhir disepakati bersama.</p></div><div className="services-grid">
<article className="svc"><span className="icon">⌂</span><h3>Desain Arsitektur</h3><p>Untuk rumah baru atau renovasi yang membutuhkan rancangan terarah.</p><ul className="check"><li>Konsep & perencanaan ruang</li><li>Visualisasi 3D</li><li>Gambar teknis sesuai lingkup</li></ul></article>
<article className="svc"><span className="icon">◫</span><h3>Desain Interior</h3><p>Ruang yang terasa nyaman, fungsional dan konsisten dengan arsitektur rumah.</p><ul className="check"><li>Penataan ruang & furnitur</li><li>Material dan pencahayaan</li><li>Visualisasi suasana ruang</li></ul></article>
<article className="svc"><span className="icon">▧</span><h3>Design & Build</h3><p>Pendampingan dari konsep menuju pelaksanaan proyek.</p><ul className="check"><li>Koordinasi desain</li><li>Perencanaan pelaksanaan</li><li>Kontrol arah desain dan kualitas</li></ul></article></div>
<div className="estimate" id="biaya-desain"><div><span className="eyebrow">Estimasi jasa desain</span><h2>Berapa biaya jasa arsitek?</h2><p>Biaya ditentukan oleh luas bangunan, lokasi, kompleksitas, dan lingkup pekerjaan. Diskusikan kebutuhan Anda agar kami bisa memberikan estimasi yang relevan.</p></div><div><ul className="check"><li>Lokasi dan perkiraan luas lahan</li><li>Rencana rumah atau kebutuhan renovasi</li><li>Kisaran anggaran, jika sudah ada</li></ul><LeadCta position="cost" className="btn light">Tanya Estimasi Biaya</LeadCta></div></div></div></section>
<section className="section trust" id="tim"><div className="wrap trustbody"><div><span className="eyebrow">Kenali tim Ilalang</span><h2>Partner desain yang memahami cara Anda tinggal.</h2><p>Ilalang Architect berdiri di Malang sejak 2021. Kami merancang rumah dengan memperhatikan fungsi ruang, cahaya alami, privasi, material, dan kebutuhan keluarga.</p><ul className="check"><li>Arsitektur dan interior dalam satu visi</li><li>Diskusi anggaran dan keputusan desain dari awal</li><li>Tim arsitek serta engineer</li></ul></div><div className="team"><article className="person"><img src="/images/team/musa-wahyu-rizqi.jpg" alt="Ar. Musa Wahyu Rizqi, IAI" loading="lazy" /><div><h3>Ar. Musa Wahyu Rizqi, IAI</h3><p>Principal Architect</p></div></article><article className="person"><img src="/images/team/ryan-gahara-putra.jpg" alt="Ar. Ryan Gahara Putra, IAI" loading="lazy" /><div><h3>Ar. Ryan Gahara Putra, IAI</h3><p>Principal Architect</p></div></article></div></div></section>
<section className="section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">Alur kerja</span><h2>Mulai dengan langkah yang sederhana.</h2></div></div><div className="process"><article className="step"><b>01</b><h3>Konsultasi awal</h3><p>Bahas lokasi, kebutuhan ruang dan anggaran Anda.</p></article><article className="step"><b>02</b><h3>Konsep & denah</h3><p>Tentukan arah rancangan sesuai kebutuhan.</p></article><article className="step"><b>03</b><h3>3D & gambar teknis</h3><p>Kembangkan detail desain sesuai lingkup kerja.</p></article><article className="step"><b>04</b><h3>Realisasi</h3><p>Koordinasi pelaksanaan sesuai layanan yang dipilih.</p></article></div></div></section>
<section className="section portfolio-block" id="faq"><div className="wrap faq-grid"><div className="head"><span className="eyebrow">FAQ</span><h2>Pertanyaan sebelum konsultasi.</h2></div><details open={true}><summary>Apakah konsultasi awal benar-benar gratis?</summary><p>Ya. Konsultasi awal membantu kami memahami rencana rumah Anda dan membahas langkah selanjutnya.</p></details><details><summary>Apakah bisa melayani proyek di luar Malang?</summary><p>Ya. Ilalang melayani perencanaan proyek di berbagai kota di Indonesia; koordinasi disesuaikan lokasi dan kebutuhan.</p></details><details><summary>Apakah bisa mulai dari lahan kosong atau renovasi?</summary><p>Bisa. Ceritakan kondisi lahan atau bangunan, kebutuhan ruang dan referensi yang Anda sukai.</p></details><details><summary>Apakah saya harus mengetahui anggaran dahulu?</summary><p>Tidak harus. Kisaran anggaran membantu tim memahami prioritas, tetapi Anda tetap bisa berkonsultasi sebelum anggaran final.</p></details></div></section>
<section className="section closing" id="konsultasi"><div className="wrap closing-inner"><div><span className="eyebrow" style={{color:"#d0d8a5"}}>Konsultasi tanpa biaya</span><h2>Siap merancang rumah yang tepat untuk Anda?</h2><p>Mulai dari percakapan tentang lokasi, ruang, dan anggaran. Tak perlu menunggu semua rencana selesai.</p></div><div className="contact-box"><h3>Hubungi Ilalang Architect</h3><p>Studio Malang · Layanan perencanaan berbagai kota</p><LeadCta position="final" className="btn">Konsultasi Gratis via WhatsApp</LeadCta><p style={{margin:"12px 0 0"}}>+62 811-3198-800</p></div></div></section>
</main><footer className="foot"><div className="wrap foot-flex"><p>Ilalang Architect Corp · Jl. Simpang Pandan Arum No. 1, Malang<br /><a href="mailto:hello@ilalangarch.com">hello@ilalangarch.com</a></p><div className="footer-languages"><a href={languageUrl("en")} lang="en">English</a> · <a href={languageUrl("ar")} lang="ar">العربية</a></div><p>© {new Date().getFullYear()} Ilalang Architect</p></div></footer>
<div className="sticky"><LeadCta position="floating" className="btn">Konsultasi Gratis via WhatsApp</LeadCta></div>
    </div>
  );
}
