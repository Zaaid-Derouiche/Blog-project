"use strict";

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("users", [
      {
        nom: "Derouiche",
        prenom: "Zaid",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nom: "Willy",
        prenom: "Isma",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", {
      nom: ["Derouiche", "Willy"],
    });
  },
};
