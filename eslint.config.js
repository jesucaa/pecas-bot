// Configuración de ESLint: revisa el código y marca errores
// y reglas de estilo para mantenerlo consistente.

const js = require('@eslint/js') // reglas recomendadas base de ESLint
const globals = require('globals') // catálogo de globales por entorno (Node, navegador...)

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            globals: globals.node, // declara los globales de Node: require, process, console...
        },
        // Definición de reglas
        rules: { 
            // 'error' hace fallar el linter; 'warn' solo avisa.
            'no-var': 'error', // prohíbe var, solo usamos let o const
            'prefer-const': 'error', // si algo no cambia de valor, que sea const
            'eqeqeq': 'error', // comparar con ===, nunca == | == convierte los tipos antes de comparar, y === compara el valor y el tipo.
            // Reglas pendientes de evaluar: no-shadow y max-nested-callbacks.
        },
    },
]