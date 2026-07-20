const express = require('express')
const app = express();
const PORT = 3000;
const db = require('./models');
app.use(express.json());
app.use(express.urlencoded({
    extended: false
}));

app.listen(PORT, () => {
    console.log('Servernya udh start di port 3000 euy');
})

db.sequelize.sync()
    .then((result) => {
        app.listen(3000, () => {
            console.log('server na udh start euy');
        });
    })
    .catch((err) => {
        console.log(err);
    });

