const { sampleNatType } = require("@xmcl/stun-client");

const params = { sampleCount: 20, stun: "stun.sipgate.net" };

const whatsMyNat = async () => {
  const result = await sampleNatType(params);
  console.log("Result: ", result); // Outputs NAT type
  return result;
};

whatsMyNat();