// ---------- TEST CASES (Same as provided) ----------
const testCases = [
  // 🧩 Test Case 1
  {
    "keys": { "n": 4, "k": 3 }, // n=4, k=3, m=2
    "1": { "base": "10", "value": "4" },
    "2": { "base": "2",  "value": "111" },
    "3": { "base": "10", "value": "12" },
    "6": { "base": "4",  "value": "213" } 
  },

  // 🧩 Test Case 2
  {
    "keys": { "n": 10, "k": 7 }, // n=10, k=7, m=6
    "1": { "base": "6",  "value": "13444211440455345511" },
    "2": { "base": "15", "value": "aed7015a346d635" },
    "3": { "base": "15", "value": "6aeeb69631c227c" },
    "4": { "base": "16", "value": "e1b5e05623d881f" },
    "5": { "base": "8",  "value": "316034514573652620673" },
    "6": { "base": "3",  "value": "2122212201122002221120200210011020220200" },
    "7": { "base": "3",  "value": "20120221122211000100210021102001201112121" },
    "8": { "base": "6",  "value": "20220554335330240002224253" },
    "9": { "base": "12", "value": "45153788322a1255483" },
    "10": { "base": "7", "value": "1101613130313526312514143" }
  }
];

// ---------- FUNCTION DEFINITIONS ----------

function decodeRoots(jsonData) {
  const roots = [];
  const n = jsonData.keys.n;
  for (let i = 1; i <= n; i++) {
    if (jsonData[i]) {
      const base = parseInt(jsonData[i].base);
      const val = jsonData[i].value;
      const num = BigInt(parseInt(val, base)); 
      roots.push(num);
    }
  }
  return roots;
}

function findConstantTermUsingK(roots, k) {
  
  let product = 1n;
  for (const r of roots) {
    product *= r;
  }
  return (k % 2 === 0 ? 1n : -1n) * product;
}

// ---------- MAIN EXECUTION ----------
testCases.forEach((test, index) => {
  console.log(`\nTest Case ${index + 1} ---`);
  
  const roots = decodeRoots(test);
  const { n, k } = test.keys;
  const m = k - 1; 

  const usedRoots = roots.slice(0, k);
  
  console.log(`Configuration: n=${n} (total roots), k=${k} (roots used)`);
  const constant = findConstantTermUsingK(usedRoots, k);
  
  console.log("Constant Term:", constant.toString());
});