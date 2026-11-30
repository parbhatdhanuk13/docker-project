const { User } = require("../models");

const userData = [
  { name: "parbhat", email: "parbhat@gmail.com", age: 30 },
  { name: "jhon", email: "jhon@gmail.com", age: 20 },
  { name: "bob", email: "bob@gmail.com", age: 40 },
  { name: "hari", email: "hari@gmail.com", age: 25 },
  { name: "ram", email: "ram@gmail.com", age: 28 },
];

const seedUsers = async () => {
  try {
    const users = await User.findAll();
    if (users.length > 0) {
      console.log("Users already exist, skipping seed.");
      return;
    } 
    await User.bulkCreate(userData);
    console.log("Users seeded successfully.");
    
  } catch (error) {
    console.log(error?.message);
  }
};

module.exports = { seedUsers };
