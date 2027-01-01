// PRESENCIA EN DISCORD.
// Mantiene la conexión permanente para aparecer en línea
// mientras la pc esté encendida.

// Desestructuración: de discord.js sacas solo las herramientas que usas.
// Client: la clase con la que creas la instancia del bot.
// GatewayIntentBits: catálogo de eventos que puedes escuchar.
// ActivityType: catálogo de estados ("jugando a", "viendo"...).
// Events: catálogo de nombres de eventos.
const { Client, GatewayIntentBits, ActivityType, Events } = require('discord.js')

// El token se lee desde el .env. Aquí solo detecta si falta;
// si existe pero es incorrecto, el error salta en el login.
const token = process.env.DISCORD_TOKEN
if (!token) {
    console.error('Falta DISCORD_TOKEN. Revisa el archivo .env')
    process.exit(1); // cierra el programa en ese instante
}

// Instancia del bot: el objeto central con el que funciona todo.
// Intents: los eventos que le pides a Discord que te mande.
// Con Guilds basta para aparecer en línea; comandos y bienvenidas
// pedirán más intents aquí.
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
})

// Cuando la conexión queda lista, ponemos el estado visible.
// once escucha el evento una sola vez; on lo escucha siempre.
// La (c) es el cliente ya conectado que entrega el evento.
client.once(Events.ClientReady, (c) => {
    c.user.setPresence({ // c.user es el usuario del bot
        status: 'online',
        activities: [{ name: 'TikToks', type: ActivityType.Watching }], // Watching pone "Viendo" + "TikToks"
    })
    console.log(`Pecas en línea como ${c.user.tag}`) // Mensaje de que la conexión se logró, con el nombre y tag del bot
})

// Arranque del bot: login conecta y, si falla, el catch lo reporta.
client.login(token).catch((error) => {
    console.error('No se pudo conectar a Discord: ', error.message)
    process.exit(1) // cierra el programa en ese instante
})