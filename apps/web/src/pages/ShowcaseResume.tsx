import { useState } from "react";
import { Link } from "react-router-dom";
import { usePersona } from "../components/PersonaContext.js";
import { PersonaSwitcher } from "../components/PersonaSwitcher.js";
import { SHOWCASE_PROFILE, SHOWCASE_RESUMES } from "../data/showcase.js";

export function ShowcaseResume() {
  const { persona } = usePersona();
  const [copied, setCopied] = useState(false);

  const isAigc = persona === "aigc";
  const isDevTheme = persona === "dev";
  const aigc = SHOWCASE_RESUMES.aigc;
  const dev = SHOWCASE_RESUMES.dev;
  const current = isAigc ? aigc : dev;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SHOWCASE_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const renderPoint = (pt: string) => {
    const idx = pt.indexOf("：");
    if (idx > 0 && idx <= 8) {
      const lead = pt.slice(0, idx + 1);
      const rest = pt.slice(idx + 1);
      return (
        <>
          <strong className={`print-point-lead font-semibold ${isDevTheme ? "text-white" : "text-ink"}`}>{lead}</strong>
          {rest}
        </>
      );
    }
    return pt;
  };

  const sectionTitleCls = `print-section-title text-base sm:text-lg pb-2 mb-5 border-b flex items-center justify-between ${
    isDevTheme
      ? "border-white/10 text-white font-medium"
      : "border-hairline text-ink font-editorial font-semibold"
  }`;

  return (
    <div className="animate-editorial-in">
      {/* 顶部控制栏（不打印） */}
      <div className="mb-10 no-print">
        <p className={`font-mono-tech text-xs tracking-widest uppercase mb-3 ${isDevTheme ? "text-zinc-500" : "text-vermilion"}`}>
          CURRICULUM VITAE · PRINT READY
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className={`text-3xl sm:text-5xl tracking-tight ${isDevTheme ? "font-semibold text-white" : "font-editorial font-semibold text-ink"}`}>
              正式个人简历
            </h1>
            <p className={`mt-2 text-sm ${isDevTheme ? "text-zinc-400" : "text-ink-muted"}`}>
              支持双岗位独立视角切换；打印或导出 PDF 时自动转为纯白 A4 专业排版。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* 岗位切换 */}
            <PersonaSwitcher variant="compact" />

            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className={`min-h-8 px-4 py-1.5 text-xs font-mono-tech border cursor-pointer transition-colors ${
                isDevTheme
                  ? "border-blue-400/25 text-slate-200 hover:border-blue-400/60 hover:text-white"
                  : "border-hairline text-ink hover:border-ink"
              }`}
            >
              {copied ? "已复制邮箱 ✓" : "复制邮箱"}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className={`min-h-8 px-4 py-1.5 text-xs font-mono-tech cursor-pointer transition-colors ${
                isDevTheme
                  ? "bg-electric text-white hover:bg-blue-400 font-medium"
                  : "bg-ink text-paper hover:opacity-85"
              }`}
            >
              打印 / 导出 A4 PDF
            </button>
          </div>
        </div>
      </div>

      {/* 简历出版物主体（.print-resume-sheet 强制纯白 A4 纸质排版） */}
      <div className="print-area">
        <article
          data-resume-persona={persona}
          className={`print-resume-sheet border ${
            isDevTheme
              ? "bg-obsidian-card border-white/15 text-zinc-100"
              : "bg-white border-hairline text-ink"
          }`}
        >
          {/* 头部 */}
          <header className={`print-resume-header p-6 sm:p-10 border-b ${isDevTheme ? "border-white/10" : "border-hairline"}`}>
            <div className="print-header-row flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span
                  className={`print-accent-badge inline-block px-2.5 py-1 text-[11px] font-mono-tech tracking-wider mb-3 border ${
                    isDevTheme
                      ? "border-white/15 text-zinc-300 bg-black/40"
                      : "border-hairline text-vermilion bg-paper"
                  }`}
                >
                  {current.label}
                </span>
                <h2 className={`print-name text-3xl sm:text-4xl tracking-tight ${isDevTheme ? "font-semibold text-white" : "font-editorial font-semibold text-ink"}`}>
                  {SHOWCASE_PROFILE.name}
                </h2>
                <p className={`print-role-title text-sm sm:text-base mt-1.5 ${isDevTheme ? "text-zinc-300" : "text-ink-muted"}`}>
                  {current.title}
                </p>
                <div className={`print-contact flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tech mt-4 ${isDevTheme ? "text-zinc-400" : "text-ink-muted"}`}>
                  <span>{SHOWCASE_PROFILE.location}</span>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a href={`mailto:${SHOWCASE_PROFILE.email}`} className="hover:underline">
                    {SHOWCASE_PROFILE.email}
                  </a>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a href={SHOWCASE_PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {SHOWCASE_PROFILE.githubUrl}
                  </a>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <a href={SHOWCASE_PROFILE.siteUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {SHOWCASE_PROFILE.siteUrl}
                  </a>
                </div>
              </div>

              {SHOWCASE_PROFILE.certPhotoUrl && (
                <img
                  src={SHOWCASE_PROFILE.certPhotoUrl}
                  alt={SHOWCASE_PROFILE.name}
                  className={`print-photo w-24 h-28 object-cover border shrink-0 ${
                    isDevTheme ? "border-white/15" : "border-hairline"
                  }`}
                />
              )}
            </div>
          </header>

          <div className="print-resume-body p-6 sm:p-10 space-y-10 resume-view">
            {/* 01 个人定位与量化亮点 */}
            <section className="resume-section">
              <h3 className={sectionTitleCls}>
                <span>01 / 个人定位与实战自述</span>
                <span className="font-mono-tech text-[11px] opacity-50">SUMMARY</span>
              </h3>
              <p className={`print-summary text-sm leading-relaxed mb-6 ${isDevTheme ? "text-zinc-300" : "text-ink/85"}`}>
                {current.summary}
              </p>
              <div className={`print-highlights-grid grid grid-cols-2 sm:grid-cols-4 border ${isDevTheme ? "border-white/10 divide-white/10" : "border-hairline divide-hairline"} divide-y sm:divide-y-0 sm:divide-x`}>
                {current.highlights.map((h) => (
                  <div key={h.label} className="print-highlight-cell p-4">
                    <p className={`print-highlight-val text-lg sm:text-xl font-semibold ${isDevTheme ? "font-mono-tech text-white" : "font-editorial text-ink"}`}>
                      {h.value}
                    </p>
                    <p className="print-highlight-label text-xs font-medium mt-1">{h.label}</p>
                    <p className={`print-highlight-desc text-[11px] mt-0.5 ${isDevTheme ? "text-zinc-400" : "text-ink-muted"}`}>{h.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 工作经历 */}
            <section className="resume-section">
              <h3 className={sectionTitleCls}>
                <span>02 / 工作经历</span>
                <span className="font-mono-tech text-[11px] opacity-50">EXPERIENCE</span>
              </h3>
              <div className="space-y-5">
                {current.workExperience.map((exp) => (
                  <div key={exp.company} className={`print-exp-card p-5 border ${isDevTheme ? "border-white/10 bg-black/30" : "border-hairline bg-paper/50"}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className={`print-card-title text-base ${isDevTheme ? "font-semibold text-white" : "font-editorial font-semibold text-ink"}`}>
                        {exp.company}
                      </h4>
                      <span className={`print-card-meta font-mono-tech text-xs ${isDevTheme ? "text-zinc-400" : "text-ink-muted"}`}>
                        {exp.period}
                      </span>
                    </div>
                    <p className={`print-card-role text-xs sm:text-sm mb-3 ${isDevTheme ? "font-mono-tech text-electric" : "text-vermilion"}`}>
                      {exp.role}
                    </p>
                    <ul className={`print-bullets list-disc pl-5 space-y-1.5 text-sm leading-relaxed ${isDevTheme ? "text-zinc-300" : "text-ink/85"}`}>
                      {exp.points.map((pt) => (
                        <li key={pt}>{renderPoint(pt)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 03 代表作品 / 核心工程 */}
            {isAigc ? (
              <>
                <section className="resume-section">
                  <div className={sectionTitleCls}>
                    <span>03 / 代表漫剧作品</span>
                    <Link to="/portfolio?cat=manga" className="no-print font-mono-tech text-xs underline underline-offset-4 text-vermilion">
                      查看作品集封面 ↗
                    </Link>
                  </div>
                  <div className="print-works-grid grid sm:grid-cols-2 gap-4">
                    {aigc.works.map((w) => (
                      <div key={w.name} className="print-work-card border border-hairline p-4 bg-paper/40">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="print-work-name font-editorial font-semibold text-sm text-ink">{w.name}</span>
                          <span className="print-work-role font-mono-tech text-[11px] text-ink-muted">{w.role}</span>
                        </div>
                        <p className="print-work-result text-xs text-ink-muted leading-relaxed">{w.result}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="resume-section">
                  <h3 className={sectionTitleCls}>
                    <span>04 / 核心能力矩阵</span>
                    <span className="font-mono-tech text-[11px] opacity-50">CAPABILITIES</span>
                  </h3>
                  <div className="print-kv-list divide-y divide-hairline border-t border-b border-hairline">
                    {aigc.abilities.map((ab) => (
                      <div key={ab.item} className="print-kv-row py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-sm">
                        <span className="print-kv-key font-medium text-ink shrink-0 sm:w-32">{ab.item}</span>
                        <span className="print-kv-val text-ink-muted">{ab.desc}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <>
                <section className="resume-section">
                  <div className={sectionTitleCls}>
                    <span>03 / 核心工程项目</span>
                    <Link to="/portfolio?cat=dev" className="no-print font-mono-tech text-xs underline underline-offset-4 text-zinc-300 hover:text-white">
                      查看工程作品集 ↗
                    </Link>
                  </div>
                  <div className="print-projects-list space-y-4">
                    {dev.projects.map((proj) => (
                      <div key={proj.name} className="print-project-card border border-white/10 bg-black/30 p-5">
                        <div className="print-project-head">
                          <h4 className="print-card-title font-semibold text-base text-white">{proj.name}</h4>
                          <p className="print-card-role font-mono-tech text-xs text-zinc-400 mt-1 mb-3">{proj.role}</p>
                        </div>
                        <div className={proj.qrCodeUrl ? "print-project-with-qr flex flex-col sm:flex-row sm:items-start gap-4" : undefined}>
                          <ul className="print-bullets list-disc pl-5 space-y-1.5 text-sm text-zinc-300 leading-relaxed flex-1">
                            {proj.points.map((pt) => (
                              <li key={pt}>{renderPoint(pt)}</li>
                            ))}
                          </ul>
                          {proj.qrCodeUrl && (
                            <div className="print-qr-box shrink-0 flex flex-col items-center p-2.5 border border-white/15 bg-black/40">
                              <img
                                src={proj.qrCodeUrl}
                                alt={proj.qrCodeCaption || proj.name}
                                className="print-qr-img w-24 h-24 object-contain bg-white p-1"
                              />
                              <span className="print-qr-caption mt-1.5 text-[10px] font-mono-tech text-zinc-300 text-center leading-tight max-w-[116px]">
                                {proj.qrCodeCaption || "扫码体验项目"}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="resume-section">
                  <h3 className={sectionTitleCls}>
                    <span>04 / 技术栈详情</span>
                    <span className="font-mono-tech text-[11px] opacity-50">TECH STACK</span>
                  </h3>
                  <div className="print-kv-list divide-y divide-white/10 border-t border-b border-white/10">
                    {dev.techStack.map((st) => (
                      <div key={st.cat} className="print-kv-row py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-sm">
                        <span className="print-kv-key font-mono-tech text-xs text-zinc-300 shrink-0 sm:w-32">{st.cat}</span>
                        <span className="print-kv-val text-zinc-400">{st.items}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 05 教育、服役与资质 */}
            <section className="resume-section">
              <h3 className={sectionTitleCls}>
                <span>05 / 教育、西藏服役与转型经历</span>
                <span className="font-mono-tech text-[11px] opacity-50">BACKGROUND</span>
              </h3>
              <div className="print-edu-grid grid sm:grid-cols-3 gap-4 mb-5">
                {current.education.map((edu) => (
                  <div
                    key={edu.school}
                    className={`print-edu-card p-4 border ${isDevTheme ? "border-white/10 bg-black/30" : "border-hairline bg-paper/40"}`}
                  >
                    <p className={`print-edu-period font-mono-tech text-[11px] ${isDevTheme ? "text-zinc-400" : "text-ink-muted"}`}>
                      {edu.period}
                    </p>
                    <p className={`print-edu-school text-sm font-medium mt-1.5 ${isDevTheme ? "text-white" : "text-ink"}`}>{edu.school}</p>
                    <p className={`print-edu-desc text-xs mt-1 leading-relaxed ${isDevTheme ? "text-zinc-400" : "text-ink-muted"}`}>{edu.desc}</p>
                  </div>
                ))}
              </div>
              <p
                className={`print-certs text-xs sm:text-sm px-4 py-3 border ${
                  isDevTheme ? "border-white/10 bg-black/30 text-zinc-300 font-mono-tech" : "border-hairline bg-paper-alt/60 text-ink"
                }`}
              >
                <span className="font-mono-tech text-xs opacity-70 mr-2">CERTIFICATES</span>
                {current.certs}
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
