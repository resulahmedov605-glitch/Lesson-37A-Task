const users = [{ name: 'A', age: 20, role: 'user', hobbies: ['reading', 'swimming'], id: 1 }, { name: 'A', age: 20, role: 'user', hobbies: ['reading', 'swimming'], id: 1 }, { name: 'A', age: 25, role: 'admin', hobbies: ['gaming'], id: 2 }, { name: 'C', age: 16, role: 'user', hobbies: ['drawing', 'cycling'], id: 3 }, { name: 'D', age: 30, role: 'admin', hobbies: ['hiking', 'traveling'], id: 4 }]
 
const names = users.map(({ name }) => name)
 
const unique = users.filter((user, index, arr) => arr.findIndex(x => x.id === user.id) === index)
 
// console.log(unique)
 
// console.log(users)
 
const adults = users.filter(user => user.age >= 18)
 
// console.log(adults)
 
const people = users.reduce((acc, p) => {
    (acc[p.role] ||= []).push(p);
    return acc
}, {})
 
// console.log(people)
 
const numbers = [1, 2, 3, 3, 4, 5, 6, 7, 8, 9, 9, 10]
 
// console.log([...new Set(numbers)])
 
// console.log(numbers.some(num => num > 5))
 
// console.log(numbers.every(num => num > 0))
 
 
// console.log(users.find(user => user.name === 'A'))
// console.log(users.filter(user => user.name === 'A'))
 
 
const multiArr = [1, [2, [3]]]
 
// console.log(multiArr.flat(1))
 
const hobbies = users.flatMap(u => u.hobbies)
 
// console.log(hobbies)
// console.log(numbers)
 
// numbers.sort((a, b) => b - a)
 
const sorted = [...numbers].sort((a, b) => b - a)
 
// console.log(numbers)
// console.log(sorted)
 
// console.log(numbers[numbers.length - 1])
 
// console.log(numbers.at(-1))
 
const user1 = { name: 'A', age: 20, role: 'user', hobbies: ['reading', 'swimming'] }
const user2 = { name: 'A', age: 25, role: 'admin', hobbies: [] }
 
// console.log(Object.entries(user).map(([k, v]) => [k, v]))
 
// console.log(Object.fromEntries([['a', 1], ['b', 2]]))
 
// console.log(Object.values(user))
 
// const merged1 = { ...user1, ...user2 }
// const merged2 = { ...user2, ...user1 }
 
// console.log({ ...user1, hobbies: [...user1.hobbies, 'gaming'] })
 
 





const transactions = [
  { id: 1, user: "Ali", type: "deposit", amount: 200 },
  { id: 2, user: "Ali", type: "withdraw", amount: 50 },
  { id: 4, user: "Ali", type: "deposit", amount: 100 },
  { id: 3, user: "Leyla", type: "deposit", amount: 500 },
  { id: 5, user: "Leyla", type: "withdraw", amount: 200 },
  { id: 6, user: "Murad", type: "deposit", amount: 300 }
];


const uniqueUsers = [...new Set(transactions.map(t => t.user))]

const result = uniqueUsers.map(user => {
  const userTransactions = transactions.filter(t => t.user === user)

  const deposits = userTransactions.filter(t => t.type === 'deposit').reduce((sum, t) => sum + t.amount, 0)

  const withdraws = userTransactions.filter(t => t.type === 'withdraw').reduce((sum, t) => sum + t.amount, 0)

  return {
    user,
    balance: deposits - withdraws,
    transactionsCount: userTransactions.length
  }
})

console.log(result)



// [{ user: "Ali", balance: 250, transactionsCount: 3 },
//   { user: "Leyla", balance: 300, transactionsCount: 2 },
//   { user: "Murad", balance: 300, transactionsCount: 1 }]
