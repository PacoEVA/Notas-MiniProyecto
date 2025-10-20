import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '12S)DA)K((FKA_SFM>..12',
  database: 'notas_app',
  port: 3306
});

export default pool;