<!-- if you are reading this: hi -->
# random-slack-bot
its a slack bot with stuff like:
+ 🏓
+ cat facts

and unfinished stuff like:
+ one unfinished tetr.io profile search command thing
+ cat as a service

## how to use the bot
### probably a tutorial or something
you basically just use the slash commands below on a channel or dms (i think)
### commands
there are currently 3 available commands

/jnsb-ping - 🏓

/jnsb-help - shows all the commands available or something

/jnsb-catfact - get a cat fact via someones api

2 of them disabled or/and unfinished

/jnsb-tetr.profile - ch.tetr.io but for slack (basically tetr.io profile search) (btw i did not make (ch.)tetr.io just wanted to tell you that bc of branding lmao)

/jnsb-caas - show a random cat image via someones api

## self hosting installation and setup or smth
### slack bot setup
make a bot in: https://api.slack.com/apps

i use socket mode for this so you should probably enable it

make a app-level token with the ```connections:write``` scope and save it for later use

now go to the oauth & permissions tab

add the bot token scopes below
```
chat:write
commands
app_mentions:read
channels:history
```
and then install the application to your workspace

after that you should see the bot user auth token

just save it for later use

### command(s) setup
go make the commands in the slash commands tab

its just that simple

### code setup
first you need to copy the source code and open command prompt and paste it in
```
git clone https://github.com/alexqwsa/random-slack-bot
```
go in and do this in the folder
```
npm install
```
then you also need to make a .env file with your slack bot and app token from the slack bot setup
```
SLACK_BOT_TOKEN="xoxb-*insert-your-bot-token-here*"
SLACK_APP_TOKEN="xapp-*insert-your-app-token-here*"
```
after that run it with
```
node index.js
```
i think thats all

## credits or something

osk for creating tetr.io
