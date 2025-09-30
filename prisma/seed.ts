import { db } from '@/lib/db'

async function main() {
  // Create comprehensive sample assets
  const assets = [
    {
      name: 'Real Estate Token',
      symbol: 'RET',
      description: 'Tokenized real estate investment portfolio backed by commercial and residential properties across major cities.',
      price: 1250.50,
      change24h: 2.5,
      totalSupply: 1000000,
      totalValue: 1250500000,
      apy: 8.5,
      category: 'Real Estate'
    },
    {
      name: 'Gold Token',
      symbol: 'GLD',
      description: 'Tokenized gold-backed digital asset, each token represents 1 gram of physical gold stored in secure vaults.',
      price: 1850.25,
      change24h: -0.8,
      totalSupply: 500000,
      totalValue: 925125000,
      apy: 4.2,
      category: 'Commodities'
    },
    {
      name: 'Tech Stocks Token',
      symbol: 'TST',
      description: 'Diversified technology stocks portfolio including top companies like Apple, Microsoft, Google, and Amazon.',
      price: 450.75,
      change24h: 5.2,
      totalSupply: 2000000,
      totalValue: 901500000,
      apy: 12.8,
      category: 'Stocks'
    },
    {
      name: 'Green Energy Token',
      symbol: 'GET',
      description: 'Investment token for renewable energy projects including solar, wind, and hydroelectric power plants.',
      price: 89.25,
      change24h: 3.7,
      totalSupply: 5000000,
      totalValue: 446250000,
      apy: 15.2,
      category: 'Energy'
    },
    {
      name: 'Art & NFT Index',
      symbol: 'ART',
      description: 'Diversified portfolio of digital art, NFTs, and collectibles from renowned artists and creators.',
      price: 225.80,
      change24h: 8.9,
      totalSupply: 100000,
      totalValue: 22580000,
      apy: 22.5,
      category: 'NFT & Art'
    },
    {
      name: 'Agricultural Commodities',
      symbol: 'AGRI',
      description: 'Tokenized agricultural commodities including wheat, corn, soybeans, and other essential crops.',
      price: 67.45,
      change24h: -1.2,
      totalSupply: 3000000,
      totalValue: 202350000,
      apy: 6.8,
      category: 'Agriculture'
    },
    {
      name: 'Healthcare Innovation',
      symbol: 'HLTH',
      description: 'Biotechnology and healthcare innovation portfolio focusing on breakthrough medical technologies.',
      price: 340.90,
      change24h: 4.1,
      totalSupply: 800000,
      totalValue: 272720000,
      apy: 18.3,
      category: 'Healthcare'
    },
    {
      name: 'Gaming & Metaverse',
      symbol: 'GAME',
      description: 'Gaming tokens, virtual real estate, and metaverse assets across multiple platforms and games.',
      price: 156.30,
      change24h: 12.4,
      totalSupply: 1500000,
      totalValue: 234450000,
      apy: 25.7,
      category: 'Gaming'
    },
    {
      name: 'Infrastructure Fund',
      symbol: 'INFRA',
      description: 'Infrastructure development projects including roads, bridges, airports, and public utilities.',
      price: 78.95,
      change24h: 1.8,
      totalSupply: 4000000,
      totalValue: 315800000,
      apy: 9.4,
      category: 'Infrastructure'
    },
    {
      name: 'Education Token',
      symbol: 'EDU',
      description: 'Investment in educational technology, online learning platforms, and educational institutions.',
      price: 45.60,
      change24h: 2.9,
      totalSupply: 2500000,
      totalValue: 114000000,
      apy: 11.2,
      category: 'Education'
    },
    {
      name: 'Supply Chain Finance',
      symbol: 'SCF',
      description: 'Tokenized supply chain finance and logistics optimization across global trade networks.',
      price: 92.75,
      change24h: -0.5,
      totalSupply: 1800000,
      totalValue: 166950000,
      apy: 7.9,
      category: 'Supply Chain'
    },
    {
      name: 'Sports & Entertainment',
      symbol: 'SPORT',
      description: 'Sports franchises, entertainment venues, and media rights investments across various leagues.',
      price: 134.20,
      change24h: 6.3,
      totalSupply: 1200000,
      totalValue: 161040000,
      apy: 14.6,
      category: 'Sports'
    }
  ]

  const createdAssets: any[] = []
  for (const assetData of assets) {
    const asset = await db.asset.create({
      data: assetData
    })
    createdAssets.push(asset)
    console.log(`Created asset: ${asset.name} (${asset.symbol})`)
  }

  // Create comprehensive liquidity pools
  const pools = [
    {
      name: 'RET/USDC',
      assetId: createdAssets[0].id, // RET
      totalLiquidity: 15000000,
      volume24h: 850000,
      apy: 15.5,
      tvl: 15000000
    },
    {
      name: 'GLD/USDC',
      assetId: createdAssets[1].id, // GLD
      totalLiquidity: 12000000,
      volume24h: 620000,
      apy: 12.3,
      tvl: 12000000
    },
    {
      name: 'TST/USDC',
      assetId: createdAssets[2].id, // TST
      totalLiquidity: 9000000,
      volume24h: 1100000,
      apy: 18.7,
      tvl: 9000000
    },
    {
      name: 'GET/USDC',
      assetId: createdAssets[3].id, // GET
      totalLiquidity: 6000000,
      volume24h: 450000,
      apy: 22.1,
      tvl: 6000000
    },
    {
      name: 'ART/ETH',
      assetId: createdAssets[4].id, // ART
      totalLiquidity: 3000000,
      volume24h: 780000,
      apy: 28.4,
      tvl: 3000000
    },
    {
      name: 'AGRI/USDT',
      assetId: createdAssets[5].id, // AGRI
      totalLiquidity: 4500000,
      volume24h: 320000,
      apy: 9.8,
      tvl: 4500000
    },
    {
      name: 'HLTH/USDC',
      assetId: createdAssets[6].id, // HLTH
      totalLiquidity: 7500000,
      volume24h: 560000,
      apy: 20.5,
      tvl: 7500000
    },
    {
      name: 'GAME/ETH',
      assetId: createdAssets[7].id, // GAME
      totalLiquidity: 8500000,
      volume24h: 1250000,
      apy: 32.8,
      tvl: 8500000
    },
    {
      name: 'INFRA/USDC',
      assetId: createdAssets[8].id, // INFRA
      totalLiquidity: 5500000,
      volume24h: 380000,
      apy: 11.2,
      tvl: 5500000
    },
    {
      name: 'EDU/USDT',
      assetId: createdAssets[9].id, // EDU
      totalLiquidity: 3500000,
      volume24h: 290000,
      apy: 16.4,
      tvl: 3500000
    },
    {
      name: 'SCF/USDC',
      assetId: createdAssets[10].id, // SCF
      totalLiquidity: 4200000,
      volume24h: 340000,
      apy: 10.7,
      tvl: 4200000
    },
    {
      name: 'SPORT/ETH',
      assetId: createdAssets[11].id, // SPORT
      totalLiquidity: 6800000,
      volume24h: 890000,
      apy: 19.3,
      tvl: 6800000
    }
  ]

  const createdPools: any[] = []
  for (const poolData of pools) {
    const pool = await db.liquidityPool.create({
      data: poolData
    })
    createdPools.push(pool)
    console.log(`Created pool: ${pool.name}`)
  }

  // Create sample governance proposals
  const proposals = [
    {
      title: 'Increase APY for RET Pool to 18%',
      description: 'Proposal to increase the APY for the Real Estate Token liquidity pool from 15.5% to 18.0% to attract more liquidity providers and compete with other platforms.',
      status: 'active',
      votesFor: 1250,
      votesAgainst: 350
    },
    {
      title: 'Add New Asset: Carbon Credit Token',
      description: 'Proposal to add a new Carbon Credit Token (CCT) to the platform, allowing users to invest in carbon credit projects and environmental initiatives.',
      status: 'active',
      votesFor: 890,
      votesAgainst: 120
    },
    {
      title: 'Reduce Platform Fees from 0.3% to 0.25%',
      description: 'Proposal to reduce platform trading fees from 0.3% to 0.25% to make the platform more competitive and attract higher trading volumes.',
      status: 'active',
      votesFor: 2100,
      votesAgainst: 450
    },
    {
      title: 'Implement Yield Farming Multipliers',
      description: 'Proposal to implement dynamic yield farming multipliers based on liquidity provider commitment and platform participation.',
      status: 'passed',
      votesFor: 3200,
      votesAgainst: 180
    },
    {
      title: 'Add Polygon Network Support',
      description: 'Proposal to add support for Polygon Network to reduce gas fees and improve transaction speeds for users.',
      status: 'passed',
      votesFor: 4100,
      votesAgainst: 95
    }
  ]

  for (const proposalData of proposals) {
    const proposal = await db.governanceProposal.create({
      data: proposalData
    })
    console.log(`Created proposal: ${proposal.title}`)
  }

  // Create sample users for demonstration
  const sampleUsers = [
    {
      email: 'demo@defi.platform',
      name: 'Demo User',
      walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f8d8E3'
    },
    {
      email: 'alice@defi.platform',
      name: 'Alice Johnson',
      walletAddress: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4'
    },
    {
      email: 'bob@defi.platform',
      name: 'Bob Smith',
      walletAddress: '0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2'
    }
  ]

  for (const userData of sampleUsers) {
    const user = await db.user.create({
      data: userData
    })
    console.log(`Created user: ${user.name}`)
  }

  console.log('Database seeded successfully!')
  console.log(`Created ${createdAssets.length} assets`)
  console.log(`Created ${createdPools.length} liquidity pools`)
  console.log(`Created ${proposals.length} governance proposals`)
  console.log(`Created ${sampleUsers.length} sample users`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })