// enum delivaryStatus {
//   PENDING,
//   IN_PROGRESS,
//   DELIVERED,
//   CANCELED,
// }

interface Person {
  id: number;
  name: string;
  phone: number;
}

// function Customer(person: Person) {
//   return person;
// }

// function Courier(
//   person: Person & {
//     vehicleType: 'bike' | 'car' | 'scooter';
//     isAvailable: boolean;
//   }
// ) {
//   return person;
// }

// const a = Courier({
//   id: 212,
//   name: 'a',
//   phone: 222,
//   vehicleType: 'bike',
//   isAvailable: true,
// });

class Customer implements Person {
  id: number;
}
