const BASE_URL = 'https://api.coingecko.com/api/v3';

export class PriceFetcher {
  async getPrices(coinIds) {
    try {
      const ids = coinIds.join(',');
      const url = `${BASE_URL}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`;
      
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' }
      });
      
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  async getTop(limit = 20) {
    try {
      const url = `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`;
      
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' }
      });
      
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  async getMarketChart(coinId, days = 7) {
    try {
      const url = `${BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`;
      
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' }
      });
      
      if (!res.ok) return null;
      const data = await res.json();
      return data.prices.map(p => p[1]);
    } catch {
      return null;
    }
  }
}
