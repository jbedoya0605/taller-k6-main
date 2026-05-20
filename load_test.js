import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuración de la prueba (Actividad 2)
export const options = {
    // 6. Cantidad de usuarios: Seleccionamos 30 VUs (dentro del rango 15-50)
    vus: 30,
    // 7. Tiempo total: 1 minuto (dentro del rango 30s-2min)
    duration: '1m',
    
    // Umbrales opcionales para control interno
    thresholds: {
        http_req_duration: ['p(95)<500'], // El 95% de las peticiones deben ser < 500ms
    },
};

export default function () {
    // 8. Endpoint utilizado: GET /posts
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    const res = http.get(url);

    // Validaciones sobre las respuestas HTTP
    check(res, {
        'status es 200': (r) => r.status === 200,
        'contenido es JSON': (r) => r.headers['Content-Type'].includes('application/json'),
        'tiempo de respuesta < 500ms': (r) => r.timings.duration < 500,
    });

    // 9. Frecuencia de peticiones: Agregamos una pausa estratégica (Think Time)
    // Esto simula que el usuario espera 1.5 segundos entre cada acción.
    sleep(1.5);
}
