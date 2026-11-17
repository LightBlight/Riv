import { EmbedBuilder, AttachmentBuilder } from "discord.js";

const welcomeImage: AttachmentBuilder = new AttachmentBuilder('../assets/rivuletSmoke.jpg');
const helpFields: string[] = [
    '`riv help`\tDisplay this embed',
    '`riv say <text>`\tRepeat anything you put in <text>',
    '`riv reply <text>`\tReplies using <text>'
];

export function generateWelcomeEmbed(name: string | null): EmbedBuilder {
    return new EmbedBuilder()
        .setTitle(`${name ?? 'Unnamed wawa'}, haiw`)
        .setColor('Random')
        .setImage('attachment://rivuletSmoke.jpg')
        .setFooter({ text: 'rivWelcome' });
}

export function generateHelpEmbed(): EmbedBuilder {
    return new EmbedBuilder()
        .setTitle('Helper')
        .setColor('Aqua')
        .addFields({ name: 'Commands', value: helpFields.join('\n') })
        .setFooter({ text: 'rivHelp' });
}

export { welcomeImage }