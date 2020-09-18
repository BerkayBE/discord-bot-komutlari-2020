const Discord = require('discord.js');
exports.run = async (client, message, args) => { 
let prefix = '.'
 let yardım = new Discord.RichEmbed() 
.setAuthor(`!BerkayBE__ Uyarı Menüsü`)
.setColor('BLACK')
.addField("!BerkayBE__'i Eklemek İsterseniz d!davet",`
**:white_small_square: = \`-uyar\` : Belirtilen Kişiyi Uyarır**
**:white_small_square: = \`-uyarı-sil\` : Kişinin Uyarılarını Siler**
**:white_small_square: = \`-uyarılar\` : Kişinin Uyarılarını Görürsünüz**`)
.addField('!BerkayBE__',`[Botu Davet Et](https://bit.ly/!BerkayBE__boy)`)
.setThumbnail(client.user.avatarURL)
 message.channel.send(yardım) 
  };
exports.conf = {
  enabled: true,  
  guildOnly: false, 
  aliases: ["help","yardım"], 
  permLevel: 0
};
exports.help = {
  name: 'yardımuyarı'
}; 