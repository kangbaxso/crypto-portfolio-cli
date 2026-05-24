import { Command } from 'commander';
import { Portfolio } from '../src/portfolio.js';
import { Display } from '../src/display.js';
import { PriceFetcher } from '../src/prices.js';

const program = new Command();

program
  .name('crypto-portfolio')
  .description('Beautiful terminal-based cryptocurrency portfolio tracker')
  .version('1.0.0');

program
  .command('add')
  .description('Add a crypto holding to your portfolio')
  .argument('<coin>', 'Coin ID (e.g., bitcoin, ethereum, solana)')
  .argument('<amount>', 'Amount held')
  .option('-c, --cost <price>', 'Average cost per unit in USD', '0')
  .action(async (coin, amount, opts) => {
    const portfolio = new Portfolio();
    portfolio.add(coin.toLowerCase(), parseFloat(amount), parseFloat(opts.cost));
    portfolio.save();
    console.log(`Added ${amount} ${coin} to portfolio`);
  });

program
  .command('remove')
  .description('Remove a coin from portfolio')
  .argument('<coin>', 'Coin ID to remove')
  .action((coin) => {
    const portfolio = new Portfolio();
    portfolio.remove(coin.toLowerCase());
    portfolio.save();
    console.log(`Removed ${coin} from portfolio`);
  });

program
  .command('list')
  .description('List all holdings')
  .action(() => {
    const portfolio = new Portfolio();
    portfolio.list();
  });

program
  .command('show')
  .description('Show portfolio with live prices')
  .option('-s, --sort <field>', 'Sort by: value, change, name', 'value')
  .option('--no-chart', 'Hide sparkline chart')
  .action(async (opts) => {
    const portfolio = new Portfolio();
    const holdings = portfolio.getHoldings();
    
    if (holdings.length === 0) {
      console.log('Portfolio is empty. Add holdings with: crypto-portfolio add <coin> <amount>');
      return;
    }

    const fetcher = new PriceFetcher();
    const coinIds = holdings.map(h => h.coin);
    
    console.log('\n  Fetching live prices...');
    const prices = await fetcher.getPrices(coinIds);
    
    if (!prices) {
      console.log('  Error fetching prices. Check your internet connection.');
      return;
    }

    const display = new Display();
    display.renderPortfolio(holdings, prices, opts);
  });

program
  .command('price')
  .description('Check current price of a coin')
  .argument('<coin>', 'Coin ID (e.g., bitcoin, ethereum)')
  .action(async (coin) => {
    const fetcher = new PriceFetcher();
    const prices = await fetcher.getPrices([coin.toLowerCase()]);
    
    if (!prices || !prices[coin.toLowerCase()]) {
      console.log(`Could not find price for "${coin}"`);
      return;
    }

    const p = prices[coin.toLowerCase()];
    const display = new Display();
    display.renderPrice(coin, p);
  });

program
  .command('top')
  .description('Show top 20 cryptocurrencies by market cap')
  .option('-n, --limit <n>', 'Number of coins to show', '20')
  .action(async (opts) => {
    const fetcher = new PriceFetcher();
    console.log('\n  Fetching market data...');
    const top = await fetcher.getTop(parseInt(opts.limit));
    
    if (!top) {
      console.log('  Error fetching market data.');
      return;
    }

    const display = new Display();
    display.renderTop(top);
  });

program
  .command('clear')
  .description('Clear entire portfolio')
  .action(() => {
    const portfolio = new Portfolio();
    portfolio.clear();
    portfolio.save();
    console.log('Portfolio cleared');
  });

program.parse();
