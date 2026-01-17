import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';

// Load users
const users = new SharedArray('users', () =>
  JSON.parse(open('../data/users.json'))
);

export const options = {
  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.02'],
    checks: ['rate>0.98'],
  },
  scenarios: {
    ramping_stress: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '5s', target: 5 },   // ramp up
        { duration: '5s', target: 20 },  // peak load
        { duration: '5s', target: 0 },   // ramp down
      ],
      gracefulRampDown: '10s',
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
