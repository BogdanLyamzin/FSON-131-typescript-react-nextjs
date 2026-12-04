const getLast = <T>(items: T[]): T => {
    return items[items.length - 1];
}

const temperature = getLast([15, 18, 22]);
console.log(temperature.toUpperCase());
const city = getLast(["Berlin", "Leipzing"]);
console.log(city.toFixed(2));

type SelectOption<T> = {
    label: string;
    value: T
}

const categories: SelectOption<number>[] = [{
    label: "Laptops",
    value: 1
}, {
    label: "Monitors",
    value: 6
}];

categories[1].value.toUpperCase();

const getSetting = <T>(key: string, defaultValue: T): T=> {
    const savedValue = localStorage.getItem(key);
    if(savedValue === null) {
        return defaultValue;
    }
    return JSON.parse(savedValue);
}

const cities = getSetting<string[]>("favoriteCities", []);
cities.push("Berlin");
