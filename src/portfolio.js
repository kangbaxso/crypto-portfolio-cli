import fs from 'fs';
import path from 'path';
import os from 'os';

const PORTFOLIO_FILE = path.join(os.homedir(), '.crypto-portfolio.json');

export class Portfolio {
  constructor() {
    this.holdings = [];
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(PORTFOLIO_FILE)) {
        const data = fs.readFileSync(PORTFOLIO_FILE, 'utf-8');
        this.holdings = JSON.parse(data);
      }
    } catch {
      this.holdings = [];
    }
  }

  save() {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(this.holdings, null, 2));
  }

  add(coin, amount, costPerUnit = 0) {
    const existing = this.holdings.find(h => h.coin === coin);
    if (existing) {
      const totalCost = (existing.cost * existing.amount) + (costPerUnit * amount);
      existing.amount += amount;
      existing.cost = existing.amount > 0 ? totalCost / existing.amount : 0;
    } else {
      this.holdings.push({ coin, amount, cost: costPerUnit, addedAt: new Date().toISOString() });
    }
  }

  remove(coin) {
    this.holdings = this.holdings.filter(h => h.coin !== coin);
  }

  getHoldings() {
    return this.holdings;
  }

  list() {
    if (this.holdings.length === 0) {
      console.log('Portfolio is empty.');
      return;
    }
    console.log('\n  Holdings:\n');
    this.holdings.forEach(h => {
      const costStr = h.cost > 0 ? ` (avg cost: $${h.cost.toFixed(2)})` : '';
      console.log(`    ${h.coin}: ${h.amount}${costStr}`);
    });
    console.log('');
  }

  clear() {
    this.holdings = [];
  }
}
