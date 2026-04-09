// ================= ЗАВДАННЯ 1 =================
const user = {
  name: "John",
  age: 25,
  hobby: "reading",
  premium: true
};

// додає поле mood
user.mood = "happy";

// змінює hobby
user.hobby = "skydiving";

// змінює premium
user.premium = false;

// вивід через Object.keys() і for...of
for (const key of Object.keys(user)) {
  console.log(`${key}: ${user[key]}`);
}


// ================= ЗАВДАННЯ 2 =================
function countProps(obj) {
  return Object.keys(obj).length;
}

console.log("Кількість властивостей:", countProps(user));


// ================= ЗАВДАННЯ 3 =================
function findBestEmployee(employees) {
  let bestEmployee = "";
  let maxTasks = 0;

  for (const name in employees) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name];
      bestEmployee = name;
    }
  }

  return bestEmployee;
}

const employees = {
  John: 20,
  Anna: 35,
  Mike: 15
};

console.log("Найкращий працівник:", findBestEmployee(employees));


// ================= ЗАВДАННЯ 4 =================
function countTotalSalary(employees) {
  let total = 0;

  for (const salary of Object.values(employees)) {
    total += salary;
  }

  return total;
}

const salaries = {
  John: 1000,
  Anna: 1500,
  Mike: 1200
};

console.log("Загальна зарплата:", countTotalSalary(salaries));


// ================= ЗАВДАННЯ 5 =================
function getAllPropValues(arr, prop) {
  const result = [];

  for (const obj of arr) {
    if (obj.hasOwnProperty(prop)) {
      result.push(obj[prop]);
    }
  }

  return result;
}

const productsArr = [
  { name: "apple", price: 50 },
  { name: "banana", price: 30 },
  { name: "orange", price: 40 }
];

console.log("Значення властивості name:", getAllPropValues(productsArr, "name"));


// ================= ЗАВДАННЯ 6 =================
function calculateTotalPrice(allProducts, productName) {
  let total = 0;

  for (const product of allProducts) {
    if (product.name === productName) {
      total += product.price * product.quantity;
    }
  }

  return total;
}

const allProducts = [
  { name: "apple", price: 50, quantity: 2 },
  { name: "banana", price: 30, quantity: 3 },
  { name: "orange", price: 40, quantity: 1 }
];

console.log("Загальна вартість яблук:", calculateTotalPrice(allProducts, "apple"));