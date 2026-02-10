const aiService = require("./aiService");

const createError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++)
    if (n % i === 0) return false;
  return true;
};

const hcf = (a, b) => (b === 0 ? a : hcf(b, a % b));
const lcm = (a, b) => (a * b) / hcf(a, b);

exports.process = async (body) => {

  // 🔐 strict structure validation
  if (!body || Object.keys(body).length !== 1) {
    throw createError(400, "Request must contain exactly one key");
  }

  // Fibonacci
  if (body.fibonacci !== undefined) {
    const n = body.fibonacci;

    if (!Number.isInteger(n) || n < 0) {
      throw createError(400, "Invalid fibonacci input");
    }

    let res = [];
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
      res.push(a);
      [a, b] = [b, a + b];
    }
    return res;
  }

  // Prime
  if (Array.isArray(body.prime)) {
    if (body.prime.length === 0 || !body.prime.every(Number.isInteger)) {
      throw createError(400, "Invalid prime input");
    }
    return body.prime.filter(isPrime);
  }

  // LCM
  if (Array.isArray(body.lcm)) {
    if (body.lcm.length === 0 || !body.lcm.every(Number.isInteger)) {
      throw createError(400, "Invalid lcm input");
    }
    return body.lcm.reduce(lcm);
  }

  // HCF
  if (Array.isArray(body.hcf)) {
    if (body.hcf.length === 0 || !body.hcf.every(Number.isInteger)) {
      throw createError(400, "Invalid hcf input");
    }
    return body.hcf.reduce(hcf);
  }

  // AI
  if (typeof body.AI === "string") {
    if (!body.AI.trim()) {
      throw createError(400, "Invalid AI input");
    }
    return await aiService.askAI(body.AI);
  }

  throw createError(400, "Invalid request body");
};
