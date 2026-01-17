import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = { vus: 5, duration: '10s' };

export default function () {
  // GET login page to get cookies (optional)
  http.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Valid login (form-encoded)
  const validRes = http.post(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
    { username: 'Admin', password: 'admin123' },
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  );
  check(validRes, { 'Valid login -> 200 or redirect': (r) => r.status === 200 || r.status === 302 });

  // Invalid login (form-encoded)
  const invalidRes = http.post(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
    { username: 'InvalidUser', password: 'WrongPass' },
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  );
  check(invalidRes, { 'Invalid login -> error detected': (r) => r.status === 401 || (r.body && r.body.includes('Invalid')) });

  sleep(1);
}
