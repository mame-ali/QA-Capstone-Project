import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// Load users
const users = new SharedArray('users', () => JSON.parse(open('../data/users.json')));

// Small scenario for validation; increase later after confirming flow
export let options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    'http_req_duration': ['p(95)<2000'],
    'http_req_failed': ['rate<0.01'],
    'checks': ['rate>0.99'],
  },
};

// Pick a random user
function pickUser() {
  return users[Math.floor(Math.random() * users.length)];
}

// Unescape common HTML entities (only what we need)
function htmlUnescape(s) {
  if (!s) return s;
  return s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'");
}

// Extract token from patterns like :token="&quot;...&quot;"
function extractEmbeddedToken(html) {
  // Pattern: :token="&quot;TOKENVALUE&quot;"
  const m = html.match(/:token\s*=\s*["']&quot;([^&]+)&quot;["']/i);
  if (m && m[1]) {
    return htmlUnescape(m[1]);
  }
  // fallback: look for token inside any attribute value with &quot;
  const m2 = html.match(/["']&quot;([0-9A-Za-z\.\-_]+)&quot;["']/);
  if (m2 && m2[1]) return htmlUnescape(m2[1]);
  return null;
}

export default function () {
  const user = pickUser();

  // 1) GET login page
  const getRes = http.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // 2) extract token
  const token = extractEmbeddedToken(getRes.body);

  // 3) prepare payload and headers
  const form = {
    username: user.username,
    password: user.password,
  };

  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Referer': getRes.url,
  };

  if (token) {
    // include token as header and as form field (server may expect either)
    headers['X-CSRF-Token'] = token;
    form.token = token; // fallback field name; harmless if ignored
  }
  // https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
  // 4) POST login
  const postRes = http.post(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
    form,
    { headers }
  );

  // 5) detect success
  let success = false;
  try {
    const j = postRes.json();
    if (j && (j.status === 'success' || j.token || j.redirect)) success = true;
  } catch (e) { /* not JSON */ }

  if (!success && (postRes.status === 302 || postRes.status === 301)) {
    const loc = postRes.headers['Location'] || postRes.headers['location'];
    if (loc && loc.toLowerCase().includes('/dashboard')) success = true;
  }

  if (!success) {
    const dash = http.get('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    if (dash && dash.body && dash.body.includes('Dashboard')) success = true;
  }

  // 6) checks
  check(postRes, {
    'status 200 or redirect': (r) => r.status === 200 || r.status === 302 || r.status === 301,
    'login success detected': () => success,
    'response < 2s': (r) => r.timings.duration < 2000,
  });

  if (!success) {
    console.log('DEBUG token=', token ? token.slice(0, 8) + '...' : 'null', 'user=', user.username);
    console.log('POST status=', postRes.status, 'len=', postRes.body ? postRes.body.length : 0);
    console.log('POST body (first 300):', postRes.body ? postRes.body.slice(0, 300) : 'no body');
  }

  sleep(1);
}
