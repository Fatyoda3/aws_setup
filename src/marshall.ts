const obj = {
  id: "123",
  name: "Alice",
  age: 25,
};

const lookup: Record<string, string> = {
  string: "S",
  number: "N",
  object: "O",
};

const kv = Object.entries(obj);
console.log(kv);
const performMarhsall = () => {
  return kv.map(([k, v]) => {
    const marshall = lookup[typeof v];
    if (marshall === "object") {
      return [k, [marshall.toString()]];
    }
    return [k, [marshall.toString(), v]];
  });
};

// console.log(types);
const my: Record<string, any> = {};

for (const [k, [marshall, v]] of types) {
  my[k.toString()] = { [marshall]: v };
}
console.log(my);
