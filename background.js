browser.runtime.onMessage.addListener((message, sender) => {
  if (message.action === 'openWintrChess') {
    const url = new URL(message.url);
    url.searchParams.set('auto', '1');
    browser.tabs.create({ url: url.toString() });
  }
});