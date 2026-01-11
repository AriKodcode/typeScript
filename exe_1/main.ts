let name: string;
name = 'ari';

let age: number;
age = 25;

let found: boolean;
found = true;

console.log(name, age, found);
function Sum(a: number, b: number): number {
  return a + b;
}
console.log(Sum(1, 2));

function numStr(a: string | number): string | number {
  if (typeof a === 'string') {
    return a.toUpperCase();
  } else {
    return a * 2;
  }
}

console.log(numStr(5));

const myArray: number[] = [1, 2, 3, 4];
let sum: number = 0;
for (let num of myArray) {
  sum += num;
}
console.log(sum / myArray.length);

interface users {
  readonly id: number;
  name: string;
  age?: number;
  email: string;
}

const user: users = {
  id: 212,
  name: 'ari',
  email: 'ari@gmail.com',
  age: 25,
};
console.log(user);
function user1(user: users) {
  return user;
}

console.log(user1({ id: 212, name: 'ari', email: 'aaa', age: 25 }));

user.id = 33;

function getStatus(status: 'success' | 'error' | 'loading') {
  return status;
}
console.log(getStatus('success'));
