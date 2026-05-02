require('dotenv').config();
const axios = require('axios');
const fs = require('fs');

async function register() {
  try {
    const response = await axios.post('http://20.207.122.201/evaluation-service/register', {
      email: "ma5309@srmist.edu.in",
      name: "mohammed anaskhan",
      rollNo: "ra2311026050008",
      mobileNo: "9952230116",
      githubUsername: "studentra2311026050008",
      accessCode: "QkbpxH"
    });

    console.log("Registration Successful:");
    console.log(response.data);

    // Save credentials locally for auth
    if (response.data && response.data.clientID) {
      fs.writeFileSync('.env', `CLIENT_ID=${response.data.clientID}\nCLIENT_SECRET=${response.data.clientSecret}\n`);
      console.log("Saved clientID and clientSecret to .env file.");
    }
  } catch (error) {
    console.error("Registration Failed:", error.response ? error.response.data : error.message);
  }
}

register();
