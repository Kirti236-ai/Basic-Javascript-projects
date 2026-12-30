const quotes = [
  "Be yourself; everyone else is already taken. — Oscar Wilde",
  "In three words I can sum up everything I've learned about life: it goes on. — Robert Frost",
  "Life is what happens to you while you're busy making other plans. — John Lennon",
  "There is nothing permanent except change. — Heraclitus",
  "Life is like riding a bicycle. To keep your balance, you must keep moving. — Albert Einstein",
  "Not all those who wander are lost. — J.R.R. Tolkien",
  "No one can make you feel inferior without your consent. — Eleanor Roosevelt",
  "You miss 100% of the shots you don't take. — Wayne Gretzky",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Whether you think you can or you think you can't, you're right. — Henry Ford",
  "It does not matter how slowly you go as long as you do not stop. — Confucius",
  "Everything you've ever wanted is on the other side of fear. — George Addair",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "The best time to plant a tree was 20 years ago. The second best time is now. — Chinese Proverb",
  "I have not failed. I've just found 10,000 ways that won't work. — Thomas A. Edison",
  "The journey of a thousand miles begins with a single step. — Lao Tzu",
  "What lies behind us and what lies before us are tiny matters compared to what lies within us. — Ralph Waldo Emerson",
  "Happiness is not something ready made. It comes from your own actions. — Dalai Lama",
  "Act as if what you do makes a difference. It does. — William James"
];

const button = document.querySelector("button");
const quote = document.querySelector("h1");

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() *20);
  const Quote = quotes[randomIndex];
  quote.textContent = Quote;
});