// PRESENCIA EN DISCORD.
// Mantiene la conexión permanente para aparecer en linea
// mientras la pc esté encendida.

// Desestructuración.
// require('discord.js') trae una caja con muchas herramientas, 
// y con las llaves sacas solo las cuatro que vas a usar, cada una con su nombre.
// GatewayIntentBits: El catálogo de eventos que puedes escuchar.
// ActivityType: El catálogo de estados tipo “jugando a” o “viendo”.
// Events, el catálogo de nombres de eventos.
const { Client, GatewayIntentBits, ActivityType, Events } = require('discord.js')

// El TOKEN se lee desde el env.
const token = process.env.DISCORD_TOKEN
// Si el token existe pero es incorrecto, el 
// error salta después, en el login. Detecta si el token falta.
// Es como revisar que traes la llave en la bolsa antes de salir; 
// si la llave no es de esa puerta, te enteras al intentar abrir.
if(!token) {
    console.error('Falta DISCORD_TOKEN. Revisa el archivo .env')
    process.exit(1); // orden de cerrar el programa en ese instante
}

// INSTANCIA DEL BOT. El objeto central con el que funciona todo
// Intents: son los eventos que queremos escuchar. Por ahora ninguno
// especial. son lo que le declaras a Discord al conectar: 
// “de todo lo que pasa en el servidor, solo mándame esto”.
// Con Guilds basta para existir y aparecer en línea. Cuando agregue 
// comandos o bienvenidas, aquí se piden esos permisos de escucha.
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
})

// Cuando la conexión queda lista, ponemos el estado visible.
// once significa “escucha este evento una sola vez”
// su hermano es on, que escucha siempre.
// client.once(evento, qué hacer cuando pase). La (c) es el dato que el evento te entrega (= el propio cliente ya conectado)
client.once(Events.ClientReady, (c) => {
    c.user.setPresence({ // c.user es el usuario del bot.
        status: 'online',
        activities: [{ name: 'TikToks', type: ActivityType.Watching }], // Discord arma la frase solo: tipo Watching pone “Viendo” y lo complementa con "TikToks"
    })
    console.log(`Pecas en línea como ${c.user.tag}`) // Mensaje de que la conexión se logró, con el nombre del bot. No seria mejor hacerlo con un trycatch por si no se logra?
})

// Corazón del programa, con el que arranca el bot
client.login(token).catch((error) => {
    console.error('No se pudo conectar a Discord: ', error.message)
    process.exit(1) // orden de cerrar el programa en ese instante
})