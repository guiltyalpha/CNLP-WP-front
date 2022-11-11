import { createContext } from "use-context-selector";
import { utils, Contract } from "ethers";

import { WagmiConfig, createClient, configureChains } from "wagmi";
import { infuraProvider } from "wagmi/providers/infura";
import { jsonRpcProvider } from "wagmi/providers/jsonRpc";

import { MetaMaskConnector } from "wagmi/connectors/metaMask";
import { WalletConnectConnector } from "wagmi/connectors/walletConnect";

import { INetwork, IWalletTokenData } from "@models";
import { LoggerService, HelperService } from "@services";

export const WagmiContext = createContext<Partial<IWagmiContext>>({});

export interface IWagmiContext {
  networks: INetwork[]

  approveToken: (provider: any, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number) => Promise<string | null>
  checkAllowance: (allowanceContract: Contract, projectAddress: string, amount: number, userAddress: string) => Promise<IWalletTokenData | null>
}

export const WagmiProvider = ({ children }: any) => {
  const networks = [
    {
      chainId: 97,
      name: "BSC_TEST",
      rpcUrl: "https://data-seed-prebsc-1-s3.binance.org:8545",
      blockExplorerName: "Bscscan",
      blockExplorerUrl: "https://testnet.bscscan.com",
      currencyName: "BNB",
      currencySymbol: "BNB",
      currencyDecimals: 18,
      icon: "https://cnlp-public-dev.s3.amazonaws.com/4JNnktxHkO.png",
      isTestNet: true
    },
    {
      chainId: 4,
      name: "RINKEBY",
      rpcUrl: "https://rinkeby.infura.io/v3/2c328961e12344ac8ac38aa2dbe5a75a",
      blockExplorerName: "Etherscan",
      blockExplorerUrl: "https://rinkeby.etherscan.io/",
      currencyName: "Ethereum",
      currencySymbol: "ETH",
      currencyDecimals: 18,
      icon: "https://cnlp-public-dev.s3.amazonaws.com/1s9UufqM0k.png",
      isTestNet: true
    }
  ];

  const chainsList: any[] = networks.map(chain => {
    return {
      id: chain.chainId,
      name: chain.name,
      network: chain.name,
      nativeCurrency: {
        decimals: chain.currencyDecimals,
        name: chain.currencyName,
        symbol: chain.currencySymbol,
      },
      rpcUrls: {
        default: chain.rpcUrl,
      },
      blockExplorers: {
        default: { name: chain.blockExplorerName, url: chain.blockExplorerUrl },
      },
      testnet: chain.isTestNet,
    };
  });

  const { chains, provider, webSocketProvider } = configureChains(
    [...chainsList],
    [
      infuraProvider({ priority: 0, apiKey: process.env.NEXT_PUBLIC_INFURA_ID }),
      jsonRpcProvider({
        priority: 1,
        rpc: (chain) => {
          const chainI = chainsList.find(chaini => chaini.id === chain.id);
          if(chainI) {
            return { http: chainI.rpcUrls.default };
          }

          return null;
        },
      }),
    ]
  );

  const client = createClient({
    autoConnect: true,
    connectors: [
      new MetaMaskConnector({ chains }),
      new WalletConnectConnector({
        chains,
        options: {
          qrcode: true,
        },
      }),
    ],
    provider,
    webSocketProvider,
  });

  const approveToken = async (provider: any, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number): Promise<string | null> => {
    const signer = provider.getSigner();

    const contract = new Contract(projectCurrencyAddress, projectCurrencyAbi, signer);
    const decimals = await contract.decimals();

    const bigNum = utils.parseUnits(amount.toString(), decimals);
    const value = utils.hexlify(bigNum);

    let transaction;

    try {
      transaction = await contract.approve(projectAddress, value);
    } catch (error) {
      LoggerService.error("Error during approving tokens", error);

      return null;
    }

    return transaction.hash;
  };

  const checkAllowance = async (allowanceContract: Contract, projectAddress: string, amount: number, userAddress: string): Promise<IWalletTokenData | null> => {
    try {
      const balance = await allowanceContract.balanceOf(userAddress);
      const decimals = await allowanceContract.decimals();
      const value = utils.formatUnits(balance, decimals);

      const allowance = await allowanceContract.allowance(userAddress, projectAddress);
      const allowanceValue = utils.formatUnits(allowance, decimals);
      const allowanceNumber = HelperService.toNumber(allowanceValue);
      const isTokenApproved = !!(allowanceNumber && allowanceNumber >= amount);

      return {
        balance: HelperService.toNumber(value),
        isTokenApproved,
        decimals,
      };
    } catch (error) {
      LoggerService.error("Failed during checkAllowance:", error);

      return null;
    }
  };

  const value = {
    networks,

    approveToken,
    checkAllowance,
  };

  return (
    <>
      { client && (
        <WagmiConfig client={ client }>
          <WagmiContext.Provider value={ value }>
            { children }
          </WagmiContext.Provider>
        </WagmiConfig>
      ) }
    </>
  );
};
