import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';

// Load users
const users = new SharedArray('users', () =>
  JSON.parse(open('../data/users.json'))
);

export const options = {
  thresholds: {
    http_req_duration: ['p(95)<1500'],   // 95% < 1.5s
    http_req_failed: ['rate<0.02'],      // < 2% failures
    checks: ['rate>0.98'],               // > 98% checks pass
  },
  scenarios: {
    concurrent_sessions: {
      executor: 'constant-vus',
      vus: 20,
      duration: '10s',
    },
  },
};

export default function () {
  const user = users[Math.floor(Math.random() * users.length)];

  const payload = JSON.stringify({
    username: user.username,
    password: user.password,
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  const res = http.post(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
    payload,
    params
  );

  check(res, {
    'status is 200 or redirect': (r) => r.status === 200 || r.status === 302,
  });
}
