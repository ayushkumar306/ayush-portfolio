import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ExternalLink,
  GitBranch,
  Github,
  RefreshCw,
  Star,
  Users,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { SectionWrapper, SectionHeader } from './MotionPrimitives';

const GITHUB_USERNAME = 'ayushkumar306';

const LANGUAGE_COLORS = {
  JavaScript: '#F7DF1E',
  Python: '#3572A5',
  Java: '#B07219',
  'C++': '#F34B7D',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#563D7C',
};

const FALLBACK_PROFILE = {
  login: GITHUB_USERNAME,
  name: 'Ayush Kumar',
  bio: 'Full Stack & AI Developer · MERN, LLMs, Hybrid RAG (pgvector) & LangGraph',
  public_repos: 12,
  followers: 15,
  html_url: `https://github.com/${GITHUB_USERNAME}`,
};

const FALLBACK_REPOS = [
  {
    id: 'fallback-mockhire',
    name: 'MockHire-AI',
    description: projectsData[0].summary,
    language: 'JavaScript',
    stargazers_count: 14,
    html_url: projectsData[0].githubUrl,
    updated_at: '2026-12-18T00:00:00Z',
  },
  {
    id: 'fallback-fitzone',
    name: 'Fitzone',
    description: projectsData[1].summary,
    language: 'JavaScript',
    stargazers_count: 9,
    html_url: projectsData[1].githubUrl,
    updated_at: '2026-10-22T00:00:00Z',
  },
  {
    id: 'fallback-portfolio',
    name: 'ayush-portfolio',
    description:
      'Modern developer portfolio built with React.js, Vite, Tailwind CSS, and Framer Motion.',
    language: 'JavaScript',
    stargazers_count: 5,
    html_url: `https://github.com/${GITHUB_USERNAME}/ayush-portfolio`,
    updated_at: '2026-12-24T00:00:00Z',
  },
  {
    id: 'fallback-agentic-rag',
    name: 'langgraph-hybrid-rag-starter',
    description:
      'Hybrid RAG pipeline combining pgvector semantic retrieval, RRF ranking, and LangGraph orchestration.',
    language: 'Python',
    stargazers_count: 7,
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    updated_at: '2026-11-10T00:00:00Z',
  },
];

function formatRelativeDate(isoDate) {
  if (!isoDate) return 'Recently';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function GitHubActivitySection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const fetchGitHubData = useCallback(async (signal) => {
    setLoading(true);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { signal }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`,
          { signal }
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API HTTP ${userRes.status}/${reposRes.status}`);
      }

      const [userData, reposData] = await Promise.all([
        userRes.json(),
        reposRes.json(),
      ]);

      if (!Array.isArray(reposData) || reposData.length === 0) {
        throw new Error('No repositories returned');
      }

      setProfile(userData);
      setRepos(reposData.slice(0, 4));
      setIsFallback(false);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setProfile(FALLBACK_PROFILE);
      setRepos(FALLBACK_REPOS);
      setIsFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchGitHubData(controller.signal);
    return () => controller.abort();
  }, [fetchGitHubData]);

  return (
    <SectionWrapper id="activity" className="border-b border-[#262626]/70">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="04 // Engineering Activity"
          title="Live GitHub & repository activity."
          subtitle="Real-time snapshot from the public GitHub API with graceful fallback."
        />

        <div className="flex items-center gap-2.5 pb-2 sm:pb-12">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
              loading
                ? 'border-[#262626] bg-[#121212] text-[#A1A1AA]'
                : isFallback
                ? 'border-indigo-500/35 bg-indigo-500/10 text-indigo-300'
                : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
            }`}
          >
            <Activity className="h-3 w-3" />
            <span>
              {loading
                ? 'Syncing GitHub...'
                : isFallback
                ? 'Cached Showcase'
                : 'Live GitHub API'}
            </span>
          </span>

          <button
            type="button"
            onClick={() => fetchGitHubData()}
            disabled={loading}
            aria-label="Refresh GitHub activity"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#262626] bg-[#121212] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* GitHub Profile Summary Card */}
        <div className="lg:col-span-4">
          {loading ? (
            <div className="surface-card animate-pulse space-y-4 p-6">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 rounded-2xl bg-[#262626]" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-32 rounded bg-[#262626]" />
                  <div className="h-3 w-24 rounded bg-[#262626]" />
                </div>
              </div>
              <div className="h-12 rounded-xl bg-[#262626]" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 rounded-xl bg-[#262626]" />
                <div className="h-16 rounded-xl bg-[#262626]" />
              </div>
            </div>
          ) : (
            <div className="surface-card-hover flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-3.5">
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={`${profile.login} GitHub avatar`}
                      className="h-14 w-14 rounded-2xl border border-[#262626] object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-500/10 font-mono text-lg font-bold text-emerald-400">
                      AK
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-[#F5F5F5]">
                      {profile?.name || 'Ayush Kumar'}
                    </h3>
                    <p className="truncate font-mono text-xs text-emerald-400">
                      @{profile?.login || GITHUB_USERNAME}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
                  {profile?.bio || FALLBACK_PROFILE.bio}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                      <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Public Repos</span>
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-[#F5F5F5]">
                      {profile?.public_repos ?? FALLBACK_PROFILE.public_repos}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#262626] bg-[#0A0A0A]/80 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                      <Users className="h-3.5 w-3.5 text-indigo-400" />
                      <span>Followers</span>
                    </div>
                    <div className="mt-1 font-mono text-xl font-bold text-[#F5F5F5]">
                      {profile?.followers ?? FALLBACK_PROFILE.followers}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={profile?.html_url || FALLBACK_PROFILE.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-medium text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Latest Updated Repositories Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="surface-card animate-pulse space-y-3 p-5">
                  <div className="h-4 w-40 rounded bg-[#262626]" />
                  <div className="h-10 rounded bg-[#262626]" />
                  <div className="h-3 w-28 rounded bg-[#262626]" />
                </div>
              ))
            : repos.map((repo, idx) => {
                const langColor = LANGUAGE_COLORS[repo.language] || '#10B981';
                return (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="surface-card-hover group flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="truncate font-mono text-sm font-semibold text-[#F5F5F5] group-hover:text-emerald-400">
                          {repo.name}
                        </h4>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#71717A] transition-colors group-hover:text-emerald-400" />
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {repo.description ||
                          'Full-stack engineering repository by Ayush Kumar.'}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] pt-3 font-mono text-[11px] text-[#A1A1AA]">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: langColor }}
                            />
                            <span>{repo.language}</span>
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 text-amber-400" />
                          <span>{repo.stargazers_count ?? 0}</span>
                        </span>
                      </div>

                      <span className="text-[10px] text-[#71717A]">
                        Updated {formatRelativeDate(repo.updated_at)}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
        </div>
      </div>
    </SectionWrapper>
  );
}
