// import { formartPrice } from "./functions";

// // console.log(formartPrice(125.43235));

// const price = "125.4342111";

// console.log(formartPrice(price));

// const user = {
//   id: 1,
//   firstName: "Anna",
//   lastName: "Smith",
//   email: "anna@gmail.com",
//   isAdmin: false
// };

// user.fullname = "";
// user.id = "";

// let roomName: string = "Living room";
// let temparature: number = 22.5;
// let isHeatingOn: boolean = true;

// // Type Inrefence
// let volume = 50;
// // console.log(volume.slice(1))
// let language = "English";
// // console.log(language.toFixed(2));

// let zoomLevel:number = 50;
// const maxZoomLevel = 10;

// let interfaceLanguage: string;
// interfaceLanguage = 45;

// const hotel = {
//   name: "Central Hotel",
//   stars: 4,
//   hasPacking: false,
// };

// const hotel2 = {
//   name: "Central Hotel",
//   stars: 4,
//   hasPacking: false,
// };

// console.log(hotel.stars);
// // console.log(hotel.reviews);
// hotel.stars = "5";

type CinemaTicket = {
  movieTitle: string;
  row: number;
  seat: number;
  isPaid: boolean;
};

const firstTicket: CinemaTicket = {
  movieTitle: "Dune: Part three",
  row: 5,
  seat: 12,
  isPaid: true,
};

// delete firstTicket.isPaid;

const secondTicket: CinemaTicket = {
  movieTitle: "Interstellar",
  row: 5,
  seat: 13,
  isPaid: false,
};

type Location = {
  city: string;
  country: string;
};

type Measurements = {
  temperature: number;
  humidity: number;
};

type WeatherStation = {
  name: string;
  location: Location;
  measurements: Measurements;
};

const station: WeatherStation = {
  name: "Station 01",
  location: {
    city: "Leipzig",
    country: "Germany",
  },
  measurements: {
    temperature: 12,
    humidity: 75,
  },
};

type HotelBooking = {
  guestName: string;
  nights: number;
  breakfastIncluded: boolean;
  specialRequest?: string;
};

const firstBooking: HotelBooking = {
  guestName: "Anna Smith",
  nights: 5,
  breakfastIncluded: true,
  specialRequest: "Room with a balcony",
};

const seconfBooking: HotelBooking = {
  guestName: "John Brown",
  nights: 6,
  breakfastIncluded: false,
};

type BackAccount = {
  readonly accountNumber: string;
  ownerName: string;
  balance: number;
};

const account: BackAccount = {
  accountNumber: "DE123456789",
  ownerName: "John Brown",
  balance: 1000,
};

// account.accountNumber = "fdgs"

interface Movie {
  title: string;
  duration: number;
}

const movie: Movie = {
  title: "Dune: Part two",
  duration: 120,
};

const temperatues: number[] = [12, 15, 18, 16, 13];
// const temperatues: Array<number> = [12, 15, 18, 16, 13];
// temperatues.push("43");

const favoriteSongs: string[] = [];
favoriteSongs.push("Hotel California");
// favoriteSongs.push(133)

type Traning = {
  title: string;
  duration: number;
  isAvailable: boolean;
};

const trainings: Traning[] = [
  {
    title: "Yoga",
    duration: 60,
    isAvailable: true,
  },
];

const boxingTraining: Traning = {
  title: "Boxing",
  duration: 45,
  isAvailable: false,
};

// trainings.push({
//   title: "Pilates",
//   duration: 50
// });

// trainings.forEach(training => {
//   console.log(training.price)
// })

type Flight = {
  duration: number;
  // Union Type
  gate: number | string;
};

const flight: Flight = {
  duration: 120,
  gate: 5,
};

flight.gate = "12F";
flight.gate = Math.random() > 0.5 ? 15 : "A25";
if (typeof flight.gate === "string") {
  console.log(flight.gate.toUpperCase());
}

// Literal Types
let cameraMode: "photo" | "video" | "panorama" = "photo";
cameraMode = "video";
cameraMode = "panorama";
// cameraMode = "music";

type ElevatorState = "up" | "down" | "idle";

type Elevator = {
  id: number;
  currentFloor: number;
  state: ElevatorState;
};

const elevators: Elevator[] = [
  {
    id: 1,
    currentFloor: 3,
    state: "up",
  },
  {
    id: 2,
    currentFloor: 4,
    state: "down",
  },
  {
    id: 3,
    currentFloor: 6,
    state: "idle",
  },
];

type Book = {
  id: number;
  title: string;
  author: string;
};

const books: Book[] = [
  {
    id: 1,
    title: "Dune",
    author: "Frank Herbert",
  },
  {
    id: 2,
    title: "The Hobbit",
    author: "J. R. R. Tolien",
  },
];

const searchId = 3;

const foundBook = books.find((book) => book.id === searchId);
if (foundBook) {
  console.log(foundBook.title);
}
console.log(foundBook?.title);

const calculateTravelTimer = (distance: number, speed: number): number => {
  return distance / speed;
};

calculateTravelTimer("45", 1);

const canWatchMovie = (age: number, minimumAge: number): boolean => {
  if (age >= minimumAge) {
    return "Allowed";
  }
  return "Denied";
};

console.log(calculateTravelTimer(20, 18));

const showFlightNotification = (flightNumber: number, gate: string): void => {
  console.log(`Flight: ${flightNumber} - ${gate}`);
};

type WercherRport = {
  city: string;
  temperature: number;
  humidity: number;
};

const showWeatherReport = ({
  city,
  temperature,
  humidity,
}: WercherRport) => {
  console.log(
    `${city}: ${temperature}°C, humidity ${humidity}%`
  );

};

showWeatherReport({
  city: "Leipzig",
  temperature: 15,
  humidity: 75,
});

const formartAddress = (street: string, house: number, apartment?: number): string => {
  if (apartment !== undefined) {
    return `${street} ${house}, apartment ${apartment}`;
  }

  return `${street} ${house}`;

}

formartAddress("Park street", 5, 15);
formartAddress("Park street", 5);

const setAlarm = (hour = 7, minutes = 30)=> {
console.log(`Alarm set for ${hour}:${minutes}`);
}