export type Category = 'faucets' | 'rewards' | 'games' | 'wallets' | 'exchanges' | 'advertising';
export type ReviewStatus = 'unverified' | 'reviewed' | 'deprecated';
export type Listing = {
  slug: string;
  name: string;
  category: Category;
  summary: string;
  status: ReviewStatus;
  lastVerified: string | null;
  websiteUrl: string | null;
  affiliateUrl: string | null;
  regions: string[];
  kyc: 'unknown' | 'required' | 'not-required' | 'conditional';
  warning?: string;
};
// Historical listings are leads for editorial review, not recommendations.
// No outbound links are published before independent verification.
export const listings: Listing[] = [
  { slug: 'cointiply', name: 'Cointiply', category: 'faucets', summary: 'Historical faucet and rewards listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'firefaucet', name: 'FireFaucet', category: 'faucets', summary: 'Historical faucet listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'faucetcrypto', name: 'FaucetCrypto', category: 'faucets', summary: 'Historical faucet listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'freecash', name: 'Freecash', category: 'rewards', summary: 'Historical rewards listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'coinpayu', name: 'CoinPayU', category: 'rewards', summary: 'Historical rewards listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'faucetpay', name: 'FaucetPay', category: 'wallets', summary: 'Historical micropayment wallet listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'rollercoin', name: 'RollerCoin', category: 'games', summary: 'Historical crypto game listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'adbtc', name: 'adBTC', category: 'rewards', summary: 'Historical advertising rewards listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'jumptask', name: 'JumpTask', category: 'rewards', summary: 'Historical microtasks listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'idle-empire', name: 'Idle-Empire', category: 'rewards', summary: 'Historical rewards listing awaiting review.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown' },
  { slug: 'freebitcoin', name: 'FreeBitco.in', category: 'faucets', summary: 'Historical faucet listing; independent risk and operational review required.', status: 'unverified', lastVerified: null, websiteUrl: null, affiliateUrl: null, regions: [], kyc: 'unknown', warning: 'Do not deposit funds based on this historical entry.' }
];
export const categories: { slug: Category; title: string; description: string }[] = [
  { slug: 'faucets', title: 'Crypto Faucets', description: 'Small crypto rewards and their limitations.' },
  { slug: 'rewards', title: 'Rewards & Microtasks', description: 'Tasks and offers that may provide rewards.' },
  { slug: 'games', title: 'Crypto Games', description: 'Games advertising crypto-linked rewards.' },
  { slug: 'wallets', title: 'Wallets', description: 'Understand custody, keys and withdrawal fees.' },
  { slug: 'exchanges', title: 'Exchanges', description: 'Compare risks, fees and jurisdiction restrictions.' },
  { slug: 'advertising', title: 'Advertising', description: 'Advertising and referral platforms.' }
];
