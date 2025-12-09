import styles from "./page.module.css";
import { jobs } from "@/data/jobs";

const groupedJobs = jobs.reduce<Record<string, typeof jobs>>((acc, job) => {
  if (!acc[job.country]) {
    acc[job.country] = [];
  }
  acc[job.country].push(job);
  return acc;
}, {});

const countryOrder = [
  "United Kingdom",
  "Netherlands",
  "Belgium",
  "Ireland",
  "Italy",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.hero}>
          <span className={styles.heroTag}>Job Radar • Updated 09 Dec 2025</span>
          <h1 className={styles.heroTitle}>
            Opportunities matched to Marwen Slimen&apos;s marketing & creative
            toolkit.
          </h1>
          <p className={styles.heroSubtitle}>
            1.5+ years in digital marketing, content creation, social media
            management, videography, video editing, graphic design, WordPress development,
            and SEO fundamentals—with a focus on on-site roles abroad that can offer visa
            pathways in the UK, Netherlands, Belgium, Ireland, or Italy.
          </p>
          <div className={styles.heroMeta}>
            <span>Full-time priorities</span>
            <span>Visa sponsorship sought</span>
            <span>On-site & hybrid roles</span>
            <span>Sources: LinkedIn (captured 09 Dec 2025)</span>
          </div>
        </header>

        {countryOrder.map((country) => {
          const countryJobs = groupedJobs[country];
          if (!countryJobs || countryJobs.length === 0) {
            return null;
          }
          return (
            <section key={country} className={styles.countrySection}>
              <div className={styles.countryHeader}>
                <h2 className={styles.countryTitle}>{country}</h2>
                <span className={styles.countrySubtitle}>
                  {countryJobs.length} {countryJobs.length === 1 ? "role" : "roles"}
                </span>
              </div>
              <div className={styles.jobsGrid}>
                {countryJobs.map((job) => {
                  const visaClass =
                    job.visa === "No"
                      ? styles.visaWarning
                      : job.visa === "Yes"
                      ? styles.visaInfo
                      : styles.visaNeutral;

                  return (
                    <article key={job.id} className={styles.jobCard}>
                      <div className={styles.jobHeader}>
                        <h3 className={styles.jobTitle}>{job.title}</h3>
                        <span className={styles.jobCompany}>{job.company}</span>
                        <span className={styles.jobLocation}>{job.location}</span>
                      </div>

                      <div className={styles.jobMeta}>
                        <span>{job.posted}</span>
                        <span className={`${styles.visaTag} ${visaClass}`}>
                          Visa: {job.visa}
                        </span>
                      </div>

                      <p className={styles.jobMatch}>{job.match}</p>

                      <ul className={styles.jobHighlights}>
                        {job.highlights.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>

                      <div className={styles.jobFooter}>
                        <a
                          className={styles.jobLink}
                          href={job.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Direct application link
                        </a>
                        <span className={styles.sourceInfo}>
                          {job.source.site} • ID {job.source.jobId}
                          {job.visaNote ? ` • ${job.visaNote}` : ""}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
