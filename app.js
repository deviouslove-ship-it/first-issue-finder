// First Issue Finder — searches the GitHub Search API for beginner-friendly issues.
// Built for MLH Global Hack Week: Open Source Week.

const resultsEl = document.getElementById('results');
const statusEl = document.getElementById('status');
const searchBtn = document.getElementById('searchBtn');

function buildQuery() {
  const language = document.getElementById('language').value;
  const label = document.getElementById('label').value;
  const keyword = document.getElementById('keyword').value.trim();

  const parts = ['is:issue', 'is:open', `label:"${label}"`];
  if (language) parts.push(`language:${language}`);
  if (keyword) parts.push(keyword);
  return parts.join(' ');
}

function timeAgo(iso) {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 3600) return `${Math.max(1, Math.floor(seconds / 60))}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 86400 * 30) return `${Math.floor(seconds / 86400)}d ago`;
  return `${Math.floor(seconds / (86400 * 30))}mo ago`;
}

function repoNameFromUrl(apiUrl) {
  // https://api.github.com/repos/OWNER/REPO -> OWNER/REPO
  const parts = apiUrl.split('/repos/');
  return parts.length > 1 ? parts[1] : apiUrl;
}

function renderIssues(items) {
  resultsEl.innerHTML = '';
  for (const issue of items) {
    const card = document.createElement('article');
    card.className = 'card';

    const repo = repoNameFromUrl(issue.repository_url);
    const labels = (issue.labels || []).slice(0, 4)
      .map(l => `<span class="chip">${escapeHtml(l.name)}</span>`).join('');

    card.innerHTML = `
      <div class="repo">${escapeHtml(repo)}</div>
      <h3><a href="${issue.html_url}" target="_blank" rel="noopener">${escapeHtml(issue.title)}</a></h3>
      <div class="meta">#${issue.number} · opened by ${escapeHtml(issue.user.login)} · updated ${timeAgo(issue.updated_at)} · 💬 ${issue.comments}</div>
      <div class="labels">${labels}</div>`;
    resultsEl.appendChild(card);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function search() {
  const query = buildQuery();
  const sort = document.getElementById('sort').value;
  searchBtn.disabled = true;
  statusEl.textContent = 'Searching GitHub…';
  resultsEl.innerHTML = '';

  try {
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=${sort}&order=desc&per_page=24`;
    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });

    if (res.status === 403) {
      statusEl.textContent = 'GitHub API rate limit reached (unauthenticated searches are limited). Please wait a minute and try again.';
      return;
    }
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);

    const data = await res.json();
    if (!data.items || data.items.length === 0) {
      statusEl.textContent = 'No open issues matched. Try a different label or remove the keyword.';
      return;
    }
    statusEl.textContent = `Found ${data.total_count.toLocaleString()} matching issues — showing ${data.items.length}.`;
    renderIssues(data.items);
  } catch (err) {
    statusEl.textContent = `Something went wrong: ${err.message}`;
  } finally {
    searchBtn.disabled = false;
  }
}

searchBtn.addEventListener('click', search);
document.getElementById('keyword').addEventListener('keydown', e => {
  if (e.key === 'Enter') search();
});

// Load a first set of results on page open.
search();
