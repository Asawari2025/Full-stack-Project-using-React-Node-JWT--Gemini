require('dotenv').config();
//so we can access variables created in .env file
const app = require('./src/app');
const connectToDB = require('./src/config/database')

connectToDB();

app.listen(3000, () => {
    console.log('server is running on port 3000');
})