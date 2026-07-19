require("dotenv").config({ debug: true, override: true, });

const axios = require("axios");
const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/jnsb-ping", async ({ ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/jnsb-help", async ({ command, ack, respond }) => {
await ack();
await respond({
  text: 
  `available commands: 
  /jnsb-ping - latency 
  /jnsb-help - you are here buddy
  /jnsb-catfact - get a random cat fact
  
  currently not available commands:
  /jnsb-tetr.profile - basically ch.tetr.io profile search [α] (currently disabled until i figure out how to do caching in js)
  /jnsb-caas - get a random cat image (wip)
  `
});
});

app.command("/jnsb-catfact", async ({ ack, respond }) => {
await ack();
try{
 const catFact = await axios.get("https://catfact.ninja/fact");
   await respond({ text: `cat fact:\n _${catFact.data.fact}_` });
} catch (err) {
  await respond({ text: `failed to fetch cat fact` });
}
});

/*app.command("/jnsb-tetr.profile", async ({ ack, respond }) => {
await ack();

try {
  
  if (response.cache.cached_until > response.cache.cached_at) {
  await respond({ text: 
    `cached stuff is still valid
    | you can use it until ${cached_until} | current at ${cached_at} ` });
  } else {
  const response = await axios.get(`https://ch.tetr.io/api/users/${command.text}`)
  }
  const cached_at = response.cache.cached_at;
  const cached_until = response.cache.cached_until;
  await respond({ text: 
    `username:${response.data.username} | country: ${response.data.country} | friend count: ${response.data.friend_count}
     xp: ${response.data.xp}
     is supporter?: ${response.data.supporter} | tier: ${response.data.supporter_tier}
     in bad standing?: ${response.data.badstanding}
     bio: ${response.data.bio}
     
     role: ${response.data.role}
     previous usernames: ${response.data.oldusernames} 
     
    ` 
  });
} catch (error) {
  await respond({ text: `failed to fetch tetr.io profile` });
  console.log("Error fetching tetr.io profile:", "error code:", error);
}
});*/

/* app.command("/jnsb-caas", async ({ ack, respond }) => {
await ack();
try {
  const cat = await axios.get("https://cataas.com/cat");

}
}); */

(async () => {
  await app.start();
  console.log("bot is running!");
})();