// Apex Flora Trading OS — 103 Unique Detailed English Lessons (with Diagrams, Real Examples, EN->VI Vocab & Quizzes)
window.LESSONS_EN = {
  "f-1-1": {
    "chartType": "workflow_process",
    "summaryEn": "Understand what professional trading actually is: a probability-driven performance business built on repeatable edge, strict risk control, and disciplined daily execution.",
    "concepts": [
      "Trading Is Risk Management First, Prediction Second: Amateur traders obsess over guessing the next candle; professional traders focus on controlling downside (-1R) while letting asymmetric winners (+2.5R to +4R) compound over large sample sizes.",
      "The 3 Pillars of Consistent Profitability: Every sustainable trader needs (1) a tested technical Edge (positive Expected Value), (2) mathematical Position Sizing so a losing streak never blows up the account, and (3) emotional discipline to execute the plan identically on winning and losing days.",
      "Crypto & XAUUSD Are 24/7 / High-Volatility Arenas: Because Crypto never closes and Gold reacts sharply to US macro data, overtrading is the #1 account killer. Having a fixed trading session and daily loss limit is non-negotiable.",
      "Treat Your Curriculum Like a Flight Simulator: Never risk large real capital on an untested idea. Study one concept deeply, log 30+ backtest samples to verify its statistics, and only then promote it to live execution."
    ],
    "example": "Suppose you start with a $100 learning account risking $2 per trade (1R = 2%). Instead of trying to flip $100 into $1,000 in one lucky 50x trade, you follow one tested setup for 30 trades: 14 wins at +2.5R (+35R) and 16 losses at -1R (-16R) = +19R (+$38, or +38% growth) with zero blown accounts.",
    "ruleEn": "Define your exact 1R dollar risk, daily max loss (2R), and active trading window before you ever place your first trade.",
    "mistake": "Treating crypto trading like a lottery ticket—skipping journaling and backtesting, using random position sizes, and switching strategies after every two losses.",
    "vocab": [
      [
        "Edge",
        "Lợi thế thống kê (kỳ vọng dương trong dài hạn)"
      ],
      [
        "Expected Value (EV)",
        "Giá trị kỳ vọng trung bình trên mỗi lệnh"
      ],
      [
        "Asymmetric Risk-Reward",
        "Tỷ lệ lời/lỗ bất đối xứng (mất ít, ăn nhiều)"
      ],
      [
        "Sample Size",
        "Kích thước mẫu thống kê (tối thiểu 30 lệnh)"
      ]
    ],
    "quiz": {
      "q": "What separates a consistently profitable trader from a gambler over 100 trades?",
      "opts": [
        "Predicting 95% of candles correctly without using a Stop Loss",
        "Executing a tested positive-EV edge with fixed 1R risk and disciplined journaling",
        "Increasing leverage after every losing trade to recover quickly"
      ],
      "ans": 1,
      "exp": "You do not need a 95% win rate. A repeatable positive-EV setup paired with fixed 1R risk control compounds reliably across large sample sizes."
    }
  },
  "f-1-2": {
    "chartType": "workflow_process",
    "summaryEn": "Compare Scalping, Intraday Trading, Swing Trading, and Position Investing—and learn why Intraday Trading on 15m/5m with 4H/1H bias is the optimal balance for Crypto & XAUUSD.",
    "concepts": [
      "Scalping (1m–5m, seconds to minutes): Offers the highest trade frequency, but suffers heavily from maker/taker fees, spread slippage, and mental fatigue. A single tilt episode can wipe out a week of small wins.",
      "Intraday / Day Trading (4H/1H Bias → 15m/5m Execution, hours): All positions are typically closed or managed within the same day—eliminating overnight gap/funding surprises while capturing clean 2R–4R session moves during London & New York liquidity.",
      "Swing Trading (Daily/4H Bias → 1H Execution, days to weeks): Lower screen time and cleaner structural levels, but requires patience to wait days for setups and wider Stop Losses that demand smaller position size and attention to cumulative Funding Rates.",
      "Match Style to Your Schedule & Personality: Never mix timeframes mid-trade. Entering on a 5m scalp trigger and refusing to cut a loss by calling it a \"long-term swing investment\" is a classic blow-up trap."
    ],
    "example": "On BTC Intraday, you map 4H/1H resistance at $50,400 during your morning prep. When New York opens (20:30 VN), price sweeps $50,400 on the 15m chart and breaks 5m structure downward. You short at $50,250, SL $50,500 (-1R), TP $49,500 (+3R), and finish your trading day in 3 hours with zero overnight stress.",
    "ruleEn": "Commit to ONE primary style (Intraday: 4H/1H context + 15m/5m execution) and never convert a losing intraday trade into an unplanned swing hold.",
    "mistake": "Jumping from 1m scalping to 1D swing charts in the same afternoon, which creates contradictory bias signals and impulsive overtrading.",
    "vocab": [
      [
        "Intraday Trading",
        "Giao dịch trong ngày (vào và quản lý lệnh trong phiên)"
      ],
      [
        "Slippage",
        "Độ trượt giá khi khớp lệnh nhanh hoặc thanh khoản mỏng"
      ],
      [
        "Higher Timeframe (HTF) Bias",
        "Xu hướng / bối cảnh trên khung thời gian lớn (4H/1H)"
      ],
      [
        "Lower Timeframe (LTF) Execution",
        "Khung thời gian nhỏ (15m/5m) để tối ưu điểm vào lệnh"
      ]
    ],
    "quiz": {
      "q": "What is the biggest danger when a trader mixes trading styles mid-trade?",
      "opts": [
        "Turning a losing short-term intraday trade into an unplanned \"long-term hold\" without a Stop Loss",
        "Paying slightly less in exchange funding fees",
        "Using higher timeframe levels to filter lower timeframe entries"
      ],
      "ans": 0,
      "exp": "Refusing to take a planned intraday Stop Loss and rationalizing it as a \"swing hold\" destroys risk management and can lead to catastrophic drawdown."
    }
  },
  "f-2-1": {
    "chartType": "spot_vs_perp",
    "summaryEn": "Master the structural mechanics separating Spot Markets (direct asset ownership) from Perpetual Futures (leveraged derivative contracts anchored by 8-hour Funding Rates and Mark Price).",
    "concepts": [
      "Spot Market = True Asset Ownership: When you buy 0.1 BTC on Spot, you physically own that Bitcoin. You cannot be liquidated even if BTC drops 50%, you pay zero Funding Fees, and you can withdraw it to a self-custody wallet—but you cannot easily short-sell without borrowing.",
      "Perpetual Futures (\"Perps\") = Non-Expiring Leveraged Contracts: Unlike traditional futures, Perps never expire. You post USDT (or USDC) as collateral (Margin) to trade both Long (profiting when price rises) and Short (profiting when price falls) with capital efficiency.",
      "The Funding Rate Mechanism (Every 8 Hours): Because Perps have no expiry date, exchanges keep Perp price glued to Spot price via Funding payments directly between traders. Positive Funding (+) means Longs pay Shorts; Negative Funding (-) means Shorts pay Longs.",
      "Last Price vs. Mark Price (Liquidation Shield): Exchanges trigger liquidations using the Mark Price (a smoothed median of major Spot exchanges + basis), NOT the local Last Price—protecting you from single-exchange flash wicks, though Stop Losses can be configured to trigger on either."
    ],
    "example": "Suppose BTC is at $50,000. On Spot, $100 buys 0.002 BTC—a 2% rally earns +$2.00. On Perps with $100 account, you risk $2 (1R) with a 0.5% Stop Loss at $49,750: your Position Size is $2 / 0.005 = $400 notional (4x effective leverage). A 1.5% move to $50,750 yields +$6.00 (+3R) minus ~0.04%–0.10% round-trip fees. If Funding is +0.01% every 8h, holding a $400 Long overnight costs only $0.04, whereas during extreme euphoria (+0.10% per 8h), holding costs $1.20/day and signals overcrowded Longs.",
    "ruleEn": "Use Spot for long-term wealth accumulation; use Perpetual Futures strictly for disciplined, stop-loss-protected Intraday trades—and always check Funding Rate before holding across the 8-hour timestamp (07:00 / 15:00 / 23:00 VN).",
    "mistake": "Treating Perpetual Futures like Spot by holding losing leveraged positions without a Stop Loss, bleeding Funding Fees, and getting liquidated on routine volatility.",
    "vocab": [
      [
        "Spot Market",
        "Thị trường giao ngay (mua sở hữu coin thật, không thanh lý)"
      ],
      [
        "Perpetual Futures (Perp)",
        "Hợp đồng tương lai vĩnh cửu (Long/Short, không ngày đáo hạn)"
      ],
      [
        "Funding Rate",
        "Phí cân bằng giá giữa phe Long và Short mỗi 8 giờ"
      ],
      [
        "Mark Price",
        "Giá tham chiếu tổng hợp từ các sàn Spot dùng để tính thanh lý"
      ]
    ],
    "quiz": {
      "q": "When Perpetual Futures trade significantly ABOVE the Spot price, what happens to the Funding Rate?",
      "opts": [
        "Funding turns positive and Long traders pay Short traders every funding interval",
        "Funding turns negative and Short traders pay Long traders",
        "The exchange automatically closes all Spot positions"
      ],
      "ans": 0,
      "exp": "Positive funding incentivizes traders to short the overpriced Perp and buy Spot, pulling the Perpetual contract price back in line with Spot."
    }
  },
  "f-2-2": {
    "chartType": "order_book_types",
    "summaryEn": "Learn how to evaluate Centralized Exchanges (CEX) vs. Decentralized Exchanges (DEX) based on order-book liquidity, fee tiers, security track record, and execution reliability.",
    "concepts": [
      "Liquidity & Order Book Depth Matter More Than Bonus Promos: High-liquidity venues (Binance, Bybit, OKX, Coinbase, Hyperliquid) have tight bid-ask spreads and deep resting orders, ensuring your Stop Loss fills close to your intended price during volatility.",
      "Fee Structure Directly Impacts Intraday EV: Standard Maker fees (~0.02%) are typically 2x–3x cheaper than Taker fees (~0.05%–0.06%). Over 100 intraday trades, carelessly using Market orders instead of Limit orders can silently eat 10R–20R of profit.",
      "Counterparty & Insolvency Risk (Lesson from FTX): Never store your entire net worth on a single exchange. Keep only your active trading margin on a CEX/DEX, and move long-term savings and withdrawn profits to self-custody.",
      "Proof of Reserves, Uptime & API Stability: Check whether an exchange freezes during big CPI/FOMC spikes or suffers abnormal scam-wicks compared to the Binance/Coinbase Spot composite."
    ],
    "example": "You take 50 intraday trades per month with $500 notional size per trade ($25,000 entry + $25,000 exit = $50,000 monthly volume). At 0.055% Taker fee, you pay $27.50/month in fees—almost 14R on a $2 risk unit! By entering with Limit (Maker 0.02%) and taking profit with Limit, your fees drop to $10.00/month, instantly saving +8.75R every single month.",
    "ruleEn": "Trade only on Tier-1 high-liquidity exchanges with tight spreads, enable 2FA hardware/app security, and keep no more than 20%–30% of your total crypto net worth on any single exchange.",
    "mistake": "Signing up on obscure low-liquidity exchanges for \"500 USDT signup bonuses\", only to suffer massive spread slippage, stop-hunting scam wicks, or withdrawal freezes.",
    "vocab": [
      [
        "Order Book Depth",
        "Độ dày sổ lệnh (khối lượng lệnh chờ mua/bán ở mỗi mức giá)"
      ],
      [
        "Bid-Ask Spread",
        "Chênh lệch giữa giá mua cao nhất (Bid) và giá bán thấp nhất (Ask)"
      ],
      [
        "Counterparty Risk",
        "Rủi ro sàn giao dịch phá sản hoặc khóa rút tiền"
      ],
      [
        "Maker vs. Taker Fee",
        "Phí đặt lệnh chờ (Maker - rẻ) so với lệnh khớp ngay (Taker - đắt)"
      ]
    ],
    "quiz": {
      "q": "Why does high Order Book Liquidity matter so much for an intraday Futures trader?",
      "opts": [
        "It guarantees every trade will hit Take Profit",
        "It keeps bid-ask spreads tight and reduces slippage on entries and Stop Losses during fast moves",
        "It eliminates Funding Rates completely"
      ],
      "ans": 1,
      "exp": "Deep liquidity means tighter spreads and minimal slippage so your actual realized R matches your planned Entry and Stop Loss."
    }
  },
  "f-2-3": {
    "chartType": "order_book_types",
    "summaryEn": "Master every essential order type—Market, Limit, Post-Only, Stop-Market, Stop-Limit, and Reduce-Only—so your execution matches your exact trading plan.",
    "concepts": [
      "Market Order (Taker — Instant Fill, Higher Fee): Executes immediately against the best available resting orders on the book. Use Market orders ONLY when speed is mandatory (emergency exit or confirmed momentum trigger) because you pay Taker fees + spread slippage.",
      "Limit Order & Post-Only (Maker — Exact Price, Lower Fee): Sits passively on the order book waiting for price to come to your level (e.g., an Order Block or VAL retest). Ticking \"Post-Only\" guarantees you only pay the cheaper Maker fee—if your price would fill immediately as a Taker, the exchange cancels it instead.",
      "Stop-Market vs. Stop-Limit (Crucial for Stop Losses!): Always use Stop-Market for your Stop Loss! A Stop-Limit order can get skipped completely during a fast liquidation candle, leaving you trapped in an unprotected losing trade.",
      "Reduce-Only & Take-Profit Orders: Always tick \"Reduce-Only\" on your TP and SL orders. This guarantees your exit order can ONLY shrink or close an open position—never accidentally open an opposite position if you manually closed the trade earlier."
    ],
    "example": "You plan a Long on ETH at $2,400 (Order Block retest) with SL at $2,380 and TP at $2,460 (+3R). You place a Limit Buy (Post-Only) at $2,400 (Maker fee 0.02%), attach a Stop-Market SL at $2,380 (Reduce-Only, Mark Price trigger), and place a Limit Sell TP at $2,460 (Reduce-Only, Maker fee 0.02%). Even if a sudden spike hits $2,375, your Stop-Market guarantees exit near $2,380.",
    "ruleEn": "Use Limit (Post-Only) for planned pullback entries and Take Profits; ALWAYS use Stop-Market + Reduce-Only for Stop Losses.",
    "mistake": "Using a Stop-Limit order for a Stop Loss during a high-volatility news dump—price gaps past your limit price and your Stop Loss never fills, causing a blown account.",
    "vocab": [
      [
        "Limit Order (Maker)",
        "Lệnh giới hạn chờ khớp đúng mức giá đặt trước (phí rẻ)"
      ],
      [
        "Market Order (Taker)",
        "Lệnh thị trường khớp ngay lập tức (phí cao, dễ trượt giá)"
      ],
      [
        "Stop-Market Order",
        "Lệnh dừng lỗ tự động bán/mua ngay khi chạm giá kích hoạt"
      ],
      [
        "Reduce-Only",
        "Chế độ chỉ giảm/đóng vị thế hiện có, cấm mở ngược vị thế mới"
      ]
    ],
    "quiz": {
      "q": "Which order type should you ALWAYS use for a protective Stop Loss in volatile Crypto markets?",
      "opts": [
        "Stop-Limit order with a very tight limit price",
        "Stop-Market order with Reduce-Only enabled",
        "Post-Only Limit order"
      ],
      "ans": 1,
      "exp": "A Stop-Market order with Reduce-Only guarantees execution even during rapid volatility spikes and prevents accidentally opening a reverse position."
    }
  },
  "f-2-4": {
    "chartType": "order_book_types",
    "summaryEn": "Follow a clean, error-proof exchange execution checklist—from margin mode and order size calculation to verifying TP/SL brackets—so fat-finger mistakes never happen.",
    "concepts": [
      "Pre-Order Safety Check (Before Clicking Buy/Sell): Always verify 4 settings in order: (1) Correct Ticker & Perpetual vs. Spot tab, (2) Isolated Margin mode, (3) Position Size denominated in USDT/Coins matching your exact 1R formula, and (4) Reduce-Only on all exit orders.",
      "Calculate Position Size by Dollar Risk, NOT by Random Slider %: Never drag the exchange slider to \"25% or 50% of wallet\". Instead compute Position Size = Risk$ / |Entry - SL| × Entry, then type the exact quantity.",
      "Verify Open Orders & Liquidation Price Immediately After Entry: Check the \"Positions\" tab right after getting filled to confirm both Stop Loss and Take Profit brackets appear, and confirm your Liquidation Price is at least 2x farther than your Stop Loss.",
      "Separate Analysis From Execution: Do all chart drawing and analysis on TradingView; use the exchange interface strictly as a clean order-entry terminal to prevent impulsive button clicking."
    ],
    "example": "You want to Long SOL at $140.00 with SL at $137.20 (a 2.0% stop distance) and fixed risk 1R = $2.00. Instead of guessing leverage, you compute Position Size = $2.00 / 0.02 = $100 notional (~0.714 SOL). You set Isolated 5x ($20 margin), enter 0.714 SOL at Limit $140.00, attach Stop-Market SL $137.20 and Limit TP $147.00 (+2.5R), and verify your liquidation sits way down near $113.",
    "ruleEn": "Never use the percentage wallet slider on an exchange—always enter exact calculated position size and verify SL + Liquidation Price on the Positions tab immediately.",
    "mistake": "Accidentally leaving the size box in \"BTC\" instead of \"USDT\" or clicking Buy/Long when intending to Sell/Short (\"fat-finger error\") without checking the confirmation popup.",
    "vocab": [
      [
        "Notional Value",
        "Tổng giá trị vị thế thực tế (Vốn ký quỹ × Đòn bẩy)"
      ],
      [
        "Bracket Order (TP/SL)",
        "Cặp lệnh Chốt lời & Cắt lỗ gắn sẵn theo vị thế"
      ],
      [
        "Fat-Finger Error",
        "Lỗi bấm nhầm khối lượng hoặc nhầm nút Long/Short"
      ],
      [
        "Order Confirmation",
        "Hộp thoại xác nhận kiểm tra lại thông số trước khi gửi lệnh"
      ]
    ],
    "quiz": {
      "q": "Why should you avoid using the exchange wallet percentage slider (e.g., \"50% of balance\") to size trades?",
      "opts": [
        "Because different trades have different Stop Loss distances, so a fixed % of wallet causes wildly inconsistent dollar risk per trade",
        "Because the slider disables Take Profit orders",
        "Because exchanges charge 10x higher fees when using sliders"
      ],
      "ans": 0,
      "exp": "A 0.5% stop and a 3% stop with the same wallet percentage result in a 6x difference in dollar risk. Always size from your fixed 1R risk and exact SL distance."
    }
  },
  "f-2-5": {
    "chartType": "position_sizing",
    "summaryEn": "Understand how Prop Firms / Funded Accounts actually work, who should (and should NOT) buy challenges, and how to scale safely using strict drawdown math.",
    "concepts": [
      "What a Funded Account Really Is: You pay an evaluation fee (e.g., $100–$500) to prove you can hit a profit target (usually 8%–10%) without breaching a Daily Drawdown limit (4%–5%) or Maximum Drawdown limit (8%–10%). Once passed, you keep 70%–90% of profits.",
      "Your Real Capital Is the Max Drawdown, NOT the Headline Account Size: A \"$100,000 funded account\" with a 10% max drawdown is mathematically identical to a $10,000 account! Risking 2% of $100k ($2,000) is actually risking 20% of your real drawdown buffer.",
      "Optimal Risk Per Trade on Funded Accounts = 0.25% to 0.5% of Headline Balance: Risking 0.5% on a 10% max-drawdown account gives you a 20-trade survival buffer, keeping you calm and compliant with strict 5% daily loss limits.",
      "Do NOT Buy Challenges Before Proving Edge on Backtest & Small Live Capital: Prop firms make most of their revenue from beginners failing challenges repeatedly. Prove 30–50 profitable trades on a $100 personal account first!"
    ],
    "example": "On a $10,000 funded evaluation (10% max drawdown = $1,000 real buffer, 5% daily limit = $500), risking 0.5% ($50 per trade) means 2 losses in a day = -$100 (far below the $500 daily breach), while 4 net wins at +2.5R earn +$500 (+5%) smoothly without panic.",
    "ruleEn": "Treat the Max Drawdown as your true 100% account size and risk only 0.25%–0.5% of headline balance per trade; never buy a challenge until your strategy is proven profitable over 30+ logged trades.",
    "mistake": "Risking 2%–3% per trade on a prop challenge to pass in 2 days—hitting the 5% daily drawdown rule on a normal 2-trade losing streak and losing the challenge fee.",
    "vocab": [
      [
        "Prop Firm / Funded Account",
        "Quỹ cấp vốn cho trader sau khi vượt qua bài thi đánh giá"
      ],
      [
        "Daily Drawdown Limit",
        "Giới hạn thua lỗ tối đa trong 1 ngày (thường 4%–5%)"
      ],
      [
        "Max Drawdown",
        "Giới hạn sụt giảm tài khoản tối đa trước khi mất quỹ (8%–10%)"
      ],
      [
        "Profit Split",
        "Tỷ lệ chia lợi nhuận giữa trader và quỹ (thường 80/20)"
      ]
    ],
    "quiz": {
      "q": "On a $50,000 funded account with a 10% Max Drawdown ($5,000), what is your true functional risk capital?",
      "opts": [
        "$50,000—so risking $2,500 per trade is safe",
        "$5,000—so risking 0.5% of headline ($250/trade) equals 5% of your real drawdown buffer",
        "$500,000 with leverage"
      ],
      "ans": 1,
      "exp": "Once you lose $5,000 the account is terminated, meaning $5,000 is your true capital. Keeping risk at 0.25%–0.5% of headline balance protects you from blowing the challenge."
    }
  },
  "f-2-6": {
    "chartType": "position_sizing",
    "summaryEn": "Expose the hidden fine-print rules inside Funded Account contracts—trailing equity drawdown, news trading bans, wide crypto spreads, and consistency rules—before risking a dollar.",
    "concepts": [
      "Trailing Drawdown (Floating Equity Trap): Many firms measure daily and max drawdown from your HIGHEST intraday floating equity (open profit), not closed balance. If a trade floats +$400 and pulls back to breakeven, you just lost $400 of your daily drawdown allowance!",
      "Wide Spreads, Commission Markups & Limited Crypto Leverage: Many CFD-based prop firms quote much wider spreads on BTC/ETH and XAUUSD than Binance/Bybit, turning tight 5m scalps into negative-EV trades immediately at entry.",
      "Consistency Rules & News Restrictions: Hidden clauses often forbid making >30% of your total profit in a single day, forbid holding trades within ±2–5 minutes of high-impact red news (CPI/NFP/FOMC), or deny payouts for \"gambling behavior\" (oversizing one lucky trade).",
      "Payout Reliability & Firm Risk: Stick only to long-standing, transparent firms—and withdraw profits early into your own personal trading account so you eventually trade your own capital with zero external rules."
    ],
    "example": "A trader buys a cheap $50k challenge without reading the FAQ. They catch a great +$2,200 XAUUSD breakout right during US NFP news. Even though they passed the target, the firm denies the payout for violating both the \"News Trading Window\" and the \"30% Consistency Rule\".",
    "ruleEn": "Read the full Rules/FAQ before paying any prop firm: check Balance vs. Equity drawdown, Crypto/XAUUSD spreads, News window bans, and Consistency rules.",
    "mistake": "Choosing a prop firm purely because it has the cheapest discount coupon, without checking trailing drawdown rules or real payout reviews.",
    "vocab": [
      [
        "Trailing Equity Drawdown",
        "Sụt giảm tính theo đỉnh lãi thả nổi cao nhất trong ngày"
      ],
      [
        "Consistency Rule",
        "Quy tắc cấm 1 lệnh/1 ngày chiếm quá % tổng lợi nhuận (VD: >30%)"
      ],
      [
        "News Trading Restriction",
        "Cấm vào hoặc đóng lệnh quanh khung giờ ra tin Đỏ (CPI/NFP)"
      ],
      [
        "Payout Denial",
        "Từ chối thanh toán lợi nhuận do vi phạm điều khoản ẩn"
      ]
    ],
    "quiz": {
      "q": "How can Trailing Equity Drawdown cause a breach even if your closed trade finishes at Breakeven?",
      "opts": [
        "It raises your drawdown floor to the highest floating profit, so giving back unrealized profit counts against your allowed drawdown",
        "It doubles your Stop Loss automatically",
        "It charges an extra 50% tax on breakeven trades"
      ],
      "ans": 0,
      "exp": "With trailing intraday equity drawdown, unrealized peak equity pulls the floor up—so letting a big winner round-trip back to breakeven can trigger a daily breach."
    }
  },
  "f-2-7": {
    "chartType": "self_custody_onchain",
    "summaryEn": "Learn compliant, practical alternatives if Centralized Futures exchanges are restricted in your jurisdiction—including Spot Swing Trading, On-Chain Perp DEXs, and Regulated Derivatives.",
    "concepts": [
      "Always Follow Local Laws & Avoid Sketchy VPN Bypassing on KYC CEXs: Using a VPN on a restricted centralized exchange risks sudden account freezing when KYC/withdrawal verification is triggered. Never trap your funds on an exchange that prohibits your region.",
      "Alternative 1 — Spot Markets on Liquid Pairs: You can still apply 100% of Market Structure, Wyckoff, and AMT Volume Profile to Spot BTC/ETH/SOL uptrends with zero liquidation risk and zero funding fees.",
      "Alternative 2 — On-Chain Perpetual DEXs (Hyperliquid, dYdX, GMX): Decentralized perpetual exchanges settle directly via smart contracts from your self-custody wallet, providing transparent on-chain order books without centralized custody risk (always check local compliance rules).",
      "Alternative 3 — Regulated Futures & Traditional Proxies (CME Micro BTC, Regulated XAUUSD Brokers, Spot ETFs): Micro Bitcoin Futures (MBT) and regulated Gold (XAUUSD) brokers offer transparent, legally protected margin trading in most regions."
    ],
    "example": "A trader living in a region where Binance Futures is unavailable switches to trading XAUUSD intraday on a regulated broker during London/NY sessions while running Spot BTC/SOL trend setups on a local compliant exchange—applying the exact same S1/S4/S5 playbook cleanly.",
    "ruleEn": "Never bypass KYC restrictions with a VPN on centralized exchanges where your funds can be frozen—use Spot, compliant brokers, or transparent self-custody solutions.",
    "mistake": "Depositing large funds into an unverified exchange via VPN, making great profits, and then getting permanently locked out during a random compliance check.",
    "vocab": [
      [
        "KYC (Know Your Customer)",
        "Quy trình xác minh danh tính bắt buộc trên sàn tập trung"
      ],
      [
        "Jurisdiction Restriction",
        "Hạn chế pháp lý theo quốc gia / khu vực"
      ],
      [
        "Perp DEX",
        "Sàn giao dịch hợp đồng tương lai phi tập trung trên chuỗi (on-chain)"
      ],
      [
        "Regulated Broker",
        "Sàn môi giới được cấp phép quản lý tài chính hợp pháp"
      ]
    ],
    "quiz": {
      "q": "Why is bypassing a Centralized Exchange geo-block with a VPN dangerous for your trading capital?",
      "opts": [
        "It makes candlestick charts load upside down",
        "The exchange can freeze withdrawals and demand KYC proof of residence at any time",
        "It disables Stop Loss orders permanently"
      ],
      "ans": 1,
      "exp": "Using a VPN to violate a CEX Terms of Service exposes your entire account balance to sudden withdrawal freezes when compliance checks trigger."
    }
  },
  "f-3-1": {
    "chartType": "workflow_process",
    "summaryEn": "Understand how professional traders structure TradingView for clean, distraction-free Top-Down Market Analysis—focusing on Price, Volume, and Key Levels over cluttered indicators.",
    "concepts": [
      "Price & Volume Come First—Keep Your Chart Clean: A chart covered in 12 glowing rainbow indicators hides market structure and induces analysis paralysis. Your default template needs only Candlesticks, Volume, Daily/Session VWAP, EMA 20/50, and Fixed Range Volume Profile.",
      "Top-Down Analysis Flow (HTF → LTF): Always start on Daily/4H to mark major liquidity highs/lows and trend direction, drop to 1H to map intraday Value Area & S/R zones, and only then drop to 15m/5m to wait for execution triggers.",
      "Watchlist Curation Beats Scanning 200 Coins: Maintain a tight watchlist of BTC, ETH, SOL, XAUUSD, DXY (US Dollar Index), and 2–3 high-relative-strength altcoins. Knowing how 4 markets breathe beats guessing on 40 random tickers.",
      "Use Alerts Instead of Staring at 1m Candles: Place TradingView price alerts at your pre-planned zones (VAH, VAL, PDH, PDL, Order Blocks) so you stay calm and only look closely when price actually reaches your level."
    ],
    "example": "During Morning Market Analysis, you open BTCUSDT.P on 4H, mark Yesterday High ($50,600) and Yesterday Low ($48,900), pull a Fixed Range Volume Profile across the 3-day range (VAH $50,400 / POC $49,700 / VAL $49,100), set 2 TradingView alerts at $50,350 and $49,150, and close the chart until an alert fires.",
    "ruleEn": "Perform Top-Down Analysis (4H → 1H → 15m/5m) on a clean chart and let TradingView alerts call you to the screen instead of staring at mid-range noise.",
    "mistake": "Living on the 1-minute chart all day with 8 conflicting indicators, getting chopped to pieces in the middle of a range.",
    "vocab": [
      [
        "Top-Down Analysis",
        "Phân tích từ khung lớn xuống khung nhỏ (4H → 1H → 15m/5m)"
      ],
      [
        "Analysis Paralysis",
        "Tê liệt phân tích do quá nhiều chỉ báo mâu thuẫn nhau"
      ],
      [
        "Price Alert",
        "Cảnh báo giá tự động khi giá chạm vùng đã lên kế hoạch"
      ],
      [
        "DXY (US Dollar Index)",
        "Chỉ số sức mạnh đồng USD (thường đi ngược XAUUSD & Crypto)"
      ]
    ],
    "quiz": {
      "q": "What is the proper sequence of Top-Down Analysis on TradingView?",
      "opts": [
        "Start on 1m to find an entry, then check 4H after entering",
        "Map bias and key levels on 4H/1H first, then drop to 15m/5m only when price reaches your zone",
        "Add 10 oscillators to the 5m chart and buy whenever 6 turn green"
      ],
      "ans": 1,
      "exp": "Higher timeframes define institutional structure and liquidity targets; lower timeframes refine entry timing and Stop Loss precision once price arrives at a key zone."
    }
  },
  "f-3-2": {
    "chartType": "workflow_process",
    "summaryEn": "Master the essential TradingView power tools—Long/Short Position R:R Tool, Fixed Range Volume Profile, Bar Replay for Backtesting, Multi-Timeframe Layouts, and Keyboard Shortcuts.",
    "concepts": [
      "Long/Short Position Tool (Your Best R:R & Risk Friend): Draw this BEFORE placing any trade. Double-click it to set your Account Size ($100) and Risk (2% = $2)—TradingView automatically calculates exact Risk:Reward ratio and exact Position Quantity!",
      "Bar Replay Mode (Free High-Speed Backtesting): Use TradingView Bar Replay to jump back 2–6 months, hide future candles, and step bar-by-bar through 30+ historical setups—logging every Entry, SL, and Exit directly into your Sổ Backtest.",
      "Fixed Range Volume Profile (FRVP): Anchoring FRVP from the start of a consolidation range to the current bar instantly reveals VAH, POC, and VAL for AMT Range (S4) setups.",
      "Speed Shortcuts & Clean Object Tree: Learn Alt+H (Horizontal Line), Alt+F (Fib Retracement), Alt+T (Trendline), and organize drawings into folders (HTF Levels vs. LTF Setups) so your 15m chart stays crisp."
    ],
    "example": "You open BTC 15m, hit Bar Replay on October 1st, step candle-by-candle until price deviates above VAH at $64,200 and closes back inside at $64,050. You drop the Short Position Tool (Entry $64,050, SL $64,350, TP $63,300 = 2.5R), step forward to see if TP or SL hits, and log the exact prices into your Sổ Backtest.",
    "ruleEn": "Always draw the TradingView Long/Short Position Tool BEFORE entering any live or backtest trade to confirm R:R >= 2.0R and exact position quantity.",
    "mistake": "Eyeballing Stop Losses and Take Profits mentally without drawing the Position Tool, accidentally taking 0.8R trades that require an impossible win rate.",
    "vocab": [
      [
        "Long/Short Position Tool",
        "Công cụ đo tỷ lệ R:R và tính khối lượng lệnh trên TradingView"
      ],
      [
        "Bar Replay",
        "Chế độ tua lại nến quá khứ để tập luyện Backtest như thật"
      ],
      [
        "Fixed Range Volume Profile (FRVP)",
        "Công cụ kéo hồ sơ khối lượng theo vùng giá tự chọn"
      ],
      [
        "Risk-to-Reward Ratio (R:R)",
        "Tỷ lệ phần thưởng kỳ vọng so với rủi ro cắt lỗ"
      ]
    ],
    "quiz": {
      "q": "Which TradingView feature lets you practice 30+ setups in one weekend without risking real money?",
      "opts": [
        "Changing candlestick colors to neon blue",
        "Bar Replay mode combined with the Long/Short Position Tool and a Backtest Ledger",
        "Following random public chat ideas in the sidebar"
      ],
      "ans": 1,
      "exp": "Bar Replay simulates live candle-by-candle decision making so you can test and validate your strategy edge over 30+ samples rapidly."
    }
  },
  "f-3-3": {
    "chartType": "workflow_process",
    "summaryEn": "Break the beginner urgency trap: learn why slowing down, waiting for A+ setups, and doing nothing 90% of the time is how elite traders outperform hyperactive button-clickers.",
    "concepts": [
      "Activity Does NOT Equal Income in Trading: In a normal job, working more hours pays more. In trading, forcing trades during choppy midday sessions actually loses money via fees, stop-hunts, and emotional exhaustion.",
      "The Sniper vs. Machine-Gunner Mindset: A machine-gunner shoots at every 5m candle and runs out of ammo (capital + mental energy). A sniper waits patiently for 1–2 A+ setups per day where HTF bias, Liquidity Sweep, and R:R >= 2.5R all align.",
      "FOMO & Recency Bias Destroy Discipline: Seeing a huge green candle you missed triggers a chemical urge to chase. Remind yourself: \"There is ALWAYS another setup tomorrow—missed money is infinitely better than lost money.\"",
      "Mandatory Pause Protocol: Before clicking Buy/Sell, take 3 deep breaths and ask: \"Is this in my Playbook? Is my SL clearly defined? Is R:R >= 2R? Am I emotionally calm (POWER >= 7)?\" If any answer is No, walk away."
    ],
    "example": "During Asian session lunch (11:30 VN), BTC moves in a tight $180 chop box. Instead of forcing 4 low-quality 5m scalps (-4R in chop + fees), you recognize there is no setup, close the chart, study 1 TA lesson (+50 💧), and wait for the clean New York session Sweep setup at 20:45 VN that pays +3R.",
    "ruleEn": "Maximum 2–3 high-conviction trades per day; when price is stuck in mid-range chop, doing NOTHING is a winning professional position.",
    "mistake": "Trading out of boredom or rushing to \"make back\" a morning loss within 10 minutes, turning a harmless -1R day into a -5R tilt disaster.",
    "vocab": [
      [
        "Overtrading",
        "Giao dịch quá mức (vào lệnh liên tục vì chán hoặc muốn gỡ)"
      ],
      [
        "FOMO (Fear of Missing Out)",
        "Tâm lý sợ bỏ lỡ cơ hội dẫn đến mua đuổi đỉnh / bán đuổi đáy"
      ],
      [
        "Chop / Mid-Range Noise",
        "Vùng giá nhiễu đi ngang hẹp không rõ xu hướng, dễ quét 2 đầu"
      ],
      [
        "A+ Setup",
        "Kèo chất lượng cao nhất hội tụ đủ mọi quy tắc trong Playbook"
      ]
    ],
    "quiz": {
      "q": "What is the most profitable action when your market is stuck in narrow, low-volume midday chop?",
      "opts": [
        "Drop to the 1-minute chart and scalp both directions with 20x leverage",
        "Sit on your hands, protect your capital and mental energy, and wait for a planned zone",
        "Double your risk size so small moves pay more"
      ],
      "ans": 1,
      "exp": "Sitting in cash during chop preserves both capital and emotional discipline for high-EV setups during high-liquidity sessions."
    }
  },
  "f-3-4": {
    "chartType": "leverage_margin",
    "summaryEn": "Demystify Leverage completely: understand the crucial difference between Account Leverage (the slider) and Effective Risk (determined strictly by Position Size and Stop Loss distance).",
    "concepts": [
      "Leverage Does NOT Determine Your Risk—Position Size & Stop Loss Do!: Whether you use 5x or 20x on the exchange slider, if your Position Size is $400 and your Stop Loss is 0.5% away, your loss when stopped out is IDENTICAL ($2.00 = 1R). Leverage only determines how much collateral (Initial Margin) the exchange locks up!",
      "Notional Position Size vs. Initial Margin: Formula: Initial Margin = Position Size / Leverage. A $400 position at 5x locks $80 margin (Liquidation ~20% away). The SAME $400 position at 20x locks only $20 margin—but moves your Liquidation Price dangerously close (~4.5% away)!",
      "Why High Leverage Still Kills Beginners: Beginners crank leverage to 50x–100x AND put their whole account as margin, turning a routine 1% crypto wick into instant 100% liquidation.",
      "The Golden Leverage Rule: First calculate your exact Position Size from your fixed 1R risk and SL distance. Then pick the LOWEST leverage (usually 3x–10x) that keeps your Liquidation Price at least 2x–3x farther away than your Stop Loss."
    ],
    "example": "Account = $100, fixed 1R = $2. BTC Entry = $50,000, SL = $49,500 (1.0% distance). Correct Position Size = $2 / 0.01 = $200 notional. At 5x Isolated, Initial Margin = $40 and Liquidation is around $40,250 (~19.5% away)—super safe! Even if volatility gaps slightly past $49,500, you lose ~$2 and never even approach liquidation.",
    "ruleEn": "Calculate Position Size from fixed 1R risk FIRST, then choose low leverage (3x–10x) so Liquidation Price sits at least 2x–3x beyond your Stop Loss.",
    "mistake": "Using 50x–100x leverage thinking \"higher leverage = higher profit\", placing Liquidation tighter than normal market noise and getting wiped out before the move even starts.",
    "vocab": [
      [
        "Leverage",
        "Đòn bẩy tài chính (tỷ lệ nhân sức mua từ vốn ký quỹ)"
      ],
      [
        "Initial Margin",
        "Số tiền ký quỹ ban đầu bị khóa để mở vị thế"
      ],
      [
        "Liquidation Price",
        "Mức giá khiến sàn cưỡng chế đóng lệnh và mất sạch ký quỹ"
      ],
      [
        "Effective Leverage",
        "Đòn bẩy thực tế = Tổng giá trị vị thế / Tổng số dư tài khoản"
      ]
    ],
    "quiz": {
      "q": "If Trader A and Trader B both open a $400 BTC Long with a 0.5% Stop Loss, Trader A uses 5x and Trader B uses 20x. Who loses more if the Stop Loss fills cleanly?",
      "opts": [
        "Trader B loses 4 times more money",
        "Both lose the exact same $2.00 (1R), though Trader B has a much closer Liquidation Price",
        "Trader A loses more because 5x locks more margin"
      ],
      "ans": 1,
      "exp": "PnL depends strictly on Position Size ($400) × Price Move (0.5%) = $2.00. Higher leverage only reduces locked Initial Margin and brings Liquidation closer."
    }
  },
  "f-3-5": {
    "chartType": "leverage_margin",
    "summaryEn": "Understand Initial Margin, Maintenance Margin, Liquidation Engine mechanics, and why Liquidation Fees make getting liquidated vastly worse than taking a Stop Loss.",
    "concepts": [
      "Initial Margin vs. Maintenance Margin: Initial Margin is the deposit required to OPEN a position (e.g., 10% at 10x). Maintenance Margin (typically 0.4%–1.0% for BTC/ETH) is the bare minimum equity required to KEEP the position alive.",
      "Why You Get Liquidated BEFORE Losing 100% of Margin: At 10x leverage (10% margin), you do NOT get liquidated at -10%. Because of Maintenance Margin (~0.5%) + Liquidation clearance fees (~0.5%), liquidation triggers around -9.0%!",
      "Liquidation Penalties Are Brutal: When the exchange liquidation engine forcibly takes over your position, it charges an extra Liquidation Fee (often 0.5%–1.5% of total notional value) into the Insurance Fund—stealing money you could have saved with a clean Stop Loss.",
      "Auto-Deleveraging (ADL) & Margin Ratio: Keep your Margin Ratio far below 50%. Never add extra margin (\"feeding a loser\") just to push your Liquidation Price down—if your setup is invalidated, accept -1R and exit cleanly."
    ],
    "example": "You open a $1,000 Long at 20x ($50 Initial Margin, 0.5% Maintenance Margin = $5). Instead of putting a Stop Loss at -1% (-$10), you let it drop -4.5% (-$45). Your remaining equity hits the $5 Maintenance Margin threshold, the engine liquidates you, and you lose the entire $50—5 times worse than your planned -$10 stop!",
    "ruleEn": "Always set a Stop-Market SL well ahead of your Liquidation Price—never rely on Liquidation as your exit and NEVER add margin to save a losing trade.",
    "mistake": "Thinking \"at 10x I have a full 10% buffer\" and watching a losing trade get forcibly liquidated at -9% with extra liquidation penalties.",
    "vocab": [
      [
        "Maintenance Margin",
        "Mức ký quỹ duy trì tối thiểu để vị thế không bị thanh lý"
      ],
      [
        "Margin Ratio",
        "Tỷ lệ rủi ro ký quỹ (chạm 100% là bị thanh lý ngay lập tức)"
      ],
      [
        "Liquidation Fee",
        "Phí phạt nặng sàn thu thêm khi phải cưỡng chế thanh lý lệnh"
      ],
      [
        "Insurance Fund",
        "Quỹ bảo hiểm của sàn dùng để bù âm khi thanh lý trượt giá"
      ]
    ],
    "quiz": {
      "q": "Why does a 10x leveraged position get liquidated around a ~9% adverse move instead of exactly 10%?",
      "opts": [
        "Because exchanges subtract Maintenance Margin and Liquidation fees before your equity hits zero",
        "Because Bitcoin only moves in multiples of 9%",
        "Because Funding Rates are charged every 10 minutes"
      ],
      "ans": 0,
      "exp": "Exchanges trigger liquidation once remaining margin falls to the Maintenance Margin threshold + clearance fees so the account does not go negative."
    }
  },
  "f-3-6": {
    "chartType": "leverage_margin",
    "summaryEn": "Compare Cross Margin vs. Isolated Margin in real-world scenarios and learn why Isolated Margin is mandatory for intraday traders protecting their account from black-swan shocks.",
    "concepts": [
      "Isolated Margin (Contained Fire-Wall): Only the exact margin allocated to THAT specific trade is at risk. Even in a freak exchange outage, flash crash, or missed stop-loss, your loss is strictly capped at that position’s isolated margin—your remaining wallet balance stays 100% untouched.",
      "Cross Margin (Shared Wallet Pool): Your ENTIRE Futures wallet balance backs every open position automatically. While Cross Margin pushes your Liquidation Price farther away, a single un-stopped black-swan wick or forgotten position can drain 100% of your entire trading account in seconds.",
      "When Professionals Use Cross vs. Isolated: Multi-leg hedgers (Long BTC / Short ETH pair trades) sometimes use Cross Margin so winning legs offset losing legs. For directional Intraday Crypto & XAUUSD traders, Isolated Margin is vastly safer.",
      "Stop Loss + Isolated Margin = Double Armor: Isolated Margin is your emergency airbag, NOT a replacement for your Stop Loss. You still exit cleanly at -1R via Stop-Market, with Isolated Margin guaranteeing no flash-crash catastrophe can ever wipe your wallet."
    ],
    "example": "Suppose you have $500 in Futures. You open an altcoin Long with $50 Isolated Margin and a Stop Loss (-$10). Suddenly the altcoin suffers a protocol hack and drops -60% in 2 seconds, gapping past stops. On Isolated Margin, your max possible loss is $50 ($450 survives!). On Cross Margin, that single gap could liquidate your entire $500 account.",
    "ruleEn": "Default EVERY single directional trade to ISOLATED Margin + Stop-Market SL so no single flash crash or hack can ever blow up your whole wallet.",
    "mistake": "Leaving the exchange on its default \"Cross Margin\" setting when trading volatile altcoins—allowing one sudden wick or forgotten limit fill to wipe out the entire account.",
    "vocab": [
      [
        "Isolated Margin",
        "Ký quỹ cô lập (rủi ro chỉ giới hạn trong số vốn riêng của lệnh đó)"
      ],
      [
        "Cross Margin",
        "Ký quỹ chéo (dùng toàn bộ số dư ví Futures để gồng chung mọi lệnh)"
      ],
      [
        "Black-Swan Event",
        "Sự kiện thiên nga đen bất ngờ (hack, sập sàn, tin sốc cực mạnh)"
      ],
      [
        "Flash Crash",
        "Cú sập giá chớp nhoáng trong vài giây rồi rút chân"
      ]
    ],
    "quiz": {
      "q": "What is the primary safety advantage of Isolated Margin over Cross Margin for an intraday trader?",
      "opts": [
        "It eliminates exchange trading fees",
        "It caps worst-case catastrophic loss to that trade’s allocated margin, shielding the rest of your wallet",
        "It automatically doubles your Take Profit"
      ],
      "ans": 1,
      "exp": "Isolated Margin acts as a firewall—even in an extreme flash crash or exchange glitch, the rest of your Futures account balance remains protected."
    }
  },
  "f-4-1": {
    "chartType": "self_custody_onchain",
    "summaryEn": "Learn how Self-Custody Wallets work (Public Key, Private Key, Seed Phrase), Hot vs. Cold Wallets, and essential security hygiene to protect your crypto profits permanently.",
    "concepts": [
      "\"Not Your Keys, Not Your Coins\": On a Centralized Exchange, you only hold an IOU; the exchange controls the private keys. With a Self-Custody Wallet (MetaMask, Rabby, Phantom, Ledger, Trezor), YOU hold the cryptographic Private Key on the blockchain.",
      "Seed Phrase (12–24 Words) = Master Key to Everything: Anyone who sees your Seed Phrase can steal every coin across every chain instantly. NEVER screenshot it, NEVER store it in Google Drive/Notes/Telegram, and NEVER type it into any website—write it physically on paper or stamped steel offline.",
      "Hot Wallets vs. Cold Hardware Wallets: Use a Hot Wallet (Rabby/Phantom on browser) ONLY with small operational capital for DeFi/DEX trading. Store long-term savings and withdrawn trading profits on a Cold Hardware Wallet (Ledger/Trezor) where private keys never touch the internet.",
      "Smart Contract Approval Hygiene: Every time you interact with a DEX/dApp, you sign token approvals. Use Rabby Wallet’s transaction simulator to preview exact balance changes before signing, and periodically revoke old unlimited approvals via Revoke.cash."
    ],
    "example": "After growing your trading account from $500 to $1,500, you withdraw $700 in USDC/BTC to your Cold Hardware Wallet for permanent wealth preservation, keeping $300 in a dedicated Rabby trading wallet for Hyperliquid and $500 on your CEX.",
    "ruleEn": "Separate your wallets into 3 buckets: Cold Vault (long-term profits, never connects to dApps), Active Trading Wallet (DEX/CEX margin), and Burner Wallet (testing new apps).",
    "mistake": "Taking a phone screenshot of your 12-word Seed Phrase or blindly clicking \"Sign\" on a phishing airdrop link, losing 100% of your wallet irreversibly.",
    "vocab": [
      [
        "Self-Custody",
        "Tự lưu ký tài sản (bạn giữ chìa khóa ví trực tiếp trên blockchain)"
      ],
      [
        "Seed Phrase / Recovery Phrase",
        "Cụm 12–24 từ khôi phục ví gốc (tuyệt đối giữ ngoại tuyến)"
      ],
      [
        "Cold Hardware Wallet",
        "Ví lạnh phần cứng (Ledger/Trezor) ký giao dịch ngoại tuyến an toàn"
      ],
      [
        "Phishing / Wallet Drainer",
        "Trang web giả mạo dụ bạn ký giao dịch rút sạch tiền trong ví"
      ]
    ],
    "quiz": {
      "q": "Where is the ONLY safe place to back up your 12- or 24-word wallet Seed Phrase?",
      "opts": [
        "In a screenshot backed up to iCloud or Google Photos",
        "Written offline on physical paper or metal stored in a secure private location",
        "Sent to your own Telegram Saved Messages"
      ],
      "ans": 1,
      "exp": "Cloud backups, screenshots, and messaging apps can be hacked or synced remotely. Seed phrases must stay 100% offline."
    }
  },
  "f-4-2": {
    "chartType": "self_custody_onchain",
    "summaryEn": "Set up and trade on Hyperliquid—the leading high-speed on-chain Perpetual DEX—safely from your self-custody wallet with zero gas trading, transparent order books, and CEX-grade speed.",
    "concepts": [
      "Why Traders Use Hyperliquid: Unlike slow AMM-based DEXs, Hyperliquid runs a purpose-built Layer-1 blockchain with a fully on-chain Central Limit Order Book (CLOB)—giving sub-second execution, zero gas fees for placing/canceling orders, deep liquidity, and self-custody transparency.",
      "Step-by-Step Onboarding Flow: (1) Install Rabby or MetaMask wallet, (2) Fund it with USDC + a few dollars of ETH on the Arbitrum network, (3) Connect ONLY to the verified URL (`app.hyperliquid.xyz`—bookmark it!), (4) Deposit USDC via the official Arbitrum bridge, and (5) Enable Trading (1-click session API wallet signature).",
      "On-Chain Transparency Edge: Because every Hyperliquid order, liquidation, and vault flow is public on-chain, traders can observe real-time whale positioning, liquidation clusters, and HLP vault performance cleanly.",
      "Same Strict Risk Rules Apply On-Chain: Fast 1-click on-chain execution can feel addictive. Always switch each pair to Isolated Margin, size strictly by 1R, and attach Stop-Market + Reduce-Only brackets just like on a CEX."
    ],
    "example": "You transfer $200 USDC + $3 ETH (for bridge gas) on Arbitrum to your dedicated Rabby trading wallet, deposit $200 USDC to `app.hyperliquid.xyz`, set BTC-PERP to Isolated 5x, and place a Post-Only Limit Long at $49,200 (earning Maker fee rebates/low fees!) with a Stop-Market SL at $48,800 (-$2 risk = 1R).",
    "ruleEn": "Always access Hyperliquid exclusively via your saved bookmark (`app.hyperliquid.xyz`), fund via Arbitrum USDC from a dedicated trading wallet, and verify Isolated Margin + SL on every order.",
    "mistake": "Clicking a paid Google Ad phishing clone of Hyperliquid, or forgetting to leave $2–$3 of Arbitrum ETH for deposit/withdrawal bridge gas.",
    "vocab": [
      [
        "CLOB (Central Limit Order Book)",
        "Sổ lệnh giới hạn trung tâm (khớp lệnh mượt như sàn CEX)"
      ],
      [
        "Arbitrum Bridge",
        "Cầu chuyển USDC từ mạng Arbitrum vào Hyperliquid"
      ],
      [
        "Zero-Gas Order Placement",
        "Đặt và hủy lệnh trên sổ lệnh không tốn phí gas mạng lưới"
      ],
      [
        "HLP Vault",
        "Quỹ tạo lập thị trường & thanh lý cộng đồng trên Hyperliquid"
      ]
    ],
    "quiz": {
      "q": "What two assets do you need in your Arbitrum wallet to deposit funds onto Hyperliquid?",
      "opts": [
        "Bitcoin on the Bitcoin mainnet and BNB",
        "USDC (trading collateral) plus a tiny amount of Arbitrum ETH (for bridge gas)",
        "Only USDT on the Tron (TRC20) network"
      ],
      "ans": 1,
      "exp": "Hyperliquid natively settles collateral in USDC bridged from Arbitrum, and you need a small amount of Arbitrum ETH to pay the one-time bridge transaction gas."
    }
  },
  "ta-2-1": {
    "chartType": "trend_vs_range",
    "summaryEn": "Internalize the foundational law of Technical Analysis: Price action is the final scoreboard of every buyer, seller, institution, and macro narrative—never fight price with opinions.",
    "concepts": [
      "Price Discounts Everything Immediately: News, earnings, ETF inflows, whale accumulation, and fear only matter once they translate into actual buy and sell orders that move price. Indicators are merely delayed mathematical derivatives of past price and volume.",
      "Opinions Lose Money; Reactions Make Money: You may believe Bitcoin \"should\" go up because of good news—but if price fails to break resistance and prints bearish engulfing candles, institutional supply is absorbing buyers. Trade what you SEE, never what you THINK.",
      "Every Candle Tells a Battle Story: The open, high, low, and close reveal who won control of that period. Long upper wicks at resistance prove aggressive sellers rejected higher prices; strong full-bodied closes show acceptance and conviction.",
      "Use Context + Price Confirmation Together: Indicators (EMA, VWAP, RSI) and macro calendars provide context, but the final trigger to risk capital MUST always be confirmed by price action at a logical structural level."
    ],
    "example": "Bullish ETF news drops on Twitter, and retail traders rush to Long BTC at $50,800 resistance. However, price immediately prints a huge upper-wick rejection candle closing back below $50,500. Because \"Price Is Everything\", you ignore the bullish hype, trust the rejection candle, and avoid becoming exit liquidity.",
    "ruleEn": "Never enter a trade solely because of news, an indicator crossover, or a personal opinion—wait for price action itself to confirm acceptance or rejection at your key level.",
    "mistake": "Arguing with a strong downtrend (\"BTC is too cheap, it HAS to bounce!\") and averaging down against bearish price action until your account is wiped out.",
    "vocab": [
      [
        "Price Action",
        "Hành động giá thuần túy (đọc nến, cấu trúc và phản ứng vùng giá)"
      ],
      [
        "Acceptance vs. Rejection",
        "Sự chấp nhận giá (đóng nến giữ vững) vs. Từ chối giá (rút râu mạnh)"
      ],
      [
        "Lagging Indicator",
        "Chỉ báo có độ trễ vì tính toán từ dữ liệu giá đã xảy ra"
      ],
      [
        "Exit Liquidity",
        "Thanh khoản thoát hàng (nhỏ lẻ mua FOMO đúng lúc cá mập xả)"
      ]
    ],
    "quiz": {
      "q": "If bullish news releases but price prints a sharp bearish rejection candle closing below major resistance, what should a disciplined trader trust?",
      "opts": [
        "Trust the bullish headline and buy aggressively anyway",
        "Trust Price Action—the rejection shows heavy supply absorbing the news buyers",
        "Add 5 more oscillators until one gives a buy signal"
      ],
      "ans": 1,
      "exp": "Price is the ultimate truth of supply and demand. When bullish news fails to push price higher, big sellers are using the news as exit liquidity."
    }
  },
  "ta-2-2": {
    "chartType": "under_over",
    "summaryEn": "Learn why being right on Direction is NOT enough in leveraged trading—mastering Path (where price sweeps liquidity before moving) is what keeps you from getting stopped out right before TP.",
    "concepts": [
      "Direction = Where Price Ends Up; Path = How It Gets There: You can correctly predict BTC will rally from $49,000 to $52,000 this week and STILL lose 3 trades in a row if you enter too early and get wicked out on stop-hunts to $48,400.",
      "Markets Move From Liquidity Pool to Liquidity Pool: Before launching upward, institutional order flow frequently dips below obvious retail support (Stop Run / Sweep) to fill large buy limit orders against retail Stop Losses.",
      "Stop Loss Placement Defines Survival: Placing a razor-thin SL right below an obvious equal low invites getting wicked out by 0.1% before price rockets to your target. Place your SL beyond the true structural invalidation point and adjust Position Size smaller to keep 1R identical!",
      "Wait for the Path to Confirm: Instead of blindly guessing the exact bottom, wait for the liquidity sweep and lower-timeframe shift—sacrificing the first 10% of the move in exchange for a dramatically higher win rate."
    ],
    "example": "Bias on XAUUSD is Bullish toward $2,720. Trader A longs immediately at $2,685 with a tight SL at $2,680 (right under equal lows). Price sweeps $2,677, stops Trader A out for -1R, and then rips straight to $2,720! Trader B anticipates the Path: waits for the $2,677 sweep + M5 reclaim at $2,682, puts SL at $2,674, and rides cleanly to $2,714 (+4R).",
    "ruleEn": "Always map the likely liquidity-sweep Path before entering—never put your Stop Loss right on an obvious equal high/low where market makers hunt stops.",
    "mistake": "Being furious that \"my bias was right, the market just hunted my stop!\"—failing to realize that entering before the sweep and placing SL at obvious retail levels caused the loss.",
    "vocab": [
      [
        "Direction vs. Path",
        "Hướng đi tổng thể so với quỹ đạo quét râu thực tế của giá"
      ],
      [
        "Stop Hunt / Liquidity Sweep",
        "Nhịp quét râu phá nhẹ đáy/đỉnh để kích hoạt cắt lỗ đám đông"
      ],
      [
        "Structural Invalidation",
        "Mốc giá mà nếu phá qua, kịch bản phân tích hoàn toàn sai"
      ],
      [
        "Premature Entry",
        "Vào lệnh quá sớm khi chưa có xác nhận quét/đảo chiều"
      ]
    ],
    "quiz": {
      "q": "How can a trader lose money even when they correctly predict the day’s overall market Direction?",
      "opts": [
        "By entering prematurely before a liquidity sweep and placing their Stop Loss right at an obvious equal high/low",
        "By waiting for confirmation after a liquidity sweep",
        "By sizing their trade to 1R"
      ],
      "ans": 0,
      "exp": "Markets rarely move in a straight line. Ignoring the Path leads to getting wicked out on stop-runs right before the real directional move begins."
    }
  },
  "ta-2-3": {
    "chartType": "market_phases",
    "summaryEn": "Recognize the 4 universal Market Phases—Accumulation, Markup, Distribution, and Markdown—so you deploy the right playbook at the right time instead of fighting the cycle.",
    "concepts": [
      "Phase 1 — Accumulation (Sideways Base After Downtrend): Large players quietly absorb panic selling inside a horizontal range. Volatility shrinks, false breakdowns (Springs) trap late shorts, and volume builds underneath. Best Playbooks: Wyckoff Spring (S2) & AMT Range (S4).",
      "Phase 2 — Markup (Bullish Expansion / Uptrend): Demand overwhelms supply, price breaks out of Accumulation, and prints clean Higher Highs & Higher Lows. Fighting this phase by shorting every bounce is financial suicide. Best Playbook: Trend Pullback BOS + EMA/VWAP (S5).",
      "Phase 3 — Distribution (Sideways Top After Uptrend): Smart money offloads inventory to euphoric retail late-buyers inside a choppy top range. False breakouts (UTAD) trap FOMO longs. Best Playbooks: Wyckoff UTAD (S2), 3-Push Exhaustion (S6) & AMT Range (S4).",
      "Phase 4 — Markdown (Bearish Expansion / Downtrend): Supply dominates, support breaks cleanly, and price cascades in Lower Lows & Lower Highs. Best Playbook: Short rallies into broken support/EMA/VWAP (S5)."
    ],
    "example": "On SOL 4H: After dropping from $200 to $120, SOL chops between $120–$138 for 10 days (Phase 1 Accumulation). On day 11 it sweeps $118 and reclaims $122 (S2 Long). Once it breaks $138 on high volume, you switch mindset to Phase 2 Markup and only buy pullbacks to EMA 20/VWAP (S5) all the way toward $175.",
    "ruleEn": "Label the current 4H/1H Market Phase during Step 3 Morning Analysis BEFORE selecting a strategy: Range tools (S2/S4) for Phases 1 & 3, Trend tools (S5) for Phases 2 & 4.",
    "mistake": "Using Mean-Reversion shorting strategies right in the middle of a Phase 2 Markup breakout, or chasing breakouts endlessly during Phase 1/3 range chop.",
    "vocab": [
      [
        "Accumulation",
        "Pha Tích lũy (cá mập gom hàng đi ngang ở vùng đáy)"
      ],
      [
        "Markup",
        "Pha Đẩy giá (xu hướng tăng rõ rệt, đỉnh đáy cao dần)"
      ],
      [
        "Distribution",
        "Pha Phân phối (cá mập xả hàng đi ngang ở vùng đỉnh)"
      ],
      [
        "Markdown",
        "Pha Đè giá (xu hướng giảm mạnh, đỉnh đáy thấp dần)"
      ]
    ],
    "quiz": {
      "q": "Which trading approach fits Phase 2 (Markup) vs. Phase 1 (Accumulation)?",
      "opts": [
        "Buy pullbacks with the trend in Phase 2; trade range boundaries / Spring reversals in Phase 1",
        "Short every breakout in Phase 2; chase middle-of-range moves in Phase 1",
        "Use the exact same counter-trend shorting setup in all 4 phases"
      ],
      "ans": 0,
      "exp": "Matching your playbook to the active Market Phase dramatically boosts Win Rate and prevents fighting institutional flow."
    }
  },
  "ta-2-4": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Stop trying to catch falling knives: understand why strong trends almost always transition into sideways consolidation (re-accumulation or distribution) BEFORE actually reversing.",
    "concepts": [
      "V-Shaped Reversals Are Rare—Transitions Take Time: Like a massive cargo ship, an established uptrend or downtrend cannot instantly turn 180 degrees. Institutions need time and sideways trading volume to unload old positions and build opposite ones.",
      "Re-Accumulation vs. Distribution Warning: After a big rally pauses sideways, beginners immediately scream \"TOP!\" and short aggressively. Often, that pause is simply Re-Accumulation (a breather) before another explosive leg higher!",
      "The 3-Step Proof Required for a Real Reversal: Never call a reversal until you see (1) Price reach a major HTF level/exhaustion, (2) A Liquidity Sweep / Failure Swing (e.g., Spring or UTAD), AND (3) A clear Market Structure Break (MSB) with candle body close.",
      "Trade the Trend Until Proven Broken: Continuing to trade WITH the trend until structure formally breaks will lose you at most ONE trade at the very end—whereas trying to guess the top/bottom early can lose you 5–10 trades in a row."
    ],
    "example": "BTC rallies from $42,000 to $50,000 and goes sideways between $48,800–$50,200. Instead of blindly shorting $50,000, you wait: price never breaks below $48,800, absorbs dips on high volume, and then breaks $50,200 to run to $54,000. Waiting for an actual MSB saved you from fighting a Re-Accumulation pause.",
    "ruleEn": "Never call a trend reversal on a single red/green candle—wait for a sideways pause + Liquidity Sweep + confirmed MSB body close.",
    "mistake": "Trying to be a hero by shorting the exact top tick of a strong uptrend 4 times in a row while structure is still printing Higher Lows.",
    "vocab": [
      [
        "Re-Accumulation",
        "Tái tích lũy (nghỉ đi ngang giữa xu hướng tăng rồi tăng tiếp)"
      ],
      [
        "Catching a Falling Knife",
        "Bắt dao rơi (cố bắt đáy khi giá đang xả thẳng đứng)"
      ],
      [
        "Market Structure Break (MSB)",
        "Cú phá vỡ cấu trúc xác nhận đảo chiều xu hướng"
      ],
      [
        "V-Shaped Reversal",
        "Đảo chiều chữ V đột ngột (hiếm gặp, rủi ro cao nếu đoán mò)"
      ]
    ],
    "quiz": {
      "q": "What usually happens before a strong multi-day trend actually reverses direction?",
      "opts": [
        "It transitions into a sideways range where institutions distribute/accumulate, followed by a sweep and MSB",
        "It instantly reverses on the very first doji candle 95% of the time",
        "Volume drops to absolute zero for 48 hours"
      ],
      "ans": 0,
      "exp": "Institutional repositioning takes time and liquidity, creating sideways transition ranges before a confirmed structural reversal."
    }
  },
  "ta-2-5": {
    "chartType": "trend_vs_range",
    "summaryEn": "Identify a true Trending Market (Trend-Following / TF regime) objectively using swing structure, impulse-to-correction ratio, and moving average slope.",
    "concepts": [
      "Objective Definition of an Uptrend vs. Downtrend: An Uptrend requires consecutive Higher Highs (HH) and Higher Lows (HL) with candle bodies closing above prior highs. A Downtrend requires Lower Lows (LL) and Lower Highs (LH).",
      "Strong Impulses vs. Shallow Pullbacks: In a healthy Trending Market, directional impulse candles are large, fast, and backed by expanding volume, while counter-trend pullbacks are slow, overlapping, and shallow (often bouncing right off EMA 20 or Daily VWAP).",
      "Acceptance Outside Previous Value Area: In Auction Market terms, a true trend leaves the prior day’s range behind and builds new value progressively higher (or lower) rather than snapping back to the old POC.",
      "How to Profit in a Trend: Never counter-trend fade! Wait for a clean pullback into broken resistance turned support (S/R Flip), EMA 20/50, VWAP, or a fresh Order Block/FVG (Strategy S5), and target the trend extension."
    ],
    "example": "ETH breaks cleanly above $2,500 on 1H, rallies to $2,580 (strong impulse), pulls back slowly to $2,535 right onto EMA 20 + VWAP (shallow HL), and prints a bullish engulfing candle. You enter Long S5 at $2,542, SL $2,518 (-1R), TP $2,614 (+3R) riding the trend.",
    "ruleEn": "When 4H/1H prints clean HH/HL with expanding volume and rising EMA 20/VWAP, trade ONLY in the trend direction on pullbacks (Strategy S5).",
    "mistake": "Shorting an obvious uptrend because \"RSI looks overbought\" or \"it went up too much already\"—strong trends stay overbought for days.",
    "vocab": [
      [
        "Trending Market (TF)",
        "Thị trường có xu hướng rõ ràng (ưu tiên đánh thuận sóng)"
      ],
      [
        "Higher High / Higher Low (HH/HL)",
        "Đỉnh sau cao hơn đỉnh trước / Đáy sau cao hơn đáy trước"
      ],
      [
        "Impulse Wave",
        "Sóng đẩy mạnh thuận xu hướng chính với thân nến lớn"
      ],
      [
        "Pullback / Retracement",
        "Nhịp sóng hồi chậm về vùng giá trị để tạo điểm vào thuận sóng"
      ]
    ],
    "quiz": {
      "q": "What visual characteristic distinguishes a healthy Trending Market from choppy sideways noise?",
      "opts": [
        "Large, fast directional impulse waves followed by slow, shallow pullbacks holding HH/HL (or LL/LH)",
        "Price repeatedly crossing above and below flat moving averages every hour",
        "Equal highs and equal lows oscillating around the same POC all week"
      ],
      "ans": 0,
      "exp": "Clean directional impulses paired with shallow, orderly pullbacks and sloping EMAs/VWAP confirm genuine institutional trend participation."
    }
  },
  "ta-2-6": {
    "chartType": "amt_profile",
    "summaryEn": "Master the Mean Reversion (MR) Market—where price oscillates inside a balance range—and learn why buying lows, selling highs, and avoiding the dead middle generates elite consistency.",
    "concepts": [
      "Markets Spend ~70% of Their Time Ranging (Mean Reverting): Despite everyone dreaming of explosive trends, Crypto and XAUUSD spend the vast majority of hours oscillating in balance between established support (Range Low / VAL) and resistance (Range High / VAH).",
      "Mean Reversion = Price Snaps Back Toward Fair Value (Equilibrium / POC): Whenever price stretches too far above Range High or below Range Low without strong follow-through volume, value buyers/sellers step in and pull price back to the mean (Mid-Range / POC / VWAP).",
      "The Cardinal Rule — NEVER Trade the Middle of a Range: Entering in the middle (near POC/Mid-Range) gives you a terrible 1:1 Risk:Reward ratio and maximum chop risk. Only enter at the extremes (Range High / VAH or Range Low / VAL), ideally right after a Deviation (fakeout)!",
      "Take Profit Before the Opposite Wall: In Mean Reversion, don’t greedily expect an infinite moonshot—take 50% profit at Mid-Range/POC and final profit right before the opposite boundary."
    ],
    "example": "BTC spends 3 days balancing between $48,600 (VAL) and $50,400 (VAH), with POC at $49,500. Price pokes above VAH to $50,620 on weak follow-through and closes a 15m candle back inside at $50,320. You Short S4 at $50,320, SL $50,680 (-1R), TP1 $49,500 (+2.28R, 50% off), TP2 $48,700 (+4.5R).",
    "ruleEn": "In a Mean Reversion Range, forbid entries in the middle—ONLY fade extremes (Range High/Low or VAH/VAL) after a failed deviation closes back inside.",
    "mistake": "Buying breakouts at Range High and selling breakdowns at Range Low inside a sideways market—repeatedly buying the exact top and selling the exact bottom.",
    "vocab": [
      [
        "Mean Reversion (MR)",
        "Thị trường hồi quy về giá trị trung bình (đi ngang trong biên)"
      ],
      [
        "Balance Range",
        "Vùng giá cân bằng dao động giữa biên trên và biên dưới"
      ],
      [
        "Deviation (Fakeout)",
        "Cú phá lệch giả ra ngoài biên rồi quay ngược trở lại trong Range"
      ],
      [
        "Mid-Range / Equilibrium",
        "Vùng giữa biên độ (tỷ lệ R:R kém, cấm vào lệnh mới)"
      ]
    ],
    "quiz": {
      "q": "In a Mean Reversion (Range) market, where is the WORST place to open a new trade?",
      "opts": [
        "At Range Low after a failed breakdown closes back inside",
        "Right in the Mid-Range (middle of the range) where R:R is poor and direction is 50/50",
        "At Range High after a deviation closes back inside"
      ],
      "ans": 1,
      "exp": "Mid-Range offers terrible Risk:Reward and random chop. High-EV range trading strictly waits for extremes (Range High/Low or VAH/VAL)."
    }
  },
  "ta-2-7": {
    "chartType": "trend_vs_range",
    "summaryEn": "Synthesize Trend-Following (TF) vs. Mean Reversion (MR) into a 60-second daily regime filter so you immediately know which playbook to run during Morning Market Analysis.",
    "concepts": [
      "The 60-Second Regime Test (TF vs. MR): Ask 3 binary questions on the 4H/1H chart: (1) Are EMA 20 & EMA 50 sloping cleanly apart or tangled flat? (2) Is price making new HH/HL or revisiting the same POC/Mid-Range repeatedly? (3) Did yesterday close near its extreme (TF) or back near its open (MR)?",
      "Why Regime Misclassification Is the #1 Cause of Losing Streaks: A great Trend strategy (S5) bleeds money in a Range; a great Range strategy (S4) gets run over in a strong Trend. Diagnosing the regime FIRST instantly filters out half of your losing trades!",
      "How to Map Both Scenarios in Advance: Even in a Range, define the exact price level where Range transitions into Trend (e.g., \"If 1H closes 2 candles above $50,600 on high volume, cancel MR Shorts and switch to TF Pullback Longs!\").",
      "Log Market Regime in Your Daily Journal: Recording whether each day was TF or MR inside Step 3 & Sổ Backtest reveals which environment makes you the most money—allowing you to size up in your best regime."
    ],
    "example": "Morning Prep on BTC: EMA 20/50 are flat and intertwined, price has crossed $49,500 VWAP 6 times in 24h, and highs/lows are capped at $50,300 / $48,700. Verdict: MR Regime → Deploy S4 (AMT Range) at extremes only; S5 Trend Breakouts are OFF until a confirmed 1H close above $50,500.",
    "ruleEn": "Never look for an entry until you explicitly stamp today’s 4H/1H chart as either Trending (TF → S5/S3) or Mean Reverting (MR → S4/S2).",
    "mistake": "Treating every day identically without checking whether the market is trending or ranging, then blaming the strategy when it fails in the wrong environment.",
    "vocab": [
      [
        "Market Regime",
        "Trạng thái/chế độ hiện tại của thị trường (Có xu hướng vs. Đi ngang)"
      ],
      [
        "Regime Shift",
        "Thời điểm thị trường chuyển đổi từ Đi ngang sang Xu hướng hoặc ngược lại"
      ],
      [
        "Binary Checklist",
        "Bộ câu hỏi Có/Không rõ ràng để phân loại không cảm tính"
      ],
      [
        "Playbook Alignment",
        "Chọn đúng chiến lược tương thích với trạng thái thị trường"
      ]
    ],
    "quiz": {
      "q": "Why must you classify the market as Trending (TF) or Mean Reverting (MR) BEFORE looking for setups?",
      "opts": [
        "Because Trend strategies thrive in expansion while Mean Reversion strategies thrive in balance—using the wrong tool in the wrong regime causes avoidable losses",
        "Because exchanges require you to select TF or MR before logging in",
        "Because Trending markets never have pullbacks"
      ],
      "ans": 0,
      "exp": "Every strategy has an environment where it excels and one where it fails. Regime classification puts the wind at your back before you risk a dollar."
    }
  },
  "ta-2-8": {
    "chartType": "three_push",
    "summaryEn": "Read market momentum through Wave Analysis—comparing the speed, angle, candle size, and volume of Impulse Waves versus Corrective Waves to see who truly controls the tape.",
    "concepts": [
      "Markets Breathe in Alternating Waves: Price moves in Thrust/Impulse Waves (directional conviction) followed by Corrective/Pullback Waves (profit-taking & liquidity refill). Comparing consecutive waves reveals hidden strength or weakness BEFORE structure even breaks.",
      "Healthy Continuation Signature: Impulse waves are steep, fast, with large full-bodied candles; pullbacks are shallow, slow, take MORE candles to retrace LESS distance, and have declining volume. This screams: enter with the trend!",
      "Weakening / Exhaustion Signature: When each new bullish impulse covers LESS vertical distance than the previous one (wave shortening) while pullbacks become deeper and faster, buyers are running out of fuel—prepare for a reversal or range.",
      "The 50% Retracement Speed Check: If an impulse took 3 candles to climb $1,000, and the pullback takes 10 tiny candles to drift down $400, buyers are completely in control. If 2 huge red candles erase the entire $1,000 rally immediately, demand just failed!"
    ],
    "example": "On XAUUSD 15m: Wave 1 jumps +$24 in 4 clean green candles; pullback takes 9 small overlapping candles dropping only -$8 into EMA 20 → textbook high-conviction Long continuation. Later, Wave 3 only gains +$6 past Wave 2’s high and is immediately erased by a single -$14 red candle → wave shift warning to take profit and watch for reversal.",
    "ruleEn": "Only buy pullbacks that are visibly SLOWER and SMALLER than the preceding impulse wave; skip entries if the counter-wave attacks with equal or stronger momentum.",
    "mistake": "Buying a \"pullback\" that is actually a violent, high-volume waterfall crash erasing the entire prior rally in 2 candles.",
    "vocab": [
      [
        "Wave Analysis",
        "Phân tích tương quan lực giữa sóng đẩy và sóng hồi"
      ],
      [
        "Corrective Wave",
        "Sóng điều chỉnh / sóng hồi chậm, biên độ hẹp, volume giảm"
      ],
      [
        "Wave Shortening",
        "Hiện tượng biên độ sóng đẩy ngắn dần báo hiệu kiệt sức"
      ],
      [
        "Overlapping Candles",
        "Các nến chồng lấn nhau thể hiện nhịp hồi yếu hoặc giằng co"
      ]
    ],
    "quiz": {
      "q": "What does a slow, overlapping pullback on declining volume following a sharp bullish impulse tell you?",
      "opts": [
        "Sellers have taken full control and a crash is imminent",
        "It is a healthy corrective pullback—buyers remain dominant and continuation is favored",
        "You should immediately open a counter-trend Short"
      ],
      "ans": 1,
      "exp": "When it takes far more time and candles for price to pull back only a small fraction of the impulse, dominant buyers are absorbing light profit-taking before the next leg up."
    }
  },
  "ta-2-9": {
    "chartType": "ema_vwap",
    "summaryEn": "Understand the true anatomy of strong Crypto & Gold trends—why strong trends pull back shallower than beginners expect, how to join without chasing, and how to trail winners.",
    "concepts": [
      "Strong Trends Rarely Give Deep, Comfortable Pullbacks: Beginners sit waiting for a perfect 78.6% Fibonacci retrace in a runaway trend—price bounces shallowly off EMA 20 / 0.382 instead, leaving them behind until they FOMO-buy the exact top!",
      "Dynamic Support (EMA 20 & Daily VWAP): In strong intraday trends, institutional execution algorithms continually defend the 15m EMA 20 and Daily VWAP. Watching how price reacts on the first clean tap of EMA 20/VWAP offers the highest-probability continuation entry.",
      "Hold Runners Instead of Capping Gains Early: The secret to huge monthly R in trending markets is taking partial profit (e.g., 50% at +2R/+2.5R) and trailing the remainder behind Higher Lows or EMA 20 so a runaway trend pays +5R to +8R.",
      "When NOT to Chase: If price is already stretched >2x ATR away from EMA 20/VWAP, your Stop Loss would be absurdly wide. Let it go or wait for a sideways bull-flag consolidation to let the EMA catch up to price."
    ],
    "example": "SOL breaks out from $130 to $142. Instead of dropping back to $132, it consolidates sideways in a tight bull flag between $139–$142 for 2 hours while 15m EMA 20 rises up to $139.50. You buy the tap of $139.50 with SL at $137.40 (-1R), scale 50% at $145.80 (+3R), and trail the rest behind 15m Higher Lows to $151 (+5.5R)!",
    "ruleEn": "In a strong trend, enter on shallow pullbacks or sideways flag consolidations meeting EMA 20/VWAP—never chase stretched vertical candles far from the mean.",
    "mistake": "Waiting forever for a deep pullback that never comes, then panic-buying a vertical green candle right before a sharp mean-reversion flush.",
    "vocab": [
      [
        "Shallow Pullback",
        "Nhịp hồi nông trong xu hướng khỏe (thường chỉ chạm EMA 20)"
      ],
      [
        "Bull Flag / Time Correction",
        "Cờ tăng / điều chỉnh bằng thời gian đi ngang chờ EMA đuổi kịp"
      ],
      [
        "Trailing Stop",
        "Kéo dần điểm cắt lỗ theo đáy/đỉnh cấu trúc để gồng lời dài"
      ],
      [
        "Overextended",
        "Giá chạy quá xa đường trung bình EMA/VWAP (dễ bị giật hồi)"
      ]
    ],
    "quiz": {
      "q": "If a strong uptrend refuses to pull back deeply, what healthy pattern often provides a low-risk entry instead?",
      "opts": [
        "A sideways Bull Flag consolidation allowing EMA 20/VWAP to catch up to price",
        "Buying immediately after 6 giant vertical green candles far above EMA 20",
        "Shorting the trend hoping for a crash"
      ],
      "ans": 0,
      "exp": "Strong trends often correct through TIME (sideways flag) rather than deep PRICE drops, tightening volatility and letting dynamic support catch up."
    }
  },
  "ta-2-10": {
    "chartType": "amt_profile",
    "summaryEn": "Dissect the exact geometry of a Trading Range—Range High, Range Low, Mid-Range Equilibrium, and Liquidity Deviations—to turn boring sideways days into your cleanest profits.",
    "concepts": [
      "Anatomy of Every Range (3 Core Lines): Once price forms a clear Swing High and Swing Low and bounces between them twice, draw 3 horizontal lines: Range High (supply ceiling), Range Low (demand floor), and the exact 50% Mid-Range (equilibrium magnet).",
      "Why Deviations Happen at Both Edges: Retail traders place breakout orders AND Stop Losses just above Range High and just below Range Low. Smart money pushes price briefly outside the box (Deviation) to trigger those orders, fills their opposite positions, and snaps price back inside!",
      "The Deviation-Reclaim Entry (Highest-EV Range Play): Wait for price to break OUTSIDE Range High/Low, fail to hold, and close a candle back INSIDE the range. Place SL just beyond the deviation wick and target Mid-Range (TP1) and the opposite Range Edge (TP2).",
      "Respect Range Failure (True Breakout): A Range does NOT last forever. If price breaks out, holds 2+ strong candles outside, and successfully retests the former Range High as new support, the Range is DEAD—do not keep shorting!"
    ],
    "example": "XAUUSD ranges between $2,640 (Range Low) and $2,670 (Range High), Mid = $2,655. At London Open, price dips to $2,635 (Deviation below Range Low) and snaps back with a strong 15m close at $2,643. You Long at $2,643, SL $2,633 (-1R), TP1 $2,655 (+1.2R partial/BE), TP2 $2,668 (+2.5R).",
    "ruleEn": "Draw Range High, Mid-Range, and Range Low cleanly; trade ONLY failed deviations closing back inside the range and stop fading the moment price accepts outside.",
    "mistake": "Trying to predict breakouts inside a range by buying Range High before acceptance, getting trapped on every single Deviation fakeout.",
    "vocab": [
      [
        "Range High / Range Low",
        "Biên trên (kháng cự) và Biên dưới (hỗ trợ) của vùng đi ngang"
      ],
      [
        "Deviation-Reclaim",
        "Cú phá giả ra ngoài biên rồi đóng nến thu hồi trở lại bên trong"
      ],
      [
        "Range Acceptance",
        "Giá đóng nhiều nến ổn định ngoài biên xác nhận phá vỡ thật"
      ],
      [
        "Opposite Liquidity Target",
        "Mục tiêu chốt lời tại biên đối diện của Range"
      ]
    ],
    "quiz": {
      "q": "What confirms a high-probability Range Deviation (fakeout) Short setup?",
      "opts": [
        "Price breaks above Range High and closes 3 consecutive strong green candles above it",
        "Price pokes above Range High to sweep stops, then quickly closes back INSIDE the range below Range High",
        "Price sits quietly right on the 50% Mid-Range line"
      ],
      "ans": 1,
      "exp": "A quick sweep above Range High followed by a close back inside proves breakout buyers are trapped, fueling a high-probability rotation back to Mid-Range and Range Low."
    }
  },
  "ta-3-1": {
    "chartType": "bos_msb",
    "summaryEn": "Learn how to map Market Structure objectively using major Swing Highs and Swing Lows across timeframes so you always know which side controls the market.",
    "concepts": [
      "Swing Points Are the Skeleton of Every Chart: A true Swing High is a peak that led to a significant pullback (not every tiny 1-candle wobble); a true Swing Low is the valley that launched a new leg up. Connecting these points reveals the real trend.",
      "Internal vs. External (Major) Structure: A 4H uptrend can have 15m downtrends inside its pullbacks! Always distinguish External Structure (4H/1H major swings that define overall bias) from Internal Structure (15m/5m swings used to time entries once price hits a 4H zone).",
      "Protected Swings vs. Weak Swings: In an uptrend, the Swing Low that successfully created a NEW Higher High is the \"Protected Low\". As long as price stays above that Protected Low, the uptrend remains intact—even if pullbacks look scary.",
      "Body Close vs. Wick Piercing: A wick briefly poking past a structural level is often just a Liquidity Sweep. Require a solid candle BODY CLOSE beyond the swing point to confirm a genuine structural shift."
    ],
    "example": "On BTC 4H, price rallies from $46,000 (Protected Low) to $50,500 (New HH), then drops on the 15m chart from $50,500 to $48,200 (15m internal downtrend). Beginners panic-short $48,200 thinking the bull market ended—while structural traders recognize $46,000 is unbroken and look for a 15m MSB Long back toward $50,500+.",
    "ruleEn": "Always mark 4H/1H External Protected Swings first, and only use 15m/5m Internal Structure to time entries in alignment with the higher timeframe.",
    "mistake": "Confusing a minor 5-minute pullback with a major higher-timeframe trend reversal, causing you to short straight into 4H institutional demand.",
    "vocab": [
      [
        "Market Structure",
        "Cấu trúc thị trường (chuỗi đỉnh và đáy tạo nên xu hướng)"
      ],
      [
        "External vs. Internal Structure",
        "Cấu trúc lớn (4H/1H) so với cấu trúc nhỏ bên trong (15m/5m)"
      ],
      [
        "Protected Swing Low/High",
        "Đáy/đỉnh cấu trúc bảo vệ xu hướng (gãy mốc này mới đảo chiều)"
      ],
      [
        "Candle Body Close",
        "Đóng cửa bằng thân nến (tiêu chuẩn xác nhận phá cấu trúc thật)"
      ]
    ],
    "quiz": {
      "q": "In an established uptrend, which Swing Low is considered the \"Protected Low\"?",
      "opts": [
        "Any random red candle low on the 1-minute chart",
        "The Swing Low responsible for launching the move that broke and closed at a new Higher High",
        "The highest wick of the previous month"
      ],
      "ans": 1,
      "exp": "The swing low that generated the breakout to a new Higher High is the structural anchor of the uptrend; breaking below it signals a real shift."
    }
  },
  "ta-3-2": {
    "chartType": "bos_msb",
    "summaryEn": "Master the exact difference between BOS (Break of Structure = trend continuation) and MSB / ChoCH (Market Structure Break = trend reversal) with strict body-close rules.",
    "concepts": [
      "BOS (Break of Structure) = Continuation Confirmation: In an uptrend, when a candle closes cleanly ABOVE the previous Higher High, that is a Bullish BOS. It proves buyers are still aggressive, shifts your Protected Low upward, and confirms you should keep buying pullbacks.",
      "MSB (Market Structure Break) = Reversal Confirmation: In an uptrend, when price breaks and closes cleanly BELOW the Protected Higher Low, that is a Bearish MSB (also called ChoCH — Change of Character). It warns that sellers just overpowered buyers.",
      "Displacement Makes BOS/MSB Valid: The highest-quality BOS or MSB happens with energetic \"Displacement\"—strong full-bodied candles leaving behind a Fair Value Gap (FVG) and expanding volume, rather than a tiny, weak drip across the line.",
      "Never Chase the Break—Wait for the Retrace: Once a valid MSB occurs, amateur breakout-chasers enter at the worst price. Disciplined traders wait for price to pull back into the origin Order Block / FVG that caused the MSB for a 2.5R–4R trade."
    ],
    "example": "ETH trends up with HL at $2,480 and HH at $2,560. At $2,560 (4H resistance), price sweeps $2,570, then slams down through $2,480 on a strong red 15m close at $2,468 (confirmed Bearish MSB!). You wait for price to retrace up to the origin bearish Order Block at $2,525, Short with SL $2,575 (-1R), TP $2,375 (+3R).",
    "ruleEn": "Require a clear candle body close with displacement to label a BOS or MSB—and enter on the pullback to the break’s origin rather than chasing the breakout candle.",
    "mistake": "Calling a tiny 1-tick wick poke an \"MSB\" and reversing direction prematurely, only to get destroyed as the original trend immediately resumes.",
    "vocab": [
      [
        "BOS (Break of Structure)",
        "Phá cấu trúc tiếp diễn theo xu hướng hiện tại"
      ],
      [
        "MSB / ChoCH",
        "Phá cấu trúc đảo chiều (báo hiệu phe đối diện giành quyền kiểm soát)"
      ],
      [
        "Displacement",
        "Nhịp đẩy giá dứt khoát bằng thân nến lớn kèm volume và khoảng trống FVG"
      ],
      [
        "Origin Zone",
        "Vùng gốc (Order Block) khởi phát cú phá vỡ cấu trúc"
      ]
    ],
    "quiz": {
      "q": "In an uptrend (HH → HL → HH), what event qualifies as a Bearish MSB (Market Structure Break)?",
      "opts": [
        "A candle body closes decisively below the Protected Higher Low with bearish displacement",
        "A single tiny upper wick touches resistance",
        "Price closes cleanly above the previous Higher High"
      ],
      "ans": 0,
      "exp": "Closing decisively below the Protected Higher Low breaks the sequence of Higher Lows, signaling that sellers have seized control."
    }
  },
  "ta-3-3": {
    "chartType": "under_over",
    "summaryEn": "Follow a rigorous 3-Step Checklist to identify genuine Trend Reversals—eliminating 90% of false top/bottom guesses by combining HTF Location, Liquidity Sweep, and MSB.",
    "concepts": [
      "Step 1 — Higher-Timeframe Location (WHY Here?): Random 5m MSBs in the middle of nowhere fail constantly. A true reversal almost always begins AT a major 4H/Daily Support/Resistance level, Previous Day High/Low (PDH/PDL), or AMT Value Area extreme.",
      "Step 2 — Liquidity Sweep / Exhaustion (WHO Got Trapped?): Look for price to spike slightly past the HTF level—triggering breakout buyers and hunting early stop losses—followed by an immediate rejection wick or volume divergence.",
      "Step 3 — Confirmed Lower-Timeframe MSB (PROOF of Shift): After the sweep at the HTF level, wait for 15m/5m price to break and close past the last internal swing in the opposite direction. Now you have BOTH trapped traders AND confirmed institutional displacement.",
      "Wait for the Lower High / Higher Low Retest: Your cleanest entry is the pullback after Step 3, placing your Stop Loss safely beyond the Step 2 sweep extreme."
    ],
    "example": "XAUUSD rallies into Yesterday High (PDH) at $2,705 (Step 1: HTF Location). At NY Open, it spikes to $2,709 and snaps back with a long wick (Step 2: Sweep). Then M5 closes firmly below $2,698 (Step 3: Bearish MSB). You Short the retest at $2,703, SL $2,710 (-1R), TP $2,682 (+3R).",
    "ruleEn": "Require all 3 reversal ingredients before fading any trend: (1) Major HTF Level + (2) Liquidity Sweep + (3) Confirmed MSB body close.",
    "mistake": "Trading every minor 5m MSB in the middle of an open trend without checking whether price actually reached a meaningful 4H/1H level or swept liquidity.",
    "vocab": [
      [
        "HTF Location / POI",
        "Vùng giá quan trọng trên khung lớn (Point of Interest)"
      ],
      [
        "Trapped Traders",
        "Đám đông vào muộn bị mắc kẹt sau cú phá giả"
      ],
      [
        "Confluence",
        "Sự hợp lưu của nhiều yếu tố kỹ thuật tại cùng một vùng giá"
      ],
      [
        "Confirmation Entry",
        "Vào lệnh sau khi có đủ bằng chứng xác nhận (giảm rủi ro bắt đỉnh/đáy)"
      ]
    ],
    "quiz": {
      "q": "Why do random 5-minute MSBs in the middle of a strong 4H trend frequently fail?",
      "opts": [
        "Because they lack Higher-Timeframe Location (major S/R or liquidity level) and are usually just routine pullbacks",
        "Because 5-minute charts do not show candle closes",
        "Because reversals can only happen on Sundays"
      ],
      "ans": 0,
      "exp": "Without a major HTF level and liquidity sweep behind it, a 5m break is merely an internal pullback inside the dominant 4H trend."
    }
  },
  "ta-3-4": {
    "chartType": "under_over",
    "summaryEn": "Master the single highest-EV reversal pattern in Crypto & Forex—the Under-Over / Quasimodo (Sweep + MSB + Left-Shoulder Retest)—which powers Playbook Strategy S1.",
    "concepts": [
      "Anatomy of the Bullish Under-Over (Strategy S1): (1) Price prints a Swing Low (Left Shoulder), (2) Drops UNDER that low to sweep stops (Lower Low = \"Under\"), (3) Rockets UP and closes OVER the prior Lower High (MSB = \"Over\"), and (4) Pulls back to retest the Left Shoulder / Order Block for entry!",
      "Why It Works So Well Psychologically: The \"Under\" sweep forces weak longs to puke at the bottom and entices breakout shorts to pile in. The violent \"Over\" break traps all those shorts underwater—when price returns to the Left Shoulder, trapped shorts scramble to close at breakeven (buying!) while smart money adds Longs.",
      "Precise Entry, Stop Loss & Target: Entry = Limit order at the Left Shoulder / FVG overlap; Stop Loss = just below the \"Under\" sweep wick; Take Profit = opposing liquidity pool (typically yielding 2.5R to 4.5R!).",
      "Skip If R:R Drops Below 2.0R: If the \"Over\" rally was so huge that the distance from Left Shoulder to SL is massive relative to the next opposing resistance, let the setup go."
    ],
    "example": "BTC forms a 15m Left Shoulder at $48,900, rallies to $49,300, then dives UNDER to $48,550 sweeping PDL. Immediately, buyers surge and close OVER $49,300 up to $49,650 (MSB!). You place a Limit Long at $48,920 (Left Shoulder), SL $48,500 (-$420 = 1R), TP $50,180 (+$1,260 = +3.0R).",
    "ruleEn": "For Strategy S1 (Under-Over), never market-buy the \"Over\" breakout—set a Limit order at the Left Shoulder retest with SL beyond the \"Under\" sweep wick.",
    "mistake": "Entering at the top of the \"Over\" candle with a huge Stop Loss, getting stopped out on the normal retrace right down to the Left Shoulder before the real rally starts.",
    "vocab": [
      [
        "Under-Over / Quasimodo (QM)",
        "Mô hình đảo chiều Quét đáy (Under) → Phá đỉnh (Over) → Retest vai trái"
      ],
      [
        "Left Shoulder Level",
        "Vùng vai trái nơi hội tụ lệnh chờ mua/bán của dòng tiền lớn"
      ],
      [
        "Short Covering",
        "Phe Short bị kẹt phải mua lại để cắt lỗ/hòa vốn, đẩy giá tăng mạnh hơn"
      ],
      [
        "Invalidation Wick",
        "Đỉnh/đáy râu quét thanh khoản dùng làm mốc đặt Stop Loss"
      ]
    ],
    "quiz": {
      "q": "In a Bullish Under-Over pattern, where is the optimal entry and where does the Stop Loss belong?",
      "opts": [
        "Enter at the highest peak of the \"Over\" rally; SL at breakeven",
        "Enter on the pullback to the Left Shoulder / Order Block; SL safely below the \"Under\" sweep wick",
        "Enter before the \"Over\" break happens; no Stop Loss needed"
      ],
      "ans": 1,
      "exp": "Waiting for the pullback to the Left Shoulder maximizes Risk:Reward while the \"Under\" sweep wick marks true structural invalidation."
    }
  },
  "ta-3-5": {
    "chartType": "liquidity_sfp",
    "summaryEn": "Rethink diagonal Trendlines like an institutional trader: understand why retail trendlines act as massive Stop-Loss Liquidity Magnets rather than magic impenetrable walls.",
    "concepts": [
      "Why Diagonal Trendlines Are Subjective: Every trader draws diagonal lines at slightly different angles (wicks vs. bodies, log vs. linear scale). Horizontal levels (PDH/PDL, Range High/Low, POC) are objective and seen identically by algorithms and institutions.",
      "Trendline Liquidity Pools: Whenever price bounces cleanly off a rising diagonal trendline 3 or 4 times, thousands of retail traders buy the 4th touch and stack Stop Losses right underneath the line—creating a giant juicy liquidity pool!",
      "The Classic Trendline Stop-Run: Market makers routinely spike price just THROUGH the trendline to liquidate retail longs (or lure breakout shorts), fill massive orders, and immediately snap price back above the line.",
      "How to Use Trendlines Properly: Treat a clean 3+ touch trendline as a TARGET (liquidity magnet) for your trade—or trade the RECLAIM after a false trendline breakdown rather than blindly putting limit orders on the 4th touch."
    ],
    "example": "SOL bounces along a textbook 15m rising trendline 3 times. On touch #4 at $144, price knifes down to $141.80, wiping out every trendline-buyer’s stop, hits a horizontal 1H Order Block at $141.50, and prints a huge bullish engulfing close back at $144.60. You Long the horizontal OB/reclaim instead of getting hunted on the diagonal line!",
    "ruleEn": "Treat obvious diagonal trendlines as liquidity magnets (targets or sweep-reclaim zones), and always anchor your entries on horizontal structure & Volume Profile levels.",
    "mistake": "Blindly buying the 4th/5th touch of a textbook diagonal trendline with a tight stop directly underneath it, becoming textbook exit liquidity.",
    "vocab": [
      [
        "Trendline Liquidity",
        "Vùng thanh khoản chứa dày đặc lệnh Stop Loss dọc theo đường xu hướng"
      ],
      [
        "Horizontal Structure",
        "Mốc cấu trúc ngang khách quan (đỉnh/đáy cũ, S/R, VAH/VAL)"
      ],
      [
        "False Breakdown Reclaim",
        "Phá giả xuống dưới đường xu hướng rồi bật đóng cửa ngược lên trên"
      ],
      [
        "Liquidity Magnet",
        "Vùng có nhiều Stop Loss thường hút giá chạy về để khớp lệnh lớn"
      ]
    ],
    "quiz": {
      "q": "Why do smart-money traders often view a textbook 4-touch diagonal trendline with caution?",
      "opts": [
        "Because heavy retail Stop Losses accumulate right behind it, making it a prime target for a stop-hunt sweep",
        "Because TradingView deletes trendlines after 4 touches",
        "Because horizontal levels never work in Crypto"
      ],
      "ans": 0,
      "exp": "Obvious retail trendlines cluster Stop Losses right behind them, turning the line into a liquidity magnet rather than guaranteed support."
    }
  },
  "ta-4-1": {
    "chartType": "wyckoff_laws",
    "summaryEn": "Master Wyckoff’s 1st Law (Supply & Demand): learn how order-flow imbalances drive every price movement and how to spot aggressive demand overpowering supply on candlestick and volume charts.",
    "concepts": [
      "The Core Law: When Demand > Supply, price MUST rise to find willing sellers; when Supply > Demand, price MUST fall to find willing buyers; when Supply ≈ Demand, price balances sideways in a range.",
      "Reading Imbalance Directly on Candles: Wide-spread green candles closing near their highs with expanding volume show aggressive Demand lifting all resting asks. Narrow, indecisive candles with long upper wicks show Supply stepping in to cap price.",
      "Test of Supply (Why Low-Volume Pullbacks Are Gold): When price pulls back to support on very LOW volume and small candle spreads, it proves sellers are absent (\"No Supply\"). It takes very little buying pressure to send price surging higher.",
      "Never Confuse High Volume With Bullishness: Massive volume at resistance that fails to push price higher means giant Supply is absorbing eager buyers—a classic bearish warning."
    ],
    "example": "After BTC breaks $48,500 on huge green volume (Demand > Supply), it drifts back to $48,550 over 4 tiny candles on 1/4th of the breakout volume (No Supply test). The next bullish candle triggers a high-conviction Long because sellers failed to show up.",
    "ruleEn": "Look for expanding volume + wide candle bodies in your trade direction, and shrinking volume + small candles on pullbacks (proving Supply/Demand exhaustion).",
    "mistake": "Assuming \"high volume always means buy!\" without checking whether high volume is pushing price up (Demand) or capping price at resistance (Supply absorption).",
    "vocab": [
      [
        "Law of Supply & Demand",
        "Định luật Cung – Cầu (mất cân bằng quyết định hướng đi của giá)"
      ],
      [
        "No Supply / Dry-Up",
        "Cạn cung (nhịp hồi về hỗ trợ với volume rất thấp → dễ bật tăng)"
      ],
      [
        "Candle Spread",
        "Biên độ dao động từ đỉnh đến đáy của một cây nến"
      ],
      [
        "Aggressive Buying/Selling",
        "Lực mua/bán chủ động bằng lệnh Market đẩy giá đi nhanh"
      ]
    ],
    "quiz": {
      "q": "What does a pullback to support with shrinking candle bodies and very low volume signal under Wyckoff’s Law of Supply & Demand?",
      "opts": [
        "Panic institutional selling is beginning",
        "Supply is drying up (\"No Supply\"), favoring a bullish bounce once buyers step back in",
        "The exchange order book is offline"
      ],
      "ans": 1,
      "exp": "Low volume and tiny downward spread during a retest prove minimal selling pressure, setting up a high-probability continuation bounce."
    }
  },
  "ta-4-2": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Apply Wyckoff’s 2nd Law (Cause & Effect): measure the width and duration of a consolidation range (\"Cause\") to estimate the realistic distance of the resulting breakout trend (\"Effect\").",
    "concepts": [
      "Every Big Move Requires Preparation (Cause → Effect): Sideways Accumulation or Distribution is NOT wasted time—it is the fuel tank (\"Cause\") being filled with institutional positions. The subsequent Markup or Markdown trend is the \"Effect\".",
      "Bigger Cause = Bigger Effect: A tiny 30-minute range on a 5m chart can only fuel a small intraday scalp. A multi-day 4H accumulation base with massive traded volume builds enough Cause to fuel a massive +10% to +25% multi-day expansion!",
      "Calibrate Your Take Profit to the Cause: Don’t expect a +8R home-run from a tiny 2-hour pause, and don’t take +0.8R timidly when you caught the exact Spring of a massive 7-day accumulation range!",
      "Time + Volume = Strength of Cause: The longer price absorbs supply inside a well-defined range with steady volume, the cleaner and more explosive the eventual breakout tends to be."
    ],
    "example": "ETH consolidates in a clean 5-day 1H range between $2,350–$2,480 (huge Cause). You catch the Spring entry at $2,360 (SL $2,325). Because the Cause lasted 5 full days, instead of closing 100% at $2,430 (+2R), you take 50% at Range High ($2,475, +3.3R) and hold 50% for the breakout expansion to $2,640 (+8R)!",
    "ruleEn": "Size your Take Profit expectations to the size of the consolidation Cause: small intraday ranges get 2R–2.5R targets; multi-day bases justify holding a runner for 4R–6R+.",
    "mistake": "Expecting massive 10R moonshots from tiny 15-minute consolidations—or cutting a multi-day breakout winner way too early at +1R out of impatience.",
    "vocab": [
      [
        "Law of Cause & Effect",
        "Định luật Nguyên nhân – Kết quả (gom càng lâu, sóng chạy càng xa)"
      ],
      [
        "Consolidation Base",
        "Nền tích lũy đi ngang tạo nhiên liệu cho sóng xu hướng"
      ],
      [
        "Expansion Move",
        "Nhịp mở rộng biên độ mạnh sau khi thoát khỏi nền nén"
      ],
      [
        "Runner Position",
        "Phần khối lượng giữ lại để gồng lời theo sóng lớn sau khi đã chốt 1 phần"
      ]
    ],
    "quiz": {
      "q": "According to Wyckoff’s Law of Cause & Effect, what determines the potential magnitude of a breakout trend?",
      "opts": [
        "The duration and volume size of the preceding sideways Accumulation/Distribution range (Cause)",
        "How many indicators are stacked on the 1-minute chart",
        "The day of the month"
      ],
      "ans": 0,
      "exp": "Larger, longer sideways ranges represent greater institutional position-building (\"Cause\"), which fuels larger directional trends (\"Effect\")."
    }
  },
  "ta-4-3": {
    "chartType": "wyckoff_laws",
    "summaryEn": "Master Wyckoff’s 3rd Law (Effort vs. Result)—the ultimate institutional footprint—by spotting when massive Volume (\"Effort\") fails to move price (\"Result\"), exposing hidden absorption.",
    "concepts": [
      "Harmony vs. Divergence Between Volume and Price: In normal harmony, BIG Volume (Effort) produces a BIG candle move (Result). Whenever BIG Volume produces a TINY candle body or long rejection wick (Small Result), you have discovered a massive institutional footprint!",
      "Absorption at Support (Bullish Effort vs. Result): Price crashes into 4H support with the biggest red volume spike of the week, yet the candle closes near its middle/high and the next candle fails to drop further. Translation: retail panicked and market-sold, while a whale absorbed 100% of those sells with hidden Limit Buys!",
      "Absorption at Resistance (Bearish Effort vs. Result): Price spikes into resistance on huge green volume, yet makes almost no net upward progress (squat candle / long upper wick). Big Limit Sellers are capping every aggressive buyer.",
      "Combine With Location: Effort vs. Result divergences are meaningless in random chop—they become lethal trading signals right at HTF Support/Resistance, PDH/PDL, and Wyckoff Spring/UTAD events."
    ],
    "example": "BTC dumps into $48,000 support printing a 3x-average volume bar, yet price only moves down $90 and closes with a long lower wick (huge Effort, tiny bearish Result). You recognize institutional buy-absorption, wait for a 5m shift above $48,250, and enter Long with SL at $47,920 for a clean +3.5R bounce.",
    "ruleEn": "Whenever you see abnormal Volume spikes at a key level that fail to advance price, NEVER chase the spike—prepare to trade in the OPPOSITE direction once absorption confirms.",
    "mistake": "Seeing a gigantic red volume bar at support and panic-shorting right into institutional limit-buy absorption, getting squeezed immediately.",
    "vocab": [
      [
        "Effort vs. Result",
        "Nỗ lực (Volume) so với Kết quả (biên độ thân nến thực tế)"
      ],
      [
        "Absorption",
        "Sự hấp thụ (cá mập đặt Limit nuốt trọn lực bán/mua hoảng loạn)"
      ],
      [
        "Squat Candle",
        "Cây nến thân hẹp nhưng Volume cực lớn (dấu hiệu đụng tường thanh khoản)"
      ],
      [
        "Harmony vs. Divergence",
        "Đồng thuận (Volume to + Nến dài) vs. Phân kỳ (Volume to + Nến cụt)"
      ]
    ],
    "quiz": {
      "q": "Price hits major 4H resistance with a massive 3x-average green volume spike, yet the candle closes with a tiny body and long upper wick. What does Effort vs. Result tell you?",
      "opts": [
        "Buyers have zero opposition and price will instantly double",
        "Heavy institutional Limit Sellers are absorbing aggressive breakout buyers—a bearish reversal warning",
        "Volume data is broken and should be ignored"
      ],
      "ans": 1,
      "exp": "Huge buying Effort yielding almost no upward Result at resistance exposes heavy passive supply absorbing the breakout."
    }
  },
  "ta-4-4": {
    "chartType": "wyckoff_laws",
    "summaryEn": "Put Effort vs. Result into live intraday execution—pairing Squat Candles, Absorption Wicks, and Spot CVD Divergence right at key support/resistance for Strategy S2 entries.",
    "concepts": [
      "The 3-Candle Absorption Sequence: (1) Exhaustion candle slams into HTF Support/Resistance on ultra-high volume, (2) Next candle fails to make meaningful new progress despite still-elevated volume (\"Stopping Volume\"), and (3) Reversal candle breaks back with clean body close.",
      "Confirm With Spot CVD (Order Flow Superpower): If Futures/Market sellers hammer a support level (CVD falling sharply) while price stops dropping and holds flat, passive Limit Buyers are absorbing every single sell order—virtually guaranteeing an upside snapback!",
      "Exact Stop Loss Placement: Because institutional limit orders defended that exact absorption wick, place your Stop Loss just beyond that wick. If price slices through it with ease, absorption failed and you exit cheaply at -1R.",
      "High-Probability Targets: Trapped traders who fueled the giant absorption volume are now stuck on the wrong side—target their Stop Losses at the nearest swing high/low or opposite range boundary."
    ],
    "example": "On XAUUSD 15m at $2,650 support: Candle 1 drops hard on highest volume of the session; Candle 2 pokes $2,648.50 on high volume and closes green at $2,652.20 (Stopping Volume + Absorption!). You Long at $2,652.50, SL $2,647.50 (-1R), TP $2,667.50 (+3R) as trapped shorts cover.",
    "ruleEn": "At key HTF levels, wait for Stopping Volume + a close rejecting the extreme (ideally backed by CVD absorption) before entering—SL goes tightly beyond the absorption wick.",
    "mistake": "Jumping in during Candle 1 BEFORE the candle closes—only to discover volume was genuine continuation selling, not absorption.",
    "vocab": [
      [
        "Stopping Volume",
        "Khối lượng hãm đà (volume cực lớn xuất hiện chặn đứng xu hướng giảm)"
      ],
      [
        "Passive Limit Buyers",
        "Phe mua đặt lệnh Limit chờ gom thụ động tại vùng hỗ trợ"
      ],
      [
        "Trap & Snapback",
        "Bẫy phe phá vỡ rồi giật ngược mạnh khi họ buộc phải cắt lỗ"
      ],
      [
        "Validation Close",
        "Cây nến đóng cửa xác nhận lực hấp thụ đã chiến thắng"
      ]
    ],
    "quiz": {
      "q": "Why must you wait for the absorption candle to CLOSE (and ideally see follow-through) before entering an Effort vs. Result trade?",
      "opts": [
        "Because high volume mid-candle could simply be a genuine high-momentum breakdown with zero absorption",
        "Because exchanges block orders during the first 10 minutes of a candle",
        "Because Stopping Volume only works on weekly charts"
      ],
      "ans": 0,
      "exp": "High volume + large full body = continuation harmony, NOT absorption. You need the candle close to confirm price stalled or rejected."
    }
  },
  "ta-4-5": {
    "chartType": "three_push",
    "summaryEn": "Spot Trend Climax & Blow-Off Exhaustion (Selling Climax / Buying Climax) so you take profit INTO retail euphoria instead of FOMO-buying the literal final candle of a move.",
    "concepts": [
      "What a Climax Looks Like: After an already extended trend, price suddenly goes vertical—printing the largest candle spread AND the highest volume bar of the entire trend. Beginners think \"it’s going to the moon!\" while smart money uses that panic liquidity to exit.",
      "Buying Climax (BC) vs. Selling Climax (SC): A Buying Climax marks late FOMO longs + forced short liquidations at the end of a rally, typically followed by an Automatic Reaction (AR) downward. A Selling Climax marks retail capitulation + forced long liquidations at the bottom, followed by a sharp Automatic Rally (AR).",
      "Climax = Take Profit Signal First, Reversal Warning Second: If you are ALREADY riding a winning trend trade and spot a giant vertical climax candle on 3x volume, scale out 50%–75% immediately! Never add size into a climax.",
      "Do NOT Instantly Fade Without a Trigger: Climaxes can print one final aftershock wick. Wait for the Automatic Reaction + Secondary Test (or 3-Push + Divergence) before entering an aggressive counter-trend reversal."
    ],
    "example": "After SOL rallies from $125 to $152 over 2 days, a sudden news tweet sends SOL vertically from $152 to $163 in one 15m candle on 5x average volume (Buying Climax!). You close your remaining Long runner at $161 (+6R), refuse to FOMO-long, and wait for the AR drop to $155 + weak retest at $160 for a clean S6 Short back to $148.",
    "ruleEn": "Treat vertical 3x-volume Climax candles after an extended trend as an immediate Take-Profit / No-FOMO warning—wait for the Automatic Reaction & retest before fading.",
    "mistake": "Seeing a massive vertical breakout candle after a 3-day rally and market-buying at the absolute peak of a Buying Climax.",
    "vocab": [
      [
        "Buying Climax (BC)",
        "Cao trào mua cuối sóng tăng (volume kỷ lục + FOMO cực độ)"
      ],
      [
        "Selling Climax (SC)",
        "Cao trào bán tháo hoảng loạn cuối sóng giảm (capitulation)"
      ],
      [
        "Capitulation",
        "Đầu hàng xả sạch vị thế của đám đông ở đúng vùng đáy"
      ],
      [
        "Automatic Reaction (AR)",
        "Nhịp bật ngược kỹ thuật đầu tiên ngay sau cao trào"
      ]
    ],
    "quiz": {
      "q": "If you are holding a profitable Long from earlier in a trend and price suddenly prints a giant vertical candle on 4x average volume, what is the smartest action?",
      "opts": [
        "Double your leverage and add more Longs right at the top",
        "Scale out a large portion of profit into the Buying Climax liquidity and tighten your trailing stop",
        "Remove your Stop Loss permanently"
      ],
      "ans": 1,
      "exp": "Climax candles offer peak exit liquidity for smart money—scaling out profits locks in gains before the sharp Automatic Reaction snaps back."
    }
  },
  "ta-4-6": {
    "chartType": "wyckoff_laws",
    "summaryEn": "Combine all 3 Wyckoff Laws—Supply & Demand, Cause & Effect, and Effort vs. Result—into a unified 15-second institutional filter before clicking any trade.",
    "concepts": [
      "The 3-Law Pre-Trade Checklist: Before pulling the trigger on any setup, run the 3 Wyckoff questions: (1) Supply & Demand — Is aggressive flow favoring my direction and drying up on pullbacks? (2) Cause & Effect — Is the range/base big enough to justify my 2.5R+ target? (3) Effort vs. Result — Is volume confirming my breakout or revealing hidden absorption against me?",
      "Example of Full 3-Law Alignment (A+ Setup): A 4-day range (big Cause) sweeps Range Low on massive volume with a tiny downward close (bullish Effort vs. Result absorption), breaks back up on strong volume, and tests Range Low on tiny volume (No Supply). All 3 laws scream LONG!",
      "Example of 3-Law Conflict (Skip Setup!): A tiny 20-minute triangle (tiny Cause) breaks resistance on shrinking volume (weak Demand) right into a 4H absorption wick (bearish Effort vs. Result). Skip immediately—even if an indicator says buy!",
      "Timeless Across Every Asset: Richard Wyckoff documented these laws in the 1930s stock market—and they work identically on 2026 BTC Perpetuals and XAUUSD because human greed, fear, and institutional liquidity needs never change."
    ],
    "example": "On BTC 15m, you spot a breakout above $50,000. Quick 3-Law check: Cause = 3-day tight base (✓), Supply/Demand = strong full green candle + weak volume pullback (✓), Effort vs. Result = no upper-wick squat absorption at $50,200 (✓). All 3 pass → Green light to execute!",
    "ruleEn": "Run the 3-Law Wyckoff Filter (Supply/Demand + Cause/Effect + Effort/Result) on every A+ trade candidate—if Volume/Effort contradicts your bias, pass the trade.",
    "mistake": "Memorizing textbook chart patterns visually while completely turning off the Volume histogram, missing the 3 Wyckoff laws that explain WHY patterns succeed or fail.",
    "vocab": [
      [
        "3-Law Confluence",
        "Hội tụ đủ cả 3 định luật Wyckoff trước khi bấm lệnh"
      ],
      [
        "Institutional Footprint",
        "Dấu chân dòng tiền lớn lộ rõ qua tương quan Giá & Volume"
      ],
      [
        "Volume Confirmation",
        "Sự xác nhận của khối lượng giao dịch đối với cú phá vỡ"
      ],
      [
        "Setup Filter",
        "Bộ lọc loại bỏ các kèo chất lượng thấp (B/C) để chỉ đánh kèo A+"
      ]
    ],
    "quiz": {
      "q": "Which combination represents full 3-Law Wyckoff alignment for a Long trade?",
      "opts": [
        "Large sideways base (Cause) + bullish absorption at support (Effort vs. Result) + low-volume retest (No Supply)",
        "Tiny 5-minute pause + giant upper-wick selling volume at resistance",
        "Shrinking volume breakout right into a 4H supply zone"
      ],
      "ans": 0,
      "exp": "When Cause, Effort vs. Result absorption, and Supply/Demand all align, institutional flow is strongly behind your trade."
    }
  },
  "ta-4-7": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Learn the 7 core Wyckoff Accumulation Events (PS, SC, AR, ST, Spring, SOS, LPS) and their Distribution mirrors—focusing on the exact 2 events that pay the highest Risk:Reward.",
    "concepts": [
      "Events 1–4 Define the Trading Range (Do NOT Trade Yet!): Preliminary Support (PS) slows the drop; Selling Climax (SC) marks panic capitulation; Automatic Rally (AR) sets the Range High; Secondary Test (ST) retests the SC area on lower volume, confirming the range boundaries.",
      "Event 5 — The SPRING (or UTAD in Distribution): The ultimate liquidity trap! Price deliberately dips BELOW the Trading Range support to sweep retail stops and shake out weak hands, then snaps swiftly back inside the range. This is Entry #1 (highest R:R, 3R–6R!).",
      "Event 6 — Sign of Strength (SOS / SOW): A powerful, wide-spread rally on expanding volume that breaks decisively out of the top of the Trading Range, proving Demand has completely won.",
      "Event 7 — Last Point of Support (LPS / LPSY): The calm, lower-volume pullback resting right on top of the broken Range High (or mid-range OB) after SOS. This is Entry #2 (highest Win Rate, safest confirmation!)."
    ],
    "example": "ETH dumps to $2,200 (SC), bounces to $2,340 (AR), retests $2,215 on lighter volume (ST), chops for 2 days, then suddenly drops to $2,175 on high volume and closes a 1H candle right back at $2,225 (SPRING!). Entry #1 Long at $2,225, SL $2,168. Later ETH blasts to $2,390 (SOS) and dips gently to $2,345 (LPS) for Entry #2!",
    "ruleEn": "Use PS/SC/AR/ST purely to draw your range box; focus your real capital exclusively on the 2 money-making events: Spring/UTAD (Entry 1) and LPS/LPSY (Entry 2).",
    "mistake": "Trying to predict and trade every single bounce inside Phase B (the messy middle of the range) instead of waiting patiently for the Spring or LPS.",
    "vocab": [
      [
        "SC / AR / ST",
        "Cao trào bán (SC), Hồi tự động (AR) và Kiểm định lần hai (ST)"
      ],
      [
        "Spring / UTAD",
        "Cú đâm giả quét đáy (Tích lũy) / quét đỉnh (Phân phối) ở Phase C"
      ],
      [
        "SOS (Sign of Strength)",
        "Tín hiệu sức mạnh phá vỡ rõ ràng lên khỏi biên trên"
      ],
      [
        "LPS (Last Point of Support)",
        "Điểm hỗ trợ cuối cùng (nhịp test an toàn sau khi đã phá vỡ)"
      ]
    ],
    "quiz": {
      "q": "Among all 7 Wyckoff Events, which TWO provide the highest-EV trading entries?",
      "opts": [
        "Preliminary Support (PS) and Selling Climax (SC)",
        "Spring / UTAD (high R:R trap entry) and LPS / LPSY (high-confirmation pullback entry)",
        "Every random mid-range bounce between ST and SOS"
      ],
      "ans": 1,
      "exp": "Spring/UTAD captures the exact institutional stop-run at the range edge, while LPS/LPSY confirms breakout acceptance with minimal risk."
    }
  },
  "ta-4-8": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Execute Wyckoff Event Entry #1 (Trading the Spring & UTAD) with surgical precision—covering exact trigger closes, Stop Loss placement, and invalidation rules for Strategy S2.",
    "concepts": [
      "Two Ways to Enter a Spring/UTAD: (1) Aggressive Reclaim Entry — enter immediately when the 15m/1H candle that swept below Range Low closes firmly back INSIDE the range with absorption volume; (2) Test-of-Spring Entry — wait for a smaller, low-volume dip back toward the Spring low (higher Win Rate, tighter SL!).",
      "What Makes a Spring A+ vs. Fake?: An A+ Spring dips slightly below support, prints elevated volume or CVD bullish divergence, and snaps back inside QUICKLY (1–3 candles). If price lingers outside below support for 6+ candles, that’s acceptance—NOT a Spring!",
      "Stop Loss & Scaling Plan: Put SL just below the Spring wick (or above the UTAD wick). Take 40%–50% profit at the opposite side of the range (AR / Range High) to lock in 2R–3R, move SL to Breakeven, and let the rest run for the Phase E breakout!",
      "UTAD Mirror for Shorts: In Distribution, price pokes ABOVE Range High trapping breakout longs, snaps back below Range High, and gives a razor-sharp Short targeting Range Low (SOW) and Markdown."
    ],
    "example": "BTC ranges $48,200–$49,600 for 36 hours. At NY Open, BTC dumps to $47,940 on huge volume, then closes the 15m candle right back at $48,320 (Spring!). You enter Long at $48,320, SL $47,890 (-1R), TP1 $49,550 (+2.86R, 50% off + BE), and ride the remaining 50% as BTC breaks out to $50,600 (+5.3R)!",
    "ruleEn": "Only trade a Spring/UTAD if price reclaims the range boundary within 1–3 candles; cancel the setup immediately if 2+ candles close solidly outside the boundary.",
    "mistake": "Blindly placing Limit Buy orders underneath Range Low BEFORE price reclaims—getting run over when a real breakdown continues straight down -8%.",
    "vocab": [
      [
        "Spring Reclaim Entry",
        "Vào lệnh ngay khi nến quét đáy đóng cửa thu hồi vào trong biên"
      ],
      [
        "Test of Spring",
        "Nhịp quay lại kiểm định nhẹ vùng Spring với volume thấp"
      ],
      [
        "UTAD (Upthrust After Distribution)",
        "Cú đâm vượt giả đỉnh phân phối để bẫy phe Long trước khi xả"
      ],
      [
        "Quick Snapback",
        "Tốc độ rút ngược nhanh vào biên (dấu hiệu bẫy thanh khoản thật)"
      ]
    ],
    "quiz": {
      "q": "What tells you a breakdown below Range Low is a REAL Markdown rather than a tradable Wyckoff Spring?",
      "opts": [
        "Price snaps back inside the range on the very same candle",
        "Multiple consecutive candles close solidly BELOW Range Low and retest it from underneath as resistance",
        "Volume spikes briefly with a long lower wick"
      ],
      "ans": 1,
      "exp": "A true Spring reclaims the range swiftly. Multiple closes outside the boundary confirm acceptance and invalidate the Spring thesis."
    }
  },
  "ta-4-9": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Execute Wyckoff Event Entry #2 (Trading the SOS/SOW → LPS/LPSY)—the highest-confirmation institutional entry for traders who prefer waiting until the breakout is already proven.",
    "concepts": [
      "Why LPS / LPSY Is the Safest Wyckoff Entry: If you missed the Spring—or prefer maximum confirmation—wait for the Sign of Strength (SOS) to blast cleanly ABOVE Range High on strong volume. Now there is zero doubt whether the range was Accumulation or Distribution!",
      "How to Spot a Textbook LPS (Last Point of Support): Following the SOS breakout, price pulls back gently on SHRUNKEN volume toward the former Range High (S/R Flip), 15m EMA 20, or the origin Order Block of the SOS rally. The low holds cleanly above prior lows.",
      "LPSY Mirror for Distribution Shorts: After a heavy Sign of Weakness (SOW) slices below Range Low, wait for the weak, low-volume dead-cat bounce back up to broken Range Low (LPSY) and Short cleanly into the Phase E Markdown.",
      "Tighter Risk, Fast Expansion: Because Phase D→E is the fastest part of the Wyckoff cycle, LPS entries often trigger rapid markups with very little drawdown and clean 2.5R–4R payoffs."
    ],
    "example": "After Accumulation between $2,350–$2,450, ETH blasts up to $2,520 (SOS) on huge green volume. You refuse to chase $2,520. Four hours later, ETH drifts down to $2,458 (former Range High + EMA 20) on tiny volume and prints a bullish engulfing candle (LPS!). Entry Long $2,465, SL $2,430 (-1R), TP $2,570 (+3R).",
    "ruleEn": "If you miss the Spring, NEVER chase the SOS breakout candle—place alerts on the former Range High and enter calmly on the low-volume LPS pullback.",
    "mistake": "Chasing the giant green SOS candle 4% above Range High, only to panic-sell at a loss during the completely normal LPS pullback to Range High.",
    "vocab": [
      [
        "LPS / LPSY",
        "Điểm hỗ trợ cuối (Long) / Điểm cung cuối (Short) ngay trước sóng Phase E"
      ],
      [
        "S/R Flip",
        "Kháng cự cũ sau khi phá vỡ chuyển thành hỗ trợ mới (và ngược lại)"
      ],
      [
        "Dead-Cat Bounce",
        "Nhịp hồi yếu volume thấp sau cú sập mạnh (thường tạo điểm Short LPSY)"
      ],
      [
        "Phase D → E Transition",
        "Giai đoạn chuyển giao thoát hẳn khỏi Range vào xu hướng chính"
      ]
    ],
    "quiz": {
      "q": "What volume behavior do you want to see during a healthy LPS pullback after an SOS breakout?",
      "opts": [
        "Massive panic-selling volume larger than the SOS breakout itself",
        "Shrinking, light volume showing lack of selling pressure as price tests former resistance as support",
        "Zero price movement for 10 days"
      ],
      "ans": 1,
      "exp": "Light volume on the LPS pullback proves sellers are exhausted while the former Range High holds as new institutional support."
    }
  },
  "ta-4-10": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Decode every Wyckoff acronym (PS, SC, AR, ST, UT, UTAD, Spring, SOS, SOW, LPS, LPSY, JAC, BU) in plain English so you can read institutional charts fluently without confusion.",
    "concepts": [
      "Accumulation Acronyms (Bottoming): PS (Preliminary Support — first buyers step in), SC (Selling Climax — panic bottom), AR (Automatic Rally — short-covering bounce defining ceiling), ST (Secondary Test — calmer retest of SC), Spring (stop-hunt below floor), SOS (Sign of Strength — strong breakout), JAC / BU (Jump Across the Creek / Back-Up — breaking & retesting resistance), LPS (Last Point of Support).",
      "Distribution Acronyms (Topping): PSY (Preliminary Supply), BC (Buying Climax — FOMO peak), AR (Automatic Reaction — sharp drop setting floor), ST (Secondary Test of peak), UT (Upthrust — fakeout in Phase B), UTAD (Upthrust After Distribution — final stop-hunt trap in Phase C), SOW (Sign of Weakness — heavy breakdown), LPSY (Last Point of Supply — weak bounce before crash).",
      "Don’t Memorize Letters Robotically—Read the STORY!: You do not get paid for putting 14 textbook labels on TradingView. Every label simply answers one question: \"Are institutions absorbing supply to mark price UP, or distributing inventory to mark price DOWN?\"",
      "Focus on the 4 Action Labels: If you simplify Wyckoff down to just **Range Boundaries (SC/AR)**, **Trap (Spring/UTAD)**, **Break (SOS/SOW)**, and **Retest (LPS/LPSY)**, you capture 95% of the profitability with 10% of the complexity!"
    ],
    "example": "Instead of getting tangled in 12 labels on a BTC 15m chart, you simply draw Range High (AR), Range Low (SC), wait for the Trap (Spring below SC), and trade the Reclaim or the Back-Up/LPS above AR.",
    "ruleEn": "Simplify Wyckoff terminology into 4 actionable milestones on your chart: Range Floor/Ceiling → Liquidity Trap (Spring/UTAD) → Break (SOS/SOW) → Retest (LPS/LPSY).",
    "mistake": "Spending 45 minutes labeling every minor 5m wiggle as \"ST in Phase B\" while missing the obvious horizontal Liquidity Sweep and MSB right in front of you.",
    "vocab": [
      [
        "JAC (Jump Across the Creek)",
        "Cú nhảy vượt rào kháng cự trên bằng lực mua mạnh"
      ],
      [
        "BU (Back-Up)",
        "Nhịp lùi lại kiểm định bờ kháng cự vừa vượt qua (tương tự LPS)"
      ],
      [
        "PSY / BC",
        "Cung sơ bộ và Cao trào mua trong cấu trúc Phân phối"
      ],
      [
        "SOW (Sign of Weakness)",
        "Tín hiệu suy yếu phá thủng biên dưới bằng volume bán lớn"
      ]
    ],
    "quiz": {
      "q": "In Wyckoff Distribution, what is the bearish mirror image of a bullish \"Spring\"?",
      "opts": [
        "UTAD (Upthrust After Distribution)",
        "Preliminary Support (PS)",
        "Jump Across the Creek (JAC)"
      ],
      "ans": 0,
      "exp": "UTAD pokes briefly above Range High to trap breakout longs before snapping back inside—the exact bearish mirror of an Accumulation Spring."
    }
  },
  "ta-4-11": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Navigate all 5 Wyckoff Phases (A through E) inside a Trading Range so you know when to sit out messy chop (Phase B) and when to strike hard (Phases C, D, and E).",
    "concepts": [
      "Phase A — Stopping the Prior Trend: Consists of PS, SC/BC, AR, and ST. The prior trend hits a wall and transitions into a sideways range. Action: OBSERVE and draw the Range High & Range Low.",
      "Phase B — Building the Cause (The Chop Zone): Institutions spend days/hours absorbing inventory and creating fake moves inside the range (secondary tests & minor upthrusts). Action: Either trade strict Range Extremes (S4) or STAY PATIENT—this is where impatient traders get chopped!",
      "Phase C — The Final Test / Liquidity Trap (Spring or UTAD): Smart money runs one final sweep outside the range to test if any opposing supply/demand remains and grab stop-loss liquidity. Action: STRIKE! Entry #1 (S2) with highest R:R.",
      "Phase D & Phase E — Breakout Within Range → Full Trend Expansion: In Phase D, SOS/SOW breaks the range and LPS/LPSY offers Entry #2. In Phase E, price leaves the range completely and enters Trending Mode (switch to Strategy S5!)."
    ],
    "example": "On XAUUSD 1H: Monday prints SC + AR (Phase A). Tuesday chops noisily inside $2,640–$2,665 (Phase B—you stay patient!). Wednesday London Open sweeps $2,636 and snaps back to $2,644 (Phase C Spring → Long!). Thursday breaks $2,665 and retests $2,666 (Phase D LPS → Add/Re-enter), rallying to $2,715 (Phase E).",
    "ruleEn": "Avoid overtrading messy Phase B chop; concentrate your risk in Phase C (Spring/UTAD) and Phase D (LPS/LPSY) where asymmetry and directional clarity peak.",
    "mistake": "Burning through 5 Stop Losses guessing breakout directions during Phase B, leaving yourself tilted and afraid to pull the trigger when the real Phase C Spring finally arrives.",
    "vocab": [
      [
        "Phase A (Stopping Action)",
        "Pha A: Chặn đứng xu hướng cũ và thiết lập 2 biên Range"
      ],
      [
        "Phase B (Building Cause)",
        "Pha B: Tích lũy nhiên liệu đi ngang (nhiều nhiễu, cần kiên nhẫn)"
      ],
      [
        "Phase C (The Test / Trap)",
        "Pha C: Cú quét bẫy cuối cùng Spring/UTAD (điểm vào RR cao nhất)"
      ],
      [
        "Phase D & E (Trend Launch)",
        "Pha D & E: Xác nhận phá biên, test LPS và chạy xu hướng mạnh"
      ]
    ],
    "quiz": {
      "q": "In which Wyckoff Phase do impatient traders lose the most money due to choppy false moves?",
      "opts": [
        "Phase B (Building the Cause inside the middle of the range)",
        "Phase E (clean trending expansion)",
        "Phase D (confirmed LPS retest)"
      ],
      "ans": 0,
      "exp": "Phase B is deliberately choppy as institutions quietly accumulate/distribute. Patience in Phase B preserves capital for Phase C and D."
    }
  },
  "ta-4-12": {
    "chartType": "wyckoff_spring",
    "summaryEn": "Recognize classic Horizontal Wyckoff Structures (flat parallel ranges) and understand why clean horizontal boundaries produce the most reliable Springs, UTADs, and AMT setups.",
    "concepts": [
      "Why Horizontal Ranges Are Trader Gold: Flat, well-defined horizontal support and resistance create obvious Equal Highs and Equal Lows—concentrating retail Stop Losses at exact price lines that institutions love to sweep cleanly.",
      "Accumulation vs. Re-Accumulation (Horizontal): Both look like flat boxes, but Re-Accumulation forms mid-uptrend with NO big Selling Climax—usually shallower, faster, and higher probability of breaking UP with the dominant HTF trend.",
      "Horizontal Trading Execution Blueprint: Mark the exact horizontal Range High (AR) and Range Low (SC/ST). Never guess inside the box; wait for either a Sweep & Reclaim of the flat boundary (Spring/UTAD) or a clean Break & Retest (SOS → LPS).",
      "Combine Horizontal Wyckoff + Volume Profile (S2 + S4 Fusion): On a flat horizontal range, Wyckoff’s Range High/Low almost always overlap neatly with AMT’s VAH/VAL, giving you double institutional confirmation!"
    ],
    "example": "BTC forms a crisp horizontal Re-Accumulation box between $48,800–$50,000 inside a 4H uptrend. VAH sits at $49,920 and VAL at $48,850. Price sweeps down to $48,620, reclaims $48,880 on high volume (Spring + VAL Reclaim!), launching straight to $50,000 (TP1) and $51,600 (TP2).",
    "ruleEn": "Prioritize clean Horizontal Wyckoff Ranges that align with Volume Profile VAH/VAL—they offer the sharpest invalidation levels and cleanest Stop-Run traps.",
    "mistake": "Forcing a Wyckoff label onto chaotic, unstructured jagged price action where no clear horizontal Range High or Range Low actually exists.",
    "vocab": [
      [
        "Horizontal Structure",
        "Cấu trúc đi ngang phẳng với 2 biên hỗ trợ/kháng cự song song"
      ],
      [
        "Equal Highs / Equal Lows",
        "Các đỉnh/đáy ngang bằng nhau chứa cụm thanh khoản cực lớn"
      ],
      [
        "Re-Accumulation Box",
        "Hộp tích lũy ngang nằm giữa xu hướng tăng lớn"
      ],
      [
        "Double Confluence (S2+S4)",
        "Hợp lưu giữa biên Wyckoff và vùng giá trị VAH/VAL"
      ]
    ],
    "quiz": {
      "q": "Why do Horizontal Wyckoff structures generally offer cleaner Spring/UTAD trades than messy diagonal patterns?",
      "opts": [
        "Flat boundaries create objective Equal Highs/Lows where retail Stop Losses cluster tightly, leading to crisp sweep-and-reclaim reactions",
        "Horizontal structures never break out",
        "Exchanges charge zero fees inside horizontal boxes"
      ],
      "ans": 0,
      "exp": "Objective flat levels concentrate liquidity tightly so institutions sweep and reclaim them with unmistakable precision."
    }
  },
  "ta-4-13": {
    "chartType": "range_breakout",
    "summaryEn": "Identify Sloping Wyckoff Structures (upward-sloping accumulation / downward-sloping distribution channels) and avoid getting fooled when a range drifts instead of staying flat.",
    "concepts": [
      "Not Every Wyckoff Range Is Perfectly Flat: In very strong bullish demand, Accumulation slopes UPWARD (higher lows and slightly higher highs) because eager buyers refuse to let price return all the way to the original SC floor. Conversely, intense supply creates downward-sloping Distribution.",
      "Why Beginners Misread Sloping Structures: An upward-sloping Accumulation channel looks like a \"bearish rising wedge\", tricking retail traders into shorting it—only for price to explode UPWARD when the Spring sweeps the lower channel!",
      "How to Read the True Bias Inside a Sloping Structure: Ignore the pattern name and read **Effort vs. Result + Volume**: if dips toward the lower edge get absorbed on high volume while rallies travel easily, it is upward-sloping Accumulation. If bounces into the upper edge stall on heavy supply, it is sloping Distribution.",
      "Wait for Horizontal Confirmation: Even in a sloping structure, anchor your final execution on a horizontal swing break (MSB / SOS) or a sharp sweep-and-reclaim of the most recent horizontal swing low/high."
    ],
    "example": "ETH drifts slowly upward in a tight sloping channel ($2,400 → $2,460) while dips keep getting absorbed by rising Spot CVD. Retail shorts the \"rising wedge\", price dips briefly below the lower channel to $2,425 (sloping Spring), reclaims $2,442, and explodes vertically to $2,610!",
    "ruleEn": "When a range slopes, NEVER judge bias by textbook wedge shapes alone—use Volume, Absorption, and HTF Trend to tell Sloping Accumulation apart from Distribution.",
    "mistake": "Blindly shorting every upward-sloping channel as a \"rising wedge\" inside a strong Crypto bull trend without waiting for a bearish MSB.",
    "vocab": [
      [
        "Sloping Structure",
        "Cấu trúc tích lũy/phân phối có độ dốc nghiêng thay vì đi ngang phẳng"
      ],
      [
        "Rising Wedge Trap",
        "Cái bẫy nêm tăng (thực chất là tích lũy dốc lên vì cầu quá khỏe)"
      ],
      [
        "Dynamic Channel Absorption",
        "Lực hấp thụ nâng dần đáy dọc theo kênh giá"
      ],
      [
        "Horizontal Anchor",
        "Lấy mốc đỉnh/đáy ngang gần nhất làm điểm xác nhận MSB an toàn"
      ]
    ],
    "quiz": {
      "q": "Why does an upward-sloping Wyckoff Accumulation structure form instead of a flat horizontal box?",
      "opts": [
        "Because underlying institutional demand is so aggressive that buyers step in progressively higher, refusing to let price revisit the lowest lows",
        "Because sellers have complete control of the market",
        "Because charting software tilted the screen"
      ],
      "ans": 0,
      "exp": "Aggressive underlying demand lifts consecutive lows higher, creating a sloping accumulation structure that often catches wedge-shorters completely off guard."
    }
  },
  "ta-5-1": {
    "chartType": "range_breakout",
    "summaryEn": "Draw clean, high-probability Support & Resistance (S/R) ZONES—not cluttered 20-line spiderwebs—by focusing on levels where strong impulsive moves originated and flipped.",
    "concepts": [
      "S/R Are ZONES, Never Single-Cent Magic Lines: Because institutional orders fill across a band of prices, draw compact S/R boxes/zones covering the candle bodies and wicks of major turning points rather than getting shaken out over a $5 miss.",
      "The 3 Criteria of a Major S/R Level: (1) Origin of a STRONG impulsive move away from that price, (2) Visible on Higher Timeframes (Daily / 4H / 1H) with multiple clear reactions, and (3) Clean **S/R Flip** history (former resistance becoming support, or vice versa).",
      "Less Is More (Max 3–4 Active Zones): If your chart has 15 horizontal lines, price is ALWAYS touching a line and your levels mean nothing. Keep only the closest major Resistance above, major Support below, and the key Mid/Flip level in between.",
      "Fresh Zones Are Stronger Than Over-Tested Zones: Every time price slams into a support zone, resting buy orders get consumed. The 1st and 2nd tests are strongest; by the 4th–5th tight test, support is weakened and primed to break!"
    ],
    "example": "On BTC 4H, $48,000 acted as resistance twice last week, then broke cleanly to $51,200 (strong impulse!). You mark ONE crisp $47,900–$48,150 S/R Flip zone. When BTC pulls back 3 days later into $48,050 for its FIRST fresh retest, institutional bids defend it immediately for a +3.2R rally.",
    "ruleEn": "Keep at most 3–4 clean HTF S/R Zones on your chart—prioritizing fresh S/R Flip levels that launched strong impulsive moves.",
    "mistake": "Drawing 20 thin lines across every tiny 15m wiggle, or blindly buying the 5th weak tap of an exhausted support level right before it collapses.",
    "vocab": [
      [
        "Support & Resistance Zone",
        "Vùng hỗ trợ / kháng cự (dải giá thay vì 1 đường kẻ mỏng)"
      ],
      [
        "S/R Flip",
        "Chuyển đổi vai trò: Kháng cự phá qua thành Hỗ trợ (rất uy tín)"
      ],
      [
        "Fresh / Untested Zone",
        "Vùng giá mới chưa bị chạm lại lần nào (còn đầy lệnh chờ)"
      ],
      [
        "Order Depletion",
        "Sự cạn kiệt lệnh chờ khi vùng cản bị test quá nhiều lần"
      ]
    ],
    "quiz": {
      "q": "What typically happens when a Support level is tested 5 times in rapid succession with lower bounces each time?",
      "opts": [
        "It becomes 5 times stronger and impossible to break",
        "Resting buy orders are being depleted—increasing the probability of a breakdown",
        "It automatically turns into an uptrend"
      ],
      "ans": 1,
      "exp": "Each touch consumes resting Limit Buy orders at support. Repeated tight taps with weakening bounces signal absorption by sellers and impending breakdown."
    }
  },
  "ta-5-2": {
    "chartType": "bos_msb",
    "summaryEn": "Execute Simple S/R Reversals cleanly without overcomplicating your chart—combining HTF S/R Flip zones with clean rejection candles and LTF confirmation.",
    "concepts": [
      "Keep Execution Simple When Structure Is Obvious: You don’t need 10 exotic indicators when price approaches a clean 4H S/R zone. A simple reversal needs only 3 steps: HTF Zone Arrival → Rejection Signal → Clear Risk:Reward to the next opposing zone.",
      "Touch-and-Go vs. Confirmation Reversal: On a fresh HTF S/R Flip aligned with the main trend, a clean rejection candle (Pinbar / Engulfing) on 15m is often enough to enter. Against the main trend, ALWAYS demand an LTF Structure Break (MSB) first!",
      "Check Space to Target (Free Air): Before entering any reversal off Support, measure the exact distance to the nearest overhead Resistance. If Resistance sits only 1.1R away, pass—demand at least 2.0R–2.5R of clean room!",
      "Invalidation Is Crystal Clear: Put your Stop Loss cleanly outside the S/R Zone + rejection wick. If a full candle closes through your zone, the reversal failed—take -1R without hesitation."
    ],
    "example": "XAUUSD drops to a fresh 4H S/R Flip zone at $2,660 (aligned with Daily uptrend). On 15m, price taps $2,659 and closes a strong bullish Pinbar at $2,663. Nearest overhead resistance is $2,684 (plenty of free air!). Entry Long $2,663, SL $2,657 (-1R), TP $2,681 (+3R).",
    "ruleEn": "Only trade Simple S/R Reversals when there is >= 2R of unobstructed room to the opposing zone—and demand an MSB whenever trading counter-trend.",
    "mistake": "Taking a reversal bounce off support when heavy resistance sits just 0.7R above your entry, getting immediately rejected back into your Stop Loss.",
    "vocab": [
      [
        "Simple Reversal",
        "Đảo chiều đơn giản tại vùng S/R lớn kèm nến từ chối rõ ràng"
      ],
      [
        "Free Air / Room to Target",
        "Khoảng trống giá thông thoáng không vướng cản tới điểm chốt lời"
      ],
      [
        "Rejection Candle",
        "Cây nến từ chối (Pinbar / Engulfing) xác nhận phản ứng vùng cản"
      ],
      [
        "Counter-Trend Filter",
        "Yêu cầu xác nhận chặt hơn (cần MSB) khi đánh ngược xu hướng lớn"
      ]
    ],
    "quiz": {
      "q": "Before entering a Simple Reversal Long off 4H Support, what must you verify about overhead Resistance?",
      "opts": [
        "That there is at least 2R+ of clean \"free air\" room before hitting the next major Resistance zone",
        "That overhead Resistance is as close as possible (0.5R away)",
        "You never need to check overhead Resistance"
      ],
      "ans": 0,
      "exp": "Entering right underneath nearby resistance caps your upside and destroys Expected Value. Always ensure >= 2R of clear target room."
    }
  },
  "ta-5-3": {
    "chartType": "liquidity_sfp",
    "summaryEn": "See the market through the lens of Liquidity—understanding where Buy-Side Liquidity (BSL) and Sell-Side Liquidity (SSL) pool so you stop becoming exit liquidity and start trading WITH smart money.",
    "concepts": [
      "Liquidity = Resting Orders Needed to Fill Whales: A retail trader can buy $500 of BTC instantly anywhere. An institution wanting to buy $50 Million of BTC CANNOT market-buy without pushing price up 3% against themselves—they MUST push price into a pool of Sell Orders (retail Stop Losses) to fill quietly!",
      "Where Liquidity Pools Sit on Every Chart: (1) Above Equal Highs / Previous Day High / Asian & London Highs = Buy-Side Liquidity (BSL: Short Stop Losses + Breakout Buy Stops); (2) Below Equal Lows / Previous Day Low / Swing Lows = Sell-Side Liquidity (SSL: Long Stop Losses + Breakdown Sell Stops).",
      "\"If You Can’t Spot the Liquidity, YOU Are the Liquidity\": If you buy right above a textbook Equal Low with your Stop Loss tucked right underneath it, your stop is the exact fuel institutions will harvest before rallying.",
      "External Liquidity = Your Profit Target: Once smart money sweeps Sell-Side Liquidity (SSL) and shifts bullish, their natural destination is to drive price up to harvest Buy-Side Liquidity (BSL) above old highs—giving you razor-sharp TP targets!"
    ],
    "example": "BTC prints twin Equal Lows at $48,800 (massive SSL pool below) and an untouched PDH at $50,400 (BSL pool above). You wait patiently as NY Open flushes $48,680 (harvesting SSL!), reclaims $48,850, and shifts 5m bullish. You Long at $48,900, SL $48,640 (-1R), targeting the BSL pool at $50,350 (+5.5R)!",
    "ruleEn": "Map PDH/PDL, Session Highs/Lows, and Equal Highs/Lows every morning: enter AFTER liquidity is swept, and place your Take Profit AT the opposing liquidity pool.",
    "mistake": "Entering BEFORE a nearby Equal High/Low is swept, placing your Stop Loss right inside the exact liquidity pool smart money is about to harvest.",
    "vocab": [
      [
        "Buy-Side Liquidity (BSL)",
        "Thanh khoản bên mua (cụm SL phe Short & lệnh mua breakout trên đỉnh)"
      ],
      [
        "Sell-Side Liquidity (SSL)",
        "Thanh khoản bên bán (cụm SL phe Long & lệnh bán breakdown dưới đáy)"
      ],
      [
        "PDH / PDL",
        "Đỉnh ngày hôm qua (Previous Day High) / Đáy ngày hôm qua (Low)"
      ],
      [
        "Session High/Low",
        "Đỉnh/đáy của phiên Á (Asian) hoặc phiên Âu (London)"
      ]
    ],
    "quiz": {
      "q": "What sits directly BELOW obvious Equal Lows on a BTC or XAUUSD chart?",
      "opts": [
        "Sell-Side Liquidity (Long Stop Losses + Breakout Short orders) that large buyers can use to fill giant Long orders",
        "Guaranteed impenetrable support that price will never pierce",
        "Zero trading orders"
      ],
      "ans": 0,
      "exp": "Stop Losses of Longs are market Sell orders—providing the exact Sell-Side Liquidity institutions need to fill massive Buy orders before driving price upward."
    }
  },
  "ta-5-4": {
    "chartType": "liquidity_sfp",
    "summaryEn": "Master False Breakouts & Swing Failure Patterns (SFP)—turning the market’s most painful retail trap into one of the fastest, highest-R:R intraday setups.",
    "concepts": [
      "Anatomy of a Swing Failure Pattern (SFP): Price pushes above a major Swing High (or below a Swing Low) with a wick—triggering breakout traders and Stop Losses—but FAILS to close beyond the level, closing back inside the range instead.",
      "Why SFPs Explode So Quickly: An SFP simultaneously traps breakout chasers AND stops out early counter-traders. The moment the candle closes back inside, trapped breakout traders panic-exit, adding rocket fuel to the reverse move!",
      "Filter for A+ SFPs Only: The best SFPs happen (1) against a clear HTF Swing High/Low or PDH/PDL, (2) with a sharp Volume spike / CVD divergence on the wick, and (3) with a decisive close well back inside the prior range (not clinging right on the line).",
      "Exact Execution & Risk Control: Enter on the close of the SFP candle (or a small 50% wick retest), place SL tightly above/below the SFP wick extreme, and target the opposite range liquidity for 2.5R–4R."
    ],
    "example": "ETH touches Previous Day High at $2,590. On the 15m candle, price spikes to $2,608 triggering breakout longs, then plunges to close at $2,581 (clean Bearish SFP!). You Short at $2,581, SL $2,611 (-1R), TP $2,491 (+3R) at Daily VWAP/PDL.",
    "ruleEn": "Always wait for the candle to CLOSE back inside the prior Swing High/Low before calling an SFP—and put your SL cleanly beyond the SFP wick.",
    "mistake": "Shorting mid-candle while price is spiking above resistance BEFORE it closes back below—getting blown out when the breakout turns out to be real.",
    "vocab": [
      [
        "Swing Failure Pattern (SFP)",
        "Mô hình thất bại phá đỉnh/đáy (quét râu vượt mốc rồi đóng nến quay lại)"
      ],
      [
        "False Breakout / Fakeout",
        "Phá vỡ giả để bẫy đám đông đuổi giá"
      ],
      [
        "Wick Rejection",
        "Râu nến dài cho thấy lực đẩy ngược mạnh từ vùng thanh khoản"
      ],
      [
        "Breakout Trap",
        "Cái bẫy khiến người đánh phá vỡ bị kẹt ngay đỉnh/đáy"
      ]
    ],
    "quiz": {
      "q": "What is the mandatory confirmation required before entering a Bearish SFP Short at a major Swing High?",
      "opts": [
        "Price must sweep above the Swing High AND close the candle body back BELOW that Swing High",
        "Price simply needs to touch the Swing High mid-candle",
        "Price must close 3 green candles above the Swing High"
      ],
      "ans": 0,
      "exp": "Without the candle closing back below the prior high, price could simply be launching a genuine high-momentum breakout."
    }
  },
  "ta-5-5": {
    "chartType": "liquidity_sfp",
    "summaryEn": "Understand how institutions Engineer Liquidity (Inducement)—deliberately creating tempting retail double-tops, trendlines, and fake S/R right before sweeping them to enter at real HTF zones.",
    "concepts": [
      "What Is Engineered Liquidity (Inducement)?: Before price reaches a true 4H Order Block or deep demand zone, price often bounces slightly ABOVE it—forming a clean little support or trendline (\"Inducement\"). Retail sees the bounce, rushes in early, and puts stops right beneath it!",
      "Why Inducement Happens Before Real Moves: That shallow bounce manufactures fresh Stop-Loss liquidity directly in front of the real institutional Order Block. Price then flushes through the Inducement, triggers all early stops, taps the true Order Block right behind it, and rockets away!",
      "How to Avoid Falling for Inducement: Ask yourself before placing a Limit order: \"Is there an untouched, obvious Equal Low/High right next to my entry, AND a fresher unmitigated Order Block/FVG sitting right behind it?\" If yes—WAIT for the Inducement to get swept first!",
      "Inducement Confirms the Real POI: Seeing an Inducement level build right in front of your 4H Order Block actually INCREASES the probability that your Order Block will hold once that Inducement gets swept!"
    ],
    "example": "On BTC 15m, a fresh Bullish Order Block sits at $48,400–$48,550. Price dips to $48,700 twice and bounces, creating obvious Equal Lows at $48,700 (Inducement!). Instead of buying $48,700, you keep your Limit Long patiently at $48,500. NY Open sweeps $48,700, fills you at $48,500, and rips to $50,200 (+4.2R)!",
    "ruleEn": "Never enter in front of obvious Inducement liquidity—wait for the sweep of the Inducement low/high into the real Order Block/FVG behind it.",
    "mistake": "Impatiently buying the first shallow bounce above your planned Order Block out of fear of missing the trade, getting stopped out when price sweeps into the real OB.",
    "vocab": [
      [
        "Engineering Liquidity",
        "Tạo dựng thanh khoản (cố tình dựng mô hình đẹp để dụ đám đông vào sớm)"
      ],
      [
        "Inducement (IDM)",
        "Vùng mồi nhử thanh khoản nằm ngay trước vùng Order Block thật"
      ],
      [
        "Unmitigated POI",
        "Vùng thanh khoản / Order Block mới tinh chưa từng bị chạm lại"
      ],
      [
        "Front-Running Trap",
        "Bẫy vào sớm trước mốc kế hoạch và bị quét SL trước khi giá chạy"
      ]
    ],
    "quiz": {
      "q": "What is \"Inducement\" in institutional price action?",
      "opts": [
        "An obvious minor swing or equal low/high built right in front of a true Order Block to lure early retail entries and create Stop-Loss fuel",
        "A bonus coupon given by crypto exchanges",
        "A moving average crossover on the weekly chart"
      ],
      "ans": 0,
      "exp": "Inducement lures impatient traders to enter early right in front of the true institutional zone, creating liquidity that gets swept right into the real entry."
    }
  },
  "ta-5-6": {
    "chartType": "three_push",
    "summaryEn": "Use Objective Pivot Levels (Daily, Weekly, Monthly Opens & Classic Pivots) as institutional magnet targets and high-confluence reversal walls for Crypto & XAUUSD.",
    "concepts": [
      "Why Period Opens & Pivot Levels Work Across Every Algorithm: Unlike subjective drawings, Daily Open (00:00 UTC), Weekly Open (Monday 00:00 UTC), Monthly Open, and Standard Floor Pivots (P, R1/R2, S1/S2) sit at the EXACT same coordinate on every institutional desk on earth.",
      "Daily & Weekly Open = Intraday Bias Divider: Trading above Weekly & Daily Open signals net buyers control the session; below signals net sellers. Early-session sweeps of the Daily Open (\"Judas Swing\") before reversing in the HTF direction are legendary intraday setups.",
      "R1/R2 & S1/S2 Pivot Extensions (Powering Strategy S6): When price pushes 3 consecutive legs straight into Weekly R2 or Daily R2/S2 with RSI/CVD divergence, intraday range extension is statistically stretched—making Pivot extremes ideal Take-Profit walls and 3-Push Reversal zones!",
      "Don’t Clutter—Plot Only Key Pivots: Display Weekly Open, Daily Open, Previous Day High/Low (PDH/PDL), and Daily/Weekly P, R1/R2, S1/S2 cleanly."
    ],
    "example": "On Monday, BTC opens at $49,200 (Weekly & Daily Open). During London Open it dips below Weekly Open to $48,850 (sweeping Asian Low), then reclaims $49,200 strongly—giving a textbook Long up toward Daily R1 ($50,100) and R2 ($50,800). At R2 after 3 pushes + bearish RSI divergence, you close Longs and watch for S6 Short!",
    "ruleEn": "Mark Daily Open, Weekly Open, and PDH/PDL on every morning chart—use Pivot R1/R2 and S1/S2 as objective Take-Profit targets and 3-Push exhaustion walls.",
    "mistake": "Ignoring Weekly/Daily Opens and blindly buying right into Weekly R2 after the asset has already completed 100% of its average daily range.",
    "vocab": [
      [
        "Daily / Weekly Open",
        "Giá mở cửa ngày (00:00 UTC) / mở cửa tuần (mốc phân định bias)"
      ],
      [
        "Pivot Points (P, R1/R2, S1/S2)",
        "Các mốc trục tính toán toán học làm cản và mục tiêu chốt lời"
      ],
      [
        "Judas Swing",
        "Cú quét ngược hướng mở cửa đầu phiên để lấy thanh khoản rồi mới chạy thật"
      ],
      [
        "ADR (Average Daily Range)",
        "Biên độ dao động trung bình ngày (giúp biết giá đã chạy hết lực chưa)"
      ]
    ],
    "quiz": {
      "q": "Why are Daily Open, Weekly Open, and Pivot R2/S2 levels so widely respected by Crypto and XAUUSD intraday traders?",
      "opts": [
        "They are 100% objective coordinates monitored identically by algorithms and institutions, acting as reliable bias dividers and exhaustion targets",
        "They guarantee price will reverse by exactly 10% every time",
        "They replace the need for Stop Losses"
      ],
      "ans": 0,
      "exp": "Objective opens and pivot levels remove drawing bias and frequently coincide with algorithmic take-profit and exhaustion reactions."
    }
  },
  "ta-6-1": {
    "chartType": "wyckoff_laws",
    "summaryEn": "Learn to read raw Volume histograms like a tape reader—distinguishing genuine institutional breakouts, healthy low-volume pullbacks, and climax absorption spikes.",
    "concepts": [
      "Volume Is the Fuel Behind Every Price Move: Price tells you WHAT happened; Volume tells you HOW MUCH conviction backed it. A breakout on 2x–3x average volume signals real institutional participation, while a breakout on sleepy low volume is highly vulnerable to failing.",
      "The 4 Core Volume-Price Signatures: (1) Rising Price + Expanding Volume = Healthy Bull Trend; (2) Rising Price + Shrinking Volume = Weakening Rally (exhaustion warning); (3) Falling Pullback + Shrinking Volume = Healthy Retrace (bullish!); (4) Flat/Wicked Candle + Huge Volume = Institutional Absorption!",
      "Session Volume Rhythm Matters: Always compare volume against the SAME time of day! Asian session naturally has lower volume than New York Open (20:30 VN)—use a 20-period Volume Moving Average to spot true relative surges.",
      "Spot Volume vs. Perp Volume Confirmation: When a Crypto rally is driven by strong Spot Volume (real coins bought) rather than pure leveraged Perp Volume, the trend is far healthier and less prone to instant long-liquidation flushes."
    ],
    "example": "BTC approaches $50,000 resistance twice. Attempt #1 pokes $50,100 on volume 40% BELOW the 20-MA → obvious weak fakeout, immediately rejects back to $49,200. Attempt #2 blasts through $50,100 on 2.8x average Spot volume, then retests $50,020 on tiny volume → high-probability breakout Long!",
    "ruleEn": "Demand expanding relative volume (>1.5x 20-MA) on breakouts and shrinking volume on pullbacks; treat giant volume spikes with small bodies at key S/R as absorption reversals.",
    "mistake": "Ignoring volume entirely and buying thin, low-volume weekend breakouts that collapse the moment real institutional liquidity arrives.",
    "vocab": [
      [
        "Relative Volume (RVOL)",
        "Khối lượng tương đối so với mức trung bình 20 nến gần nhất"
      ],
      [
        "Volume Expansion / Contraction",
        "Khối lượng mở rộng (bùng nổ) vs. thu hẹp (cạn cung/cầu)"
      ],
      [
        "Climax Spike",
        "Cột khối lượng đột biến cực đại ở cuối sóng tăng/giảm"
      ],
      [
        "Spot vs. Perp Volume",
        "Khối lượng mua bán Spot thật so với khối lượng đòn bẩy Futures"
      ]
    ],
    "quiz": {
      "q": "What does a sharp breakout above resistance on 2.5x average volume, followed by a gentle pullback on 0.4x volume, indicate?",
      "opts": [
        "Strong institutional demand on the breakout with almost no selling pressure on the retest—a prime Long setup",
        "An immediate crash is guaranteed",
        "Volume has no relationship with breakout quality"
      ],
      "ans": 0,
      "exp": "High volume confirms genuine institutional demand broke resistance, while low-volume pullback shows sellers are absent."
    }
  },
  "ta-6-2": {
    "chartType": "fibo_ote",
    "summaryEn": "Use the Fibonacci Retracement tool objectively—anchoring only on clean structural impulse swings and combining the 0.618–0.786 Golden Pocket (OTE) with S/R, Order Blocks, and VWAP.",
    "concepts": [
      "Fibonacci Is NOT Magic—It Measures Pullback Depth Objectively: Pull Fibonacci from the exact Swing Low (1.0) to Swing High (0.0) of a confirmed BOS impulse leg (reverse for downtrend). It splits the leg into Premium (>0.50) and Discount (<0.50).",
      "The Golden Pocket / OTE (0.618 – 0.786): In healthy swings, deep pullbacks into the 0.618–0.786 Discount zone (\"Optimal Trade Entry\") let you buy cheap with a tight Stop Loss below 1.0 and 2.5R–4R upside back to the old high (0.0) and -0.272 extension.",
      "The 0.382 Exception (Runaway Trends): In ultra-strong trends, price often never reaches 0.618 and bounces sharply off 0.382 + EMA 20 instead. Never force every trend to hit 0.618.",
      "Fibonacci Alone Is Never an Entry Trigger: A bare 0.618 line in mid-air has weak edge. It becomes an A+ zone ONLY when the 0.618–0.705 Golden Pocket overlaps directly with an Order Block, FVG, S/R Flip, or Daily VWAP!"
    ],
    "example": "SOL launches a clean 1H BOS impulse from $130.00 (1.0) to $146.00 (0.0). You draw Fib and notice the 0.618–0.705 Golden Pocket ($136.10–$134.70) aligns EXACTLY with a fresh 1H Bullish Order Block + FVG! You set a Limit Long at $136.00, SL $132.80 (-1R), TP $145.60 (+3R).",
    "ruleEn": "Anchor Fibonacci strictly on confirmed BOS impulse legs and trade the 0.618–0.786 Golden Pocket ONLY when it overlaps with an Order Block, FVG, or S/R Flip.",
    "mistake": "Pulling random Fibonacci lines on tiny 1m wiggles until one line happens to touch current price, creating confirmation bias.",
    "vocab": [
      [
        "Golden Pocket / OTE (0.618–0.786)",
        "Vùng túi vàng hồi quy tối ưu tỷ lệ R:R trong sóng điều chỉnh"
      ],
      [
        "Discount vs. Premium Zone",
        "Vùng giá rẻ (dưới 0.50 khi Long) vs. Vùng giá đắt (trên 0.50 khi Short)"
      ],
      [
        "Impulse Anchor",
        "Đỉnh và đáy chuẩn của con sóng đẩy phá cấu trúc để kéo Fibo"
      ],
      [
        "Fib Extension (-0.272 / -0.618)",
        "Mốc mở rộng Fibonacci dùng làm mục tiêu chốt lời vượt đỉnh/đáy cũ"
      ]
    ],
    "quiz": {
      "q": "When does a Fibonacci 0.618–0.786 Golden Pocket become an A+ high-probability entry zone?",
      "opts": [
        "When it is drawn on a random 1-minute candle with no other confluence",
        "When it is anchored on a confirmed BOS impulse leg AND overlaps directly with an S/R Flip, Order Block, or FVG",
        "Whenever price is in a vertical downtrend"
      ],
      "ans": 1,
      "exp": "Fibonacci works best as a confluence ruler—aligning Discount pricing (0.618–0.786) with real institutional structure (OB/FVG/S/R)."
    }
  },
  "ta-6-3": {
    "chartType": "liquidity_sfp",
    "summaryEn": "Stop memorizing 50 Japanese candlestick names—master the 3 universal price-action mechanics (Body Dominance, Wick Rejection, and Close Location) that decode every candle instantly.",
    "concepts": [
      "Forget Memorizing Exotic Names—Read the 3 Candle Components: Every candle expresses a tug-of-war via (1) Body Size (who had real control?), (2) Wick Length (where was price violently rejected?), and (3) Close Position (did the candle finish strong near its extreme or weak in the middle?).",
      "The 3 High-Value Candlestick Triggers: (1) Pinbar / Hammer / Shooting Star — long wick >= 2x body rejecting a key S/R or Sweep level; (2) Engulfing Candle — full body completely swallowing the prior candle’s body showing sudden momentum shift; (3) Inside Bar Compression — tight pause candle signaling energy coiling before an explosive break.",
      "Context Dictates Meaning 100%: A textbook Hammer/Pinbar in the middle of a noisy range means NOTHING. That exact same Pinbar sweeping Previous Day Low + tapping a 4H Order Block is an institutional sniper trigger!",
      "Wait for the Candle Close—Never Trade Half-Formed Candles: A 15m candle can look like a giant bullish Pinbar at minute 12 and close as a full bearish Marubozu by minute 15. Patience for the close prevents countless fake entries."
    ],
    "example": "XAUUSD taps 1H resistance at $2,690. At minute 14, price spikes to $2,694 then slams down to close the 15m candle at $2,687.50 (long upper rejection wick + bearish close = Shooting Star/SFP). Waiting for the final 15m close gives you clean proof sellers won that bar.",
    "ruleEn": "Read candlesticks strictly AT pre-marked HTF zones (S/R, Sweeps, OBs, VWAP), and ALWAYS wait for the candle to close before executing.",
    "mistake": "Buying every green Hammer or selling every red Shooting Star in mid-range chop without structural location or waiting for candle close.",
    "vocab": [
      [
        "Pinbar / Rejection Wick",
        "Nến râu dài (>= 2 lần thân) thể hiện sự từ chối giá quyết liệt"
      ],
      [
        "Engulfing Candle",
        "Nến nhấn chìm (thân nến sau nuốt trọn thân nến trước, báo đảo lực)"
      ],
      [
        "Marubozu / Full-Body Close",
        "Nến thân đặc đóng sát đỉnh/đáy thể hiện lực áp đảo 1 chiều"
      ],
      [
        "Candle Close Confirmation",
        "Xác nhận khi cây nến đã đóng cửa hoàn tất (tránh vào giữa nến)"
      ]
    ],
    "quiz": {
      "q": "Why can entering a trade BEFORE a 15-minute rejection candle finishes closing be dangerous?",
      "opts": [
        "Because the candle can reverse sharply in its final minutes and close as a full continuation bar with no rejection at all",
        "Because exchanges double fees before candle close",
        "Because candle wicks only appear on daily charts"
      ],
      "ans": 0,
      "exp": "A candle’s story is only final when the timer hits 00:00. Waiting for the close filters out false mid-bar flickers."
    }
  },
  "ta-6-4": {
    "chartType": "order_block_fvg",
    "summaryEn": "Identify institutional Order Blocks (OB) accurately—separating high-probability fresh OBs that caused a Liquidity Sweep + BOS/MSB + FVG from weak random candles that get sliced right through.",
    "concepts": [
      "What an Order Block Actually Is: A Bullish Order Block is the LAST down-close (red) candle right before a violent institutional rally that breaks market structure (BOS/MSB). Institutions often leave residual resting orders inside this origin candle—causing price to bounce sharply on its first return!",
      "The 4 Filters of a Valid A+ Order Block: Not every red candle is an OB! A true OB MUST have: (1) Preceded by a Liquidity Sweep (even better!), (2) Followed by explosive Displacement leaving a Fair Value Gap (FVG), (3) Causes a clean BOS or MSB body close, and (4) Remains **Fresh / Unmitigated** (price has not tapped it yet).",
      "Exact Entry & Stop Loss on an Order Block: Conservative entry sits at the Open (top edge) of the Bullish OB (or 50% Mean Threshold for tighter R:R); Stop Loss goes cleanly below the OB low wick.",
      "When an Order Block Fails: If price slams straight back down into the OB with huge red momentum candles instead of a slow pullback, demand may be gone—either wait for an LTF confirmation shift inside the OB or step aside."
    ],
    "example": "On BTC 15m, price sweeps $48,600, prints a red candle ($48,680–$48,590), then erupts +$800 leaving a clean FVG and breaking structure above $49,200. That $48,680–$48,590 candle is a textbook unmitigated Bullish OB. When BTC drifts back slowly into $48,670, you Long with SL $48,550 (-1R), TP $49,150 (+4R)!",
    "ruleEn": "Only trade Fresh (Unmitigated) Order Blocks that directly caused a BOS/MSB with Displacement + FVG—ignore old already-tapped or mid-range OBs.",
    "mistake": "Marking every single opposite-colored candle on the chart as an \"Order Block\" without checking for Displacement, FVG, and Structure Break.",
    "vocab": [
      [
        "Order Block (OB)",
        "Cây nến ngược màu cuối cùng trước cú đẩy mạnh phá vỡ cấu trúc"
      ],
      [
        "Unmitigated / Fresh OB",
        "Order Block mới tinh chưa bị giá quay lại chạm lần nào"
      ],
      [
        "Mean Threshold (50% OB)",
        "Mốc giữa 50% thân Order Block (giúp tối ưu điểm vào & R:R)"
      ],
      [
        "Mitigation",
        "Quá trình giá quay về chạm Order Block để khớp nốt lệnh chờ tổ chức"
      ]
    ],
    "quiz": {
      "q": "Which criteria MUST be present for a down-close candle to qualify as a high-probability Bullish Order Block?",
      "opts": [
        "It must be followed by strong upward Displacement (leaving an FVG) that breaks structure (BOS/MSB) and remain unmitigated",
        "It simply needs to be any red candle on a 5-minute chart",
        "It must have already been tested 6 times previously"
      ],
      "ans": 0,
      "exp": "Displacement + FVG + Structure Break proves genuine institutional order flow originated at that candle, and freshness ensures resting orders remain unfilled."
    }
  },
  "ta-6-5": {
    "chartType": "bos_msb",
    "summaryEn": "Master Breaker Blocks—failed Order Blocks that flip into ultra-powerful S/R continuation zones when trapped institutional or breakout orders get violently run over.",
    "concepts": [
      "What Is a Breaker Block?: When a Bullish Order Block (which initially bounced price to a Swing High) gets violently SMASHED through by a Bearish MSB, it does NOT become useless—it flips into a **Bearish Breaker Block**! The exact mirror holds for a Bullish Breaker Block.",
      "Why Breaker Blocks Work Like Magnets: Traders who bought that original Bullish Order Block are now trapped underwater when price crashes through it. When price bounces back up to that broken OB level, trapped longs dump their positions at breakeven (creating massive Selling Pressure!) right as smart money shorts!",
      "Breaker Block = Upgraded Institutional S/R Flip: Think of a Breaker Block as the sharpest, candle-precise version of an S/R Flip—especially lethal when it overlaps with an FVG (\"Unicorn Setup\": Breaker + FVG!).",
      "Clean Execution Rules: Wait for (1) Sweep of a high/low → (2) Violent MSB slicing right through the prior OB → (3) Retrace back into the broken OB (now Breaker Block) → Enter in the new MSB direction with SL just beyond the Breaker/swing extreme."
    ],
    "example": "ETH sweeps $2,580 high (BSL), then crashes straight through a prior 15m Bullish OB at $2,540–$2,552 down to $2,505 (confirmed Bearish MSB!). That broken $2,540–$2,552 zone is now a Bearish Breaker Block overlapping a bearish FVG. Price bounces to $2,544 → Short with SL $2,562 (-1R), TP $2,482 (+3.4R).",
    "ruleEn": "When a prominent Order Block gets broken cleanly by an MSB with displacement, flip it into a Breaker Block—especially when overlapping a fresh FVG.",
    "mistake": "Trying to buy a broken Order Block a second time after a violent MSB already invalidated it, instead of flipping bias and trading it as a Breaker Block.",
    "vocab": [
      [
        "Breaker Block",
        "Order Block bị phá vỡ dứt khoát bằng MSB và đảo cực thành vùng cản mạnh"
      ],
      [
        "Unicorn Setup",
        "Hợp lưu siêu mạnh giữa Breaker Block và Fair Value Gap (FVG)"
      ],
      [
        "Polarity Flip",
        "Đảo cực hỗ trợ thành kháng cự (hoặc kháng cự thành hỗ trợ)"
      ],
      [
        "Trapped Inventory",
        "Vị thế bị kẹt lỗ chờ giá hồi về hòa vốn để thoát ra"
      ]
    ],
    "quiz": {
      "q": "How is a Bearish Breaker Block formed?",
      "opts": [
        "A prior Bullish Order Block gets sliced through decisively by a Bearish MSB and flips into resistance on the retest",
        "Price moves sideways for 2 hours with low volume",
        "RSI crosses above 50 on a 1-minute chart"
      ],
      "ans": 0,
      "exp": "When a Bullish OB fails during a Bearish MSB, trapped buyers and fresh institutional sellers converge at that exact broken level, turning it into a powerful Bearish Breaker."
    }
  },
  "ta-6-6": {
    "chartType": "under_over",
    "summaryEn": "Sharpen your Under-Over (S1) win rate with Double Confirmation—combining Higher-Timeframe Under-Over structure with a second Lower-Timeframe MSB right inside the Left Shoulder zone.",
    "concepts": [
      "Blind Limit Order vs. Double Confirmation: Setting a resting Limit Order on the 15m Under-Over Left Shoulder catches fast touches, but occasionally gets sliced straight through during strong macro news. **Double Confirmation** adds a 2nd shield: wait for price to tap the 15m Left Shoulder AND print a fresh 5m/1m MSB in your favor!",
      "How Double Confirmation Works Step-by-Step: (1) Identify a clean 1H/15m Under-Over (Sweep + MSB) and mark the Left Shoulder / OB zone; (2) Set an alert at the zone; (3) When price taps the zone, drop to 5m/3m and wait for a tiny sweep + bullish shift; (4) Enter with a razor-tight SL!",
      "The Trade-Off (Higher Win Rate & Higher R:R vs. Occasional Missed Trades): You will miss a few V-shaped instant bounces, but your Win Rate jumps significantly and your tightened Stop Loss often turns a 2.5R setup into a 4R–5R sniper entry!",
      "When to Use Limit vs. Double Confirmation: Use Limit Orders when trading WITH the 4H trend; ALWAYS prefer Double Confirmation when trading a counter-trend reversal against a strong HTF leg!"
    ],
    "example": "BTC prints a 1H Bullish Under-Over with Left Shoulder at $48,900. Price drops into $48,900 during NY Open. Instead of blindly catching a fast red candle, you drop to 5m, watch it sweep $48,840 and close bullish above $48,960 (Double Confirmation!), enter at $48,960 with SL $48,820 (-$140 = 1R), and ride to $49,660 (+5R)!",
    "ruleEn": "Use Double Confirmation (HTF Under-Over zone + LTF 5m structure shift inside the zone) on all counter-trend reversals to avoid catching falling knives.",
    "mistake": "Dropping to the 1m chart prematurely BEFORE price even reaches the 15m/1H Left Shoulder zone—getting chopped out in no-man’s-land.",
    "vocab": [
      [
        "Double Confirmation",
        "Xác nhận kép: Vùng Under-Over khung lớn + phá cấu trúc nhỏ khung 5m"
      ],
      [
        "Multi-Timeframe Alignment",
        "Đồng pha đa khung thời gian (HTF chỉ vùng, LTF kích hoạt)"
      ],
      [
        "Sniper Entry",
        "Điểm vào tối ưu độ chính xác giúp thu gọn SL và đẩy cao R:R"
      ],
      [
        "Counter-Trend Reversal",
        "Đánh đảo chiều ngược con sóng lớn vừa diễn ra"
      ]
    ],
    "quiz": {
      "q": "What is the main advantage of waiting for Double Confirmation inside a 1H Under-Over Left Shoulder zone?",
      "opts": [
        "It proves buyers/sellers are actually defending the zone right now, improving Win Rate and preventing getting run over if the zone fails",
        "It guarantees you never miss any trade ever",
        "It removes the need for a Stop Loss"
      ],
      "ans": 0,
      "exp": "Waiting for a 5m shift inside the 1H Left Shoulder confirms live defense of the level before risking capital."
    }
  },
  "ta-6-7": {
    "chartType": "order_block_fvg",
    "summaryEn": "Understand Price Inefficiencies—Fair Value Gaps (FVG / Imbalances) and CME Futures Gaps—why markets act like magnets to rebalance them, and how to trade them cleanly.",
    "concepts": [
      "Anatomy of a Fair Value Gap (FVG / 3-Candle Imbalance): A Bullish FVG forms across 3 consecutive candles when Candle 1’s High and Candle 3’s Low do NOT overlap—leaving an open gap inside Candle 2’s explosive body where only one-sided market buying occurred!",
      "Why Markets Revisit FVGs (Rebalancing Theory): Markets seek two-sided auction efficiency. When price launches too fast leaving an FVG behind, resting limit orders were left unfilled—so price frequently pulls back to \"fill/rebalance\" 50% (Consequent Encroachment) or 100% of the gap before continuing!",
      "CME Bitcoin Futures Gaps (Weekend Effect): Because Crypto trades 24/7 while CME Bitcoin Futures close Friday 22:00 UTC and reopen Sunday 23:00 UTC, large weekend BTC moves create literal chart gaps on `BTC1!` that statistically fill at high rates over subsequent days.",
      "Not Every FVG Holds—Filter by Structure & Location: Trade ONLY FVGs created during a confirmed BOS/MSB or liquidity sweep, ideally overlapping Discount (<0.50 Fib), EMA 20, or an Order Block (Strategy S5)!"
    ],
    "example": "During a bullish 15m BOS on BTC, Candle 1 High = $49,100, Candle 2 blasts to $49,550, Candle 3 Low = $49,320 → leaving a crisp $220 FVG ($49,100–$49,320) right above EMA 20. Price pulls back to 50% of the FVG ($49,210), prints a hammer close, and launches to $49,950 (+3.2R).",
    "ruleEn": "Trade FVGs strictly in the direction of a confirmed BOS/MSB displacement—using the 50% midpoint (Consequent Encroachment) or overlapping OB as your entry.",
    "mistake": "Blindly buying every tiny 1m FVG against a roaring downtrend, watching price blast straight through 4 FVGs in a row without pausing.",
    "vocab": [
      [
        "Fair Value Gap (FVG)",
        "Khoảng trống mất cân bằng giá tạo bởi 3 cây nến không chồng râu"
      ],
      [
        "Consequent Encroachment (CE)",
        "Mốc giữa 50% của khoảng trống FVG (điểm phản ứng cực nhạy)"
      ],
      [
        "Imbalance / Inefficiency",
        "Vùng mất cân bằng cung cầu khi giá chạy 1 chiều quá nhanh"
      ],
      [
        "CME Gap",
        "Khoảng trống giá trên sàn CME Futures do cuối tuần nghỉ giao dịch"
      ]
    ],
    "quiz": {
      "q": "How is a Bullish Fair Value Gap (FVG) visually identified on a 3-candle sequence?",
      "opts": [
        "Three tiny doji candles overlapping completely",
        "A gap between Candle 1’s High and Candle 3’s Low around a strong upward Candle 2 body",
        "Whenever RSI drops below 30"
      ],
      "ans": 1,
      "exp": "The non-overlapping space between Candle 1 High and Candle 3 Low marks one-sided buying displacement that price often revisits to rebalance."
    }
  },
  "ta-6-8": {
    "chartType": "amt_profile",
    "summaryEn": "Master complete Range Trading execution—mapping valid Range boundaries, trading Deviation-Reclaims at both edges, avoiding Mid-Range chop, and knowing when the Range is about to break.",
    "concepts": [
      "Confirming a Valid Tradable Range: You need at least 2 clear touches at Range High and 2 clear touches at Range Low (creating an established horizontal box with a visible Mid-Range/POC). Never guess a range after only 1 swing!",
      "The 2 Cleanest Range Entries: (1) Deviation-Reclaim (Best R:R) — price sweeps outside Range High/Low, fails, and closes back inside; (2) Rejection at Boundary — price taps Range High/Low with a clear SFP / Pinbar + CVD divergence.",
      "Strict Profit Management Inside Ranges: Take 50% profit at Mid-Range / POC (and move SL to Breakeven) because Mid-Range often causes sudden reversals! Leave the remaining 50% to capture the full rotation to the opposite edge.",
      "Warning Signs a Range Is About to Break (STOP Fading!): When price stops rotating back to Mid-Range and instead hugs/compresses tightly right underneath Range High (Higher Lows squeezing against resistance), sellers are running out of ammo—prepare for a Breakout instead of shorting!"
    ],
    "example": "XAUUSD balances cleanly between $2,650 (Range Low) and $2,678 (Range High), Mid = $2,664. Price sweeps $2,682 and closes 15m back at $2,675. You Short $2,675, SL $2,684 (-1R), scale 50% at $2,664 (+1.22R + BE), and close the rest at $2,652 (+2.55R).",
    "ruleEn": "In Range Trading: enter ONLY at Range High/Low (ideally post-Deviation), lock 50% + BE at Mid-Range/POC, and STOP fading the moment price compresses tightly against one edge.",
    "mistake": "Continuing to short Range High even after price makes 3 consecutive Higher Lows hugging right underneath the ceiling—getting crushed by the inevitable breakout.",
    "vocab": [
      [
        "Range Rotation",
        "Nhịp giá luân chuyển từ biên này sang biên đối diện của Range"
      ],
      [
        "Mid-Range Pivot",
        "Đường giữa 50% biên độ (thường làm mốc chốt lời 1 và dời hòa vốn)"
      ],
      [
        "Boundary Compression",
        "Giá ép sát vào 1 biên với đáy/đỉnh hẹp dần (báo sắp phá vỡ thật)"
      ],
      [
        "Fading Extremes",
        "Đánh ngược chiều tại hai biên cực trị của vùng đi ngang"
      ]
    ],
    "quiz": {
      "q": "What price action warning tells you to STOP shorting Range High because an upside breakout is likely?",
      "opts": [
        "Price immediately plunges to Range Low on every touch",
        "Price refuses to drop back to Mid-Range and builds tight Higher Lows hugging directly underneath Range High",
        "Volume drops to zero at Mid-Range"
      ],
      "ans": 1,
      "exp": "Tight Higher Lows compressing against resistance prove sellers cannot push price down anymore—resting ask liquidity is being absorbed for an upward breakout."
    }
  },
  "ta-6-9": {
    "chartType": "range_breakout",
    "summaryEn": "Stop getting trapped in fake breakouts—learn the 4 institutional hallmarks of a REAL Breakout (Compression, Expansion Volume, Body Acceptance, and S/R Flip Retest).",
    "concepts": [
      "Why 70% of Retail Breakouts Fail: Beginners buy breakouts AFTER price already ran +5% straight from Range Low into Range High—so buyers are already exhausted right as price hits resistance!",
      "Hallmark #1 — Pre-Breakout Compression (Build-Up): Real breakouts build energy RIGHT underneath resistance (tight Higher Lows, shrinking candles, narrowing Bollinger Bands) showing sellers have zero strength to push price down.",
      "Hallmark #2 — Explosive Expansion + Relative Volume (>2x MA) + Open Interest Surge: True breakouts slice cleanly out of the box with wide full-bodied candles, surging Spot Volume, and decisive closes well outside the boundary.",
      "The Two Safe Breakout Entries: (1) Anticipatory Entry inside the tight Compression build-up (tightest SL below the build-up low); (2) Break-and-Retest Entry waiting for price to pull back and hold former Range High as new support (highest win rate!)."
    ],
    "example": "SOL compresses tightly between $146.50–$148.00 right below 4H resistance $148.00 for 5 hours (Higher Lows squeezing up!). A 15m candle blasts through $148.00 on 3x volume closing at $150.20. You wait 30 minutes for the low-volume S/R Flip retest at $148.30, Long with SL $146.20 (-1R), TP $154.60 (+3R).",
    "ruleEn": "Only trade breakouts preceded by tight Compression right against the level + >2x Volume expansion—and prefer entering on the Break-and-Retest S/R Flip.",
    "mistake": "Market-buying a vertical breakout candle that traveled all the way from Range Low without any build-up, getting instantly stopped out on a Deviation fakeout.",
    "vocab": [
      [
        "Compression / Build-Up",
        "Vùng nén biên độ chặt ngay sát cản trước khi bùng nổ phá vỡ"
      ],
      [
        "Break-and-Retest",
        "Phá vỡ cản dứt khoát rồi quay lại kiểm định cản cũ thành hỗ trợ mới"
      ],
      [
        "Volatility Contraction",
        "Sự co hẹp biến động báo hiệu sắp có cú mở rộng biên độ lớn"
      ],
      [
        "Follow-Through",
        "Lực đẩy tiếp diễn sau cây nến phá vỡ xác nhận dòng tiền thật"
      ]
    ],
    "quiz": {
      "q": "What is the #1 pre-breakout clue that separates a high-probability breakout from an exhausted fakeout?",
      "opts": [
        "Tight price compression (Higher Lows) building up RIGHT underneath resistance before expanding on strong volume",
        "Price sprinting vertically 6% from Range Low straight into Range High in one single candle",
        "Declining volume as price pokes 1 tick above resistance"
      ],
      "ans": 0,
      "exp": "Tight build-up right beneath resistance shows sellers are unable to reject price and absorbs overhead supply before the true expansion."
    }
  },
  "ta-6-10": {
    "chartType": "three_push",
    "summaryEn": "Master the 3-Push Exhaustion Reversal (Playbook Strategy S6)—spotting weakening momentum across 3 consecutive pushes into HTF resistance/Pivot levels backed by RSI/CVD divergence.",
    "concepts": [
      "The Psychology of 3 Pushes: Push 1 initiates the strong directional move (smart money enters); Push 2 draws in trend-followers (healthy continuation); Push 3 lures the final wave of greedy FOMO retail right into major HTF resistance / Pivot R2 while smart money distributes!",
      "Visual Anatomy of an A+ 3-Push Pattern: Each consecutive push covers LESS net distance past the prior peak (\"shortening of the thrust\"), forming a tiring wedge/arc directly into 4H resistance, Weekly Pivot R2/S2, or PDH/PDL.",
      "Mandatory Momentum Divergence Filter: Never fade 3 pushes blindly! Confirm that Push 3 makes a higher price high while **RSI (14), MACD Histogram, or Spot CVD** makes a noticeably LOWER high (Bearish Divergence)—proving buying energy is dying.",
      "Trigger, SL & Profit Targets (Strategy S6): Wait for an SFP wick rejection or minor LTF MSB after Push 3. SL goes cleanly beyond Push 3’s extreme; TP1 sits at Daily VWAP / EMA 20, and TP2 targets the origin of Push 1 (2.5R–4R!)."
    ],
    "example": "BTC grinds up into Weekly R2 ($51,200) in 3 pushes: Push 1 (+$900, RSI 74), Push 2 (+$550, RSI 68), Push 3 (+$240 to $51,240, RSI 61 — clear triple bearish divergence!). The Push 3 candle prints a sharp bearish engulfing close below $51,000. You Short S6 at $50,980, SL $51,290 (-1R), TP1 VWAP $50,250 (+2.35R), TP2 $49,850 (+3.65R).",
    "ruleEn": "Execute Strategy S6 (3-Push Reversal) ONLY when 3 shortening pushes hit a major HTF level/Pivot WITH clear RSI/MACD/CVD divergence AND a rejection/MSB trigger.",
    "mistake": "Trying to short after Push 2 in a strong trend before Push 3 exhaustion and momentum divergence actually appear.",
    "vocab": [
      [
        "3-Push Reversal",
        "Mô hình đảo chiều 3 nhịp đẩy kiệt sức (chiến lược S6)"
      ],
      [
        "Shortening of the Thrust",
        "Khoảng cách bứt phá của mỗi nhịp đẩy ngắn dần đi rõ rệt"
      ],
      [
        "Bearish / Bullish Divergence",
        "Phân kỳ giữa Giá (tạo đỉnh cao hơn) và Chỉ báo RSI/CVD (đỉnh thấp hơn)"
      ],
      [
        "Mean Reversion Target",
        "Chốt lời hồi quy về VWAP/EMA và gốc của nhịp đẩy đầu tiên"
      ]
    ],
    "quiz": {
      "q": "Which two confirmations should accompany a 3-Push Exhaustion pattern before entering a Strategy S6 reversal?",
      "opts": [
        "Momentum divergence (RSI/MACD/CVD weakening on Push 3) AND a price rejection / LTF structure break at a major HTF level",
        "Expanding momentum on Push 3 with zero nearby resistance",
        "Entering blindly right in the middle of Push 1"
      ],
      "ans": 0,
      "exp": "Divergence proves momentum is dying into resistance, and a price rejection/MSB ensures you do not step in front of a runaway train."
    }
  },
  "ta-6-11": {
    "chartType": "short_squeeze",
    "summaryEn": "Hunt explosive Short Squeezes (Playbook Strategy S3) by combining Relative Strength altcoins, tight resistance compression, rising Open Interest, and negative Funding Rates.",
    "concepts": [
      "Mechanics of a Short Squeeze: When aggressive retail traders pile into Short positions under resistance, Open Interest (OI) climbs sharply and Funding Rates turn NEGATIVE (Shorts pay Longs). Every Short has a forced Buy-Market Stop Loss sitting right above resistance!",
      "The Ignition Trigger: If price REFUSES to drop despite heavy shorting (forming tight Higher Lows hugging resistance) and Spot buyers push price above the ceiling, a chain reaction triggers: forced Short Stop Losses + Short Liquidations auto-buy at Market, rocketing price +8% to +25% in minutes!",
      "The 4-Ingredient Short Squeeze Recipe (Strategy S3): (1) Coin showing Relative Strength outperforming BTC, (2) Tight compression right below a clean horizontal resistance, (3) Rising Open Interest + Negative Funding Rate (< -0.01%), and (4) Spot CVD + Volume breakout surge.",
      "Critical Exit Rule — Take Profit When OI Collapses!: A Short Squeeze runs on trapped Shorts as fuel. Once price spikes vertically and you see **Open Interest suddenly plunge** (meaning shorts have been fully liquidated/closed), the fuel is GONE—scale out profits aggressively!"
    ],
    "example": "On the Crypto Screener, a hot altcoin holds flat near $1.00 resistance while BTC dips. Coinglass shows OI up +18% in 6 hours and Funding at -0.045% (crowded Shorts!). Price compresses $0.97–$1.00, then breaks $1.00 on huge Spot volume. You Long S3 at $1.005, SL $0.965 (-1R), and scale out at $1.125 (+3R) and $1.18 (+4.4R) right as OI drops sharply!",
    "ruleEn": "Hunt Short Squeezes (S3) only on BTC-outperforming coins compressing under resistance with Rising OI + Negative Funding—and take profits as soon as OI flushes down.",
    "mistake": "Buying a Short Squeeze AFTER it already pumped +20% and Open Interest is already collapsing—buying the literal peak right before a brutal -12% retrace.",
    "vocab": [
      [
        "Short Squeeze",
        "Cú ép cháy phe Short khiến giá dựng cột tăng mạnh trong thời gian ngắn"
      ],
      [
        "Open Interest (OI)",
        "Tổng khối lượng hợp đồng Futures đang mở trên thị trường"
      ],
      [
        "Negative Funding Rate",
        "Phí Funding âm (phe Short đông áp đảo và phải trả tiền cho phe Long)"
      ],
      [
        "Liquidation Cascade",
        "Hiệu ứng thanh lý dây chuyền khi chạm cụm Stop Loss/Liquidation"
      ]
    ],
    "quiz": {
      "q": "What derivatives data combination building underneath resistance signals a high-probability Short Squeeze (Strategy S3)?",
      "opts": [
        "Rising Open Interest + Negative Funding Rate + price holding strong in Higher Lows against resistance",
        "Collapsing Open Interest + extreme positive Funding Rate (+0.10%)",
        "Zero volume and falling price making new lows"
      ],
      "ans": 0,
      "exp": "Rising OI + Negative Funding while price refuses to drop proves aggressive Shorts are accumulating and getting trapped right below a breakout ceiling."
    }
  },
  "ta-6-12": {
    "chartType": "range_breakout",
    "summaryEn": "Understand Classical Chart Patterns (Head & Shoulders, Double Tops/Bottoms, Triangles, Flags) through the modern lens of Market Structure & Liquidity instead of blind textbook memorization.",
    "concepts": [
      "Every Classic Chart Pattern Is Just Structure + Liquidity in Disguise: A \"Head & Shoulders\" is simply an Under-Over (Sweep + MSB)! A \"Double Top\" is Equal Highs Liquidity! A \"Bull Flag\" is a shallow trend pullback/compression! Understanding the underlying order flow makes you 10x sharper than textbook pattern-matchers.",
      "Why Blind Pattern Trading Fails Today: Because every beginner textbook teaches \"sell Head & Shoulders neckline break\", algorithms deliberately trap neckline-breakout chasers and sweep stops above the right shoulder before moving.",
      "High-Probability Patterns Worth Respecting: Focus on (1) Bull/Bear Flags & Pennants (trend continuation compression after strong BOS), (2) Ascending/Descending Triangles (compression hugging horizontal S/R), and (3) Head & Shoulders / Inverse H&S ONLY when confirmed by Liquidity Sweep + MSB!",
      "Always Pair Patterns With Volume & HTF Context: A textbook Bull Flag on 15m in a 4H uptrend with shrinking flag volume is A+. That exact same shape right beneath major 4H resistance with bearish divergence is a trap!"
    ],
    "example": "Instead of blindly shorting a \"Double Top\" at $50,000, you see it as Equal Highs Liquidity ($50,000 BSL). You wait for BTC to poke $50,220 (sweeping Double-Top shorters’ stops!), snap back below $50,000 (SFP), and break the neckline ($49,300) for a clean MSB retest Short!",
    "ruleEn": "Never trade a textbook pattern by shape alone—translate it into Liquidity, Market Structure (BOS/MSB), and Volume before committing capital.",
    "mistake": "Treating Double Tops/Bottoms as guaranteed reversals instead of recognizing them as prime Equal High/Low Liquidity targets waiting to be swept.",
    "vocab": [
      [
        "Head & Shoulders (H&S)",
        "Mô hình Vai – Đầu – Vai (bản chất là Sweep + MSB đảo chiều)"
      ],
      [
        "Ascending Triangle",
        "Tam giác tăng (đáy cao dần ép sát kháng cự ngang chuẩn bị phá vỡ)"
      ],
      [
        "Neckline",
        "Đường viền cổ (mốc cấu trúc xác nhận phá vỡ mô hình đảo chiều)"
      ],
      [
        "Pattern Failure Trap",
        "Bẫy mô hình thất bại khi cá mập quét thanh khoản đám đông vẽ hình"
      ]
    ],
    "quiz": {
      "q": "How does an institutional price-action trader view a textbook \"Double Top\" BEFORE any Market Structure Break occurs?",
      "opts": [
        "As an unbreakable ceiling to short blindly with 50x leverage",
        "As Equal Highs (Buy-Side Liquidity) likely to be swept by a stop-hunt before a real reversal confirms via SFP/MSB",
        "As proof that volume no longer matters"
      ],
      "ans": 1,
      "exp": "Double Tops stack retail Short Stop Losses right above the twin peaks, making them a prime magnet for a Liquidity Sweep prior to true reversal."
    }
  },
  "ta-7-1": {
    "chartType": "amt_profile",
    "summaryEn": "Master the foundations of Auction Market Theory (AMT)—the institutional framework behind Strategy S4—understanding how markets advertise price to discover Fair Value through Balance and Imbalance.",
    "concepts": [
      "The Core Purpose of Every Financial Market: A market is simply a continuous two-way AUCTION whose sole job is to facilitate trade by discovering Fair Value. Price moves UP until buyers dry up and sellers step in; price moves DOWN until sellers dry up and buyers step in.",
      "The 2 States of Every Auction: (1) **Balance (Value Acceptance / Range)** — buyers and sellers agree on Fair Value, building a bell-shaped Volume Profile with a clear Value Area (70% of volume) and POC; (2) **Imbalance (Trending / Price Discovery)** — new information disrupts agreement, driving price rapidly away to find a NEW Fair Value zone!",
      "The 3 Key AMT Coordinates (Strategy S4): **VAH** (Value Area High — upper edge of 70% fair value), **POC** (Point of Control — single price with highest traded volume, acts as a magnetic equilibrium), and **VAL** (Value Area Low — lower edge of 70% fair value).",
      "Why AMT Gives Intraday Traders an Unfair Edge: Instead of guessing random lines, AMT reveals objectively WHERE institutions actually traded the most money (High Volume Nodes = magnets/support) and WHERE price moved too fast (Low Volume Nodes = fast rejection/travel zones)!"
    ],
    "example": "On BTC 15m, yesterday’s Volume Profile builds a crisp bell curve: VAL $48,900, POC $49,500, VAH $50,100. Today price opens inside balance and pokes below VAL to $48,720—volume dries up immediately (failed auction!), price reclaims $48,950, and rotates cleanly back to POC ($49,500) and VAH ($50,050)!",
    "ruleEn": "Identify whether the auction is in Balance (trade mean reversion between VAL ↔ POC ↔ VAH) or Imbalance (trade trend continuation away from broken Value Area).",
    "mistake": "Trying to fade Imbalance (strong trending days breaking away from VAH/VAL on heavy volume) using Balance mean-reversion tactics.",
    "vocab": [
      [
        "Auction Market Theory (AMT)",
        "Lý thuyết Đấu giá Thị trường (phân tích Cân bằng vs. Mất cân bằng)"
      ],
      [
        "Value Area (VA — 70%)",
        "Vùng Giá Trị nơi diễn ra 70% tổng khối lượng giao dịch"
      ],
      [
        "VAH / POC / VAL",
        "Biên trên Vùng Giá Trị / Điểm Kiểm Soát Volume lớn nhất / Biên dưới"
      ],
      [
        "High / Low Volume Node (HVN/LVN)",
        "Vùng thanh khoản dày (hút giá) vs. Vùng mỏng (giá trượt cực nhanh)"
      ]
    ],
    "quiz": {
      "q": "What does the POC (Point of Control) represent in Auction Market Theory?",
      "opts": [
        "The single price level with the highest traded volume (fairest agreed price), acting as a powerful equilibrium magnet",
        "The absolute highest wick of the year",
        "A price level where zero trades occurred"
      ],
      "ans": 0,
      "exp": "The POC marks maximum market agreement (highest traded volume) and serves as the primary TP1 magnet during Mean Reversion rotations."
    }
  },
  "ta-7-2": {
    "chartType": "amt_profile",
    "summaryEn": "Apply the 4 Golden Rules of Auction Market Theory—including the famous 80% Value Area Rule, Failed Auction Reversals, and Acceptance vs. Rejection—to execute Strategy S4 with precision.",
    "concepts": [
      "Rule 1 — The 80% Rule (Value Area Rotation): When price opens or moves OUTSIDE the Value Area (above VAH or below VAL) and then RE-ENTERS and accepts back inside (1–2 full candle closes inside VA), there is historically a high statistical probability (~80% in balanced regimes) that price will traverse ALL THE WAY across the Value Area to the opposite edge!",
      "Rule 2 — Failed Auction = Fast Mean Reversion (Core S4 Trigger): Price attempts to auction higher above VAH (Deviation), fails to attract new buyers/volume, and snaps back below VAH → Short targeting POC (TP1, 50% off) and VAL (TP2)!",
      "Rule 3 — Acceptance Outside Value = Trend Breakout (Cancel S4!): Acceptance requires TIME + VOLUME outside VAH/VAL (multiple candles closing and building a new HVN outside without returning inside). Once accepted outside, STOP fading and switch to trend pullbacks using VAH/VAL as support/resistance!",
      "Rule 4 — Low Volume Nodes (LVN) = Rejection Walls & Fast Travel Lanes: Price rejects sharply off LVNs between two balance ranges and slices rapidly through LVNs once inside them—never place your Stop Loss right in the middle of an HVN!"
    ],
    "example": "You are backtesting S4 on BTC 15m: VAH = $50,200, POC = $49,600, VAL = $49,000. At 15:15 VN, price deviates above VAH to $50,420 and closes the 15m bar back inside at $50,120 (Rule 2 Failed Auction + Rule 1 80% Rule triggered!). Short $50,120, SL $50,470 (-1R), TP1 POC $49,600 (+1.48R, 50% off + BE), TP2 VAL $49,050 (+3.05R).",
    "ruleEn": "For Strategy S4: trade the 80% Rule ONLY after a Failed Auction closes back inside VAH/VAL—take 50% at POC, trail to BE, and target the opposite edge; abort immediately on multi-candle acceptance outside.",
    "mistake": "Shorting VAH blindly BEFORE price closes back inside the Value Area—getting steamrolled by an Imbalance breakout day.",
    "vocab": [
      [
        "The 80% Rule",
        "Quy tắc 80%: Giá quay lại chấp nhận trong Value Area thường đi hết sang biên kia"
      ],
      [
        "Failed Auction",
        "Đấu giá thất bại ngoài biên VAH/VAL → đảo chiều nhanh về POC"
      ],
      [
        "Time + Volume Acceptance",
        "Sự chấp nhận bằng cả Thời gian (nhiều nến) và Khối lượng ngoài biên"
      ],
      [
        "Value Area Rotation",
        "Vòng xoay giá chạy xuyên từ VAH xuống VAL (hoặc VAL lên VAH)"
      ]
    ],
    "quiz": {
      "q": "Under the Auction Market Theory 80% Rule, what triggers a high-probability rotation from VAH down toward POC and VAL?",
      "opts": [
        "Price deviates above VAH, fails to hold outside, and closes decisively back INSIDE the Value Area below VAH",
        "Price blasts above VAH and holds 5 consecutive strong green candles above it",
        "Price sits completely flat on POC all morning"
      ],
      "ans": 0,
      "exp": "A Failed Auction above VAH followed by re-entry inside Value triggers the rotation back to POC (TP1) and VAL (TP2)."
    }
  },
  "ta-7-3": {
    "chartType": "amt_profile",
    "summaryEn": "Learn the exact step-by-step technique to anchor and draw Fixed Range Volume Profile (FRVP) on TradingView so your VAH, POC, and VAL levels are clean, objective, and accurate.",
    "concepts": [
      "How to Anchor Fixed Range Volume Profile (FRVP): Select TradingView’s \"Fixed Range Volume Profile\" tool. Click the EXACT start candle of the current sideways consolidation / range (usually the Selling/Buying Climax or first range swing) and drag it to the current live candle.",
      "Recommended TradingView FRVP Settings: Set **Value Area Volume = 70%**, **Row Size = 24 to 40** (clean, readable histogram without micro-noise), and enable clear visible colors for VAH (red/orange), POC (bold primary), and VAL (green).",
      "Composite Profile vs. Session Profile (VPSV): Use **Session Volume Profile** (yesterday’s daily profile: pVAH / pPOC / pVAL) for fast daily intraday levels, and **Fixed Range Volume Profile** across multi-day ranges to capture the big institutional Value Area.",
      "When to Redraw Your Profile: Keep your profile anchored as long as price remains inside that Balance Range. The moment price breaks out, accepts outside, and forms a brand-new multi-hour balance box, draw a fresh FRVP over the NEW balance structure!"
    ],
    "example": "On Monday morning on BTC 15m, you see Friday–Sunday balanced neatly inside a range. You pull FRVP from Friday’s initial swing low to the current bar: it instantly highlights VAH $50,050, POC $49,420, and VAL $48,800—lining up cleanly with 1H horizontal wicks. You now have exact coordinates for S4!",
    "ruleEn": "Anchor FRVP strictly from the start of the active Balance Range (70% Value Area) and combine it with Yesterday’s Session pVAH/pPOC/pVAL for maximum S4 accuracy.",
    "mistake": "Dragging FRVP randomly across a massive 2-month trend + 3 different regimes combined—producing blurred, meaningless POC and VAH levels.",
    "vocab": [
      [
        "Fixed Range Volume Profile (FRVP)",
        "Công cụ vẽ hồ sơ khối lượng theo đúng đoạn Range tự chọn"
      ],
      [
        "Session Volume Profile (VPSV)",
        "Hồ sơ khối lượng tự động chia theo từng phiên ngày (pVAH/pPOC/pVAL)"
      ],
      [
        "Composite Profile",
        "Hồ sơ khối lượng tổng hợp nhiều ngày trong cùng 1 vùng tích lũy"
      ],
      [
        "Naked POC (nPOC)",
        "Mốc POC của ngày cũ chưa từng bị giá quay lại chạm (nam châm cực mạnh)"
      ]
    ],
    "quiz": {
      "q": "Where should you anchor the start point of a Fixed Range Volume Profile (FRVP) for an AMT Range (S4) setup?",
      "opts": [
        "At the exact start of the current sideways Balance Range (e.g., the initial climax/swing that began the range)",
        "Three years ago across multiple bull and bear markets",
        "Across only the last 2 single 5-minute candles"
      ],
      "ans": 0,
      "exp": "Anchoring FRVP cleanly on the active Balance Range captures the true current institutional Value Area (VAH/POC/VAL)."
    }
  },
  "psy-2-1": {
    "chartType": "position_sizing",
    "summaryEn": "Master institutional Risk Management—the mathematical law of Asymmetric Drawdown Recovery, fixed 1R risk budgeting, daily max-loss circuit breakers, and correlation risk control.",
    "concepts": [
      "The Brutal Math of Asymmetric Drawdowns: Losing 10% requires an 11.1% gain to recover. Losing 25% requires +33.3%. Losing 50% requires +100% (doubling your money!). Losing 80% requires +400%! Protecting downside is mathematically far more powerful than chasing big wins.",
      "Fixed Fractional 1R Risk (1%–2% Max Per Trade): Never risk 10%–20% on a \"high-conviction\" gut feeling! Risking a strict 1%–2% per trade (e.g., $2 on a $100 account) means even a brutal 6-trade losing streak leaves 88%–94% of your capital intact and calm.",
      "The Daily Circuit Breaker (Max Daily Loss = 2R): When you lose 2R in a single day, your brain’s amygdala hijacks logic into revenge-trading mode. Hard-capping your daily loss at -2R makes it literally impossible to blow up your account in one bad afternoon!",
      "Hidden Correlation Risk (BTC + ETH + SOL = ONE Trade!): Opening 3 simultaneous Longs on BTC, ETH, and SOL at 1R each is NOT diversified—because Crypto correlates >0.85, if BTC drops you instantly take a -3R hit! Cap total simultaneous correlated open risk at <= 1.5R–2R."
    ],
    "example": "You have $100 (1R = $2). Monday starts poorly: Trade 1 hits SL (-$2), Trade 2 hits SL (-$2). Total = -$4 (-2R). Your Daily Circuit Breaker activates immediately—you log Step 7 Journal and shut down charts. Tuesday you come back fresh and hit one +3R winner (+$6), putting you net positive for the week!",
    "ruleEn": "Risk strictly 1%–2% per trade (1R), enforce a hard Daily Max Loss of 2R (shut down immediately when hit), and never stack >2R of simultaneous correlated crypto exposure.",
    "mistake": "Having 3 simultaneous altcoin Longs open at 2R each during a BTC dump, taking a sudden -6R (-12%) hit in 10 minutes.",
    "vocab": [
      [
        "Asymmetric Drawdown",
        "Sụt giảm bất đối xứng (lỗ 50% phải lãi tới 100% mới về bờ)"
      ],
      [
        "Daily Circuit Breaker",
        "Cầu dao ngắt giao dịch bắt buộc khi chạm mức lỗ tối đa ngày (2R)"
      ],
      [
        "Correlation Risk",
        "Rủi ro tương quan (mở nhiều coin cùng chiều thực chất là gộp chung 1 kèo)"
      ],
      [
        "Capital Preservation",
        "Bảo toàn vốn — nguyên tắc sống còn số 1 của mọi trader chuyên nghiệp"
      ]
    ],
    "quiz": {
      "q": "If an account suffers a 50% drawdown (from $1,000 down to $500), what percentage return is required just to get back to breakeven?",
      "opts": [
        "+50%",
        "+100% (you must double the remaining account)",
        "+25%"
      ],
      "ans": 1,
      "exp": "Recovering from $500 back to $1,000 requires a +$500 gain on $500 = +100%. That is why strict 1R risk and a 2R daily stop are essential."
    }
  },
  "psy-2-2": {
    "chartType": "ev_risk_math",
    "summaryEn": "Stop sabotaging good entries with panic exits—learn systematic Trade Management covering Breakeven timing, Partial Take-Profits, Trailing Stops, and the \"Set & Forget\" vs. Active Management rule.",
    "concepts": [
      "The #1 Trade Management Sin — Moving Stop Loss to Breakeven TOO Early!: Moving your SL to entry after price only moved +0.4R guarantees getting wicked out at $0 right before price rockets to +3R! Only move SL to Breakeven AFTER a clear structural milestone (e.g., first BOS in your favor, touching POC, or reaching >= +1.5R to +2R).",
      "Smart Partial Profit Scaling (50% Rule): Taking 40%–50% off at a logical logical wall (e.g., POC / +2R) simultaneously pays your trade risk, lowers heart rate, and gives you the psychological calm to let the remaining 50% run to +3.5R–5R!",
      "NEVER Widen a Stop Loss Once Inside a Trade: Widening an SL because \"it looks like it’s about to bounce\" turns a disciplined -1R loss into a catastrophic -4R blow-up. Your SL can ONLY move in the direction of profit—never backward!",
      "Pre-Define Your Exit Plan BEFORE Entry: Decide BEFORE clicking Buy/Sell whether this trade is Set-and-Forget (fixed TP at 2.5R) or Partial + Trail (50% at TP1, trail behind 15m swings). Never invent exit rules mid-trade while staring at flickering PnL dollars!"
    ],
    "example": "You Long BTC at $49,000, SL $48,700 (-1R), TP1 (POC) $49,600 (+2R), TP2 (VAH) $50,050 (+3.5R). Price rises to $49,250 (+0.8R) → you DO NOT touch SL! Price hits $49,600 → auto-fills 50% profit (+1.0R locked!), NOW you move SL to Breakeven ($49,020) and let the rest cruise stress-free to $50,050 (+1.75R) = +2.75R total!",
    "ruleEn": "Write exact TP1, TP2, and Breakeven trigger rules BEFORE entry; never widen a Stop Loss and never move SL to Breakeven prematurely before structural confirmation (+1.5R/TP1).",
    "mistake": "Watching floating PnL in dollars on the 1-minute chart, closing winners in panic at +0.6R while letting losers run all the way to -1R (or widening the stop!).",
    "vocab": [
      [
        "Breakeven (BE)",
        "Dời Stop Loss về điểm vào lệnh (+ phí) để khóa trạng thái không lỗ"
      ],
      [
        "Partial Scaling",
        "Chốt lời từng phần tại các mốc cản quan trọng (POC / +2R)"
      ],
      [
        "Set and Forget",
        "Đặt sẵn Entry, SL, TP chuẩn xác rồi buông tay không can thiệp cảm tính"
      ],
      [
        "Premature Exit",
        "Chốt non vì sợ mất lãi thả nổi làm hỏng kỳ vọng toán học (EV)"
      ]
    ],
    "quiz": {
      "q": "When is it mathematically healthy to move your Stop Loss to Breakeven?",
      "opts": [
        "Immediately when the trade is +0.2R in profit",
        "Only after price breaks structure in your favor or reaches a pre-planned milestone like POC / +1.5R–2R",
        "You should move your Stop Loss farther into loss instead"
      ],
      "ans": 1,
      "exp": "Premature BE stops turn future +3R winners into $0 scratches on normal pullbacks. Wait for genuine structural progress or TP1."
    }
  },
  "psy-3-1": {
    "chartType": "ev_risk_math",
    "summaryEn": "Internalize the Casino Owner Mindset—why becoming wealthy in trading has nothing to do with predicting any single trade and EVERYTHING to do with executing a positive-EV edge over 100+ trades.",
    "concepts": [
      "Think Like a Casino, Not a Gambler: A Las Vegas casino has only a tiny ~52.6% edge on Roulette. On any SINGLE spin, the casino can easily lose $100,000—yet the casino manager never panics or changes the table rules! Why? Because over 10,000 spins, math guarantees massive profit.",
      "Random Distribution of Wins & Losses: Even a rock-solid 50% Win Rate strategy will routinely produce 4–6 losses in a row purely by chance! Every single individual trade outcome is unpredictable; profitability ONLY emerges across a large batch (20–100 trades).",
      "Detach Emotion From Individual Trade Outcomes: Judge yourself ONLY on **Execution Quality** (Did I follow all rules? Yes/No), NOT on whether today’s single trade happened to win or lose. A rule-breaking lucky win is BAD; a rule-following -1R loss is a GOOD trade!",
      "Compounding Small Consistent R Beats Lottery Swings: Making a steady +8R to +12R per month with strict risk control compounds exponentially over 12–24 months while gamblers blow up repeatedly chasing +100% weeks."
    ],
    "example": "Over 20 trades at 50% Win Rate and 2.5R avg win, Trades #1–#4 happen to be 4 straight losses (-4R). Amateur Trader quits the strategy on Trade #4 and blows up strategy-hopping. Casino-Mindset Trader executes Trades #5–#20 identically, finishes 10W–10L, and walks away with +15R!",
    "ruleEn": "Evaluate your strategy strictly in blocks of 20–30 rule-compliant trades—never judge your edge or change your rules based on 1–3 random trade outcomes.",
    "mistake": "Abandoning a proven positive-EV strategy after a normal 3-trade losing streak and jumping to a brand-new YouTube indicator every week.",
    "vocab": [
      [
        "Law of Large Numbers",
        "Quy luật số lớn (lợi thế thống kê chỉ hiện rõ qua chuỗi nhiều lệnh)"
      ],
      [
        "Random Distribution",
        "Phân bố ngẫu nhiên giữa các lệnh thắng và thua dù Win Rate cố định"
      ],
      [
        "Execution Quality",
        "Chất lượng tuân thủ quy tắc (thước đo quan trọng hơn kết quả 1 lệnh lẻ)"
      ],
      [
        "Compounding",
        "Lãi kép tăng trưởng bền vững theo thời gian"
      ]
    ],
    "quiz": {
      "q": "Why does a Casino never panic or change the rules of Roulette after losing 5 big spins in a row?",
      "opts": [
        "Because casinos can see the future spin outcome",
        "Because they understand random short-term variance and trust their mathematical edge over a large sample size",
        "Because they double the house maximum bet after every loss"
      ],
      "ans": 1,
      "exp": "Professional traders adopt the exact same probabilistic mindset—trusting tested positive-EV math over large sample blocks."
    }
  },
  "psy-3-2": {
    "chartType": "ev_risk_math",
    "summaryEn": "Understand Win Rate mathematically—why a 40% Win Rate trader can get rich while an 80% Win Rate trader blows up, and how to compute your exact Breakeven Win Rate.",
    "concepts": [
      "Win Rate Alone Is a Vanity Metric: Telling someone \"I have an 80% Win Rate!\" is meaningless without knowing Average Win vs. Average Loss. If you win +0.2R eight times (+1.6R) and lose -2.5R twice (-5.0R), your 80% Win Rate STILL loses -3.4R!",
      "The Breakeven Win Rate Formula: `Breakeven WR = 1 / (1 + R:R)`. Memorize these benchmarks: At **1:1 R:R**, you need >50% WR just to break even; at **2:1 R:R**, you only need >33.3% WR; at **3:1 R:R**, you only need >25% WR to be profitable!",
      "The Natural Inverse Relationship: Higher R:R targets (like 4R–5R) naturally have LOWER Win Rates (~30%–40%), while tighter targets (1.5R–2R) have HIGHER Win Rates (~55%–65%). Find the sweet spot that matches YOUR psychology!",
      "Beware the 90% Win-Rate Scam: Anyone promising 90%+ win rates in intraday trading is usually hiding giant Stop Losses (or NO Stop Loss), waiting for one fatal -20R black-swan trade to erase months of tiny gains."
    ],
    "example": "Compare two backtested strategies over 30 trades: Strategy A has 40% WR (12W, 18L) with 3R winners → (12 × 3) - 18 = +18R! Strategy B has 70% WR (21W, 9L) with 0.4R winners and -1R losses → (21 × 0.4) - 9 = -0.6R (losing money despite winning 70% of the time!).",
    "ruleEn": "Always evaluate Win Rate TOGETHER with Average R:R using `Breakeven WR = 1 / (1 + R:R)`—never obsess over winning every trade.",
    "mistake": "Cutting winners early at +0.5R just to feel the dopamine of a \"high win rate\", silently destroying Expected Value.",
    "vocab": [
      [
        "Win Rate (WR)",
        "Tỷ lệ phần trăm số lệnh thắng trên tổng số lệnh"
      ],
      [
        "Breakeven Win Rate",
        "Tỷ lệ thắng tối thiểu để hòa vốn ứng với mức R:R của chiến lược"
      ],
      [
        "Vanity Metric",
        "Chỉ số làm đẹp mắt nhưng vô nghĩa nếu tách khỏi bối cảnh R:R"
      ],
      [
        "Inverse Relationship",
        "Mối quan hệ nghịch biến giữa mục tiêu R:R cao và Win Rate"
      ]
    ],
    "quiz": {
      "q": "If your strategy averages +3.0R on winners and -1.0R on losers, what is your exact Breakeven Win Rate (before fees)?",
      "opts": [
        "50%",
        "25% (1 / (1 + 3) = 0.25)",
        "75%"
      ],
      "ans": 1,
      "exp": "At 3:1 R:R, winning just 1 out of 4 trades (+3R) cancels out 3 losses (-3R)—so anything above ~28%–30% (including fees) is profitable!"
    }
  },
  "psy-3-3": {
    "chartType": "ev_risk_math",
    "summaryEn": "Master Risk-to-Reward Ratio (R:R)—the asymmetry lever that lets you be wrong MORE than half the time and still grow your trading account steadily.",
    "concepts": [
      "How to Measure R:R Accurately: `R:R = |Take Profit - Entry| / |Entry - Stop Loss|`. Always calculate R:R using structural levels (where setup is actually invalidated and where opposing liquidity sits)—NEVER arbitrarily shrink your SL too tight just to fake a \"10R\" graphic!",
      "Why 2.0R–3.5R Is the Intraday Sweet Spot: Below 1.5R, fees and normal human errors eat your edge fast. Above 6R–10R intraday, price rarely reaches target before reversing, causing frustrating round-trips. Targeting 2R–3.5R hits the sweet spot of high realism AND strong asymmetry.",
      "Planned R:R vs. Realized R:R (The Honesty Gap): Many traders plan 3R trades on TradingView, then panic-close at +1.1R while letting every loser hit -1.0R—reducing their REALIZED R:R to 1.1! Track your REALIZED R inside Sổ Backtest & Real Trade!",
      "Never Sacrifice Stop-Loss Safety for Fake R:R: Tightening an SL inside normal wick noise just to make R:R look bigger turns a winning 2.5R trade into a guaranteed -1R stop-out."
    ],
    "example": "On XAUUSD, Entry = $2,660, logical structural SL = $2,652 ($8 risk = 1R), opposing liquidity resistance = $2,680 ($20 reward = +2.5R). Clean 2.5R trade! If resistance were only at $2,668 ($8 reward = 1.0R), you SKIP the trade instead of squeezing SL to $2,657.",
    "ruleEn": "Require a minimum realistic structural R:R >= 2.0R (after fees) on every setup—and never artificially tighten a Stop Loss inside noise just to inflate R:R.",
    "mistake": "Squeezing a Stop Loss razor-thin (e.g., 0.1% on BTC) just to claim a \"10R trade\", getting wicked out 9 times out of 10.",
    "vocab": [
      [
        "Planned vs. Realized R:R",
        "Tỷ lệ R:R dự kiến lúc vào lệnh so với R:R thực tế khi đóng lệnh"
      ],
      [
        "R-Multiple",
        "Đơn vị đo lời/lỗ chuẩn hóa theo 1R rủi ro cố định (+2.5R, -1R)"
      ],
      [
        "Fee-Adjusted R:R",
        "Tỷ lệ R:R thực nhận sau khi đã trừ phí giao dịch hai chiều"
      ],
      [
        "Round-Trip Trade",
        "Lệnh đang lãi lớn nhưng không chốt để giá quay ngược về lỗ/hòa"
      ]
    ],
    "quiz": {
      "q": "What is the danger of artificially tightening your Stop Loss inside normal wick noise just to turn a 1.5R setup into a \"5R setup\"?",
      "opts": [
        "It makes your Win Rate plummet because routine market noise stops you out before the move happens",
        "It increases your Win Rate to 90%",
        "It reduces exchange Maker fees to zero"
      ],
      "ans": 0,
      "exp": "Stop Loss must ALWAYS sit at true structural invalidation. If R:R at true invalidation is < 2R, simply skip the trade instead of choking the stop."
    }
  },
  "psy-3-4": {
    "chartType": "ev_risk_math",
    "summaryEn": "Master Expected Value (EV)—the single most important equation in quantitative trading—so you can prove mathematically whether any strategy will make or lose money before risking real capital.",
    "concepts": [
      "The Expected Value Formula: `EV (in R) = (Win Rate × Avg Win R) - (Loss Rate × Avg Loss R) - Avg Fee R`. If EV > 0, you mathematically print money over large sample sizes; if EV <= 0, no amount of willpower or mindset can save the strategy!",
      "Example Calculation: Suppose your 30-trade backtest of Strategy S4 yields Win Rate = 48%, Avg Win = +2.6R, Loss Rate = 52%, Avg Loss = -1.0R, and Avg Fee = 0.08R. Then `EV = (0.48 × 2.6) - (0.52 × 1.0) - 0.08 = 1.248 - 0.52 - 0.08 = +0.65R per trade`!",
      "What +0.65R EV Means in Real Money: Every time you execute that setup cleanly, you are mathematically paying yourself +0.65R on average—even on the trades that lose! Over 50 trades at $20/R, expected profit = `50 × 0.65 × $20 = +$650`!",
      "3 Ways to Boost EV From Your Backtest Data: Look at your Sổ Backtest journal and ask: (1) Can I filter out one bad condition (e.g., Asian chop) to raise Win Rate +5%? (2) Can I hold to POC/VAH instead of closing early to raise Avg Win +0.4R? (3) Can I use Post-Only Limit orders to cut Fee drag in half?"
    ],
    "example": "In your Sổ Backtest, S4 shows 30 trades: 15 wins avg +2.4R, 15 losses avg -1.0R, fees ~0.1R → EV = (0.50 × 2.4) - (0.50 × 1.0) - 0.10 = +0.60R per trade. You now execute every valid S4 setup with calm mathematical confidence!",
    "ruleEn": "Never trade a strategy with real money until 30+ backtested samples prove Net EV > +0.25R per trade (after fees).",
    "mistake": "Trading purely off gut feelings without ever calculating Win Rate, Avg Win R, Fee Drag, or Expected Value.",
    "vocab": [
      [
        "Expected Value (EV)",
        "Giá trị kỳ vọng lợi nhuận trung bình (tính bằng R) cho mỗi lệnh"
      ],
      [
        "Fee Drag",
        "Độ hao hụt kỳ vọng do phí giao dịch và trượt giá gây ra"
      ],
      [
        "Statistical Edge",
        "Lợi thế toán học dương đã được chứng minh qua dữ liệu thực tế"
      ],
      [
        "Expectancy Curve",
        "Đường cong tăng trưởng lợi nhuận kỳ vọng qua nhiều lệnh"
      ]
    ],
    "quiz": {
      "q": "A strategy has a 40% Win Rate, +3.0R Average Win, 60% Loss Rate, and -1.0R Average Loss (ignoring fees). What is its Expected Value (EV) per trade?",
      "opts": [
        "-0.20R (losing strategy)",
        "+0.60R per trade: (0.40 × 3.0) - (0.60 × 1.0) = +0.60R",
        "+3.00R per trade"
      ],
      "ans": 1,
      "exp": "Even losing 60% of the time, (0.40 × 3.0) - (0.60 × 1.0) = 1.20 - 0.60 = +0.60R positive EV on every single trade!"
    }
  },
  "psy-3-5": {
    "chartType": "ev_risk_math",
    "summaryEn": "Dissect real-world Negative Expected Value (-EV) traps—Martingale averaging down, tiny-TP/huge-SL scalping, and high-frequency fee bleed—so you recognize and destroy -EV habits immediately.",
    "concepts": [
      "Trap #1 — High Win Rate, Catastrophic Loss (Picking Up Pennies in Front of a Steamroller): A trader wins 85% of trades at +0.3R (+2.55R per 10 trades), but holds losers without a stop until -3.0R (-4.5R per 1.5 losses). Net EV = -0.20R/trade! They feel like a genius for 2 weeks, then blow up in 1 afternoon.",
      "Trap #2 — Fee & Slippage Murder on 1m Scalping: Suppose your 1m scalp has 52% WR at 1:1 R:R (Gross EV = +0.04R). If tight 0.15% stops + Taker fees (0.11% round-trip) cost 0.73R in fees per trade, your Net EV plunges to **-0.69R**—guaranteed slow death!",
      "Trap #3 — Martingale / Averaging Down Into Losers: Doubling position size after every loss works 9 times in a row—and wipes out 100% of your account on the inevitable 10th trending day without a pullback.",
      "Trap #4 — Taking Outside-Playbook Impulse Trades: Even if your A+ Playbook has +0.60R EV, sneaking in 10 boredom trades per week at -0.50R EV drags your whole account negative!"
    ],
    "example": "A trader scalps BTC on 1m with a 0.10% SL and 0.15% TP using Market orders (0.10% total round-trip fee + spread!). That fee alone equals a massive -1.0R penalty on every single trade! Even with a 65% Win Rate, fees guarantee bankruptcy. Switching to 15m setups (0.6%–1.0% SL) with Maker Limit orders cuts fee drag below 0.06R!",
    "ruleEn": "Audit your Sổ Backtest & Real Trade weekly to eliminate -EV traps: forbid averaging down, forbid tight 1m Taker scalps where fees > 0.15R, and ban outside-playbook boredom trades.",
    "mistake": "Blaming \"bad luck\" for a shrinking account when fees, premature exits, and occasional -3R rule-breaking losses quietly turned the system Negative EV.",
    "vocab": [
      [
        "Negative Expected Value (-EV)",
        "Kỳ vọng toán học âm — càng giao dịch nhiều càng chắc chắn thua lỗ"
      ],
      [
        "Martingale Strategy",
        "Chiến thuật gấp thếp khối lượng khi thua (chắc chắn cháy khi gặp chuỗi trend)"
      ],
      [
        "Averaging Down",
        "Nhồi thêm lệnh vào vị thế đang lỗ (phóng đại rủi ro mất kiểm soát)"
      ],
      [
        "Fee Bleed",
        "Chảy máu tài khoản từ từ do phí giao dịch trên khung siêu nhỏ"
      ]
    ],
    "quiz": {
      "q": "Why do ultra-tight 1-minute Market-order scalps (e.g., 0.10% Stop Loss) almost always have Negative Expected Value?",
      "opts": [
        "Because round-trip Taker fees + bid-ask spread (~0.10%) consume an enormous fraction of 1R on every single trade",
        "Because 1-minute charts do not show red candles",
        "Because exchanges prohibit profitable 1-minute trades"
      ],
      "ans": 0,
      "exp": "When round-trip fees + spread equal 0.5R–1.0R of your tight stop, the mathematical hurdle becomes virtually unbeatable."
    }
  },
  "psy-3-6": {
    "chartType": "position_sizing",
    "summaryEn": "Master the exact Position Sizing formula (`Size = Risk$ / Stop%`) so every single trade risks the EXACT same 1R dollar amount regardless of whether your stop is 0.4% or 3.5% wide.",
    "concepts": [
      "The Universal Position Sizing Formula: `Position Size (USDT) = Dollar Risk (1R) / (|Entry - SL| / Entry)`. Or in coin quantity: `Coin Quantity = Dollar Risk (1R) / |Entry - SL|`. Memorize this—it is the exact formula built right into your Sổ Backtest!",
      "Wide Stop = Smaller Position Size; Tight Stop = Larger Position Size: Suppose your 1R = $2. On Trade A (BTC 0.5% SL), Position Size = $2 / 0.005 = $400. On Trade B (Volatile Altcoin 2.5% SL), Position Size = $2 / 0.025 = $80. If EITHER trade stops out, you lose the EXACT same $2.00 (-1R)!",
      "Why Equal-Dollar Risk Stabilizes Psychology: When every trade risks the exact same 1R, a wide volatile altcoin setup can NEVER hurt you more than a calm BTC setup—preventing surprise oversized losses from wrecking your week.",
      "Dynamic Scaling as Account Grows (or Shrinks): Recalculate 1R = 1%–2% of CURRENT balance weekly. If you grow $100 → $150, 1R gently steps up $2 → $3. If you hit a -10% drawdown, cut 1R in HALF until you recover—protecting capital and confidence!"
    ],
    "example": "Account = $200, 1R = 1.5% ($3.00). You spot a clean XAUUSD Long at $2,660 with SL at $2,650 ($10 stop distance). Quantity = $3.00 / $10 = 0.30 oz (~$798 notional). Whether BTC has a $400 stop or XAUUSD has a $10 stop, your downside is locked at exactly -$3.00!",
    "ruleEn": "Calculate exact Position Size from `Risk$ / |Entry - SL|` before EVERY trade—never trade fixed coin amounts or random wallet percentages.",
    "mistake": "Trading the exact same \"$500 notional\" on both a calm 0.4% BTC setup (-$2 risk) and a wild 4% meme-coin setup (-$20 risk = 10R blown on one trade!).",
    "vocab": [
      [
        "Position Sizing",
        "Tính toán khối lượng vị thế chuẩn theo khoảng cách Stop Loss"
      ],
      [
        "Fixed Fractional Risk",
        "Rủi ro cố định theo tỷ lệ % vốn hiện tại (thường 1%–2%/lệnh)"
      ],
      [
        "Stop Distance (%)",
        "Khoảng cách phần trăm từ điểm vào Entry tới điểm cắt lỗ SL"
      ],
      [
        "Dynamic Scaling",
        "Tăng dần 1R khi tài khoản lớn lên và giảm nửa 1R khi đang drawdown"
      ]
    ],
    "quiz": {
      "q": "Your fixed risk is 1R = $4.00. You want to Long ETH at $2,500 with Stop Loss at $2,450 (a 2.0% stop distance). What is your exact Notional Position Size?",
      "opts": [
        "$200 notional ($4.00 / 0.02 = $200, or 0.08 ETH)",
        "$4,000 notional",
        "$50 notional"
      ],
      "ans": 0,
      "exp": "Position Size = $4 / 0.02 = $200 notional (0.08 ETH). If ETH drops $50 to $2,450, 0.08 × $50 = -$4.00 (exact 1R!)."
    }
  },
  "psy-3-7": {
    "chartType": "workflow_process",
    "summaryEn": "Use Conditional Probability (\"Edge Stacking\") to separate C-grade setups from A+ setups—measuring how combining specific conditions (HTF Bias + Session + Sweep + CVD) multiplies your Win Rate.",
    "concepts": [
      "What Is Conditional Probability in Trading?: Plain probability asks \"What is the chance an Order Block holds?\" (maybe 40%). **Conditional Probability** asks \"What is the chance an Order Block holds GIVEN THAT (a) 4H trend is bullish, (b) price just swept Asian Low during NY Open, AND (c) Spot CVD shows absorption?\" (now 65%+!).",
      "Confluence = Stacking Independent Probabilities: Don’t stack 3 redundant oscillators (RSI + Stoch + CCI all measure the exact same thing!). Stack **INDEPENDENT** edges: HTF Market Structure + Liquidity Sweep + Volume Profile/Order Flow + Optimal Trading Session.",
      "Mine Conditional Edges Directly From Your Journal: After logging 30+ trades in Sổ Backtest & Real Trade, slice your data: What is your EV during New York vs. Asian session? On BTC vs. XAUUSD? When POWER >= 8 vs. POWER <= 5? Cut the negative-EV buckets and double down on your A+ buckets!",
      "Tiered Grading (A+ vs. B vs. C): Only risk full 1R on A+ setups (all key conditions met). Risk 0.5R on B setups, and strictly BAN C-grade impulse trades!"
    ],
    "example": "After auditing 40 logged trades, a trader discovers: overall EV is +0.25R. Breaking it down conditionally: Trades taken WITH 4H trend during London/NY sessions average +0.95R EV (62% WR!), while counter-trend trades taken during Asian lunch average -0.65R EV! Simply deleting Asian lunch counter-trend trades triples their monthly profit!",
    "ruleEn": "Stack 3–4 INDEPENDENT conditions (HTF Bias + Key Zone/Sweep + Order Flow/Volume + Active Session) to grade A+ setups, and use your Journal data to cut negative-EV conditions.",
    "mistake": "Treating all setups as equal without tracking which sessions, assets, or market regimes actually generate your profits.",
    "vocab": [
      [
        "Conditional Probability",
        "Xác suất có điều kiện (tỷ lệ thắng tăng vọt khi hội tụ đủ điều kiện độc lập)"
      ],
      [
        "Independent Confluence",
        "Hợp lưu từ các yếu tố độc lập (Cấu trúc + Thanh khoản + Volume + Phiên)"
      ],
      [
        "Setup Grading (A+/B/C)",
        "Phân hạng chất lượng kèo để ưu tiên vốn cho kèo đẹp nhất"
      ],
      [
        "Edge Audit",
        "Rà soát dữ liệu sổ lệnh để loại bỏ khung giờ/kiểu kèo đang gây lỗ"
      ]
    ],
    "quiz": {
      "q": "Which combination represents TRUE independent confluence (higher conditional probability) rather than redundant indicator stacking?",
      "opts": [
        "RSI + Stochastic + CCI all showing oversold on 5m",
        "4H Bullish Structure + Liquidity Sweep of PDL at NY Open + Fresh Order Block + Spot CVD Absorption",
        "Five different moving averages of lengths 18, 19, 20, 21, and 22"
      ],
      "ans": 1,
      "exp": "Combining structure, liquidity, session timing, and order flow stacks genuinely independent sources of market information."
    }
  },
  "psy-4-1": {
    "chartType": "position_sizing",
    "summaryEn": "Build a multi-year Long-Term Wealth Mindset in Crypto: protect your survival through cycles, extract trading profits into Spot/Cash regularly, and avoid blowing up right before life-changing trends.",
    "concepts": [
      "Getting Rich Fast and Staying Rich Are Two Completely Different Skills: Bull markets make almost anyone feel like a genius for 6 months—then 90% give back 100% of their gains (and more!) because they keep increasing leverage at the cycle peak and refuse to take money off the table.",
      "Survival Is the Ultimate Superpower: Crypto runs in intense volatility cycles. As long as you NEVER blow up your core capital and continuously compound skill + Spot reserves, time is mathematically on your side.",
      "Pay Yourself Regularly (The Profit Extraction Rule): Every time your active Futures trading account grows +25% to +50%, withdraw 30%–50% of those realized profits out of Futures into Spot BTC / Stablecoins / Cold Storage. Realized withdrawn profits can NEVER be lost on a bad tilt day!",
      "Skill Compounds Faster Than Capital: Even if you start with $100 today, building rock-solid process habits over 12 months turns you into someone who can safely manage $10,000, $50,000, or $250,000 later!"
    ],
    "example": "A disciplined trader grows a $500 Futures account to $1,000 over 3 months. Instead of gambling $1,000 on 20x altcoins, they withdraw $250 to their Cold Wallet (Spot BTC/USDC), reset Futures base to $750, and repeat—locking in permanent net worth every quarter.",
    "ruleEn": "Withdraw 30%–50% of realized Futures profits to Cold Storage / Spot reserves every time your trading account grows +30%–50%—never leave 100% of your net worth in leveraged margin.",
    "mistake": "Compounding 100% of bull-market gains inside high-leverage Futures until one unexpected macro crash wipes out 12 months of hard work in 48 hours.",
    "vocab": [
      [
        "Profit Extraction",
        "Rút định kỳ một phần lợi nhuận Futures ra ví lạnh / tiền mặt để giữ chắc"
      ],
      [
        "Survivorship",
        "Năng lực sống sót qua mọi chu kỳ sập mạnh mà không cháy tài khoản"
      ],
      [
        "Market Cycle",
        "Chu kỳ dài hạn của Crypto (tích lũy → tăng trưởng → hưng phấn → gấu)"
      ],
      [
        "Net Worth Protection",
        "Bảo vệ tổng tài sản ròng tách biệt khỏi rủi ro giao dịch hằng ngày"
      ]
    ],
    "quiz": {
      "q": "Why do professional crypto traders regularly withdraw a percentage of Futures profits into Cold Storage / Spot?",
      "opts": [
        "To permanently lock in realized wealth so no future losing streak, exchange failure, or tilt day can erase past gains",
        "Because exchanges delete profits after 30 days",
        "To lower their Win Rate"
      ],
      "ans": 0,
      "exp": "Separating realized wealth from active margin capital ensures that progress compounds permanently across market cycles."
    }
  },
  "psy-4-2": {
    "chartType": "market_phases",
    "summaryEn": "Learn how to capitalize on strong Crypto Bull Phases without round-tripping your portfolio—rotating smartly between BTC/majors, narratives, and systematic profit-taking.",
    "concepts": [
      "Capital Rotation Flow in Bull Cycles: Historically, institutional liquidity enters **Bitcoin (BTC)** first, then rotates into **Ethereum / Solana (Large Caps)**, and finally spills into **High-Beta Altcoin Narratives** (AI, DeFi, RWA, L1s). Knowing where we are in the rotation prevents holding dead laggards.",
      "Respect Euphoria Signals (When to Scale Out!): When your non-crypto friends ask which meme coin to buy, Funding Rates stay >+0.05% across the board, and everyone on social media posts screenshots of 100x PnL—that is the time to **scale out into USDC/Spot**, NOT add leverage!",
      "Don’t Short Roaring Bull Trends Blindly: In bull markets, upward squeezes travel 3x farther than logical valuation suggests. Keep 80% of your intraday focus on Long pullbacks (S5) and Short Squeezes (S3), and be extra selective with counter-trend Shorts.",
      "Pre-Set Cycle Take-Profit Ladder: Decide in advance at what price/portfolio milestones you convert 10%–20% into stablecoins or real-world assets—removing greed when euphoria peaks."
    ],
    "example": "During a strong Q1 uptrend, instead of holding 10 random weak altcoins, you keep 60% in Spot BTC/ETH/SOL, trade intraday S5 Long pullbacks on the 2 strongest relative-strength leaders, and peel off 15% into USDC every time your portfolio makes a new +25% milestone.",
    "ruleEn": "In bull markets, focus on relative-strength leaders (BTC/ETH/SOL + top narratives), favor Long pullbacks (S5/S3), and systematically scale profits into stablecoins during euphoria.",
    "mistake": "Round-tripping a 3x portfolio gain all the way back to -50% because you refused to take profits waiting for \"just one more double\".",
    "vocab": [
      [
        "Capital Rotation",
        "Dòng tiền luân chuyển từ BTC → ETH/SOL → Altcoin dẫn sóng"
      ],
      [
        "High-Beta Altcoins",
        "Các đồng Altcoin có biên độ biến động mạnh hơn BTC rất nhiều"
      ],
      [
        "Euphoria / Retail Mania",
        "Giai đoạn hưng phấn tột độ (tín hiệu cần chốt lời dần ra Stablecoin)"
      ],
      [
        "Round-Tripping",
        "Để tài sản nhân nhiều lần rồi không chốt, tụt ngược về điểm xuất phát"
      ]
    ],
    "quiz": {
      "q": "What is the smartest portfolio response when market euphoria peaks (extreme positive Funding Rates, viral 100x PnL screenshots everywhere)?",
      "opts": [
        "Take out a loan and open 50x Longs on micro-cap meme coins",
        "Systematically scale out profits into Stablecoins/Cash and keep strict Stop Losses on remaining active trades",
        "Delete all Stop Losses so you do not get shaken out"
      ],
      "ans": 1,
      "exp": "Extreme euphoria signals overcrowded leverage and peak exit liquidity—scaling into cash protects your hard-earned gains."
    }
  },
  "psy-4-3": {
    "chartType": "position_sizing",
    "summaryEn": "Structure a resilient 3-Bucket Portfolio Architecture (Core Spot Vault, Active Intraday Margin, and Dry-Powder Stablecoins) so you stay calm, liquid, and profitable in any market.",
    "concepts": [
      "The 3-Bucket Crypto Portfolio Model: (1) **Core Long-Term Spot Bucket (50%–60%)** — BTC/ETH/Gold in Cold Storage, zero leverage, held across years; (2) **Stablecoin Dry-Powder Bucket (20%–30%)** — USDC/USDT earning safe yield or waiting for crash capitulation opportunities; (3) **Active Intraday Trading Bucket (15%–20%)** — dedicated strictly to your daily Futures/XAUUSD Playbook.",
      "Why Separating Trading From Investing Eliminates Stress: When your entire savings sits in your Futures account, every single -1R loss feels terrifying! When only 15%–20% is active trading capital, you execute your Playbook calmly like a robot.",
      "Never Move Money FROM Cold Storage BACK Into Futures After a Losing Streak: Money flows ONE way—from Futures profits OUT to Spot/Stablecoins. Refilling a blown Futures account from long-term savings is how traders destroy years of wealth.",
      "Rebalance Quarterly: Every 90 days, review your buckets—trimming overextended assets back into BTC/USDC and logging net worth growth cleanly."
    ],
    "example": "Total Crypto/Trading Capital = $1,000: $550 sits safely in Cold Storage Spot BTC/Gold, $250 sits in USDC dry powder for major panic dips, and $200 lives on your active trading account (1R = $3–$4). Even a rough trading week barely dents total net worth by 1%!",
    "ruleEn": "Divide capital into 3 strict buckets (Core Spot / Dry-Powder Stablecoins / Active Intraday Margin) and NEVER raid your Core Spot vault to refill trading losses.",
    "mistake": "Putting 100% of your savings into a single Futures margin wallet and losing both your trading capital AND long-term investments in one crash.",
    "vocab": [
      [
        "Portfolio Allocation",
        "Phân bổ tỷ trọng vốn giữa đầu tư dài hạn, tiền mặt và giao dịch"
      ],
      [
        "Dry Powder",
        "Lượng tiền mặt / Stablecoin dự phòng chờ bắt các cú sập mạnh"
      ],
      [
        "Core Holdings",
        "Tài sản cốt lõi dài hạn (BTC, Vàng) giữ nguyên không đòn bẩy"
      ],
      [
        "Rebalancing",
        "Cân bằng lại tỷ trọng các rổ tài sản định kỳ theo quý"
      ]
    ],
    "quiz": {
      "q": "What is the strict directional rule between your Active Futures Account and your Cold Storage Core Vault?",
      "opts": [
        "Profits flow OUT from Futures to Cold Storage—never raid Cold Storage to chase losses in Futures",
        "Whenever you lose 3 trades, immediately transfer your entire Cold Storage balance into Futures to win it back",
        "Keep 100% of your net worth in a single Cross Margin Futures account"
      ],
      "ans": 0,
      "exp": "One-way profit extraction guarantees your long-term wealth grows steadily and stays insulated from active trading risk."
    }
  },
  "sys-1-1": {
    "chartType": "short_squeeze",
    "summaryEn": "Learn how to select the highest-quality coins to trade each day—focusing on Relative Strength vs. BTC, clean high liquidity, clear catalyst volume, and avoiding dead low-cap chop.",
    "concepts": [
      "Asset Selection Is Half the Battle: Even an A+ strategy fails on a dead, illiquid coin moving sideways with wide spreads. Always trade where **Liquidity, Volatility, and Attention** are concentrated right now!",
      "Relative Strength (RS) & Relative Weakness (RW) vs. BTC: Compare altcoins directly against Bitcoin! When BTC drops -1% and Coin X holds flat or rallies +2%, Coin X has massive **Relative Strength**—when BTC bounces, Coin X will explode! Conversely, short the weakest laggards when BTC breaks down.",
      "Minimum Liquidity & Volume Filter: Stick to BTC, ETH, SOL, XAUUSD, and Top-50 Perpetuals doing at least $100M+ in 24h Futures volume with tight spreads—never gamble on thin $5M meme-coin books that slip 1% on Stop Losses.",
      "Focus List of 2–3 Tickers Per Session: Pick BTC + XAUUSD + at most 1–2 \"In-Play\" high-volume altcoins each morning during Step 3. Trying to watch 30 charts guarantees missing clean entries on all of them."
    ],
    "example": "During Morning Analysis, BTC is hovering at $49,500 (+0.3%), while SUI/SOL is up +6.5% on 3x normal volume with clean 1H Higher Lows (top Relative Strength!). Instead of forcing a trade on sleepy ADA (+0.1%), you focus your S5 Long pullback hunt on SOL/SUI and BTC.",
    "ruleEn": "Trade ONLY high-liquidity majors (BTC, ETH, SOL, XAUUSD) and 1–2 \"In-Play\" Relative Strength/Weakness leaders with >$100M 24h volume—never trade dead illiquid chop.",
    "mistake": "Picking random low-cap coins because \"they haven’t pumped yet\"—ignoring that weak laggards stay weak and dump twice as hard when BTC dips.",
    "vocab": [
      [
        "Relative Strength (RS)",
        "Sức mạnh tương đối (coin khỏe hơn BTC khi thị trường rung lắc)"
      ],
      [
        "In-Play Asset",
        "Tài sản đang hút dòng tiền, có volume đột biến và biên độ đẹp hôm nay"
      ],
      [
        "Laggard",
        "Đồng coin yếu chạy ì ạch phía sau (dễ xả mạnh khi BTC giảm)"
      ],
      [
        "24h Turnover / Liquidity",
        "Tổng khối lượng giao dịch 24h bảo đảm vào ra lệnh mượt không trượt giá"
      ]
    ],
    "quiz": {
      "q": "If BTC pulls back -1.5% and Altcoin A drops -4% while Altcoin B holds completely flat at support, which coin is the superior Long candidate once BTC stabilizes?",
      "opts": [
        "Altcoin A because it looks cheaper",
        "Altcoin B because it exhibits strong Relative Strength (hidden institutional absorption)",
        "Neither—always buy whichever coin has the lowest volume"
      ],
      "ans": 1,
      "exp": "Coins that resist BTC sell-offs are being aggressively accumulated and typically lead the sharpest rallies once BTC turns upward."
    }
  },
  "sys-1-2": {
    "chartType": "short_squeeze",
    "summaryEn": "Build a 2-minute TradingView Crypto Screener workflow to automatically surface daily volume leaders, volatility squeezes, and Relative Strength breakout candidates before each session.",
    "concepts": [
      "Why Use a Screener Instead of Scrolling Twitter?: Twitter/Telegram feeds push coins AFTER they already pumped +30% (exit liquidity!). A custom TradingView Crypto Screener surfaces leaders objectively by raw Volume, % Change, and Volatility BEFORE retail hype arrives.",
      "Your Pro Intraday Screener Filters: Filter Perpetuals on Binance/Bybit/Hyperliquid by: (1) **24h Volume > $100M**, (2) **Relative Volume (RVOL) > 1.5x**, (3) **Price Above Daily VWAP / EMA 20** (for Long scan) or Below (for Short scan), and (4) Sort by **24h % Change** or **4h Performance**.",
      "The 2-Minute Daily Scan Routine: Run your screener once at London Open (14:00 VN) and once at NY Open (19:30 VN). Inspect the Top 5 strongest and Top 5 weakest coins—pick at most 2 clean charts to add to your day’s Focus Watchlist.",
      "Check Derivatives Immediately on Top Hits: Once a screener hit shows tight compression under resistance, cross-check Coinglass OI & Funding Rate to spot instant Strategy S3 Short Squeeze setups!"
    ],
    "example": "At 19:30 VN, your TradingView Screener flags AVAX (#2 in 4h performance, RVOL 2.4x, holding cleanly above Daily VWAP while BTC is flat). Opening the 15m chart reveals a textbook bull flag right under $32 resistance → you add AVAX to your focus list and nail a +3.2R breakout!",
    "ruleEn": "Run your TradingView Crypto Screener (Volume >$100M + RVOL >1.5x) for 2 minutes before London/NY sessions to pick 1–2 objective leaders—never chase Twitter pump calls.",
    "mistake": "Jumping into a coin solely because an influencer tweeted a rocket emoji without checking 24h volume, HTF resistance, or relative strength.",
    "vocab": [
      [
        "Crypto Screener",
        "Bộ lọc tự động quét toàn thị trường tìm coin có volume & xung lực mạnh nhất"
      ],
      [
        "Volume Leader",
        "Đồng coin dẫn đầu về dòng tiền đột biến trong phiên"
      ],
      [
        "Focus Watchlist",
        "Danh sách theo dõi tinh gọn (tối đa 3–4 mã chính trong ngày)"
      ],
      [
        "Objectivity",
        "Tính khách quan dựa trên số liệu thay vì tin đồn mạng xã hội"
      ]
    ],
    "quiz": {
      "q": "What is the primary advantage of scanning coins with a TradingView Volume/RS Screener instead of social media calls?",
      "opts": [
        "It surfaces objective high-liquidity leaders early based on real volume and price structure rather than late retail hype",
        "It guarantees 100% winning trades on every coin listed",
        "It automatically executes trades without Stop Losses"
      ],
      "ans": 0,
      "exp": "Screeners rank assets purely by live volume, momentum, and structure—spotting clean setups before crowded social media FOMO peaks."
    }
  },
  "sys-1-3": {
    "chartType": "workflow_process",
    "summaryEn": "Master rigorous scientific Backtesting using TradingView Bar Replay and your built-in Sổ Backtest—eliminating hindsight bias and proving real Expected Value over 30–100 samples.",
    "concepts": [
      "Why Backtesting Builds Unshakeable Live Confidence: When you have personally tested your setup across 50 historical trades and watched it survive a 4-loss streak to finish +32R, you stop shaking and second-guessing during live execution!",
      "How to Backtest Without Cheating (Zero Hindsight Bias): NEVER scroll across visible past charts cherry-picking pretty winners! Use **TradingView Bar Replay** to hide future candles, step bar-by-bar, write down exact Entry, SL, and TP BEFORE advancing, and log EVERY valid setup—especially the losers!",
      "Minimum Statistical Threshold = 30–50 Samples Per Playbook: Ten trades tell you nothing (pure luck can win 8/10 or lose 7/10). Log at least 30 strict rule-compliant trades in **Sổ Backtest** on one asset & timeframe to read reliable Win Rate, Profit Factor, Max Drawdown, and Net EV.",
      "Include Realistic Fees & Slippage: Always keep realistic commission settings inside Sổ Backtest—a setup that looks \"+0.10R\" before fees is actually losing money live!"
    ],
    "example": "Over Saturday morning, you run Bar Replay on BTC 15m from September–November testing ONLY Strategy S4 (AMT Range Deviation-Reclaim). You log 30 honest trades into Sổ Backtest: 14W / 16L (46.7% WR), Avg Win +2.55R, Net EV +0.62R, Max Drawdown -4R. You now have hard proof S4 has a real edge!",
    "ruleEn": "Backtest every new or modified strategy via Bar Replay for at least 30 honest, fee-adjusted trades inside Sổ Backtest BEFORE risking real live capital.",
    "mistake": "Scrolling backwards on an open chart (\"visual hindsight\"), logging only the textbook winners while excusing away every loser as \"I wouldn’t have taken that one\".",
    "vocab": [
      [
        "Backtesting",
        "Kiểm chứng chiến lược trên dữ liệu nến quá khứ theo quy tắc chặt"
      ],
      [
        "Hindsight Bias",
        "Thiên kiến nhìn lại quá khứ (thấy trước tương lai nên dễ tự lừa dối)"
      ],
      [
        "Profit Factor",
        "Hệ số lợi nhuận = Tổng tiền thắng / Tổng tiền thua (>1.5 là rất tốt)"
      ],
      [
        "Maximum Drawdown (MDD)",
        "Chuỗi sụt giảm lớn nhất trong mẫu kiểm chứng (để chuẩn bị tâm lý)"
      ]
    ],
    "quiz": {
      "q": "What is the #1 rule to prevent Hindsight Bias while backtesting on TradingView?",
      "opts": [
        "Use Bar Replay so future candles stay hidden, commit exact Entry/SL/TP before stepping forward, and log every valid loss honestly",
        "Scroll through an open chart and only write down the winning setups",
        "Test only 3 trades and immediately go live with maximum leverage"
      ],
      "ans": 0,
      "exp": "Blind bar-by-bar Replay + honest logging of every loss is the only way your backtest EV will match real live trading performance."
    }
  },
  "sys-1-4": {
    "chartType": "workflow_process",
    "summaryEn": "Apply the Pareto Principle (80/20 Rule) to your Trading Journal—identifying the exact 20% of setups, sessions, and assets generating 80% of your profits while cutting money-leaking habits.",
    "concepts": [
      "Most Traders Already Have Profitable Setups—Buried Under Junk Trades: Audit almost any breakeven trader’s journal and you’ll see a shock: their top 1–2 A+ setups make +25R/month, while impulsive B/C trades give back -26R/month!",
      "How to Run a Monthly Playbook Review (Every 30 Trades): Sort your logged Real Trades & Backtests by: (1) Strategy Code (`S1..S7+`), (2) Asset (`BTC / ETH / XAUUSD`), (3) Time of Day (Asian vs. London vs. NY), (4) Mistake Tag, and (5) Morning POWER score.",
      "Subtraction Beats Addition: Instead of hunting for a magical 10th indicator, simply **DELETE** your worst-performing condition (e.g., \"No trading after 23:00 VN\" or \"No counter-trend trades when POWER < 7\"). Removing losses raises EV instantaneously!",
      "Feed Insights Back Into Your Dynamic Playbook Lab: Whenever your data reveals a clear edge pattern (e.g., \"S4 wins 65% during NY Open after Sweeping PDL\"), add that exact rule directly into your Playbook inside the App!"
    ],
    "example": "Reviewing 30 real trades, you notice: S4 + S1 during London/NY sessions earned +19R (58% WR), while 9 \"Outside Playbook / FOMO\" trades lost -11R! By strictly enforcing zero Outside-Playbook trades next month, your net return nearly triples without learning a single new indicator.",
    "ruleEn": "Review your trade ledger every 20–30 trades: double down on your highest-EV setup/session and ruthlessly ban your top 2 money-losing habits.",
    "mistake": "Logging trades faithfully into a spreadsheet or journal and NEVER reviewing the statistics to find what is actually working vs. leaking money.",
    "vocab": [
      [
        "Pareto Principle (80/20)",
        "Quy luật 80/20: 20% kiểu kèo đẹp nhất mang lại 80% tổng lợi nhuận"
      ],
      [
        "Equity Leak",
        "Lỗ hổng rò rỉ lợi nhuận do thói quen xấu hoặc khung giờ kém hiệu quả"
      ],
      [
        "Data-Driven Iteration",
        "Cải tiến quy tắc chiến lược dựa trên số liệu thực tế thay vì cảm tính"
      ],
      [
        "Outside-Playbook Trade",
        "Lệnh vào bừa ngoài bộ chiến lược đã kiểm chứng (kẻ thù số 1 của EV)"
      ]
    ],
    "quiz": {
      "q": "What is usually the fastest way for a breakeven trader to become consistently profitable after reviewing 30 logged trades?",
      "opts": [
        "Add 6 brand-new strategies immediately",
        "Identify and eliminate the worst-performing mistake/session/outside-playbook trades that are leaking profits",
        "Double leverage on all losing setups"
      ],
      "ans": 1,
      "exp": "Eliminating negative-EV leaks (FOMO, bad sessions, outside-playbook trades) immediately lets your proven A+ setups shine."
    }
  },
  "sys-1-5": {
    "chartType": "order_block_fvg",
    "summaryEn": "Execute trade Entries with clinical calm—choosing accurately between Passive Limit Entries vs. Confirmed Market Triggers, and completing a 5-second Pre-Flight Checklist before clicking.",
    "concepts": [
      "Passive Limit Entry vs. Aggressive Confirmation Entry: **Limit Entries** (sitting at an OB/VAL/Left Shoulder) give cheaper Maker fees and tighter Stop Losses—ideal when aligned with the 4H trend. **Confirmation Entries** (waiting for an LTF SFP/Engulfing/MSB close) sacrifice a tiny bit of price in exchange for much higher Win Rate—ideal for counter-trend reversals!",
      "The 5-Second Pre-Flight Entry Checklist: Before pressing Buy/Sell, confirm all 5 items aloud: (1) Exact Playbook Code (`S1–S7`), (2) Clear Structural Invalidation (SL), (3) Minimum R:R >= 2.0R, (4) Exact 1R Position Size & Isolated Margin, (5) No Red High-Impact News in the next 15 minutes!",
      "Accept Missed Fills Gracefully (\"If It Leaves Without Me, Let It Go\"): Occasionally price misses your Limit Order by $10 and rockets to TP. NEVER chase it 2% higher! Chasing destroys your planned R:R and trains terrible emotional habits.",
      "No Hesitation Once Validated: If price triggers EVERY rule in your checklist, click the button calmly and accept the 1R risk completely—hesitating turns disciplined plans into late FOMO fills."
    ],
    "example": "Your plan is Limit Long BTC at $49,020 (VAL + OB), SL $48,720 (-1R), TP $49,770 (+2.5R). You run the 5-second check (S4 ✓, SL below sweep ✓, R:R 2.5R ✓, Isolated 5x exact size ✓, no CPI/FOMC ✓), place your Post-Only Limit order with attached TP/SL bracket, and step back.",
    "ruleEn": "Never click Buy/Sell without passing the 5-Second Pre-Flight Checklist—and NEVER chase a missed Limit Order once price moves away from your planned entry.",
    "mistake": "Watching price miss your Limit order by 0.1%, panicking, and hitting Market Buy halfway to TP—turning a 3R setup into a terrible 0.8R trade.",
    "vocab": [
      [
        "Passive Limit Entry",
        "Đặt lệnh Limit chờ sẵn tại vùng giá trị (phí Maker rẻ, giá đẹp)"
      ],
      [
        "Confirmation Trigger",
        "Vào lệnh sau khi nến đóng cửa xác nhận phản ứng tại vùng cản"
      ],
      [
        "Pre-Flight Checklist",
        "Danh sách kiểm tra 5 giây bắt buộc trước khi gửi bất kỳ lệnh nào"
      ],
      [
        "Chasing Price",
        "Đuổi giá bằng lệnh Market khi đã lỡ điểm vào tối ưu"
      ]
    ],
    "quiz": {
      "q": "Price misses your planned Limit Long by $15 and shoots halfway to your Take Profit in one candle. What should you do?",
      "opts": [
        "Immediately hit Market Buy so you don’t miss the move",
        "Cancel the order, stay disciplined, and wait for the next valid A+ setup—never chase ruined R:R",
        "Short it out of frustration"
      ],
      "ans": 1,
      "exp": "Chasing halfway to TP cuts your reward in half while doubling your risk—turning a positive-EV plan into a negative-EV gamble."
    }
  },
  "sys-1-6": {
    "chartType": "ev_risk_math",
    "summaryEn": "Master professional Trade Exits—combining Structural Take-Profit Targets, Partial Scaling, Trailing Stops, and Time-Based Invalidation so you capture maximum R without round-tripping winners.",
    "concepts": [
      "Entries Get Attention; EXITS Pay the Bills: Two traders can take the exact same entry—one exits emotionally at +0.7R and loses money over the year, while the other exits systematically at opposing liquidity (+2.5R to +4R) and builds real wealth.",
      "Where to Place Objective Take Profits: Always aim slightly IN FRONT of opposing Liquidity Pools (e.g., $20 below PDH/VAH or $1 below XAUUSD round numbers) so your Limit TP fills cleanly before front-running whales reverse the market!",
      "The Hybrid 50/50 Exit Framework: Place **TP1 (50% of position)** at the first logical wall (POC / Mid-Range / +2R) to secure profit and shift SL to Breakeven; let **TP2 (remaining 50%)** either hit the opposing liquidity boundary or trail behind confirmed 15m swing highs/lows during trends!",
      "Time Stop & Thesis Invalidation Exit: If you entered an intraday breakout expecting expansion and price goes completely dead sideways for 6+ hours with fading volume—or opposite structural MSB prints before your SL—closing early at -0.3R or +0.1R saves capital and mental bandwidth!"
    ],
    "example": "You Long ETH at $2,420 (SL $2,390, risk $30 = 1R). Major POC sits at $2,480 (+2R) and VAH sits at $2,530 (+3.66R). You place Limit TP1 (50%) at $2,478 and Limit TP2 (50%) at $2,526 (just ahead of the $2,530 wall!). Both fill cleanly for +2.75R net without staring at the screen!",
    "ruleEn": "Place Limit Take Profits slightly ahead of opposing liquidity walls (POC/VAH/PDH), scale 50% at TP1 + move SL to BE, and exit early if price invalidates your thesis.",
    "mistake": "Setting Take Profit at a greedy round number ABOVE heavy resistance, watching price stall $5 below your TP and round-trip all the way back to your Stop Loss.",
    "vocab": [
      [
        "Front-Running Liquidity",
        "Đặt TP sớm hơn một chút trước tường cản để khớp lệnh chắc chắn"
      ],
      [
        "Hybrid Scaling (50/50)",
        "Chốt 50% tại TP1 để khóa lãi, thả 50% chạy tới TP2 hoặc kéo Trailing"
      ],
      [
        "Time Stop",
        "Cắt lệnh hòa/nhỏ khi giá đi ngang chết quá lâu không chạy như kịch bản"
      ],
      [
        "Thesis Invalidation",
        "Kịch bản phân tích ban đầu bị phá vỡ trước khi chạm Stop Loss"
      ]
    ],
    "quiz": {
      "q": "Why do experienced traders often place their Limit Take Profit slightly BEFORE an exact major Resistance / VAH line?",
      "opts": [
        "Because heavy front-running sellers often step in right before the exact line—placing TP slightly ahead ensures a clean fill instead of a painful near-miss",
        "Because exchanges forbid placing TP on round numbers",
        "To intentionally lower Win Rate"
      ],
      "ans": 0,
      "exp": "Institutional front-running frequently reverses price just ticks shy of obvious round numbers and VAH/PDH walls."
    }
  },
  "sys-2-1": {
    "chartType": "workflow_process",
    "summaryEn": "Build Winner’s Workflow #1 (Daily 7-Step Trading Journal)—turning psychological priming, POWER self-audits, and end-of-day review into an automated discipline machine.",
    "concepts": [
      "Why Elite Traders Journal EVERY Day (Not Just Trade Numbers): Numbers alone tell you WHAT you lost; a 7-Step Winner’s Workflow Journal tells you WHY you lost (lack of sleep, tilt, scrolling TikTok, FOMOing news) so you fix the root cause!",
      "Morning Priming (Steps 1–2: Facts, Gratitude & POWER Check): Before opening charts, ground your nervous system: review today’s red news facts, repeat your Risk Mantra (\"Max risk = 2R\"), and score your **POWER** (Physical energy, Mental clarity, Emotional calm, Focus). If POWER < 6/10, halve your risk or take the day off!",
      "Process Accountability During & After Trading (Steps 5–7): Log EVERY trade immediately with its Playbook code and Mistake Tag, then write a 2-minute End-of-Day Reflection (\"1 thing I did well, 1 thing to improve tomorrow\").",
      "Gamify Consistency Until Discipline Becomes Automatic: Earning water drops (+💧) to grow your 40 Rank fruit trees wires dopamine to **following the process** rather than gambling for lucky wins!"
    ],
    "example": "On Wednesday morning you only slept 4 hours and score POWER = 5/10 in Step 2 of your Journal. Instead of trading full size tired and making a stupid tilt error, your workflow automatically prompts you to trade 0.5R or stick to Backtesting/Study only—saving you -2R!",
    "ruleEn": "Complete Steps 1–3 of your Daily Journal BEFORE looking for any trade, and never close your laptop without completing Step 7 End-of-Day Review.",
    "mistake": "Skipping the journal on losing days out of shame—losing the single most valuable feedback lessons that would prevent repeating the exact same mistake next week.",
    "vocab": [
      [
        "Winner’s Workflow",
        "Quy trình 7 bước kỷ luật hằng ngày của trader chuyên nghiệp"
      ],
      [
        "POWER State Check",
        "Chấm điểm trạng thái thể chất & tinh thần trước phiên (thang 10)"
      ],
      [
        "Root-Cause Review",
        "Tìm nguyên nhân gốc rễ (tâm lý/quy trình) sau mỗi lệnh thắng thua"
      ],
      [
        "Process Over Outcome",
        "Tập trung khen thưởng sự tuân thủ quy trình thay vì kết quả ăn may"
      ]
    ],
    "quiz": {
      "q": "What should you do when your Morning Journal POWER score comes out very low (e.g., 4/10 from poor sleep or stress)?",
      "opts": [
        "Trade 3x larger size to wake yourself up with adrenaline",
        "Reduce risk sharply (0.5R) or skip live trading completely and focus on study/backtesting",
        "Delete your Stop Losses so you do not have to watch the screen"
      ],
      "ans": 1,
      "exp": "Fatigue and stress destroy impulse control. Protecting capital on low-POWER days is one of the highest-EV habits in trading."
    }
  },
  "sys-2-2": {
    "chartType": "workflow_process",
    "summaryEn": "Execute Winner’s Workflow #2 (15-Minute Morning Market Analysis)—mapping HTF Bias, Market Regime (TF vs. MR), Liquidity Pools, Red News, and exact \"If-Then\" trade scenarios BEFORE the session opens.",
    "concepts": [
      "Why Pre-Market Preparation Destroys Impulsive Trading: When you build your map BEFORE volatility hits, your rational prefrontal cortex is in charge. When you try to analyze live while a giant 5m candle is flashing, your panicked lizard brain takes over!",
      "The 5-Part Morning Analysis Routine (Step 3 in This App): (1) Check **ForexFactory & Crypto News** (red USD events + ETF flows), (2) Mark **4H/1H Bias & Market Regime** (Trending TF vs. Ranging MR), (3) Draw **Key Levels & Liquidity** (PDH/PDL, Daily/Weekly Open, VAH/POC/VAL), (4) Run 2-min Screener for **Focus Tickers**, (5) Write exact **If-Then Plans**!",
      "Write Explicit \"If-Then\" Scenarios (Both Directions!): Never get married to one bias! Write: *\"IF BTC sweeps $48,800 PDL and reclaims 15m → Long S1/S4 to $49,600. IF BTC breaks & accepts below $48,600 → Cancel Longs, look for S5 Short retest.\"* Now you react calmly no matter what happens!",
      "Set Alerts & Wait Like a Sniper: Once your 15-minute prep is complete, place TradingView alerts on your key levels and let the market come to YOU."
    ],
    "example": "At 08:30 VN, you finish Step 3 in 12 minutes: Macro = US CPI at 20:30 VN (no trading 20:15–20:45!); BTC Regime = MR Range ($48,800–$50,200); XAUUSD = Bullish TF above $2,660. Alerts placed at $50,150, $48,850, and $2,662. Zero guesswork all day!",
    "ruleEn": "Spend 15 focused minutes completing Morning Market Analysis (News + Regime + Levels + If-Then Scenarios + Alerts) BEFORE entering any trade.",
    "mistake": "Opening Binance/TradingView randomly at 21:00 VN with zero pre-market map and instantly clicking Buy on a random 5m green candle.",
    "vocab": [
      [
        "Morning Market Analysis",
        "Quy trình phân tích thị trường đầu ngày (15 phút trước khi vào phiên)"
      ],
      [
        "If-Then Scenario Plan",
        "Kịch bản điều kiện NẾU – THÌ cho cả 2 chiều tăng và giảm"
      ],
      [
        "Pre-Market Bias",
        "Nhận định xu hướng chủ đạo trước giờ mở phiên Âu/Mỹ"
      ],
      [
        "Alert-Driven Execution",
        "Chỉ mở biểu đồ hành động khi cảnh báo giá chạm đúng vùng kế hoạch"
      ]
    ],
    "quiz": {
      "q": "Why is writing explicit \"If-Then\" scenarios for BOTH bullish and bearish cases during Morning Analysis so effective?",
      "opts": [
        "It eliminates emotional bias, prevents freezing when price moves unexpectedly, and ensures every decision was made rationally beforehand",
        "It allows you to open a Long and Short at the exact same time",
        "It eliminates the need to check economic news"
      ],
      "ans": 0,
      "exp": "Pre-planned If-Then scenarios keep you objective and decisive in real time—preventing stubbornly fighting a market that invalidates your first idea."
    }
  },
  "ind-1-1": {
    "chartType": "ema_vwap",
    "summaryEn": "Understand what Trading Indicators actually are—mathematical lenses on Price, Volume, or Derivatives—and learn how to use 2–3 clean indicators as CONFLUENCE filters rather than magic buy/sell signals.",
    "concepts": [
      "Price-Based Indicators vs. Independent Data Indicators: Most chart indicators (EMA, RSI, MACD, Bollinger Bands) are mathematically calculated from past PRICE—so they are inherently lagging. **Independent Data Indicators** (Volume, CVD, Open Interest, Funding Rate, Liquidations) bring BRAND-NEW information that candlesticks alone cannot show!",
      "Indicators Are Dashboards, NOT Autopilot: An airplane pilot uses an altimeter and airspeed gauge to support decisions—not blindly turning left whenever one dial blinks. Use indicators to measure Trend Slope (EMA/VWAP), Volatility Squeeze (BB/Keltner), Momentum Exhaustion (RSI/MACD), and Order Flow (CVD/OI).",
      "Beware Multicollinearity (Redundant Indicator Stacking): Putting RSI + Stochastic + CCI + Williams %R on one chart is like checking 4 different watches and thinking you have 4 independent confirmations—they all measure the exact same price momentum!",
      "The Lean Pro Toolkit (Max 3–4 Lenses): Combine (1) Clean Price Structure & Volume, (2) Dynamic Mean (EMA 20/50 + Daily VWAP), (3) Auction Profile (FRVP), and (4) 1 Order-Flow/Momentum lens (CVD/OI or RSI)."
    ],
    "example": "Instead of cluttering TradingView with 9 colorful oscillators, you use ONE clean stack: 4H/1H Structure + Daily VWAP/EMA 20 + FRVP + RSI(14) for divergences + Coinglass OI/Funding for squeeze checks—every single tool gives a distinct, non-overlapping signal!",
    "ruleEn": "Use indicators strictly as secondary CONFLUENCE supporting Price Structure & Location—never stack multiple redundant oscillators or trade raw crossovers blindly.",
    "mistake": "Buying a \"99% Win Rate Magic Buy/Sell Arrow Indicator\" on Telegram and blindly clicking every green arrow in choppy ranges.",
    "vocab": [
      [
        "Confluence Filter",
        "Bộ lọc phụ trợ xác nhận thêm cho cấu trúc giá chính"
      ],
      [
        "Multicollinearity",
        "Hiện tượng trùng lặp tín hiệu khi dùng nhiều chỉ báo đo cùng 1 thứ"
      ],
      [
        "Derivatives Data",
        "Dữ liệu phái sinh độc lập (OI, Funding, Thanh lý) bổ sung góc nhìn mới"
      ],
      [
        "Leading vs. Lagging",
        "Chỉ báo đi trước (dòng tiền/thanh khoản) vs. Chỉ báo trễ (trung bình giá)"
      ]
    ],
    "quiz": {
      "q": "Which indicators provide genuinely NEW market data beyond what candlestick prices alone already show?",
      "opts": [
        "Volume, Spot CVD, Open Interest, Funding Rates, and Liquidation Heatmaps",
        "Stacking 5 different Moving Averages on top of each other",
        "Combining RSI, Stochastic, and CCI together"
      ],
      "ans": 0,
      "exp": "Volume and Derivatives/Order-Flow metrics reveal real participation, leverage crowding, and passive absorption invisible on raw candles."
    }
  },
  "ind-2-1": {
    "chartType": "cvd_orderflow",
    "summaryEn": "Understand CVD (Cumulative Volume Delta)—the running score of aggressive Market Buyers minus aggressive Market Sellers—to see who is attacking the order book vs. who is passively absorbing.",
    "concepts": [
      "What Is Volume Delta & CVD?: Every single trade has a passive Limit side and an aggressive Market side. If a Market Buy hits the Ask (+10 BTC), Delta = +10. If a Market Sell hits the Bid (-10 BTC), Delta = -10. **CVD (Cumulative Volume Delta)** simply sums Delta continuously over time into a clean line!",
      "Spot CVD vs. Perp CVD (CRITICAL Crypto Distinction!): **Spot CVD** tracks real cash buying/selling of actual coins (Binance/Coinbase Spot — institutional real demand!). **Perp CVD** tracks leveraged Futures gamblers. The healthiest rallies happen when **Spot CVD leads upward**!",
      "Harmony vs. Absorption (The Secret Weapon): When Price rises AND Spot CVD rises = healthy aggressive demand! When Perp CVD crashes violently downward at support while Price STOPS falling = massive passive Limit Buyers are absorbing all the market panic sellers!",
      "Where to View Free CVD: Use TradingView’s built-in \"Cumulative Volume Delta\" indicator (or free Aggr.trade / Exocharts / Coinalyze) split clearly into Spot vs. Perp."
    ],
    "example": "BTC rallies +2% on Perp CVD surging vertically, while Coinbase & Binance Spot CVD stays completely flat/falling! This warns you the pump is purely leveraged Perp FOMO without real Spot buying—highly prone to a sharp long-squeeze flush back down.",
    "ruleEn": "Always separate Spot CVD (real money) from Perp CVD (leverage): trust rallies backed by rising Spot CVD, and watch for absorption whenever aggressive CVD fails to move price.",
    "mistake": "Thinking \"rising CVD always means buy\"—ignoring that soaring Perp CVD while price stalls at resistance means whales are passively dumping Limit Sells into retail market-buyers!",
    "vocab": [
      [
        "CVD (Cumulative Volume Delta)",
        "Tổng chênh lệch tích lũy giữa lực Mua chủ động (Market Buy) và Bán chủ động"
      ],
      [
        "Aggressive Market Order",
        "Lệnh Market chủ động ăn vào sổ lệnh (đẩy đường CVD lên/xuống)"
      ],
      [
        "Passive Limit Absorption",
        "Lệnh Limit thụ động đứng yên hấp thụ toàn bộ lệnh Market đối diện"
      ],
      [
        "Spot CVD vs. Perp CVD",
        "Dòng tiền mua bán thật trên Spot so với dòng tiền đòn bẩy Futures"
      ]
    ],
    "quiz": {
      "q": "What does it mean when BTC price rallies +2% driven by surging Perp CVD, while Spot CVD is flat or falling?",
      "opts": [
        "It is the strongest possible institutional Spot bull run",
        "The move is driven mainly by leveraged Futures buyers without real Spot demand—making it fragile and prone to a long flush",
        "Spot markets are permanently closed"
      ],
      "ans": 1,
      "exp": "Perp-led rallies without Spot CVD confirmation frequently trap late leveraged longs and snap back sharply."
    }
  },
  "ind-2-2": {
    "chartType": "cvd_orderflow",
    "summaryEn": "Trade live setups using the 2 highest-probability CVD signals: Passive Absorption Divergences at HTF Support/Resistance and Spot-Led Breakout Confirmations.",
    "concepts": [
      "Setup #1 — Bullish Absorption (Price Holds / Lower Low While CVD Crashes): At 4H support or a Wyckoff Spring, panic sellers market-sell heavily (CVD plunges to a sharp lower low), yet Price refuses to break lower or snaps right back! Passive whales absorbed the dump → Long on candle reclaim/MSB!",
      "Setup #2 — Bullish Exhaustion / Spot Demand Divergence (Price Lower Low, Spot CVD Higher Low): Price sweeps below Equal Lows (SSL), yet Spot CVD makes a HIGHER Low—proving real Spot buyers stepped in aggressively during the sweep. textbook S1/S2 Long confirmation!",
      "Setup #3 — Bearish Limit-Sell Wall Absorption at Resistance: Price hits VAH/PDH, retail FOMO market-buys hard (Perp CVD rockets higher), yet Price stalls flat or wicks downward. Whales are distributing Limit Sells → Short once price closes back inside!",
      "Never Trade CVD Divergences in Mid-Air: Just like RSI, a CVD divergence in the middle of a range is noise. It is lethal ONLY right at HTF S/R, VAH/VAL, PDH/PDL, or a Wyckoff Spring/UTAD!"
    ],
    "example": "BTC sweeps PDL at $48,700 during NY Open. On Coinalyze/TradingView, Perp CVD crashes sharply downward while BTC instantly prints a bullish pinbar closing at $48,880 AND Coinbase Spot CVD ticks higher! Absorption confirmed → Long $48,880, SL $48,630 (-1R), TP $49,630 (+3R).",
    "ruleEn": "Use CVD divergences EXCLUSIVELY at pre-marked HTF S/R, VAH/VAL, and Liquidity Sweeps to confirm passive institutional absorption before pulling the trigger.",
    "mistake": "Trying to short every time CVD ticks down slightly during a strong Spot-driven bull trend without waiting for price resistance or MSB.",
    "vocab": [
      [
        "CVD Absorption Divergence",
        "Phân kỳ hấp thụ: CVD lao dốc mạnh nhưng giá đứng yên tại hỗ trợ"
      ],
      [
        "Spot-Led Breakout",
        "Cú phá vỡ được dẫn dắt bởi Spot CVD tăng dựng đứng (rất uy tín)"
      ],
      [
        "Exhaustion Divergence",
        "Giá tạo đáy thấp hơn nhưng Spot CVD tạo đáy cao hơn (cạn lực bán)"
      ],
      [
        "Limit Wall",
        "Bức tường lệnh Limit khổng lồ chặn đứng đà đi của giá"
      ]
    ],
    "quiz": {
      "q": "At a major 4H Support zone, Perp CVD plunges sharply downward as retail panic-sells, yet BTC price stops dropping and closes back above support. What is happening?",
      "opts": [
        "Passive Limit Buyers (whales) are absorbing the aggressive market sells—a strong bullish absorption signal",
        "Zero buyers exist in the market",
        "You should immediately short into the bottom"
      ],
      "ans": 0,
      "exp": "When heavy aggressive selling (falling CVD) fails to push price down at support, passive institutional demand is absorbing every sell order."
    }
  },
  "ind-2-3": {
    "chartType": "short_squeeze",
    "summaryEn": "Decode Open Interest (OI)—the total value of active open Futures contracts—using the 4-Quadrant Price × OI Matrix to distinguish genuine new-money trends from fragile short-covering bounces.",
    "concepts": [
      "What Is Open Interest (OI)?: Every time a brand-new Long matches with a brand-new Short on Futures, OI increases by 1 contract. When existing traders close/get liquidated, OI decreases! OI measures **how much leveraged fuel is currently loaded into the market**.",
      "The 4-Quadrant Price × OI Matrix (Memorize This!): (1) **Price ↑ + OI ↑** = Aggressive new Longs entering (strong bullish fuel!); (2) **Price ↑ + OI ↓** = Short Covering / Short Liquidations closing (rally running out of fuel soon!); (3) **Price ↓ + OI ↑** = Aggressive new Shorts entering (strong bearish pressure—OR Short Squeeze trap if at support!); (4) **Price ↓ + OI ↓** = Long Liquidations / Longs closing (capitulation flush—watch for bottom bounce!).",
      "Watch Coin-Margined / BTC-Denominated OI Too: Because USD-denominated OI rises automatically whenever BTC price rises, always inspect OI denominated in **COINS (BTC)** on Coinglass/Coinalyze to see TRUE contract growth!",
      "Extreme OI Spikes Inside a Tight Range = Explosive Move Imminent: When price barely moves sideways for hours while OI climbs +10%–20%, massive leveraged bets are piling up on both sides—get ready for a violent liquidation breakout!"
    ],
    "example": "BTC dumps -4% in 1 hour into 4H support at $48,000, and Coin-denominated OI plunges -12% (Quadrant 4: Price ↓ + OI ↓ = Long Liquidation Flush!). The overcrowded leverage has just been wiped clean—creating a super healthy foundation for a bullish reversal bounce!",
    "ruleEn": "Always read Open Interest in COIN terms alongside Price using the 4-Quadrant Matrix: Price↓ + OI↓ flushes signal bottoming potential; Price↑ + OI↑ confirms fresh breakout participation.",
    "mistake": "Looking only at USD-denominated OI during a +10% rally and thinking OI grew +10%, when Coin-denominated OI was actually completely flat!",
    "vocab": [
      [
        "Open Interest (OI)",
        "Tổng số hợp đồng phái sinh đang mở (chưa đóng hoặc thanh lý)"
      ],
      [
        "Price × OI Matrix",
        "Ma trận 4 kịch bản kết hợp Giá và OI để đọc dòng tiền đòn bẩy"
      ],
      [
        "Coin-Denominated OI",
        "OI tính theo số lượng đồng coin (loại bỏ sai số do biến động giá USD)"
      ],
      [
        "Leverage Flush / Reset",
        "Cú quét sạch đòn bẩy (OI sụt mạnh) giúp thị trường nhẹ tàu để bật lại"
      ]
    ],
    "quiz": {
      "q": "Price drops sharply into major 4H Support while Coin-denominated Open Interest plunges -14%. What does the Price × OI Matrix tell you?",
      "opts": [
        "Overleveraged Longs were just flushed/liquidated out (Leverage Reset)—watch closely for a reversal bounce",
        "Massive brand-new Short positions are just opening",
        "Open Interest does not change during liquidations"
      ],
      "ans": 0,
      "exp": "Price ↓ + OI ↓ signifies Long closing/liquidation, clearing crowded leverage and often marking local capitulation lows."
    }
  },
  "ind-2-4": {
    "chartType": "short_squeeze",
    "summaryEn": "Turn Open Interest changes into actionable Intraday Trades—catching Post-Flush Mean Reversions, OI-Backed Breakouts, and Squeeze Exits before the crowd reacts.",
    "concepts": [
      "Play #1 — The Post-Flush Reversal (Strategy S1/S2 Supercharger): When BTC/SOL dumps through PDL/Range Low and Coin OI drops sharply (forced Long liquidations wiped out) followed by a quick reclaim back above support, the weak hands are gone—enter Long with high conviction!",
      "Play #2 — OI Build-Up Compression Breakout (Strategy S3): Price coils tightly under resistance while OI climbs steadily and Funding turns negative. Trapped shorts are building rocket fuel—enter the confirmed breakout and ride the liquidation cascade!",
      "Play #3 — Know When to EXIT Using OI Divergence: If you are riding a Long breakout and price ticks slightly higher while OI suddenly drops sharply (Shorts finished covering & early Longs are taking profit!), tighten your stop or take profit immediately!",
      "Avoid Fighting Heavy Fresh OI Expansion Mid-Trend: When Price ↓ and OI ↑ aggressively right after breaking support, fresh institutional Shorts are piling in—do NOT try to catch the falling knife until OI stops climbing or flushes!"
    ],
    "example": "You are Long SOL from $140 (Strategy S3). SOL explodes to $151 (+3.6R) while OI spikes then suddenly collapses -9% in two 15m candles (short squeeze fuel exhausted!). You take 75% profit at $150.50 right before SOL retraces back to $145.",
    "ruleEn": "Use OI Flushes (OI ↓ at S/R sweeps) to confirm Reversals, OI Build-Ups (OI ↑ in tight ranges) to spot Squeezes, and sudden OI Drops after vertical spikes to Take Profit.",
    "mistake": "Trying to bottom-fish a breakdown while OI is still climbing vertically (aggressive new shorting underway) instead of waiting for OI to flush/stabilize.",
    "vocab": [
      [
        "Post-Flush Reversal",
        "Đảo chiều ngay sau cú quét thanh lý làm sạch đòn bẩy (OI giảm sâu)"
      ],
      [
        "OI Build-Up",
        "OI tích tụ tăng mạnh trong biên hẹp báo sắp có cú nổ thanh lý"
      ],
      [
        "Squeeze Exhaustion",
        "Cạn nhiên liệu ép cháy (OI tụt mạnh sau cú dựng cột → điểm chốt lời)"
      ],
      [
        "Crowded Positioning",
        "Trạng thái đám đông cùng dồn đòn bẩy vào một phía dễ bị quét ngược"
      ]
    ],
    "quiz": {
      "q": "You are riding a profitable Short Squeeze Long breakout. Suddenly price spikes vertically and Open Interest drops sharply. What is the smartest move?",
      "opts": [
        "Double your Long position at the top",
        "Scale out profits aggressively—short liquidations are finished and squeeze fuel is exhausted",
        "Remove your Take Profit completely"
      ],
      "ans": 1,
      "exp": "When OI drops sharply during a vertical spike, trapped shorts have already been forced out—meaning the squeeze rally loses its primary fuel."
    }
  },
  "ind-2-5": {
    "chartType": "spot_vs_perp",
    "summaryEn": "Read Perpetual Funding Rates like a contrarian derivatives trader—knowing when crowded Longs (+0.05%+) or crowded Shorts (-0.02%-) warn of imminent liquidation squeezes.",
    "concepts": [
      "Baseline Neutral Funding = +0.01% per 8 Hours (~10.9% APR): On major exchanges (Binance, Bybit), +0.01% is the default neutral baseline—do NOT panic over +0.01%! Extreme signals only trigger when Funding deviates far from baseline.",
      "Extreme Positive Funding (> +0.05% to +0.10% per 8h): Signals euphoric, overcrowded leveraged Longs paying huge fees to hold positions. Market makers have massive financial incentive to flush price down -5% to -10% to wipe out overleveraged Longs—be cautious chasing Longs and watch for S2/S6 Shorts!",
      "Negative Funding (< -0.01% to -0.05% per 8h): Signals fearful, overcrowded Shorts paying Longs to stay short! Especially bullish when price refuses to drop and holds support/higher lows—prime fuel for a Strategy S3 Short Squeeze!",
      "Never Trade Funding Alone—Pair With Price Structure & OI: Funding can stay high for days during a roaring Spot-driven bull run! Use extreme Funding purely as a **Sentiment / Crowding Warning** that amplifies your TA confirmation (SFP, MSB, or Compression Breakout)."
    ],
    "example": "BTC approaches $51,000 resistance after a 4-day rally. Coinglass shows OI at monthly highs and Funding jumped to +0.068% per 8h (overcrowded Longs!). You refuse to FOMO-Long, wait for an SFP rejection wick at $51,150, and take a crisp +3.5R Short as Longs get flushed back to $49,200!",
    "ruleEn": "Treat +0.01% Funding as neutral; treat >+0.05% Funding + high OI as a Long-flush warning (no FOMO Longs!), and <-0.01% Funding + strong price as Short-Squeeze fuel (S3).",
    "mistake": "Blindly shorting a strong bull market the second Funding hits +0.03% without waiting for resistance rejection or bearish MSB.",
    "vocab": [
      [
        "Neutral Baseline (+0.01%)",
        "Mức Funding trung tính mặc định mỗi 8 giờ trên các sàn lớn"
      ],
      [
        "Overcrowded Longs / Shorts",
        "Đám đông dồn quá nặng đòn bẩy vào một chiều (dễ bị quét ngược)"
      ],
      [
        "Contrarian Sentiment",
        "Tín hiệu tâm lý ngược đám đông khi cực đoan quá mức"
      ],
      [
        "Funding Reset",
        "Funding quay về mức 0.00%–0.01% sau cú quét đòn bẩy lành mạnh"
      ]
    ],
    "quiz": {
      "q": "What does a Negative Funding Rate (-0.03% per 8h) combined with rising Open Interest and price holding strong right under resistance suggest?",
      "opts": [
        "Aggressive Shorts are crowded and paying Longs—priming the coin for a violent upside Short Squeeze if resistance breaks",
        "Long traders are overly euphoric and paying Shorts",
        "The coin is about to be delisted"
      ],
      "ans": 0,
      "exp": "Negative funding + rising OI while price refuses to drop reveals trapped Shorts whose Stop Losses sit directly above resistance."
    }
  },
  "ind-2-6": {
    "chartType": "cvd_orderflow",
    "summaryEn": "Synthesize Order Flow Analysis (Order Book Liquidity, Heatmap, CVD, OI, Funding, and Liquidations) into one clear institutional picture without drowning in tick-by-tick noise.",
    "concepts": [
      "What Full Order Flow Analysis Combines: Instead of guessing from candlesticks alone, Order Flow reads 4 live pillars: (1) **Resting Liquidity / Liquidation Heatmaps** (WHERE are the magnets?), (2) **Spot & Perp CVD** (WHO is hitting market orders vs. absorbing?), (3) **Open Interest** (IS fresh leverage entering or flushing?), and (4) **Funding** (WHICH side is overcrowded?).",
      "Beware Order Book \"Spoofing\": Giant resting Limit Buy/Sell walls visible on the DOM/Order Book are frequently fake (\"spoofed\") and pulled seconds before price arrives! Trust EXECUTED volume (CVD & Footprint Absorption) far more than resting spoof walls.",
      "Liquidation Heatmaps as Targets (Coinglass): Bright yellow/green liquidation bands above Equal Highs or below Equal Lows show exact pockets of forced market orders—making them phenomenal Take-Profit magnets and Sweep-Reclaim zones!",
      "Keep Price Structure #1, Order Flow #2: Never stare at 1-second tape bubbles all day (it causes overtrading!). Mark your 4H/1H/15m levels FIRST, and ONLY check Order Flow when price actually enters your pre-planned Point of Interest!"
    ],
    "example": "Your 15m chart marks BTC PDL at $48,700. Coinglass Heatmap shows a bright $85M Long Liquidation cluster at $48,550–$48,650. Price dips straight into $48,580, OI drops -4% (cluster wiped!), Spot CVD ticks up (absorption!), and 15m closes back at $48,780 → Textbook A+ institutional Long!",
    "ruleEn": "Map your Price Structure POI first, then check Order Flow (Liquidation Heatmap + OI + Spot CVD) ONLY when price arrives at your level to verify real institutional execution.",
    "mistake": "Getting hypnotized by flickering 1-second Order Book walls (\"spoofing\") and clicking random scalps without higher-timeframe structure.",
    "vocab": [
      [
        "Order Flow Analysis",
        "Phân tích dòng lệnh thực tế (Sổ lệnh, CVD, OI, Funding, Thanh lý)"
      ],
      [
        "Liquidation Heatmap",
        "Bản đồ nhiệt hiển thị các vùng giá chứa nhiều lệnh sắp bị thanh lý"
      ],
      [
        "Spoofing",
        "Chiêu trò đặt tường lệnh Limit ảo khổng lồ rồi hủy ngay trước khi giá chạm"
      ],
      [
        "Executed Flow",
        "Khối lượng lệnh đã khớp thực tế (đáng tin hơn lệnh chờ có thể hủy)"
      ]
    ],
    "quiz": {
      "q": "Why should you trust executed Spot CVD / OI flushes more than a giant resting Limit Wall on the live Order Book?",
      "opts": [
        "Because resting Limit Walls can be spoofed and canceled instantly before price touches them, whereas executed CVD/OI represents real filled money",
        "Because exchanges hide Limit Walls from all traders",
        "Because CVD predicts next week’s CPI report"
      ],
      "ans": 0,
      "exp": "Spoofing is common in Crypto order books; executed volume (CVD) and OI changes prove real capital actually transacted."
    }
  },
  "ind-3-1": {
    "chartType": "ema_vwap",
    "summaryEn": "Compare Simple Moving Averages (SMA) vs. Exponential Moving Averages (EMA)—understanding exactly how they smooth noise, reveal dynamic trend direction, and avoid choppy range whipsaws.",
    "concepts": [
      "SMA vs. EMA Math & Speed: A **Simple Moving Average (SMA)** weights every candle equally (slower, smoother — institutions love the 200 SMA on Daily!). An **Exponential Moving Average (EMA)** weights recent candles more heavily—reacting faster to shifts, making **EMA 20 & EMA 50** ideal for Intraday Crypto & XAUUSD.",
      "The 3 Real Jobs of Moving Averages: (1) **Trend Filter** (Price above rising EMA 20 > EMA 50 = Bullish Bias; below falling EMAs = Bearish Bias); (2) **Dynamic Support/Resistance** during pullbacks; (3) **Mean Reversion Gauge** (price stretched too far from EMA 20 tends to snap back!).",
      "Why Moving Averages FAIL in Ranges: When the market enters Mean Reversion (Sideways Range), price slices back and forth across flat, tangled EMAs constantly—producing endless false crossover losses! Flat tangled EMAs are actually your signal to STOP using trend tactics and switch to AMT Range (S4)!",
      "Keep Only 2–3 Standard Lengths: Use **EMA 20** (short-term momentum), **EMA 50** (medium intraday trend), and **EMA 200** (major HTF trend divider). Never waste time tweaking \"EMA 37 vs. EMA 41\"."
    ],
    "example": "On XAUUSD 15m, EMA 20 and EMA 50 are flat and criss-crossing horizontally all morning → instant visual clue the session is a Range (skip S5 crossovers!). At NY Open, price breaks cleanly above both EMAs, EMA 20 fans upward away from EMA 50, and every pullback taps EMA 20 cleanly!",
    "ruleEn": "Use EMA 20 & EMA 50 as a visual Trend-vs-Range filter (fanning apart = Trend S5; flat & tangled = Range S4)—never trade raw EMA crossovers in sideways chop.",
    "mistake": "Blindly buying every Golden Cross and selling every Death Cross inside a flat sideways range, getting whipsawed 6 times in one day.",
    "vocab": [
      [
        "SMA vs. EMA",
        "Trung bình động giản đơn (chậm) vs. Trung bình động hàm mũ (nhạy hơn)"
      ],
      [
        "Dynamic Support / Resistance",
        "Hỗ trợ/kháng cự động di chuyển linh hoạt theo đà xu hướng"
      ],
      [
        "Whipsaw",
        "Bị quét cắt lỗ qua lại liên tục do tín hiệu giả trong vùng đi ngang"
      ],
      [
        "EMA Fanning / Separation",
        "Các đường EMA tách rộng song song báo hiệu xu hướng khỏe"
      ]
    ],
    "quiz": {
      "q": "What do flat, tightly intertwined EMA 20 and EMA 50 lines tell you about the current market regime?",
      "opts": [
        "A roaring trend is underway—buy every crossover immediately",
        "The market is in a sideways Mean Reversion Range—avoid EMA crossover signals and use Range boundaries instead",
        "The indicator is broken"
      ],
      "ans": 1,
      "exp": "Tangled flat EMAs visually expose a sideways balance regime where moving average trend signals produce constant whipsaw losses."
    }
  },
  "ind-3-2": {
    "chartType": "ema_vwap",
    "summaryEn": "Execute clean Trend Pullback trades with EMAs (Playbook Strategy S5)—combining BOS structure, dynamic EMA 20/50 touchpoints, and rejection candle triggers without ever chasing stretched moves.",
    "concepts": [
      "The EMA Pullback Blueprint (Strategy S5): (1) Confirm 4H/1H trend bias and a clean 15m BOS with EMA 20 sloping cleanly above EMA 50; (2) Wait patiently for a slow, low-volume pullback into the **EMA 20–50 Value Zone**; (3) Demand overlap with horizontal S/R Flip, Order Block, or FVG; (4) Enter on a bullish rejection close!",
      "The Rubber-Band Rule (Don’t Buy Stretched Price!): Think of price and EMA 20 as connected by a rubber band. When price stretches far above EMA 20, the risk of a snapback is huge and your SL is too wide. Waiting for the rubber band to relax back to EMA 20 maximizes both Win Rate and R:R!",
      "Using EMA 20 to Trail Winning Trends: In powerful markup waves, after scaling 50% at +2R/+2.5R, trail your remaining runner stop behind candle closes below EMA 20 (or the prior 15m Higher Low) to ride multi-hour trend legs effortlessly.",
      "When an EMA Pullback Fails: If price slices straight THROUGH both EMA 20 and EMA 50 on massive opposite volume and breaks the Protected Swing Low (MSB), the trend just paused or reversed—step aside immediately."
    ],
    "example": "BTC prints a clean 15m BOS above $49,600 with EMA 20 sloping up at $49,420 and overlapping a fresh FVG. Price drifts back slowly on low volume, taps $49,430 (EMA 20 + FVG), and closes a bullish engulfing at $49,510. Entry Long S5 $49,510, SL $49,260 (-1R), TP $50,260 (+3R).",
    "ruleEn": "For Strategy S5, enter ONLY when a slow pullback touches sloping EMA 20/50 overlapping horizontal structure/FVG—never chase price stretched far away from EMA 20.",
    "mistake": "Buying immediately when price is 3% above EMA 20 out of FOMO, getting stopped out on the routine pullback straight back to EMA 20 before the trend continues.",
    "vocab": [
      [
        "EMA Value Zone (20–50)",
        "Vùng giá trị giữa đường EMA 20 và EMA 50 để canh điểm hồi thuận sóng"
      ],
      [
        "Rubber-Band Effect",
        "Hiệu ứng dây thun — giá kéo quá xa EMA thường có xu hướng bật hồi về"
      ],
      [
        "Trend Alignment",
        "Sự đồng thuận giữa cấu trúc BOS và độ dốc EMA"
      ],
      [
        "EMA Trailing Exit",
        "Gồng lời phần runner cho tới khi có nến đóng gãy dưới EMA 20"
      ]
    ],
    "quiz": {
      "q": "What makes a pullback to EMA 20 an A+ Strategy S5 entry instead of a risky guess?",
      "opts": [
        "It follows a clean BOS with sloping EMA 20 > EMA 50, overlaps horizontal S/R or an FVG/OB, and shows a clear rejection close",
        "EMA 20 is flat in a choppy range",
        "Price crashes vertically through EMA 20 and EMA 50 on 3x red volume"
      ],
      "ans": 0,
      "exp": "Combining sloping EMA 20 with confirmed BOS, horizontal S/R or FVG overlap, and candle confirmation turns a simple line into an institutional zone."
    }
  },
  "ind-3-3": {
    "chartType": "ema_vwap",
    "summaryEn": "Master VWAP (Volume Weighted Average Price) and Anchored VWAP—the #1 institutional benchmark used by Wall Street desks and crypto algorithms to measure fair intraday value.",
    "concepts": [
      "What Makes VWAP Superior to Normal Moving Averages?: A Moving Average weights a tiny 10-BTC Asian candle identically to a massive 5,000-BTC New York Open candle! **VWAP** weights every price by actual traded **VOLUME**—showing the true average price institutions paid today!",
      "Daily VWAP = Institutional Intraday Bias Line: Big execution algorithms are judged on buying BELOW VWAP and selling ABOVE VWAP. When price holds firmly above rising Daily VWAP, buyers are in control (favor Long pullbacks to VWAP). Below falling VWAP, sellers control the tape!",
      "Standard Deviation Bands (±1σ, ±2σ): Adding ±2 Standard Deviation bands around Daily VWAP reveals statistically extreme overextensions—ideal Take-Profit zones and Mean Reversion (S4/S6) bounce areas when paired with HTF S/R!",
      "Anchored VWAP (AVWAP) Superpower: Anchor a VWAP directly to a major FOMC candle, Weekly Open, or Selling Climax low—watching how price respects that exact institutional average cost basis for days!"
    ],
    "example": "On XAUUSD 15m during NY session, Gold breaks above Daily VWAP ($2,665) on strong volume, rallies to $2,676 (+1.5σ), then pulls back cleanly to tap Daily VWAP + EMA 20 right at $2,668. Institutional buyers defend their average cost immediately → Long $2,669, SL $2,661 (-1R), TP $2,693 (+3R at +2σ band)!",
    "ruleEn": "Plot Daily VWAP (reset 00:00 UTC) on every intraday chart: favor Longs above rising VWAP, Shorts below falling VWAP, and use VWAP taps + ±2σ bands for entries and Take Profits.",
    "mistake": "Using Daily VWAP on a Daily or Weekly chart (it only works on intraday timeframes like 5m/15m/1H!) or ignoring that VWAP resets fresh every day at 00:00 UTC.",
    "vocab": [
      [
        "VWAP",
        "Giá trung bình có trọng số khối lượng (mốc chuẩn giá trị trong ngày của tổ chức)"
      ],
      [
        "Anchored VWAP (AVWAP)",
        "Đường VWAP neo cố định từ một sự kiện quan trọng (đáy SC, tin FOMC, mở tuần)"
      ],
      [
        "Standard Deviation Bands (±2σ)",
        "Dải độ lệch chuẩn quanh VWAP giúp đo độ quá mua/quá bán thống kê"
      ],
      [
        "Average Cost Basis",
        "Giá vốn trung bình của dòng tiền lớn trong phiên giao dịch"
      ]
    ],
    "quiz": {
      "q": "Why do institutional desks prefer Daily VWAP over a standard Moving Average for intraday execution?",
      "opts": [
        "Because VWAP weights every price level by actual traded VOLUME, reflecting the true average cost basis of market participants that day",
        "Because VWAP ignores volume completely",
        "Because VWAP never moves during the trading day"
      ],
      "ans": 0,
      "exp": "Volume-weighting anchors VWAP to real institutional money flow rather than giving equal weight to thin low-volume candles."
    }
  },
  "ind-3-4": {
    "chartType": "bb_keltner",
    "summaryEn": "Use Bollinger Bands (20, 2) accurately—mastering Volatility Cycles (Squeeze → Expansion), Walking the Bands in trends, and spotting False-Breakout Mean Reversions at the outer bands.",
    "concepts": [
      "Volatility Cycles Are More Predictable Than Price Direction: Markets alternate relentlessly between **Low Volatility (Squeeze/Compression)** and **High Volatility (Expansion/Breakout)**. Bollinger Bands dynamically widen and narrow based on Standard Deviation, making volatility regimes instantly visible!",
      "The Bollinger Squeeze (Coiled Spring): When the upper and lower bands pinch ultra-tight together around flat price, explosive energy is coiling. Wait for the first high-volume breakout candle closing cleanly outside the band (aligned with HTF structure) to catch the expansion wave!",
      "Myth-Buster — Touching the Upper Band Is NOT an Automatic Short!: In a strong trend, price can \"Walk the Upper Band\" for 15 straight candles while shorters get annihilated! Only fade an outer-band stretch during a flat/horizontal Range when price closes BACK INSIDE the band after an SFP/sweep!",
      "Mid-Band (20 SMA) as Rotation Magnet: During Mean Reversion days, touching and rejecting the Upper Band frequently rotates cleanly to the 20-SMA Mid-Band (TP1) and Lower Band (TP2)."
    ],
    "example": "During quiet Asian hours, BTC Bollinger Bands on 15m pinch to their tightest width in 48 hours (Squeeze!). At London Open, a giant green candle closes cleanly above the upper band on 2.5x volume breaking $49,600 resistance → Expansion Breakout triggers a clean +3.5% trend run!",
    "ruleEn": "Use Bollinger Band Squeezes to anticipate impending expansion breakouts, and NEVER fade an outer band touch unless the market is ranging AND price closes back inside with rejection.",
    "mistake": "Automatically shorting every time price touches the Upper Bollinger Band during a roaring breakout (\"walking the band\"), blowing up against momentum.",
    "vocab": [
      [
        "Bollinger Squeeze",
        "Dải Bollinger bóp siêu hẹp báo hiệu sắp có cú bùng nổ biến động lớn"
      ],
      [
        "Walking the Band",
        "Giá bám sát dải trên/dưới liên tục trong xu hướng cực mạnh (cấm chặn đầu!)"
      ],
      [
        "Volatility Expansion",
        "Giai đoạn dải băng bung rộng kèm sóng đẩy mạnh"
      ],
      [
        "Standard Deviation (2σ)",
        "Độ lệch chuẩn 2 sigma bao phủ ~95% dao động thông thường"
      ]
    ],
    "quiz": {
      "q": "Why is automatically shorting every touch of the Upper Bollinger Band a dangerous beginner mistake?",
      "opts": [
        "Because during strong trends price can \"walk the upper band\" for many candles straight up—outer band fades only work in flat ranges with rejection confirmation",
        "Because the Upper Band always represents support",
        "Because Bollinger Bands only work on stocks"
      ],
      "ans": 0,
      "exp": "Expanding bands signal trend momentum, not overbought reversal. Always check Market Regime and rejection confirmation first."
    }
  },
  "ind-3-5": {
    "chartType": "bb_keltner",
    "summaryEn": "Apply Keltner Channels (EMA 20 ± 2× ATR) for smoother trend pullback envelopes and pair them with Bollinger Bands to spot the legendary TTM Squeeze breakout setup.",
    "concepts": [
      "Bollinger Bands vs. Keltner Channel: Bollinger Bands use Standard Deviation (spiky, reacts sharply to sudden wicks); **Keltner Channels** use **ATR (Average True Range)** around the EMA 20—producing a silky-smooth dynamic channel that doesn’t blow out on one random wick!",
      "The TTM Squeeze Setup (BB Inside Keltner = Maximum Compression!): When Bollinger Bands shrink so tightly that they slip COMPLETELY INSIDE the Keltner Channel, volatility has hit extreme compression. The moment Bollinger Bands pop back OUTSIDE Keltner with a strong volume candle, an explosive directional trend fires!",
      "Using Keltner Outer Rails as Objective Overextension Targets: In steady trends, price tends to bounce off the EMA 20 midline and stall/take-profit near the ±2× ATR Keltner outer channel—telling you immediately when price is too stretched to chase!",
      "ATR Helps Size Smarter Stop Losses Too: Knowing the 15m ATR (e.g., $180 on BTC or $4.50 on XAUUSD) ensures you never set a Stop Loss tighter than 1× ATR where random noise will wick you out."
    ],
    "example": "On ETH 15m, Bollinger Bands pinch completely INSIDE the Keltner Channel for 3 hours right under $2,500 resistance (TTM Squeeze fired!). When ETH breaks $2,500 on expanding volume and BB bursts outside Keltner, you enter Long with a tight 1.2× ATR stop and ride straight past the +2 ATR rail for +3.2R.",
    "ruleEn": "Combine Bollinger Bands + Keltner Channels to spot true TTM Squeeze breakouts, and use the ±2× ATR Keltner outer rails to avoid chasing overextended candles.",
    "mistake": "Treating Keltner outer rails as rigid reversal walls during macro news breakouts instead of trend overextension / take-profit gauges.",
    "vocab": [
      [
        "Keltner Channel",
        "Kênh biến động mượt tính từ EMA 20 ± hệ số ATR"
      ],
      [
        "ATR (Average True Range)",
        "Biên độ dao động thực trung bình đo độ \"giật\" của từng cây nến"
      ],
      [
        "TTM Squeeze",
        "Trạng thái dải Bollinger co lọt hẳn vào trong Keltner (nén cực đại)"
      ],
      [
        "Overextension Rail",
        "Biên ±2 ATR cảnh báo giá đã chạy quá xa đường trung bình"
      ]
    ],
    "quiz": {
      "q": "What does it signify when Bollinger Bands contract completely INSIDE the Keltner Channel?",
      "opts": [
        "Extreme volatility compression (\"TTM Squeeze\"), warning that a powerful directional expansion move is imminent",
        "The market has permanently died and will never move again",
        "It is a guaranteed Short signal"
      ],
      "ans": 0,
      "exp": "When Standard Deviation (BB) drops inside Average True Range (Keltner), volatility is coiled to an extreme and typically resolves in a strong breakout."
    }
  },
  "ind-3-6": {
    "chartType": "amt_profile",
    "summaryEn": "Master Volume Profile shapes (D-Shape, P-Shape, b-Shape) and High/Low Volume Nodes so you read institutional inventory distribution at a single glance.",
    "concepts": [
      "Traditional Volume vs. Volume Profile: Bottom volume bars show HOW MUCH traded at each TIME; **Volume Profile** sits horizontally on the price axis showing HOW MUCH traded at each **PRICE LEVEL**—exposing exact institutional battlegrounds!",
      "The 3 Classic Volume Profile Shapes: (1) **D-Shape (Balanced Bell Curve)** — fair equilibrium range, ideal for Strategy S4 Mean Reversion between VAH & VAL; (2) **P-Shape (Bulge at Top, Thin Stem Below)** — short-covering or bullish breakout building high value (bullish continuation bias!); (3) **b-Shape (Bulge at Bottom, Thin Stem Above)** — long liquidation or bearish dump building low value (bearish continuation bias!).",
      "Trading High Volume Nodes (HVN) vs. Low Volume Nodes (LVN): **HVNs** (fat protruding peaks, especially POC) act like sticky mud/magnets—great for Take-Profit targets! **LVNs** (skinny indented valleys) act like rejection walls and slippery speedways—great for Stop-Loss shielding and sharp bounce entries!",
      "Naked POCs (nPOC / Untouched Prior POCs): Yesterday’s POC that has NOT yet been touched today is one of the highest-probability intraday Take-Profit magnets in Crypto and Gold!"
    ],
    "example": "After an overnight dump, BTC forms a textbook **b-Shape** profile with a fat volume bulge at $48,200–$48,600 and a thin LVN neck at $49,100. When price rallies to test the $49,100 LVN edge on light volume, sellers reject it cleanly right back down to the $48,400 POC!",
    "ruleEn": "Read Profile Shape first (D = Range S4, P = Bullish, b = Bearish), target HVNs / Naked POCs for Take Profit, and use LVN valleys to shield Stop Losses.",
    "mistake": "Placing your Stop Loss right in the middle of a fat High Volume Node (POC) where price magnetically whipsaws back and forth constantly.",
    "vocab": [
      [
        "Volume Profile",
        "Hồ sơ khối lượng hiển thị theo từng mức giá trên trục dọc"
      ],
      [
        "D / P / b Profile Shapes",
        "3 hình dáng hồ sơ: D (Cân bằng), P (Tăng/Ép Short), b (Giảm/Xả Long)"
      ],
      [
        "HVN (High Volume Node)",
        "Đỉnh khối lượng dày — hoạt động như nam châm hút giá (TP cực tốt)"
      ],
      [
        "LVN (Low Volume Node)",
        "Hõm khối lượng mỏng — nơi giá bị từ chối nhanh hoặc xuyên qua cực lẹ"
      ]
    ],
    "quiz": {
      "q": "Why is a High Volume Node (HVN / POC) typically a BETTER Take-Profit target than a Stop-Loss placement?",
      "opts": [
        "Because HVNs act as high-liquidity magnets that attract price and cause choppy oscillation—making them reliable TPs but terrible SLs",
        "Because price never visits High Volume Nodes",
        "Because HVNs represent zero trading volume"
      ],
      "ans": 0,
      "exp": "Price naturally gravitates toward high-liquidity HVNs/POCs, while thin Low Volume Nodes (LVNs) provide much cleaner rejection barriers behind your Stop Loss."
    }
  },
  "ind-4-1": {
    "chartType": "rsi_macd",
    "summaryEn": "Stop misusing RSI as a naive \"buy <30 / sell >70\" button—master RSI Momentum Divergences, Bull/Bear Market Ranges (40–80 vs. 20–60), and 3-Push Exhaustion confirmation (Strategy S6).",
    "concepts": [
      "Why \"RSI > 70 = Overbought Short\" Blows Up Accounts: RSI does NOT measure whether price is \"too expensive\"—it measures **rate of momentum**! In a strong Crypto uptrend, RSI happily stays between 65 and 85 for days while counter-trend shorters get liquidated repeatedly.",
      "RSI Regime Shifts (Pro Secret!): In strong Uptrends, RSI rarely drops to 30—pullbacks consistently find support around **RSI 40–45**! In strong Downtrends, bounces consistently get rejected around **RSI 55–60**!",
      "Regular Divergence (Reversal Warning for S6): Price prints a Higher High into major 4H resistance / Pivot R2, while RSI(14) prints a clearly LOWER High (Bearish Divergence)—proving each new push has weaker internal speed. Bullish Divergence = Price Lower Low + RSI Higher Low at HTF support!",
      "Hidden Divergence (Trend Continuation): In an uptrend, Price prints a Higher Low while RSI dips to a Lower Low—confirming momentum reset while structure stayed bullish (great S5 continuation filter!)."
    ],
    "example": "BTC pushes 3 times into $51,000 resistance: Peak 1 RSI = 76, Peak 2 RSI = 70, Peak 3 RSI = 63 (textbook Bearish Divergence!). You wait for the 15m SFP rejection candle to close below $50,850 and take a clean Strategy S6 Short back to Daily VWAP (+3.1R).",
    "ruleEn": "Never short RSI > 70 or buy RSI < 30 blindly! Use RSI strictly for Divergences AT major HTF levels/3-Push patterns (S6) and 40–50 pullback zones in trends.",
    "mistake": "Shorting a parabolic BTC breakout simply because 15m RSI hit 78, without waiting for resistance, divergence, or structure break.",
    "vocab": [
      [
        "RSI (Relative Strength Index)",
        "Chỉ số sức mạnh tương đối đo tốc độ và biên độ động lượng giá"
      ],
      [
        "Regular Divergence",
        "Phân kỳ thường (báo hiệu động lượng suy yếu chuẩn bị đảo chiều)"
      ],
      [
        "Hidden Divergence",
        "Phân kỳ ẩn (giá tạo đáy cao hơn nhưng RSI thấp hơn → tiếp diễn trend)"
      ],
      [
        "Overbought Trap",
        "Cái bẫy bán khống khi RSI > 70 giữa một xu hướng tăng cực khỏe"
      ]
    ],
    "quiz": {
      "q": "What is the highest-probability way to use RSI(14) for a reversal trade (Strategy S6)?",
      "opts": [
        "Short automatically the instant RSI crosses 70.1 anywhere on the chart",
        "Spot Bearish/Bullish Divergence right at a major HTF Resistance/Support or 3-Push Exhaustion zone, then wait for a price rejection/MSB trigger",
        "Buy whenever RSI crosses 50 in a downtrend"
      ],
      "ans": 1,
      "exp": "RSI Divergence has strong statistical edge ONLY when paired with structural location (HTF level/3-Push) and price-action confirmation."
    }
  },
  "ind-4-2": {
    "chartType": "rsi_macd",
    "summaryEn": "Master MACD (12, 26, 9)—focusing on the fast-reacting MACD Histogram for early momentum acceleration/deceleration and 3-Push exhaustion rather than slow lagging signal-line crosses.",
    "concepts": [
      "What MACD Actually Measures: The MACD Line = `EMA 12 - EMA 26` (distance between fast and medium trend). The Signal Line = `9-period EMA of MACD`. The **Histogram** = visual bars showing the distance between MACD and Signal—effectively measuring **price ACCELERATION**!",
      "Why Histogram Peaks Beat Slow Crossovers: Waiting for the MACD line to cross the Signal line is often painfully late. Watching the **MACD Histogram** shrink steadily across 3 price pushes (tall green mountain → medium mountain → tiny molehill) warns you of exhaustion BEFORE price even reverses!",
      "Zero-Line Context (Trend Filter): When both MACD & Signal lines float cleanly ABOVE Zero, medium-term momentum is bullish (dips toward Zero often bounce!). Below Zero, momentum is bearish (bounces toward Zero often reject!).",
      "Combine MACD Histogram With Strategy S6: When Push 3 hits Pivot R2/HTF Resistance with a visibly tiny MACD Histogram peak and ticks downward, combined with an SFP/MSB candle, you get surgical timing."
    ],
    "example": "On XAUUSD 15m, Gold makes 3 higher peaks into $2,700: Push 1 MACD Histogram peaks at +4.2, Push 2 at +2.6, Push 3 at +0.9 (massive momentum deceleration!). The moment price breaks the micro-swing low and Histogram flips red, you Short cleanly down to $2,676 (+3R)!",
    "ruleEn": "Read the MACD Histogram for shrinking momentum across 3-Push waves at key levels (S6) and Zero-Line bounces in trends—ignore slow signal-line crossovers in ranges.",
    "mistake": "Treating every MACD/Signal crossover inside a tight sideways range as an automatic Buy/Sell trigger, getting chopped relentlessly.",
    "vocab": [
      [
        "MACD Histogram",
        "Biểu đồ cột đo gia tốc tăng/giảm tốc của động lượng (nhạy hơn đường cắt)"
      ],
      [
        "Zero-Line Reject",
        "Đường MACD hồi về mốc 0 rồi bật lại theo xu hướng chính"
      ],
      [
        "Momentum Deceleration",
        "Sự giảm tốc động lượng thể hiện qua các đỉnh Histogram thấp dần"
      ],
      [
        "Signal Line Crossover",
        "Giao cắt giữa đường MACD và đường Tín hiệu (có độ trễ cao hơn)"
      ]
    ],
    "quiz": {
      "q": "Why is the MACD Histogram often more useful to intraday traders than waiting for a basic MACD/Signal crossover?",
      "opts": [
        "Because shrinking Histogram peaks reveal momentum deceleration and divergence EARLY—right at Push 3 exhaustion before the lagging crossover finishes",
        "Because the Histogram ignores price completely",
        "Because crossovers never happen in Crypto"
      ],
      "ans": 0,
      "exp": "The Histogram measures acceleration (rate of change of the spread), flashing early exhaustion warnings right at turning points."
    }
  },
  "ind-4-3": {
    "chartType": "three_push",
    "summaryEn": "Synthesize Pure Momentum Reading—distinguishing high-energy Expansion Momentum (trade WITH it on pullbacks!) from Exhaustion Momentum (prepare to take profit or fade!).",
    "concepts": [
      "Momentum Always Precedes Price: Like throwing a ball straight up into the air, upward SPEED (momentum) peaks halfway up and slows to zero BEFORE gravity pulls the ball back down! Reading momentum tells you whether a trend still has fuel or is peaking.",
      "2 Types of Momentum Every Trader Must Separate: (1) **Initiating / Expansion Momentum** — strong full-bodied breakout leaving a fresh base on expanding volume + rising RSI/Histogram → NEVER fade this; wait for a shallow pullback and trade WITH it (S5)! (2) **Exhaustion / Late Momentum** — occurs AFTER an extended multi-leg move into HTF resistance with shrinking pushes, long wicks, or climax volume → TAKE PROFIT and watch for S6 Reversal!",
      "Read Momentum Directly on Candles First: Large full-bodied closes with tiny opposing wicks = strong momentum. Shrinking bodies, overlapping candles, and long wicks pointing toward resistance = dying momentum!",
      "Combine Candle Momentum + RSI/MACD + CVD: When all three agree (e.g., strong BOS candles + rising RSI + rising Spot CVD), you have full green-light continuation. When price grinds up while all three fade, reversal is loading!"
    ],
    "example": "BTC breaks out of a 2-day base at $48,800 with 3 large green candles and rising RSI/Histogram (Initiating Momentum → you wait for the $49,200 pullback to Long S5!). Six hours later at $51,200 resistance, candles turn tiny with long upper wicks and diverging RSI/MACD (Exhaustion Momentum → you close Longs!).",
    "ruleEn": "Never fade Initiating Momentum leaving a fresh range (join pullbacks via S5); take profits and hunt reversals (S6) only when Exhaustion Momentum appears at HTF extremes.",
    "mistake": "Confusing fresh Initiating breakout momentum with \"overbought exhaustion\" and stepping directly in front of a runaway institutional markup.",
    "vocab": [
      [
        "Initiating Momentum",
        "Động lượng khởi phát mạnh thoát khỏi nền nén (đánh thuận chiều)"
      ],
      [
        "Exhaustion Momentum",
        "Động lượng kiệt sức ở cuối sóng kéo dài chạm cản lớn (chốt lời/đảo chiều)"
      ],
      [
        "Candle Velocity",
        "Tốc độ di chuyển giá qua kích thước thân nến và khoảng trống FVG"
      ],
      [
        "Momentum Shift",
        "Sự chuyển giao động lượng khi phe đối diện áp đảo dứt khoát"
      ]
    ],
    "quiz": {
      "q": "How should you react to strong Initiating Momentum breaking out of a multi-day range vs. Exhaustion Momentum after 3 extended pushes into resistance?",
      "opts": [
        "Join Initiating Momentum on shallow pullbacks (S5); take profit and look for reversal confirmation on Exhaustion Momentum (S6)",
        "Short Initiating Momentum immediately and buy Exhaustion Momentum",
        "Ignore momentum completely"
      ],
      "ans": 0,
      "exp": "Aligning with fresh expansion and fading only late exhausted pushes keeps you on the right side of institutional energy."
    }
  },
  "fa-1-1": {
    "chartType": "macro_catalysts",
    "summaryEn": "Master Fundamental Catalysts & US Macro Transmission—knowing exactly how Fed/FOMC, CPI, NFP, PCE, Spot ETF Flows, and Crypto-specific catalysts move BTC and XAUUSD intraday.",
    "concepts": [
      "Why Macro Catalysts Rule Both Crypto & XAUUSD: Both Bitcoin (high-beta liquidity asset) and Gold/XAUUSD (non-yielding safe haven) are priced in US Dollars! When **US CPI / Core PCE / NFP** print hotter than forecast, markets price a more Hawkish Fed → **US 10Y Treasury Yields (US10Y) & DXY jump** → short-term selling pressure hits Crypto & XAUUSD! Cooler data (Dovish) sends Yields & DXY down → Liquidity tailwind pushes BTC & Gold UP!",
      "Crypto-Specific Catalysts to Track Daily (via Your Crypto News Tab!): (1) **Daily US Spot BTC/ETH ETF Net Inflows/Outflows** (direct institutional spot buying/selling), (2) **Major Exchange Listings / Delistings**, (3) **Token Unlocks & Protocol Upgrades**, and (4) **SEC/Regulatory rulings or Protocol Hacks/Depegs**.",
      "The 15-Minute Red-News Survival Rule: NEVER open a fresh leveraged trade within 15 minutes BEFORE or AFTER a High-Impact Red Event (CPI, FOMC, NFP, PCE)! Spreads widen wildly, liquidity vanishes, and giant 2-way stop-hunt wicks liquidate both Longs and Shorts simultaneously!",
      "How Pros Actually Trade News (\"Post-News Structure\"): Let the initial 15-minute algorithmic chaos sweep BOTH sides of liquidity, wait for the dust to settle and print a clear 15m close/MSB, and trade the clean post-news direction with defined risk!"
    ],
    "example": "Your ForexFactory tab shows US CPI releasing at 20:30 VN (Forecast 3.6%). You close risky open trades by 20:15 VN and sit flat. At 20:30 VN, CPI prints 3.4% (cooler/Dovish!): XAUUSD & BTC initially whip down to sweep lows, then close huge bullish 15m candles as DXY dumps. At 20:45 VN you enter the clean pullback Long for +3.5R!",
    "ruleEn": "Check ForexFactory (Red USD Events) + Crypto News (ETF Flows/Hacks) every morning in Step 1—stay flat ±15 minutes around Red News and trade only the clean post-news structure.",
    "mistake": "Gambling with a 20x position right before CPI or FOMC hoping to \"guess the number\", getting whipped out by a $1,200 two-way wick even when you guessed the direction right!",
    "vocab": [
      [
        "Hawkish vs. Dovish Fed",
        "Fed Diều hâu (giữ/tăng lãi suất, ép giá) vs. Bồ câu (hạ lãi suất, bơm thanh khoản)"
      ],
      [
        "DXY & US10Y Yields",
        "Chỉ số đồng USD và Lợi suất trái phiếu Mỹ 10 năm (thường đi ngược BTC & Vàng)"
      ],
      [
        "CPI / Core PCE / NFP",
        "Lạm phát tiêu dùng / Lạm phát lõi Fed ưu tiên / Bảng lương phi nông nghiệp"
      ],
      [
        "Post-News Structure",
        "Đợi hết nhiễu 15p sau tin rồi mới đánh theo cấu trúc giá rõ ràng"
      ]
    ],
    "quiz": {
      "q": "What is the safest, highest-EV way for an intraday Crypto & XAUUSD trader to handle a Red High-Impact event like US CPI or FOMC?",
      "opts": [
        "Open a 50x gamble 30 seconds before the release hoping to catch a lucky spike",
        "Stay flat 15 minutes before/after the release to avoid 2-way liquidation wicks, then trade the confirmed post-news structure",
        "Never look at the economic calendar at all"
      ],
      "ans": 1,
      "exp": "Avoiding the chaotic initial release spread/whipsaw protects your capital while letting you capture the much cleaner post-news directional trend."
    }
  }
};
