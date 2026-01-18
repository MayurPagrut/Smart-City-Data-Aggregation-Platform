import axios from "axios";

export const getCrypto = async () => {
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd";
  const res = await axios.get(url);

  return {
    bitcoinUSD: res.data.bitcoin.usd
  };
};
