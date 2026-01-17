import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';

// Load users
const users = new SharedArray('users', () =>
  JSON.parse(open('../data/users.json'))
);

export const options = {
  thresholds: {
    http_req_duration: [
      { threshold: 'p(95)<500', abortOnFail: true },
      { threshold: 'avg<200', abortOnFail: true },
    ],
    http_req_failed: [
      { threshold: 'rate<0.01', abortOnFail: true },
    ],
  },
  scenarios: {
    sla_enforcement: {
      executor: 'constant-vus',
      vus: 15,
      duration: '3m',
    },
  },
};

export default function () {
  const user = users[__VU % users.length];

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
