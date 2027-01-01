const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('server').setDescription('Muestra información del servidor'),
    async execute(interaccion) {
        // interaccion.guild es el objeto que representa el Guild (el servidor) en el que se ejecutó el comando.
        await interaccion.reply(
            `Este servidor es ${interaccion.guild.name} y tiene ${interaccion.guild.memberCount} usuarios`,
        )
    }
}