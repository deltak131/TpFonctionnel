export { };

// Partie 1
const student = {
  name: "Léo",
  address: { city: "Paris", zip: "75001" },
};

type Student = typeof student;

function moveTo(s: Student, city: string, zip: string): Student {
  return {
    ...s,
    address: {
      ...s.address,
      city: city,
      zip: zip,
    },
  };
}

const moved = moveTo(student, "Lyon", "69001");
console.log(student.address.city);
console.log(moved.address.city);

type Product = {
  readonly id: number;
  readonly name: string;
  readonly price: number;
};

const laptop: Product = { id: 1, name: "Ordinateur", price: 999 };
console.log(laptop);

const config = Object.freeze({ currency: "EUR", vat: { rate: 0.2 } });
try {
  (config as any).currency = "USD";
} catch (e) {
  console.log((e as Error).message);
}
config.vat.rate = 0.1;
console.log(config.vat.rate);

const scores = [12, 18, 7, 15];
const asc = scores.toSorted((a, b) => a - b);
const desc = scores.toSorted((a, b) => b - a);
console.log(asc);
console.log(desc);
console.log(scores);

// Partie 2
function finalPrice(price: number, day: number): number {
  const discount = day === 3 ? 0.1 : 0;
  return price * (1 - discount);
}

function displayPrice(price: number): void {
  const day = new Date().getDay();
  console.log(`Prix : ${finalPrice(price, day)} €`);
}

console.log(finalPrice(100, 3));
console.log(finalPrice(100, 1));
displayPrice(100);

// Partie 3
function makeGreeting(formula: string) {
  return function (name: string): string {
    return `${formula} ${name} !`;
  };
}

const hello = makeGreeting("Bonjour");
const evening = makeGreeting("Bonsoir");
console.log(hello("Alice"));
console.log(evening("Bob"));

function makeCounter() {
  let count = 0;
  return {
    increment: () => {
      count = count + 1;
    },
    reset: () => {
      count = 0;
    },
    value: () => {
      return count;
    },
  };
}

const c = makeCounter();
c.increment();
c.increment();
console.log(c.value());
c.reset();
console.log(c.value());

// Partie 4
function volumeC(length: number) {
  return function (width: number) {
    return function (height: number): number {
      return length * width * height;
    };
  };
}

console.log(volumeC(2)(3)(4));

function addVat(rate: number) {
  return function (price: number): number {
    return price * (1 + rate);
  };
}

const addVat20 = addVat(0.2);
const addVat55 = addVat(0.055);
console.log(addVat20(100));
console.log(addVat55(100));

function between(min: number) {
  return function (max: number) {
    return function (x: number): boolean {
      return x >= min && x <= max;
    };
  };
}

function roundTo(decimals: number) {
  return function (x: number): number {
    const factor = 10 ** decimals;
    return Math.round(x * factor) / factor;
  };
}

const measures = [8.27, 12.345, 19.99, 25.1, 10.04];
const resultMeasures = measures.filter(between(10)(20)).map(roundTo(1));
console.log(resultMeasures);

// Partie 5
function trim(s: string): string {
  return s.trim();
}

function lower(s: string): string {
  return s.toLowerCase();
}

function dashes(s: string): string {
  return s.replaceAll(" ", "-");
}

function removeAccents(s: string): string {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

console.log(dashes(lower(trim("  Programmation Fonctionnelle  "))));

function pipe<T>(...fns: Array<(x: T) => T>) {
  return function (value: T): T {
    return fns.reduce((acc, fn) => fn(acc), value);
  };
}

const slugify = pipe(trim, removeAccents, lower, dashes);
console.log(slugify("  Évaluation Paresseuse  "));

// Partie 6
function power(base: number, exponent: number): number {
  if (exponent === 0) {
    return 1;
  }
  return base * power(base, exponent - 1);
}

console.log(power(2, 10));
console.log(power(5, 0));

function countIf<T>(list: readonly T[], predicate: (x: T) => boolean): number {
  if (list.length === 0) {
    return 0;
  }
  const count = predicate(list[0]) ? 1 : 0;
  return count + countIf(list.slice(1), predicate);
}

console.log(countIf([3, 8, 12, 5, 20], (x) => x > 6));

function reverse(s: string): string {
  if (s.length <= 1) {
    return s;
  }
  return reverse(s.slice(1)) + s[0];
}

console.log(reverse("kayak"));
console.log(reverse("lambda"));

// Partie 7
function* multiplesOf(n: number): Generator<number> {
  let i = 1;
  while (true) {
    yield n * i;
    i = i + 1;
  }
}

const gen = multiplesOf(7);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

function* take<T>(iterable: Iterable<T>, n: number): Generator<T> {
  let count = 0;
  for (const item of iterable) {
    if (count >= n) {
      return;
    }
    yield item;
    count = count + 1;
  }
}

console.log([...take(multiplesOf(3), 5)]);

// Partie 8
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number }
  | { kind: "square"; side: number };

