import { ArrowRight, Upload, Compass } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchBar } from '../components/common/SearchBar';
import { ResourceCard } from '../components/resources/ResourceCard';
import { PLATFORM_BENEFITS } from '../data/mockData';
import { useApp } from '../hooks/useApp';

export function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { resources, catalogue, isAdmin } = useApp();
  const navigate = useNavigate();

  const handleSearch = (query) => {
    const trimmed = query.trim();
    navigate(
      trimmed ? `/catalogue?q=${encodeURIComponent(trimmed)}` : '/catalogue'
    );
  };

  const activeCategories = catalogue.categories.filter((c) => c.active !== false);
  const activeCourses = catalogue.courses.filter((c) => c.active !== false);
  const activeUniversities = catalogue.universities.filter((u) => u.active !== false);

  const recentResources = [...resources]
    .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
    .slice(0, 3);

  const featuredResources = resources.filter((r) => r.featured).slice(0, 3);

  const platformStats = [
    { index: '01', label: 'Course Categories', value: activeCategories.length },
    { index: '02', label: 'UG Courses', value: activeCourses.length },
    { index: '03', label: 'Universities', value: activeUniversities.length },
    { index: '04', label: 'Published Resources', value: resources.length },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#FFFFFF] dark:bg-[#111111]">
      <Navbar />

      <main className="flex-1">
        {/* Swiss Typographic Hero Section */}
        <section className="border-b border-[#D9D9D9] bg-[#F2F1ED] dark:border-[#2E2E2E] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
              {/* Left 8 Columns: Editorial Headline & Search */}
              <div className="lg:col-span-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                  Academic Publishing &bull; Digital Library
                </p>

                <h1 className="mt-5 text-4xl font-black uppercase tracking-tighter text-[#111111] sm:text-6xl md:text-7xl lg:text-[80px] leading-[0.95] dark:text-white">
                  KNOWLEDGE
                  <br />
                  SHOULD BE
                  <br />
                  <span className="text-[#2563EB]">SHARED.</span>
                </h1>

                <p className="mt-6 max-w-xl text-base sm:text-lg text-[#777777] dark:text-[#A3A3A3] leading-relaxed">
                  Discover, organise and share academic resources with a community of learners.
                </p>

                <div className="mt-8 max-w-2xl">
                  <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    onSubmit={handleSearch}
                    showButton
                    buttonLabel="Search"
                    placeholder="Search lecture notes, PYQs, subjects, or courses..."
                  />
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <Link
                    to="/catalogue"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#2563EB] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] transition-colors"
                  >
                    <Compass className="h-4 w-4" />
                    Explore Courses
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/upload"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#111111] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors dark:border-[#444444] dark:bg-[#181818] dark:text-white"
                    >
                      <Upload className="h-4 w-4" />
                      Upload Resource
                    </Link>
                  )}
                </div>
              </div>

              {/* Right 4 Columns: Structured Platform Index */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#D9D9D9] pt-8 lg:pt-0 lg:pl-8 dark:border-[#2E2E2E]">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#777777] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                  Library Index
                </p>
                <dl className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                  {platformStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-baseline justify-between py-4"
                    >
                      <dt className="flex items-baseline gap-3">
                        <span className="text-[11px] font-bold text-[#2563EB]">
                          {stat.index}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-wider text-[#777777]">
                          {stat.label}
                        </span>
                      </dt>
                      <dd className="text-2xl font-extrabold text-[#111111] dark:text-white font-display">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Structured Category Navigation */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end pb-8 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
            <div className="md:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                01 / Taxonomy
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] dark:text-white">
                Academic Resources
              </h2>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Full Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-l border-[#D9D9D9] dark:border-[#2E2E2E]">
            {activeCategories.map((cat) => {
              const courseCount = activeCourses.filter((c) =>
                (c.categoryIds || []).includes(cat.id)
              ).length;
              return (
                <Link
                  key={cat.id}
                  to={`/catalogue?category=${encodeURIComponent(cat.id)}`}
                  className="group flex flex-col justify-between border-r border-b border-[#D9D9D9] bg-[#FFFFFF] p-6 transition-colors hover:bg-[#EFF6FF] dark:border-[#2E2E2E] dark:bg-[#111111] dark:hover:bg-[#1D4ED8]/15"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-widest text-[#2563EB]">
                        {cat.code}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-[#777777]">
                        {courseCount} {courseCount === 1 ? 'course' : 'courses'}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#111111] group-hover:text-[#2563EB] dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#777777] dark:text-[#A3A3A3] line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Resources */}
        <section className="border-y border-[#D9D9D9] bg-[#F2F1ED] dark:border-[#2E2E2E] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end pb-8 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              <div className="md:col-span-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                  02 / Curated
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] dark:text-white">
                  Featured Study Materials
                </h2>
              </div>
              <div className="md:col-span-4 md:text-right">
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  Browse All
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-8">
              {featuredResources.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {featuredResources.map((res) => (
                    <ResourceCard key={res.id} resource={res} />
                  ))}
                </div>
              ) : (
                <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
                  <p className="text-sm text-[#777777]">
                    No featured resources published yet.
                  </p>
                  {isAdmin && (
                    <Link
                      to="/upload"
                      className="mt-4 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Upload Resource
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Recently Uploaded Resources */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end pb-8 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
            <div className="md:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                03 / Latest Additions
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] dark:text-white">
                Recently Uploaded
              </h2>
            </div>
            {isAdmin && (
              <div className="md:col-span-4 md:text-right">
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  Contribute Material
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>

          <div className="mt-8">
            {recentResources.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {recentResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} />
                ))}
              </div>
            ) : (
              <div className="border border-[#D9D9D9] bg-[#F2F1ED] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
                <p className="text-sm text-[#777777]">
                  No study materials have been published yet.
                </p>
                {isAdmin && (
                  <Link
                    to="/upload"
                    className="mt-4 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload First Resource
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Editorial Principles */}
        <section className="border-t border-[#D9D9D9] bg-[#F2F1ED] dark:border-[#2E2E2E] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="pb-8 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                04 / System
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] dark:text-white">
                Built for Clarity & Precision
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D9D9D9] dark:border-[#2E2E2E]">
              {PLATFORM_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  className="border-r border-b border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]"
                >
                  <span className="text-[11px] font-bold text-[#2563EB]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#111111] dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#777777] dark:text-[#A3A3A3] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
