import { EmbedBuilder } from 'discord.js';

export default {
  name: 'a',
  async execute(message, args) {
    const user = message.mentions.users.first() || message.author;

    const avatarURL = user.displayAvatarURL({ size: 1024, forceStatic: false });

    const embed = new EmbedBuilder()
      .setTitle(`Avatar ${user.username}`)
      .setImage(avatarURL)
      .setColor('Random');

    // IDs الرومات اللي تبغى يرسل فيها البوت
    const channelIds = [
      '1446890875383713846',
      '1453896809503129883',
      '1453443155088376009',
      '1453425926837895290',
      // تقدر تضيف أكثر من روم هنا
    ];

    channelIds.forEach(id => {
      const channel = message.guild.channels.cache.get(id);
      if (channel && channel.isTextBased()) {
        channel.send({ embeds: [embed] }).catch(console.error);
      }
    });
  }
};
