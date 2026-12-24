import { ethers } from "ethers";
import { Resolution } from "@unstoppabledomains/resolution";

// ENS Universal Resolver, the canonical entry point for ENSv1 and ENSv2
const UNIVERSAL_RESOLVER_ADDRESS = "0xeEeEEEeE14D718C2B47D9923Deab1335E144EeEe";
const ETH_COIN_TYPE = 60;

let contract;
const CONTRACT_ABI = [
  "function reverse(bytes lookupAddress, uint256 coinType) view returns (string primary, address resolver, address reverseResolver)",
];

function getContract() {
  if (!contract) {
    const provider = new ethers.providers.StaticJsonRpcProvider(
      `https://mainnet.infura.io/v3/${process.env.REACT_APP_INFURA_ID}`,
      1
    );

    contract = new ethers.Contract(
      UNIVERSAL_RESOLVER_ADDRESS,
      CONTRACT_ABI,
      provider
    );
  }

  return contract;
}

export const getENSName = async (address) => {
  const universalResolver = getContract();
  try {
    const { primary } = await universalResolver.reverse(
      address,
      ETH_COIN_TYPE,
      { ccipReadEnabled: true }
    );
    if (primary) return primary;
  } catch (e) {
    // also reverts if the name does not resolve back to the address
    console.warn(`Failed to get ENS name for ${address}`);
  }
};

export const reverseUnstoppabledomainsAddress = async (address) => {
  const resolution = new Resolution();
  try {
    const result = resolution.reverse(address, { location: "UNSLayer2" });
    return result;
  } catch (e) {
    console.warn(
      `Failed to get name reverseUnstoppabledomainsUrl for ${address}`
    );
  }
};
