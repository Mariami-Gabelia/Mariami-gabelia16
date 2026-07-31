// --- 1. რიცხვების ჯამი და საშუალო არითმეტიკული ---
const numbers = [10, 20, 30, 40, 50];
const sum = numbers[0] + numbers[1] + numbers[2] + numbers[3] + numbers[4];
const average = sum / numbers.length;

console.log("ჯამი კონკატენაციით (+): " + sum);
console.log('ჯამი Template Literals-ით: ${sum}');
console.log("საშუალო არითმეტიკული კონკატენაციით (+): " + average);
console.log(საშუალო არითმეტიკული Template Literals-ით: ${average});

// --- 2. ფილმის ობიექტი და ტექსტის გამოტანა ორივე სინტაქსით ---
const movie = {
    movieName: "Interstellar",
    genre: "Sci-Fi",
    streamingPlatforms: ["Netflix", "Amazon Prime", "Apple TV"]
};

// კონკატენაციით (+)
console.log(movie.movieName + ", which is a " + movie.genre + " movie, is available on " + movie.streamingPlatforms[0] + ".");

// Template Literals-ით ბექტიკებში (``) და ${}
console.log(${movie.movieName}, which is a ${movie.genre} movie, is available on ${movie.streamingPlatforms[0]}.);

// --- 3. წიგნების ობიექტების მასივი ---
const books = [
    {
        title: "ვეფხისტყაოსანი",
        author: "შოთა რუსთაველი",
        yearPublished: 1200
    },
    {
        title: "კაცია ადამიანი?!",
        author: "ილია ჭავჭავაძე",
        yearPublished: 1863
    },
    {
        title: "მოგზაურობა ფსიქოდელიაოში",
        author: "ოთო ჯანელიძე",
        yearPublished: 1954
    }
];

console.log(books);