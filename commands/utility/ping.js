const { SlashCommandBuilder } = require('discord.js') // extrae la herramienta de slash en discord.js

// module.exports: así es como se exportan datos en Node.js para poder usarlos en otros archivos con require().
module.exports = {
    // data: propiedad que proporciona la definición del comando para registrarse en Discord
    data: new SlashCommandBuilder().setName('ping').setDescription('Responde con Pong'),

    // Método que contiene la funcionalidad para ejecutarse desde nuestro controlador de eventos cuando se utilice el comando.
    async execute(interaccion) {
        await interaccion.reply('Pong!')
    },
}