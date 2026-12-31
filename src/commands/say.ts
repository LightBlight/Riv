import type { Message } from 'discord.js';

export default function say(message: Message, args: string[]) {
  if (message.channel.isSendable())
    return message.channel.send(args.join(' '));

  throw new Error(`el canal ${message.channel.name} no es valido`);
}
