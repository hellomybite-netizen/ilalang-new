import { Link, useTranslation } from '../i18n/react';
import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../data/projects';
import { useEffect } from 'react';
import Seo, { breadcrumbSchema } from '../components/seo/Seo';

export default function ProjectDetail() {
  const tr = useTranslation();
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-beige">
        <Seo
          title="Proyek Tidak Ditemukan | Ilalang Architect"
          description="Halaman proyek yang Anda cari tidak tersedia. Jelajahi portofolio Ilalang Architect lainnya."
          path={`/portfolio/${id ?? ''}`}
          robots="noindex,follow"
        />
        <h1 className="text-4xl font-display mb-4">{tr("Project Not Found")}</h1>
        <Link to="/portfolio" className="text-brand-earth flex items-center gap-2 hover:underline">
          <ArrowLeft className="w-4 h-4" />{' '}{tr("Back to Portfolio")}
        </Link>
      </div>
    );
  }

  const projectPath = `/portfolio/${project.id}`;
  const projectUrl = `https://ilalang.id${projectPath}`;
  const projectImage = project.image.startsWith('http')
    ? project.image
    : `https://ilalang.id${project.image}`;
  const projectSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      image: projectImage,
      url: projectUrl,
      inLanguage: 'id-ID',
      creator: { '@id': 'https://ilalang.id/#organization' },
    },
    breadcrumbSchema([
      { name: 'Beranda', path: '/' },
      { name: 'Portofolio', path: '/portfolio' },
      { name: project.title, path: projectPath },
    ]),
  ];

  return (
    <div className="bg-brand-beige min-h-screen pt-24 pb-24">
      <Seo
        title={tr('{project} | Ilalang Architect Portfolio', { project: project.title })}
        description={project.description ?? tr('See how Ilalang Architect designed {project}.', { project: project.title })}
        path={projectPath}
        image={project.image}
        structuredData={projectSchemas}
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Back Button */}
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold opacity-60 hover:opacity-100 hover:text-brand-earth mb-12 transition-all">
          <ArrowLeft className="w-4 h-4" />{' '}{tr("Back to Portfolio")}
        </Link>

        {/* Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-brand-earth text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
            {tr(project.category)}
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-light tracking-tight text-brand-dark mb-8">
            {project.title}
          </h1>
          
          {project.description && (
            <div className="max-w-2xl text-brand-dark/70 leading-relaxed md:text-lg">
              <p>{tr(project.description ?? '')}</p>
            </div>
          )}
        </div>

        {/* Main Image */}
        <div className="w-full h-[50vh] md:h-[70vh] mb-12 md:mb-24 overflow-hidden bg-brand-border">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold mb-8 opacity-50">{tr("Project Gallery")}</h3>
            <div className="columns-1 md:columns-2 gap-8 space-y-8">
              {project.gallery.map((img, idx) => (
                <div key={idx} className="break-inside-avoid overflow-hidden bg-brand-border group">
                  <img 
                    src={img} 
                    alt={`${project.title} · ${tr('Gallery {number}', { number: idx + 1 })}`}
                    className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
