const { Telegraf, Markup } = require('telegraf');
if (!process.env.BOT_TOKEN) throw new Error('Set BOT_TOKEN');
const bot = new Telegraf(process.env.BOT_TOKEN);
const menu = Markup.keyboard([['Help'],[Markup.button.locationRequest('Share my location')]]).resize();
bot.start(ctx => ctx.reply('Welcome! Location is shared only if you choose to send it.', ctx.chat.type === 'private' ? menu : Markup.removeKeyboard()));
bot.help(ctx => ctx.reply('Use /start for the menu. In private chat, tap Share my location to send your current location.'));
bot.hears('Help', ctx => ctx.reply('Use /start or /help.'));
bot.on('location', ctx => {
  if (ctx.chat.type !== 'private') return;
  return ctx.reply('Location received in this chat. It is not forwarded or stored by this bot.');
});
bot.catch(err => console.error('Bot error:', err.message));
bot.launch().then(() => console.log('Bot started'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
