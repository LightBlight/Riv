import type { ClientEvent } from "../util/types.js";
import { generateWelcomeEmbed, welcomeImage } from "../util/embeds.js";
import type { GuildMember, Channel, Role } from "discord.js";
import env from "../util/env.js";

const botTestChannels: string = env.channels.TEST_BOTS;

const guildMemberAdd: ClientEvent<'guildMemberAdd'> = {
    once: false,
    name: 'guildMemberAdd',
    async execute(member: GuildMember): Promise<void> {
        const targetChannel: Channel | undefined = member.client.channels.cache.get(botTestChannels);

        // send Welcome embed
        if (targetChannel && targetChannel.isSendable()) {
            targetChannel.send({ embeds: [generateWelcomeEmbed(member.displayName)], files: [welcomeImage] });
        }

        // add Slugcat role to the new GuildMember;
        const slugcatRole: Role | undefined = member.guild.roles.cache.find(r => r.name === 'Slugcat');
        
        if (slugcatRole) {
            await member.roles.add(slugcatRole);
            return;
        }
        else {
            console.log('missing Slugcat role!');
            return;
        }
    }
}

export default guildMemberAdd;