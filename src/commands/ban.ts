import type { Message, Channel, GuildMember, Role } from "discord.js";
import env from "../util/env.js";

const powerfulRoles: string[] = [env.SAINT, env.ADMIN, env.BOTS];

// call using riv ban [ID] [reason(optional)]
export default async function ban(message: Message, args: string[]): Promise<void> {
  const powerful: boolean = powerfulRoles.some((id) => message.member!.roles.cache.has(id));

  if (args[0] === "test") {
    void message.reply(powerful ? "Puedes banear" : "No puedes banear");
    return;
  }

  if (!powerful) {
    void message.reply("No tienes permisos para banear");
    return;
  }

  if (!message.inGuild() || !message.member) return;
  if (args.length === 0) {
    void message.reply("Selecciona un usuario");
    return;
  }
  const userId: string | undefined = args[0];
  if (!userId) {
    void message.reply("Especifica una ID");
    return;
  } else if (userId === message.client.user.id) {
    void message.reply("no puedo autobanearme");
    return;
  }

  const selfRole: Role | undefined = message.guild.members.me?.roles.highest;
  if (!selfRole)
    return;

  // send for debugging
  const testBots: string = env.channels.TEST_BOTS;

  const targetChannel: Channel | undefined = message.client.channels.cache.get(testBots);
  if (!targetChannel)
    return;

  let targetUser: GuildMember;

  try {
    targetUser = await message.guild.members.fetch(userId); // get user from id
  } catch {
    void message.reply("Este usuario no existe o la ID es incorrecta");
    return;
  }
  const targetUserHighestRole: Role = targetUser.roles.highest;
  const roleComparison: number = selfRole.comparePositionTo(targetUserHighestRole);

  if (roleComparison < 0) {
    void message.reply("No puedo banear a este usuario, su rol es mas alto que el mio");
    return;
  } else if (roleComparison === 0) {
    // same level as client
    void message.reply("No puedes banear bots");
    return;
  }
  else {
    await targetUser.ban({ reason: args[1] ?? 'wawa' });
    void message.reply('Usuario baneado');
  }
}
