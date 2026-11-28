# discord-bot-starter-code
just some basic starter code for a discord bot using interactions for discord.js. Made this mainly for me to easily copy across my projects, but thought might as well make it public in case any one else wanted to use it.

## how to use
1. Download the code and extract to folder 'discordBotStarter' inside your project directory.
2. Create your main entry file for the bot.
3. Initialise the starter helpers inside your main file
```js
const { Client } = require("discord.js"); // Normal discord.js import.

// Import helper functions from starter code.
const { loadCommands } = require("./discordBotStarter/utils");
const { handleInteraction } = require("./discordBotStarter");

const client = new Client({ ... }); // normal client instantiation.

// loadCommands to load and initialise commands & interactions from files.
loadCommands(client);
client.on(Events.InteractionCreate, handleInteraction); // Hook the interaction event to the handler.
```

4. Create your commands and interactions inside of a folder, `interactions/` in the directory.
In the file, you just need to export an object with the structure of:
```js
{
    data: {
        id: "id of button or modal, if applicable"
    },

    execute: async (interaction) => {
        // Handle the interaction here 
    }
}
```

Type definitions for help can be found in `discordBotStarter/typedefs.js` as `CommandExport`, `ModalExport`, `ButtonExport` and so on. Use jsdoc to set the object type to get proper types. This can be very useful for seeing exactly what you can do with the interaction. Below is an example for commands:
```js
const { SlashCommandBuilder } = require("@discordjs/builders");
const { MessageFlags, PermissionFlagsBits, InteractionContextType } = require("discord.js");

/**
 * @type { import("../../discordBotStarter/typedefs").CommandExport }
 */
const exp = {
    data: new SlashCommandBuilder()
        .setName("test")
        .setDescription("Test!")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .setContexts(InteractionContextType.Guild),

    execute: async (interaction) => {
        await interaction.reply({content: "Hi", flags: MessageFlags.Ephemeral});
    }
}

module.exports = exp;
```
Make sure to export this object as the main export.
