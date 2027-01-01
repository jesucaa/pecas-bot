const { SlashCommandBuilder } = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder().setName('user').setDescription('Muestra información del usuario'),
    async execute(interaccion) {
        // interaccion.user es el objeto que representa al usuario que ejecutó el comando
        // interaccion.member es el objeto GuildMember, que representa al usuario en el guild (servidor) específico
        await interaccion.reply(
            `Este comando fue ejecutado por ${interaccion.user.username}, quién se unió en ${interaccion.member.joinedAt}.`,
        )
    },
}