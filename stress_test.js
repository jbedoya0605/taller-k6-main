import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuración de la prueba de Estrés (Actividad 3)
export const options = {
    stages: [
        { duration: '30s', target: 50 },  // Etapa 1: Subida progresiva a 50 usuarios
        { duration: '1m', target: 100 },  // Etapa 2: Subida progresiva a 100 usuarios (Límite solicitado)
        { duration: '30s', target: 120 }, // Etapa 3: Pico máximo para identificar el límite
        { duration: '30s', target: 0 },   // Recuperación: Bajada a 0
    ],
    thresholds: {
        http_req_duration: ['p(95)<1000'], // En estrés somos más flexibles (1s)
        http_req_failed: ['rate<0.05'],    // Permitimos hasta un 5% de errores en condiciones extremas
    },
};

export default function () {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const res = http.get(url);

    check(res, {
        'status es 200': (r) => r.status === 200,
        'tiempo de respuesta < 1000ms': (r) => r.timings.duration < 1000,
    });

    // Reducimos un poco el sleep para aumentar la presión
    sleep(1);
}
