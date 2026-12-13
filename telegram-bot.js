/**
 * Telegram Bot for Two-Way Startup Builder Control
 *
 * Setup:
 * 1. Create bot via @BotFather on Telegram
 * 2. Get token and chat ID
 * 3. Add to .env.local
 * 4. Run: node telegram-bot.js
 */

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

const TelegramBot = {
  // Send message to Telegram
  async sendMessage(text, options = {}) {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.warn('Telegram not configured. Message:', text);
      return;
    }

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'Markdown',
          ...options,
        }),
      });

      const data = await response.json();
      if (!data.ok) {
        console.error('Telegram error:', data);
      }
      return data;
    } catch (error) {
      console.error('Telegram send error:', error);
    }
  },

  // Pipeline notifications
  notify: {
    phaseStart(phase, step) {
      return this.sendMessage(
        `🔄 *PHASE: ${phase}*\n` +
        `Step: ${step}\n` +
        `Starting now...`
      );
    },

    phaseComplete(phase, result) {
      return this.sendMessage(
        `✅ *${phase} COMPLETE*\n` +
        `${result}`
      );
    },

    error(title, error, autoFixing = false) {
      return this.sendMessage(
        `❌ *ERROR: ${title}*\n` +
        `\`${error.message}\`\n` +
        (autoFixing ? '\n🔧 Auto-fixing...' : '')
      );
    },

    progress(phase, step, total, eta) {
      const percent = Math.round((step / total) * 100);
      const bars = '█'.repeat(percent / 10) + '░'.repeat(10 - percent / 10);

      return this.sendMessage(
        `⏱️ *UPDATE*\n` +
        `Phase: ${phase}\n` +
        `Progress: [${bars}] ${percent}%\n` +
        `Step: ${step}/${total}\n` +
        `ETA: ~${eta} minutes`
      );
    },

    deploy(url, staging = true) {
      return this.sendMessage(
        `${staging ? '🚀' : '✅'} *${staging ? 'STAGING' : 'PRODUCTION'}*\n` +
        `${url}\n\n` +
        (staging ? 'Reply "deployprod" to promote to production.' : 'Live!')
      );
    },

    approvalNeeded(action, risk) {
      return this.sendMessage(
        `⚠️ *APPROVAL NEEDED*\n` +
        `Action: ${action}\n` +
        `Risk: ${risk}\n\n` +
        `Reply "yes" to confirm, "no" to cancel.`
      );
    },

    status(productName, niche, phase, step, progress, errors, stagingUrl, prodUrl) {
      const bars = '█'.repeat(progress / 10) + '░'.repeat(10 - progress / 10);

      return this.sendMessage(
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `🤖 *AGENT STATUS*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `Product: ${productName || 'Not set'}\n` +
        `Niche: ${niche || 'Researching...'}\n\n` +
        `Phase: ${phase}\n` +
        `Step: ${step}\n` +
        `Progress: [${bars}] ${progress}%\n\n` +
        `Errors: ${errors}\n` +
        `Staging: ${stagingUrl || 'Pending'}\n` +
        `Production: ${prodUrl || 'Pending'}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`
      );
    },

    complete(report) {
      return this.sendMessage(
        `✅ *BUILD COMPLETE*\n\n` +
        report
      );
    },
  },

  // Listen for commands (polling)
  async startPolling(commandHandlers) {
    if (!TELEGRAM_BOT_TOKEN) {
      console.warn('Telegram bot token not set. Polling disabled.');
      return;
    }

    let offset = 0;
    console.log('Telegram bot polling started...');

    while (true) {
      try {
        const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`;
        const response = await fetch(`${url}?offset=${offset}&timeout=30`);
        const data = await response.json();

        if (data.ok && data.result.length > 0) {
          for (const update of data.result) {
            offset = update.update_id + 1;

            if (update.message && update.message.chat.id.toString() === TELEGRAM_CHAT_ID) {
              const text = update.message.text;
              console.log('Received command:', text);

              // Handle commands
              for (const [pattern, handler] of Object.entries(commandHandlers)) {
                if (text.match(new RegExp(pattern, 'i'))) {
                  await handler(text, update.message);
                  break;
                }
              }
            }
          }
        }
      } catch (error) {
        console.error('Telegram polling error:', error);
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }
  },
};

// Default command handlers
const defaultHandlers = {
  '/auto': async () => {
    await TelegramBot.sendMessage('🚀 Starting autonomous pipeline...');
    // Trigger pipeline start
  },
  '/status': async () => {
    await TelegramBot.sendMessage('📊 Fetching status...');
  },
  '/pause': async () => {
    await TelegramBot.sendMessage('⏸️ Paused. Reply "resume" to continue.');
  },
  '/resume': async () => {
    await TelegramBot.sendMessage('▶️ Resuming from checkpoint...');
  },
  '/stop': async () => {
    await TelegramBot.sendMessage('⏹️ Stopped. State saved.');
  },
  '/help': async () => {
    await TelegramBot.sendMessage(
      `*Commands:*\n\n` +
      `/auto - Start full pipeline\n` +
      `/status - Show current status\n` +
      `/pause - Pause execution\n` +
      `/resume - Resume from pause\n` +
      `/stop - Stop and save state\n` +
      `/help - Show this help`
    );
  },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TelegramBot;
}

// Run standalone
if (process.argv[1] && process.argv[1].includes('telegram-bot.js')) {
  require('dotenv').config();
  TelegramBot.startPolling(defaultHandlers);
}
