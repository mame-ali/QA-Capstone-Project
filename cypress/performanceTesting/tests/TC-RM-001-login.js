import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';

// Load users from data/users.json
const users = new SharedArray('users', () =>
  JSON.parse(open('../data/users.json'))
);

// Performance thresholds (self-contained)
export const options = {
  thresholds: {
    http_req_duration: ['p(95)<1500'],   // 95% of requests < 1.5s
    http_req_failed: ['rate<0.02'],      // < 2% failures
    checks: ['rate>0.98'],               // > 98% checks must pass
  },

  scenarios: {
    login_performance: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10s', target: 10 },  // ramp up
        { duration: '1m', target: 10 },   // steady load
        { duration: '30s', target: 0 },   // ramp down
      ],
      gracefulRampDown: '30s',
    },
  },
};

export default function () {
  const user = users[__VU % users.length];

  // Build JSON payload
  const payload = JSON.stringify({
    username: user.username,
    password: user.password,
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Send login request
  const res = http.post(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
    payload,
    params
  );

  // Basic functional checks
  check(res, {
    'status is 200 or redirect': (r) => r.status === 200 || r.status === 302,
  });
}
