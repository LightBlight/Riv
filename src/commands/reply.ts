import type { Message } from 'discord.js';

export default function reply(message: Message, args: string[]) {
    if (message.channel.isSendable()) return message.reply(args.join(' '));
    return new Error(`The channel ${message.channel.name} is not sendable!`);
}