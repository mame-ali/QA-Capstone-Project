import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// Load users (parameterization)
const users = new SharedArray('users', () => JSON.parse(open('../data/users.json')));

// Strict performance thresholds
export let options = {
  vus: 10,
  duration: '30s',

  thresholds: {
    // 95% of requests must complete < 500ms
    'http_req_duration': ['p(95)<500'],

    // Average response time must be < 200ms
    'http_req_duration{expected_response:true}': ['avg<200'],

    // Failure rate must be < 1%
    'http_req_failed': ['rate<0.01'],

    // Functional checks must pass > 99%
    'checks': ['rate>0.99'],
  },
};

// Pick a random user
function pickUser() {
  return users[Math.floor(Math.random() * users.length)];
}

export default function () {
  const user = pickUser();

  // Prepare JSON payload (correct format)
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

  // Functional checks
  check(res, {
    'status is 200 or redirect': (r) => r.status === 200 || r.status === 302,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}
