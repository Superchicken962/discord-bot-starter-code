const { SlashCommandBuilder } = require("@discordjs/builders");
const { ChatInputCommandInteraction, ModalSubmitInteraction, ButtonInteraction } = require("discord.js");

/** @namespace { typedefs } */

/**
 * @typedef { Object } CommandExport
 * @property { SlashCommandBuilder } data
 * @property { (interaction: ChatInputCommandInteraction) => {} } execute
 */

/**
 * @typedef { Object } ModalExport
 * @property { Object } data
 * @property { String } data.customId - Custom id of modal.
 * @property { (interaction: ModalSubmitInteraction) => {} } execute
 */

/**
 * @typedef { Object } ButtonExport
 * @property { Object } data
 * @property { String } data.customId - Custom id of modal.
 * @property { (interaction: ButtonInteraction) => {} } execute
 */

/**
 * @typedef { Object } AlertServerConnection
 * @property { String } game - Game type
 * @property { String } ip - IP Address
 * @property { String } port - Port
 * @property { Number } minSlots - Minimum slots on server required to trigger alert.
 */

/**
 * @typedef { Object } AlertCooldownOptions
 * @property { String } global - Global cooldown time for this alert
 * @property { String } user - User specific cooldown time for this alert.
 */

/**
 * @typedef { Object } GuildAlert
 * @property { String } name
 * @property { String[] } roles - Array of role ids to ping.
 * @property { String } channelId
 * @property { AlertServerConnection? } server - Server connection info. If not connected, is just an empty object.
 * @property { AlertCooldownOptions? } cooldowns - Cooldown information.
 */