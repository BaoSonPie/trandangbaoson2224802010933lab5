const mongoose = require('mongoose');

const dbURI = "mongodb://localhost:27017/";

const connection = mongoose.createConnection(dbURI)
    .on('open', () => {
        console.log("✅ Đã kết nối thành công với MongoDB Web!");
    })
    .on('error', (err) => {
        console.log("❌ Lỗi kết nối MongoDB: ", err);
    });

module.exports = connection;