function assertNever(x: never): never {
  throw new Error("Forme inconnue : " + JSON.stringify(x));
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
    case "square":
      return shape.side * shape.side;
    default:
      return assertNever(shape);
  }
}

console.log(area({ kind: "rectangle", width: 4, height: 5 }));
console.log(area({ kind: "triangle", base: 6, height: 3 }));
console.log(area({ kind: "square", side: 4 }));

// Partie 9
const catalog: readonly Product[] = [
  { id: 1, name: "Clavier", price: 49 },
  { id: 2, name: "Souris", price: 25 },
  { id: 3, name: "Écran", price: 189 },
];

type Option<T> =
  | { kind: "some"; value: T }
  | { kind: "none" };

function some<T>(value: T): Option<T> {
  return { kind: "some", value: value };
}

function none<T>(): Option<T> {
  return { kind: "none" };
}

function findProduct(id: number): Option<Product> {
  const product = catalog.find((p) => p.id === id);
  if (product) {
    return some(product);
  }
  return none();
}

function describe(id: number): string {
  const opt = findProduct(id);
  if (opt.kind === "some") {
    return `${opt.value.name} : ${opt.value.price} €`;
  }
  return `Produit ${id} introuvable`;
}

console.log(describe(2));
console.log(describe(42));

type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function withdraw(balance: number, amount: number): Result<number, string> {
  if (amount <= 0) {
    return { ok: false, error: "Montant invalide" };
  }
  if (amount > balance) {
    return { ok: false, error: "Solde insuffisant" };
  }
  return { ok: true, value: balance - amount };
}

console.log(withdraw(100, 30));
console.log(withdraw(100, -5));
console.log(withdraw(100, 150));

const res = withdraw(100, 30);
if (res.ok) {
  console.log(`Nouveau solde : ${res.value} €`);
} else {
  console.log(`Erreur : ${res.error}`);
}

// Bonus
type CartLine = { readonly productId: number; readonly quantity: number };

const cart: readonly CartLine[] = [
  { productId: 1, quantity: 2 },
  { productId: 3, quantity: 1 },
  { productId: 7, quantity: 1 },
];

const totalCart = cart
  .map((line) => {
    const opt = findProduct(line.productId);
    if (opt.kind === "some") {
      return opt.value.price * line.quantity;
    }
    return 0;
  })
  .reduce((acc, val) => acc + val, 0);

console.log(totalCart);

function applyPromo(total: number, code: string): Result<number, string> {
  if (code === "MOINS10") {
    const newTotal = total * 0.9;
    return { ok: true, value: Math.round(newTotal * 100) / 100 };
  }
  if (code === "MOINS20") {
    if (total > 200) {
      const newTotal = total * 0.8;
      return { ok: true, value: Math.round(newTotal * 100) / 100 };
    }
    return { ok: false, error: "Total insuffisant pour MOINS20" };
  }
  return { ok: false, error: "Code inconnu" };
}

function showPromo(resPromo: Result<number, string>): void {
  if (resPromo.ok) {
    console.log(`Total final : ${resPromo.value} €`);
  } else {
    console.log(`Erreur : ${resPromo.error}`);
  }
}

showPromo(applyPromo(totalCart, "MOINS10"));
showPromo(applyPromo(totalCart, "MOINS20"));
showPromo(applyPromo(totalCart, "PROMO"));
