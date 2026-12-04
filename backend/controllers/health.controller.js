// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 健康检查接口控制器
exports.lbwHealth = (req, res) => {
    res.json({
        code: 0,
        msg: '服务正常',
        data: {
            status: 'ok',
            service: '乐学喵接口服务',
            time: new Date().toISOString()
        }
    });
};
