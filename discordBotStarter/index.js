const { MessageFlags } = require("discord.js");

/**
 * 
 * @param { import("discord.js").Interaction } interaction 
 */
async function handleInteraction(interaction) {
    if (!interaction.isChatInputCommand() && !interaction.isModalSubmit() && !interaction.isButton()) return;

    // Set collection name to use the collection based on the interaction type.
    let collectionName = "commands";
    if (interaction.isModalSubmit()) collectionName = "modals";
    if (interaction.isButton()) collectionName = "buttons";

    // Find the interaction from set collection, using commandName or the customId if not available.
    const findCmd = interaction.client[collectionName].get(interaction.commandName || interaction.customId);
    if (!findCmd) {
        console.warn(`Command / interaction '${interaction.commandName || interaction.customId}' not found!`);
        return;
    }

    try {
        await findCmd.execute(interaction);
    } catch (err) {
        console.error("Error executing command:", err);

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({
                content: "An error occured while executing this command.",
                flags: MessageFlags.Ephemeral
            });
        } else {
            await interaction.reply({
                content: "An error occured while executing this command.",
                flags: MessageFlags.Ephemeral
            });
        }
    }
}

exports.handleInteraction = handleInteraction;
