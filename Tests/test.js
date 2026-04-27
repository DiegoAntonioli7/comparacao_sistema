import http from 'k6/http';
import { check } from 'k6';

export let options = {
    vus: 100,
    duration: '30s',
};

export default function () {
    let res = http.get('http://localhost:3000/test');
    check(res, {
        'status was 200': (r) => r.status === 200,
    });
}