import {App} from '@slack/bolt'
import {config} from 'dotenv'

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,

});

(async ()=> {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Oi <@${event.user}> I'm not australian or nothing but yes, and hi.`)
        }
    })
    app.command('/introduce', async ({command, ack, respond}) => {
        await ack()
        await respond(`Well hello <@${command.user_id}>, I'm a bot and I was made for the advent, i do not know which day it is...`)
    })
    app.message('banana', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`You found the hidden message, <@${message.user}> good job.`);
        }
    })
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running!');
})();