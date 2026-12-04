import 'dotenv/config';
import oracledb from 'oracledb';

const connectString =
  '(description=(retry_count=0)' +
  '(address=(protocol=tcps)(port=1522)(host=adb.mx-queretaro-1.oraclecloud.com))' +
  '(connect_data=(service_name=g2c6ff16b31f5a0_ujun57tivb2tnpdv_high.adb.oraclecloud.com))' +
  '(security=(ssl_server_dn_match=yes)))';

let conn;
try {
  console.log('Conectando...');
  conn = await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString,
    configDir: process.env.TNS_ADMIN,
    walletLocation: process.env.TNS_ADMIN,
    walletPassword: process.env.WALLET_PASSWORD,
  });
  const r = await conn.execute('select user from dual');
  console.log('CONECTÓ como:', r.rows[0][0]);
} catch (err) {
  console.error('FALLÓ:', err.message);
} finally {
  if (conn) await conn.close();
}