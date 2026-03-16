import cowsay from "cowsay";

console.log(
  cowsay.say({
    text: `Hi! I'm ${process.env.NAME} and my campus is ${process.env.CAMPUS}`})
);

// node --env-file=.env index.js