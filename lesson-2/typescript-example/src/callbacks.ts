type TripCalculator = {
    pricePerKm: number;
    calculatePrice: (distance: number) => number;
}

const calculator: TripCalculator = {
    pricePerKm: 2,
    calculatePrice(distance) {
        return this.pricePerKm * distance
    }
}

type CalcSquare = (radius: number) => number;

const calcSquare: CalcSquare = radius => radius * Math.PI ** 2;

const startTimer = (seconds: number, onFinish: ()=> void): void=> {
    setTimeout(onFinish, seconds * 1000);
}

const showMessage = (): void => {
    console.log("Time is up!")
}

startTimer(5, showMessage);