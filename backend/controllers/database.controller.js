// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 数据库连接测试控制器：使用页面提交的用户名、密码连接 MySQL
const mysql = require('mysql2/promise');

// 建立连接：MySQL 8 的 caching_sha2_password 在明文连接下需要 RSA 公钥，
// 这里优先用普通连接，失败后自动改用 TLS 连接重试
async function lbwCreateConnection(lbwHost, lbwUser, lbwPassword, lbwUseSsl) {
    const lbwOptions = {
        host: lbwHost,
        user: lbwUser,
        password: lbwPassword,
        connectTimeout: 5000
    };
    if (lbwUseSsl) {
        lbwOptions.ssl = { rejectUnauthorized: false };
    }
    return mysql.createConnection(lbwOptions);
}

exports.lbwConnect = async (req, res) => {
    const lbwUser = String(req.body.user || '').trim();
    const lbwPassword = String(req.body.password || '');
    const lbwHost = process.env.DB_HOST || 'localhost';

    if (!lbwUser) {
        return res.json({ code: 400, msg: '请输入数据库用户名', data: null });
    }

    let lbwConn = null;
    try {
        try {
            lbwConn = await lbwCreateConnection(lbwHost, lbwUser, lbwPassword, false);
        } catch (lbwFirstErr) {
            if (!/caching_sha2_password|RSA public key/i.test(lbwFirstErr.message)) {
                throw lbwFirstErr;
            }
            lbwConn = await lbwCreateConnection(lbwHost, lbwUser, lbwPassword, true);
        }

        const [lbwRows] = await lbwConn.query('SELECT VERSION() AS version');
        res.json({
            code: 0,
            msg: '数据库连接成功',
            data: {
                host: lbwHost,
                user: lbwUser,
                version: lbwRows[0].version
            }
        });
    } catch (lbwErr) {
        console.error('数据库连接失败：', lbwErr.message);
        res.json({ code: 500, msg: '数据库连接失败：' + lbwErr.message, data: null });
    } finally {
        if (lbwConn) {
            await lbwConn.end().catch(() => {});
        }
    }
};
