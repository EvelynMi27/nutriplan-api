// Prueba rápida de conexión a la Autonomous Database (VPN + wallet).
// Uso: npm run test:db   (lee las variables de .env)
import oracledb from 'oracledb';

let conn;
try {
  console.log(`Conectando a ${process.env.DB_CONNECT_STRING}...`);
  conn = await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING, // alias del tnsnames.ora de la wallet
    configDir: process.env.TNS_ADMIN,
    walletLocation: process.env.TNS_ADMIN,
    walletPassword: process.env.WALLET_PASSWORD,
  });
  const r = await conn.execute('select user from dual');
  console.log('CONECTÓ como:', r.rows[0][0]);
} catch (err) {
  console.error('FALLÓ:', err.message);
  process.exitCode = 1;
} finally {
  if (conn) await conn.close();
}
