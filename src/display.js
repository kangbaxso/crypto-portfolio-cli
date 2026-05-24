import chalk from 'chalk';
import Table from 'cli-table3';

export class Display {
  sparkline(values) {
    if (!values || values.length < 2) return '';
    const blocks = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    
    return values.map(v => {
      const idx = Math.floor(((v - min) / range) * (blocks.length - 1));
      return blocks[idx];
    }).join('');
  }

  formatUSD(n) {
    if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `$${(n / 1e3).toFixed(2)}K`;
    return `$${n.toFixed(2)}`;
  }

  formatChange(pct) {
    if (pct === null || pct === undefined) return chalk.gray('N/A');
    const val = pct.toFixed(2);
    if (pct > 0) return chalk.green(`+${val}%`);
    if (pct < 0) return chalk.red(`${val}%`);
    return chalk.gray(`${val}%`);
  }

  renderPortfolio(holdings, prices, opts) {
    let totalValue = 0;
    let totalCost = 0;
    const rows = [];

    for (const h of holdings) {
      const p = prices[h.coin];
      if (!p) continue;

      const price = p.usd || 0;
      const change24h = p.usd_24h_change || 0;
      const value = price * h.amount;
      const cost = h.cost * h.amount;
      const pnl = cost > 0 ? value - cost : 0;
      const pnlPct = cost > 0 ? ((value - cost) / cost) * 100 : 0;

      totalValue += value;
      totalCost += cost;

      rows.push({
        coin: h.coin.toUpperCase(),
        amount: h.amount,
        price,
        value,
        change24h,
        pnl,
        pnlPct,
        cost
      });
    }

    // Sort
    if (opts.sort === 'value') rows.sort((a, b) => b.value - a.value);
    else if (opts.sort === 'change') rows.sort((a, b) => b.change24h - a.change24h);
    else rows.sort((a, b) => a.coin.localeCompare(b.coin));

    // Header
    console.log('');
    console.log(chalk.bold.cyan('  ╔══════════════════════════════════════════════════════════╗'));
    console.log(chalk.bold.cyan('  ║') + chalk.bold.white('           CRYPTO PORTFOLIO TRACKER                      ') + chalk.bold.cyan('║'));
    console.log(chalk.bold.cyan('  ╚══════════════════════════════════════════════════════════╝'));

    // Table
    const table = new Table({
      head: [
        chalk.bold.white('COIN'),
        chalk.bold.white('AMOUNT'),
        chalk.bold.white('PRICE'),
        chalk.bold.white('VALUE'),
        chalk.bold.white('24H'),
        chalk.bold.white('P/L'),
      ],
      style: { head: [], border: ['cyan'] },
      colWidths: [12, 14, 14, 16, 12, 16]
    });

    for (const r of rows) {
      table.push([
        chalk.bold.yellow(r.coin),
        r.amount.toLocaleString(),
        this.formatUSD(r.price),
        chalk.bold(this.formatUSD(r.value)),
        this.formatChange(r.change24h),
        r.cost > 0 ? (
          r.pnl >= 0 
            ? chalk.green(`+${this.formatUSD(Math.abs(r.pnl))}`) 
            : chalk.red(`-${this.formatUSD(Math.abs(r.pnl))}`)
        ) : chalk.gray('N/A')
      ]);
    }

    console.log(table.toString());

    // Summary
    const totalPnl = totalCost > 0 ? totalValue - totalCost : 0;
    console.log('');
    console.log(chalk.bold('  Total Value:  ') + chalk.bold.white(this.formatUSD(totalValue)));
    if (totalCost > 0) {
      const pnlColor = totalPnl >= 0 ? chalk.green : chalk.red;
      console.log(chalk.bold('  Total Cost:   ') + this.formatUSD(totalCost));
      console.log(chalk.bold('  Total P/L:    ') + pnlColor(`${totalPnl >= 0 ? '+' : ''}${this.formatUSD(Math.abs(totalPnl))} (${((totalPnl/totalCost)*100).toFixed(2)}%)`));
    }
    console.log(chalk.gray(`  Updated: ${new Date().toLocaleString()}`));
    console.log('');
  }

  renderPrice(coin, data) {
    console.log('');
    console.log(chalk.bold.cyan(`  ${coin.toUpperCase()} Price`));
    console.log(chalk.cyan('  ' + '─'.repeat(30)));
    console.log(`  Price:       ${chalk.bold.white(this.formatUSD(data.usd))}`);
    console.log(`  24h Change:  ${this.formatChange(data.usd_24h_change)}`);
    console.log(`  Market Cap:  ${this.formatUSD(data.usd_market_cap)}`);
    console.log(`  24h Volume:  ${this.formatUSD(data.usd_24h_vol)}`);
    console.log('');
  }

  renderTop(coins) {
    console.log('');
    console.log(chalk.bold.cyan('  TOP CRYPTOCURRENCIES BY MARKET CAP'));
    console.log('');

    const table = new Table({
      head: [
        chalk.bold.white('#'),
        chalk.bold.white('COIN'),
        chalk.bold.white('PRICE'),
        chalk.bold.white('24H'),
        chalk.bold.white('MARKET CAP'),
        chalk.bold.white('VOLUME'),
      ],
      style: { head: [], border: ['cyan'] },
      colWidths: [5, 14, 14, 12, 16, 16]
    });

    coins.forEach((c, i) => {
      table.push([
        chalk.gray(`${i + 1}`),
        chalk.bold.yellow(c.symbol.toUpperCase()),
        this.formatUSD(c.current_price),
        this.formatChange(c.price_change_percentage_24h),
        this.formatUSD(c.market_cap),
        this.formatUSD(c.total_volume),
      ]);
    });

    console.log(table.toString());
    console.log(chalk.gray(`  Data: CoinGecko | ${new Date().toLocaleString()}`));
    console.log('');
  }
}
