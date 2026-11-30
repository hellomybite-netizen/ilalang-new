import { Link, useTranslation } from '../i18n/react';
import { motion } from 'motion/react';
import SectionHeading from '../components/ui/SectionHeading';
import { ArrowRight, Clock } from 'lucide-react';
import { articles } from '../data/articles';
import Seo, { breadcrumbSchema } from '../components/seo/Seo';

const inspirationSchema = breadcrumbSchema([
  { name: 'Beranda', path: '/' },
  { name: 'Inspirasi', path: '/inspiration' },
]);

export default function Inspiration() {
  const tr = useTranslation();
  return (
    <div className="pb-24 px-6 md:px-12">
      <Seo
        title="Inspirasi Arsitektur & Interior | Ilalang Architect"
        description="Baca panduan arsitektur tropis, pemilihan material, desain interior, dan persiapan proyek bangunan dari tim Ilalang Architect."
        path="/inspiration"
        structuredData={inspirationSchema}
      />
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          subtitle={tr("Journal & Insights")}
          title={tr("Architectural Inspiration")}
            level="h1"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/inspiration/${article.id}`} className="block cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-6 bg-brand-border">
                  <img
                    src={article.image}
                    alt={tr(article.title)}
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 grayscale hover:grayscale-0"
                  />
                </div>
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-brand-earth mb-4">
                  <span>{tr(article.category)}</span>
                  <span className="w-1 h-1 bg-brand-earth/30 rounded-full" />
                  <div className="flex items-center gap-1 opacity-60">
                    <Clock className="w-3 h-3" />
                    {tr(article.readTime)}
                  </div>
                </div>
                <h3 className="text-2xl font-display font-medium tracking-tight mb-4 group-hover:text-brand-earth transition-colors">
                  {tr(article.title)}
                </h3>
                <p className="text-sm text-brand-dark/60 leading-relaxed mb-6 line-clamp-2">
                  {tr(article.excerpt)}
                </p>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold group-hover:gap-4 transition-all">
                  {tr("Read Article")}{' '}<ArrowRight className="w-4 h-4 text-brand-earth" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        
        {/* Newsletter Signup Banner */}
        <section className="mt-32 p-12 md:p-20 bg-white border border-brand-earth/10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h3 className="text-3xl font-display font-medium tracking-tight mb-4">{tr("Join our architectural journal")}</h3>
            <p className="text-sm text-brand-dark/60 leading-relaxed">{tr("Weekly insights on design trends, material innovation, and studio updates curated for enthusiasts.")}</p>
          </div>
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder={tr("Your email address")}
              className="px-8 py-4 bg-brand-beige border border-transparent focus:border-brand-earth outline-none w-full sm:min-w-[300px]"
            />
            <button className="px-10 py-4 bg-brand-dark text-white uppercase tracking-widest font-bold text-xs hover:bg-brand-earth transition-all">{tr("Join Journal")}</button>
          </div>
        </section>
      </div>
    </div>
  );
}
