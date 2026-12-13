// Entry point for hosts that run a single file (for example SillyDev).
// Reuses the existing CLI entrypoint and starts the bot.
process.argv[2] = 'bot';
await import('./src/index.js');
