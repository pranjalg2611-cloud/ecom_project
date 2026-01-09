var mysql = require('mysql');
var util = require("util");
var conn = mysql.createConnection({
    host:'b6ytaq38ivwtntmutluc-mysql.services.clever-cloud.com',
    user:'uogxgxcmcv7i1b48',
    password:"ayqnVPdXYxy4OvVff6rV",
    database:"b6ytaq38ivwtntmutluc"
});

var exe = util.promisify(conn.query).bind(conn);

module.exports = exe;
