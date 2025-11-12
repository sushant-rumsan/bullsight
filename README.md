# BullishSight

**Spot Bullish Divergence Smarter**

BullishSight is a lightweight tool that helps crypto traders automatically detect bullish divergences using linear regression on price and RSI data. It identifies statistically significant divergences over a configurable window of candles and works best when paired with other trading tools for improved decision-making.

## Features

- Detects bullish divergences automatically using linear regression slopes
- Works on closing prices only, ignoring wicks
- Lightweight and easy to integrate
- Free and continuously maintained
- Real-time market data from KuCoin

## Installation

### Requirements

- Node.js v18+
- npm

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/BullishSight.git

# 2. Navigate to the project directory
cd BullishSight

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

After running `npm run dev`, open [http://localhost:3000](http://localhost:3000) in your browser to start analyzing price data and detecting bullish divergences.

## Usage

The application provides a web interface where you can:

1. Select different time periods (5m, 15m, 1h, 4h, 1d, 1w)
2. View real-time candlestick charts with RSI indicators
3. Automatically detect bullish divergences across multiple trading pairs
4. See divergence strength and slope calculations

The tool uses linear regression to calculate slopes for price and RSI over a window of candles, identifying when price is making lower lows while RSI is making higher lows—a classic bullish divergence pattern.

## How It Works

BullishSight uses linear regression to analyze price and RSI trends over a configurable window (default: 50 candles) to detect bullish divergence. The algorithm:

1. Calculates RSI values from closing prices
2. Computes linear regression slopes for both price and RSI
3. Identifies when price slope is negative (downward) while RSI slope is positive (upward)
4. Filters results based on statistical significance thresholds

This approach reduces noise from trivial price swings and focuses on statistically significant divergences.

## About

BullishSight is designed to be paired with other trading tools and indicators for more robust decision-making. It's not financial advice—always conduct your own research and consult with qualified financial advisors before making investment decisions.

For support, questions, or feedback, reach out on Telegram: [@sushant_tripathee](https://t.me/sushant_tripathee)

## Donations

BullishSight is provided completely free. Donations help continue development, keep the tool free for everyone, and add new features and enhancements.

Even a small contribution makes a difference and is greatly appreciated. Thank you for supporting the development of BullishSight.

Visit the [Donate page](/donate) to see available donation options.

## License

This project is open source and available under the MIT License.

## Disclaimer

This tool is for informational purposes only and should not be considered as financial advice. Market data is provided by KuCoin. Always conduct your own research and consult with a qualified financial advisor before making any investment decisions.
