import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuración de la prueba (Actividad 4 y 5)
export const options = {
    // Definimos una carga diferente: 40 usuarios constantes
    vus: 40,
    duration: '1m',
    
    // Actividad 5: Thresholds (Umbrales)
    thresholds: {
        // 11. Tiempo máximo esperado: 95% de las peticiones < 600ms
        http_req_duration: ['p(95)<600'], 
        // 12. Porcentaje máximo de errores: Menos del 1%
        http_req_failed: ['rate<0.01'], 
    },
};

export default function () {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    // Datos a enviar (Escritura)
    const payload = JSON.stringify({
        title: 'Prueba de Rendimiento k6',
        body: 'Este es un post creado durante el taller evaluativo.',
        userId: 1,
    });

    const params = {
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
    };

    // Petición POST (Escritura)
    const res = http.post(url, payload, params);

    // Validaciones
    check(res, {
        'status es 201 (Creado)': (r) => r.status === 201,
        'tiene ID': (r) => JSON.parse(r.body).id !== undefined,
    });

    sleep(1);
}
