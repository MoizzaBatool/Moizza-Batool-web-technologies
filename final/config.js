// Numbers from roll number FA24-BCS-056 (N = 56)
const N = 56;

module.exports = {
  PAGE_SIZE: (N % 4) + 4, // S = 4
  LOW_STOCK: (N % 6) + 2, // L = 4
};
