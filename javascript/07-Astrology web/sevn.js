const zodiacs = [
  "Aries", "Taurus", "Gemini", "Cancer", 
  "Leo", "Virgo", "Libra", "Scorpio", 
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];
const predictions = [
  "Focus on long-term goals; patience brings steady progress.",
  "Innovative ideas flow easily today; share your vision.",
  "Trust your intuition when navigating personal decisions.",
  "High energy favors taking the initiative on a new project.",
  "Stability and practical planning yield reliable results.",
  "Meaningful conversations open up unexpected opportunities.",
  "Prioritize emotional balance and reconnect with close ones.",
  "Confidence and creativity help you stand out effortlessly.",
  "Attention to detail helps you solve a lingering problem.",
  "Collaboration and harmony lead to a productive breakthrough.",
  "Deep focus uncovers valuable insights beneath the surface.",
  "Curiosity leads you toward exciting new perspectives."
];
const dateCompliments = [
  "Your energy sets a positive tone for everyone around you.", // 1
  "You have a great eye for detail that elevates everything you touch.", // 2
  "Your creativity brings fresh solutions to everyday challenges.", // 3
  "People genuinely appreciate how thoughtful and reliable you are.", // 4
  "Your confidence inspires others to step up and do their best.", // 5
  "You have a natural ability to make complex things feel effortless.", // 6
  "Your curiosity and willingness to learn keep you ahead of the curve.", // 7
  "You bring calm and clarity whenever things get busy.", // 8
  "Your sense of humor makes even ordinary moments memorable.", // 9
  "You listen with genuine care, and it makes people feel valued.", // 10
  "Your dedication and focus turn ambitious ideas into reality.", // 11
  "You have an impressive knack for spotting opportunities others miss.", // 12
  "Your kindness leaves a lasting impression wherever you go.", // 13
  "You handle challenges with remarkable grace and resilience.", // 14
  "Your enthusiasm is contagious in the best possible way.", // 15
  "You have great instincts and know how to trust your judgment.", // 16
  "Your authenticity makes it easy for people to trust and connect with you.", // 17
  "You bring out the best qualities in the people you work with.", // 18
  "Your determination proves that consistency always pays off.", // 19
  "You have a rare balance of logic and empathy.", // 20
  "Your perspective adds real depth to every conversation.", // 21
  "You make progress look smooth because of the effort you put in behind the scenes.", // 22
  "Your generosity of spirit brightens the room.", // 23
  "You adapt quickly and turn surprises into stepping stones.", // 24
  "Your integrity shines through in the choices you make.", // 25
  "You have a gift for encouraging others right when they need it most.", // 26
  "Your optimism helps people see what is possible.", // 27
  "You bring structure and momentum to any goal you set.", // 28
  "Your warmth makes people feel welcome immediately.", // 29
  "You are stronger and more resourceful than you give yourself credit for.", // 30
  "Your unique combination of talents makes you truly irreplaceable." // 31
];
const dateRemedies = [
  "Offer water to the rising sun and set a clear intention for the day.", // 1
  "Drink water from a silver glass or wear white to promote emotional calm.", // 2
  "Donate yellow sweets or turmeric to invite wisdom and positivity.", // 3
  "Feed birds or stray animals to clear stagnant energy.", // 4
  "Wear green or spend time around plants to boost focus and communication.", // 5
  "Light a scented candle or incense in the evening for harmony.", // 6
  "Practice 10 minutes of quiet meditation to ground your thoughts.", // 7
  "Donate black sesame seeds or help someone in need for steady progress.", // 8
  "Recite a calming mantra or practice deep breathing before starting work.", // 9
  "Write down three things you are grateful for before sleeping.", // 10
  "Keep a clean, clutter-free workspace to attract clarity and momentum.", // 11
  "Offer milk or rice to the needy to strengthen peace of mind.", // 12
  "Wear something yellow or saffron to uplift your mood and confidence.", // 13
  "Take a short walk barefoot on grass to reconnect and recharge.", // 14
  "Share a meal or snack with a colleague or neighbor to build goodwill.", // 15
  "Light a ghee or oil lamp at dusk to invite warmth and positivity.", // 16
  "Avoid harsh words today and practice mindful, patient listening.", // 17
  "Donate a small amount to an educational or charitable cause.", // 18
  "Wear red or copper accents to channel courage and determination.", // 19
  "Spend a few minutes near flowing water or listen to calming rain sounds.", // 20
  "Declutter one small drawer or digital folder to release mental stress.", // 21
  "Offer fresh flowers at your home altar or workspace.", // 22
  "Call or message an elder or mentor to seek their blessings and advice.", // 23
  "Keep a piece of camphor or sandalwood nearby for a peaceful atmosphere.", // 24
  "Donate white clothes, milk, or sugar to bring smoothness to relationships.", // 25
  "Forgive a minor grudge to lighten your emotional load.", // 26
  "Read an inspiring page from a book to spark fresh perspective.", // 27
  "Serve water to guests or delivery workers with a warm smile.", // 28
  "Sit in morning sunlight for 10 minutes to boost vitality.", // 29
  "Organize your priorities for the upcoming month in a notebook.", // 30
  "Express sincere thanks to someone who helped you this month." // 31
];
const relatableLifeSentences = [
  "Sometimes you are not tired from working too hard; you are tired from overthinking everything.", // 1
  "Growth often feels like outgrowing habits, places, and conversations that used to feel comfortable.", // 2
  "Not every day needs to be a breakthrough; simply showing up counts.", // 3
  "You rarely notice how much you have healed until an old trigger no longer bothers you.", // 4
  "Most people are so focused on their own worries that they barely notice the mistakes you stress over.", // 5
  "Peace begins the moment you stop trying to control how other people perceive you.", // 6
  "Some chapters close quietly without an explanation, and that is okay.", // 7
  "Rest is not a reward you earn after burnout; it is part of the process.", // 8
  "You do not have to have your entire life figured out by tonight.", // 9
  "The hardest promises to keep are usually the quiet ones you make to yourself.", // 10
  "Half of adult life is learning to let go of things that were never meant to stay.", // 11
  "Sometimes the right decision feels scary simply because it is unfamiliar.", // 12
  "You can be grateful for where you are and still want more for yourself.", // 13
  "Real maturity is realizing that not every argument requires your participation.", // 14
  "Small daily routines shape your future far more than rare bursts of motivation.", // 15
  "People rarely remember every word you said, but they always remember how you made them feel.", // 16
  "Delay does not always mean denial; sometimes timing is protecting you.", // 17
  "Overexplaining yourself to people committed to misunderstanding you only drains your energy.", // 18
  "You are allowed to change your mind once you learn better.", // 19
  "Behind every calm person is a long list of battles they chose not to fight.", // 20
  "Happiness often hides in ordinary mornings that you only appreciate years later.", // 21
  "Comparing your behind-the-scenes to someone else's highlight reel will always steal your joy.", // 22
  "Healing is messy—some days you feel unstoppable, and other days you just need quiet.", // 23
  "The right people in your life will never make you feel like you are hard to love.", // 24
  "Starting over does not mean you failed; it means you now have experience.", // 25
  "Sometimes silence is the most honest answer you can give.", // 26
  "Your future self is silently thanking you for the boundaries you set today.", // 27
  "Life gets lighter when you stop carrying expectations nobody asked you to hold.", // 28
  "Even slow progress is still moving you away from where you used to be.", // 29
  "You cannot pour into everyone else if your own cup has been empty for months.", // 30
  "Every version of you from the past did the best they could with what they knew." // 31
];
const form = document.querySelector(`form`);

form.addEventListener((`submit`),(e) =>{
    e.preventDefault();

    const name = document.getElementById('name').value;
    const surname = document.getElementById('surname').value;
    const date = parseInt(document.getElementById('date').value);
    const month = parseInt(document.getElementById('mon').value);
    const year= parseInt(document.getElementById('year').value);

    const text =`Hi ${name} ${surname}, your zodiac is ${zodiacs[month-1]}. ${dateCompliments[date%5]}${relatableLifeSentences[date]}.${predictions[date%20]}.${dateRemedies[year%5]}`;

    document.getElementById(`result`).textContent = text;
    
})