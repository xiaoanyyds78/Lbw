# 数据库记录（按执行顺序追加，禁止覆盖已有内容）

> 要求：仅凭本文件即可在新机器上完整重建数据库。所有表名、字段命名以 `lbw_` 开头。

## 当前状态

- 数据库：MySQL，库名由 `backend/.env` 的 `DB_NAME` 指定
- 已建表：暂无（后续每次建表、改表、插入测试数据后，在此按顺序追加 SQL）

## 2026-12-04 · 初始化数据库与业务表（15 张）及测试数据

```sql
CREATE DATABASE IF NOT EXISTS lexuemiao DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lexuemiao;

-- 1. 用户表
CREATE TABLE IF NOT EXISTS lbw_user_profile (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_name VARCHAR(50) NOT NULL,
  lbw_phone VARCHAR(20) NOT NULL,
  lbw_avatar VARCHAR(10) NOT NULL DEFAULT '👤',
  lbw_points INT NOT NULL DEFAULT 0,
  lbw_sign_days INT NOT NULL DEFAULT 0,
  lbw_course_count INT NOT NULL DEFAULT 0,
  lbw_appointment_count INT NOT NULL DEFAULT 0,
  lbw_weekly_task INT NOT NULL DEFAULT 0,
  lbw_test_count INT NOT NULL DEFAULT 0,
  lbw_today_done INT NOT NULL DEFAULT 0,
  lbw_accuracy DECIMAL(5,2) NOT NULL DEFAULT 0,
  lbw_wrong_count INT NOT NULL DEFAULT 0,
  lbw_ai_today_done INT NOT NULL DEFAULT 0,
  lbw_ai_accuracy DECIMAL(5,2) NOT NULL DEFAULT 0,
  lbw_ai_wrong INT NOT NULL DEFAULT 0,
  lbw_cart_count INT NOT NULL DEFAULT 0,
  lbw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_user_profile (lbw_id, lbw_name, lbw_phone, lbw_points, lbw_sign_days, lbw_course_count, lbw_appointment_count, lbw_weekly_task, lbw_test_count, lbw_today_done, lbw_accuracy, lbw_wrong_count, lbw_ai_today_done, lbw_ai_accuracy, lbw_ai_wrong, lbw_cart_count) VALUES
(1, '柳博文', '15700001647', 2, 23, 9, 0, 3, 0, 0, 0.00, 0, 128, 87.00, 23, 0),
(2, '张三', '13800008888', 120, 15, 5, 2, 1, 3, 42, 76.50, 18, 60, 80.00, 9, 2),
(3, '李四', '15900006666', 86, 9, 3, 0, 4, 1, 25, 68.00, 12, 40, 72.00, 7, 1),
(4, '王五', '18600003333', 200, 31, 7, 1, 2, 5, 66, 81.00, 20, 88, 85.00, 11, 3),
(5, '赵敏', '13700001111', 45, 6, 2, 0, 1, 0, 12, 62.50, 8, 30, 70.00, 15, 0),
(6, '钱多多', '13500002222', 310, 48, 10, 3, 6, 8, 90, 88.00, 26, 150, 90.00, 18, 5),
(7, '孙悦', '13600005555', 18, 3, 1, 0, 2, 0, 5, 55.00, 4, 18, 66.00, 6, 0),
(8, '周杰', '18800009999', 158, 20, 6, 1, 3, 2, 48, 74.00, 16, 70, 78.00, 13, 4);

-- 2. 课程表（home 首页推荐 / free 免费课 / system 系统课 / mine 我的课程）
CREATE TABLE IF NOT EXISTS lbw_courses (
  lbw_id INT NOT NULL,
  lbw_category VARCHAR(20) NOT NULL,
  lbw_subject VARCHAR(20) NOT NULL,
  lbw_title VARCHAR(200) NOT NULL,
  lbw_desc VARCHAR(255) DEFAULT NULL,
  lbw_teacher VARCHAR(50) DEFAULT NULL,
  lbw_cover_text VARCHAR(100) DEFAULT NULL,
  lbw_cover_class VARCHAR(50) DEFAULT NULL,
  lbw_cover_sub VARCHAR(150) DEFAULT NULL,
  lbw_meta VARCHAR(100) DEFAULT NULL,
  lbw_progress INT NOT NULL DEFAULT 0,
  lbw_chapter_done INT NOT NULL DEFAULT 0,
  lbw_chapter_total INT NOT NULL DEFAULT 0,
  lbw_badge VARCHAR(20) DEFAULT NULL,
  lbw_kind VARCHAR(20) DEFAULT NULL,
  lbw_valid_until VARCHAR(30) DEFAULT NULL,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_courses (lbw_id, lbw_category, lbw_subject, lbw_title, lbw_desc, lbw_teacher, lbw_cover_text, lbw_cover_class, lbw_cover_sub, lbw_meta, lbw_progress, lbw_chapter_done, lbw_chapter_total, lbw_badge, lbw_kind, lbw_valid_until, lbw_sort) VALUES
(301, 'home', '管综+英语', '管综+英语 |【压箱底】系列课怎么带你高效逆袭', '写作9大篇18题，方法巧！内容精！提分快！', '吕老师', '管英「压箱底」系列\n写作9大篇18题', 'lbw_cover-home', '技巧·密押', '2809人报名', 0, 0, 0, '已报名', NULL, NULL, 1),
(201, 'free', '数学', '【免费】管综数学零基础入门班', '从零开始打牢数学基础', '陈老师', '数学\n基础30讲', 'lbw_cover-1', '免费', '8.6万人学过', 35, 35, 100, NULL, NULL, NULL, 1),
(202, 'free', '写作', '【免费】写作论证有效性分析精讲', '快速掌握论证有效性分析套路', '王老师', '写作\n高分攻略', 'lbw_cover-2', '免费', '5.2万人学过', 60, 18, 30, NULL, NULL, NULL, 2),
(203, 'free', '英语', '【免费】英语二核心词汇每日打卡', '每天10分钟，搞定核心词汇', '刘老师', '英语\n核心词汇', 'lbw_cover-3', '免费', '15.3万人学过', 100, 120, 120, NULL, NULL, NULL, 3),
(204, 'free', '逻辑', '【免费】近5年管综真题逐题精讲', '真题逐题拆解，吃透命题思路', '赵老师', '真题\n解析', 'lbw_cover-4', '免费', '6.7万人学过', 20, 8, 40, NULL, NULL, NULL, 4),
(205, 'free', '逻辑', '【免费】管综逻辑入门20讲', '名师带你从零开始，轻松搞定形式逻辑', '吕老师', '逻辑\n入门', 'lbw_cover-5', '免费', '12.8万人学过', 100, 20, 20, NULL, NULL, NULL, 5),
(206, 'free', '数学', '【免费】管综数学真题精讲', '吃透近十年数学真题高频考点', '张老师', '数学\n真题', 'lbw_cover-6', '免费', '3.4万人学过', 15, 12, 80, NULL, NULL, NULL, 6),
(101, 'system', '管综', '28经综VIP协议班', '名师直播伴学，基础到冲刺全程规划', '吕老师', '28经综\nVIP协议班', 'lbw_cover-sys', '名师直播伴学', '8门课 · 100节', 45, 45, 100, '上课中', NULL, '2027/12/30', 1),
(102, 'system', '逻辑', '管综逻辑系统班', '形式逻辑到论证逻辑全覆盖', '赵老师', '逻辑\n系统班', 'lbw_cover-1', '系统课', '60节', 50, 30, 60, '上课中', NULL, '2027/12/30', 2),
(103, 'system', '数学', '管综数学系统班', '算术、代数、几何、数据分析全模块', '陈老师', '数学\n系统班', 'lbw_cover-2', '系统课', '64节', 19, 12, 64, '上课中', NULL, '2027/12/30', 3),
(104, 'system', '写作', '写作系统班', '论证有效性分析与论说文双线提升', '王老师', '写作\n系统班', 'lbw_cover-3', '系统课', '40节', 13, 5, 40, '上课中', NULL, '2027/12/30', 4),
(105, 'system', '英语', '英语二系统班', '词汇、阅读、翻译、写作一站式', '刘老师', '英语二\n系统班', 'lbw_cover-4', '系统课', '70节', 31, 22, 70, '上课中', NULL, '2027/12/30', 5),
(106, 'system', '管综', '冲刺押题密训班', '考前密押，直击高频考点', '张老师', '冲刺\n押题班', 'lbw_cover-5', '冲刺课', '30节', 0, 0, 30, NULL, NULL, '2026/12/20', 6),
(107, 'system', '管综', '历年真题精讲班', '近十年真题逐套精讲', '赵老师', '历年\n真题班', 'lbw_cover-6', '真题课', '36节', 50, 18, 36, '上课中', NULL, '2026/12/31', 7),
(108, 'system', '管综', '择校指导一对一班', '一对一择校定位与备考规划', '吕老师', '择校\n指导班', 'lbw_cover-sys', '一对一', '8节', 12, 1, 8, '上课中', NULL, '2026/12/31', 8),
(401, 'mine', '管综', '【早鸟班2期】28经综VIP协议弟子班 001', '名师直播伴学，不过院校线，重读', '吕老师', '28 经综\nVIP协议弟子班', 'lbw_cover-mine', '名师直播伴学，不过院校线，重读', '8门课 | 有效期至2027/12/30', 2, 2, 100, '上课中', 'class', '2027/12/30', 1),
(402, 'mine', '管综', '27管综全程VIP班 002', '全程规划，班主任督学', '赵老师', '27管综\n全程VIP班', 'lbw_cover-1', '全程督学', '12门课 | 有效期至2026/12/31', 36, 36, 100, '上课中', 'class', '2026/12/31', 2),
(403, 'mine', '英语', '26英语二协议班 003', '不过线免费重读', '刘老师', '26英语二\n协议班', 'lbw_cover-2', '协议保障', '6门课 | 有效期至2026/12/31', 68, 68, 100, '上课中', 'class', '2026/12/31', 3),
(404, 'mine', '写作', '26写作批改班 004', '逐篇精批，快速提分', '王老师', '26写作\n批改班', 'lbw_cover-3', '逐篇精批', '4门课 | 有效期至2026/12/31', 100, 30, 30, '已结课', 'class', '2026/12/31', 4),
(405, 'mine', '数学', '管综数学基础精讲', '基础薄弱同学的提分首选', '陈老师', '数学\n基础精讲', 'lbw_cover-4', '基础课', '32讲 | 已学16讲', 52, 16, 32, NULL, 'normal', '2026/12/31', 5),
(406, 'mine', '逻辑', '逻辑推理专项训练', '专项突破形式逻辑与论证逻辑', '赵老师', '逻辑\n专项训练', 'lbw_cover-5', '专项课', '20讲 | 已学4讲', 21, 4, 20, NULL, 'normal', '2026/12/31', 6),
(407, 'mine', '英语', '英语二词汇速记', '词根词缀高效记忆', '刘老师', '英语二\n词汇速记', 'lbw_cover-6', '词汇课', '30讲 | 已学26讲', 87, 26, 30, NULL, 'normal', '2026/12/31', 7),
(408, 'mine', '写作', '论证有效性分析写作课', '模板加实战，写作不再愁', '王老师', '论证有效性\n分析写作', 'lbw_cover-mine', '写作课', '12讲 | 已学1讲', 9, 1, 12, NULL, 'normal', '2026/12/31', 8);

-- 3. 课程章节表
CREATE TABLE IF NOT EXISTS lbw_course_chapters (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_course_id INT NOT NULL,
  lbw_stage VARCHAR(20) NOT NULL,
  lbw_name VARCHAR(100) NOT NULL,
  lbw_duration INT NOT NULL DEFAULT 0,
  lbw_status VARCHAR(20) NOT NULL DEFAULT 'locked',
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id),
  KEY lbw_idx_course (lbw_course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_course_chapters (lbw_id, lbw_course_id, lbw_stage, lbw_name, lbw_duration, lbw_status, lbw_sort) VALUES
(1, 101, '基础阶段', '1.1 直言命题及其推理', 45, 'done', 1),
(2, 101, '基础阶段', '1.2 三段论推理', 52, 'done', 2),
(3, 101, '基础阶段', '1.3 联言命题与选言命题', 48, 'current', 3),
(4, 101, '基础阶段', '1.4 假言命题及其推理', 55, 'locked', 4),
(5, 101, '基础阶段', '1.5 模态命题', 38, 'locked', 5),
(6, 101, '强化阶段', '2.1 绝对值方程与不等式', 60, 'locked', 6),
(7, 101, '强化阶段', '2.2 排列组合与概率初步', 58, 'locked', 7),
(8, 101, '强化阶段', '2.3 论证逻辑削弱加强', 62, 'locked', 8),
(9, 101, '冲刺阶段', '3.1 论证有效性分析模板', 50, 'locked', 9),
(10, 101, '冲刺阶段', '3.2 论说文审题立意', 46, 'locked', 10),
(11, 101, '冲刺阶段', '3.3 全真模拟讲评', 40, 'locked', 11),
(12, 101, '冲刺阶段', '3.4 考前心理调适', 25, 'locked', 12);

-- 4. 刷题模块表
CREATE TABLE IF NOT EXISTS lbw_practice_modules (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_subject VARCHAR(20) NOT NULL,
  lbw_mode VARCHAR(20) NOT NULL DEFAULT 'stage',
  lbw_title VARCHAR(100) NOT NULL,
  lbw_done INT NOT NULL DEFAULT 0,
  lbw_total INT NOT NULL DEFAULT 0,
  lbw_icon VARCHAR(10) NOT NULL DEFAULT '—',
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_practice_modules (lbw_id, lbw_subject, lbw_mode, lbw_title, lbw_done, lbw_total, lbw_icon, lbw_sort) VALUES
(1, '逻辑', 'stage', '刷易错题', 0, 225, '—', 1),
(2, '逻辑', 'stage', '刷难题', 0, 423, '—', 2),
(3, '逻辑', 'stage', '刷基础', 0, 124, '—', 3),
(4, '数学', 'stage', '刷易错题', 12, 198, '—', 4),
(5, '数学', 'stage', '刷难题', 5, 260, '—', 5),
(6, '数学', 'stage', '刷基础', 30, 150, '—', 6),
(7, '写作', 'stage', '刷易错题', 0, 96, '—', 7),
(8, '写作', 'stage', '刷基础', 8, 60, '—', 8),
(9, '英语', 'stage', '刷易错题', 16, 180, '—', 9),
(10, '英语', 'stage', '刷基础', 40, 240, '—', 10),
(11, '逻辑', 'special', '专项突破 · 假言命题', 0, 40, '🎯', 11),
(12, '数学', 'special', '专项突破 · 排列组合', 8, 50, '🎯', 12),
(13, '写作', 'special', '专项突破 · 论证分析', 0, 30, '🎯', 13);

-- 5. AI 推荐题目表
CREATE TABLE IF NOT EXISTS lbw_questions (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_subject VARCHAR(30) NOT NULL,
  lbw_difficulty VARCHAR(20) NOT NULL,
  lbw_content VARCHAR(255) NOT NULL,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_questions (lbw_id, lbw_subject, lbw_difficulty, lbw_content, lbw_sort) VALUES
(1, '逻辑 · 分析推理', 'hard', '某单位有5个部门，已知：①甲部门不排在第一；②乙部门紧挨着丙部门……', 1),
(2, '数学 · 排列组合', 'mid', '从6名志愿者中选出4人分别从事翻译、导游、导购、保洁四项不同工作……', 2),
(3, '写作 · 论证有效性分析', 'easy', '分析下列论证中存在的缺陷和漏洞，选择若干要点，写一篇600字左右的文章……', 3),
(4, '逻辑 · 假言命题', 'mid', '如果甲参加比赛，那么乙也参加；已知乙没有参加，可以推出……', 4),
(5, '数学 · 绝对值方程', 'hard', '若关于x的方程|x-2|+|x-5|=a有无数个解，则a的值为……', 5),
(6, '英语 · 阅读理解', 'mid', 'According to the passage, the main reason for the change is that……', 6),
(7, '数学 · 概率初步', 'easy', '从装有3个红球和2个白球的袋中任取2个球，恰好一红一白的概率为……', 7),
(8, '逻辑 · 三段论', 'easy', '所有优秀的运动员都坚持训练，有些坚持训练的人取得了好成绩，因此……', 8),
(9, '写作 · 论说文', 'hard', '以「坚持与变通」为题，写一篇700字左右的论说文……', 9);

-- 6. 模考表
CREATE TABLE IF NOT EXISTS lbw_exams (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_title VARCHAR(120) NOT NULL,
  lbw_sign_count INT NOT NULL DEFAULT 0,
  lbw_exam_time VARCHAR(120) NOT NULL,
  lbw_duration INT NOT NULL DEFAULT 0,
  lbw_question_count INT NOT NULL DEFAULT 0,
  lbw_score INT NOT NULL DEFAULT 0,
  lbw_is_free TINYINT NOT NULL DEFAULT 1,
  lbw_is_signed TINYINT NOT NULL DEFAULT 0,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_exams (lbw_id, lbw_title, lbw_sign_count, lbw_exam_time, lbw_duration, lbw_question_count, lbw_score, lbw_is_free, lbw_is_signed, lbw_sort) VALUES
(1, '【第5场】万人估分择校模考Ⅱ·管综', 14743, '2026年10月11日08:30 - 2026年12月18日00:00', 180, 57, 200, 1, 0, 1),
(2, '【第5场】万人估分择校模考Ⅱ·英语', 9510, '2026年10月11日14:00 - 2026年12月18日00:00', 180, 9, 100, 1, 0, 2),
(3, '模考进群领试卷专用', 3457, '长期', 30, 1, 1, 1, 0, 3),
(4, '【第4场】万人估分择校模考·英语（9月）', 10826, '长期', 180, 9, 100, 1, 1, 4),
(5, '【第4场】万人估分择校模考·管综（9月）', 12038, '长期', 180, 57, 200, 1, 1, 5),
(6, '【第3场】暑期强化阶段测评', 8642, '长期', 120, 40, 150, 0, 0, 6),
(7, '【第2场】基础阶段通关测', 7215, '长期', 90, 30, 100, 0, 0, 7),
(8, '【第1场】零基础入学摸底测', 5093, '长期', 60, 20, 100, 1, 1, 8);

-- 7. 消息表
CREATE TABLE IF NOT EXISTS lbw_messages (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_user_id INT NOT NULL DEFAULT 1,
  lbw_type VARCHAR(20) NOT NULL,
  lbw_title VARCHAR(50) NOT NULL,
  lbw_content VARCHAR(255) NOT NULL,
  lbw_time_text VARCHAR(30) NOT NULL,
  lbw_is_read TINYINT NOT NULL DEFAULT 0,
  lbw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_messages (lbw_id, lbw_user_id, lbw_type, lbw_title, lbw_content, lbw_time_text, lbw_is_read, lbw_created_at) VALUES
(1, 1, 'system', '系统通知', '你报名的【第5场】万人模考管综将于明天8:30开始，请提前做好准备。', '10分钟前', 0, '2026-12-04 09:20:00'),
(2, 1, 'course', '课程提醒', '今晚19:30 逻辑写作直播课《假言命题推理》即将开始，记得准时参加。', '2小时前', 0, '2026-12-04 07:30:00'),
(3, 1, 'interaction', '互动消息', '你的同学"考研上岸"回复了你的帖子：谢谢分享！我也在看这章~', '昨天', 1, '2026-12-03 20:15:00'),
(4, 1, 'system', '系统通知', '你的账户安全验证已完成，账户当前处于安全状态。', '昨天', 1, '2026-12-03 10:00:00'),
(5, 1, 'course', '课程提醒', '你有一节未完成的课程《数学排列组合》，点击继续学习。', '3天前', 0, '2026-12-01 18:00:00'),
(6, 1, 'interaction', '互动消息', '你的动态获得12个赞，继续加油！', '4天前', 1, '2026-11-30 15:20:00'),
(7, 1, 'system', '系统通知', '本月学习报告已生成，快去查看你的学习数据。', '5天前', 1, '2026-11-29 09:00:00'),
(8, 1, 'course', '课程提醒', '《写作系统班》新章节已更新，共3讲。', '6天前', 0, '2026-11-28 14:10:00'),
(9, 1, 'interaction', '互动消息', '你关注的同学发布了新的学习笔记。', '1周前', 1, '2026-11-27 11:30:00'),
(10, 1, 'system', '系统通知', '双十二课程优惠活动即将开启，敬请关注。', '1周前', 1, '2026-11-26 08:45:00');

-- 8. 收货地址表
CREATE TABLE IF NOT EXISTS lbw_addresses (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_user_id INT NOT NULL DEFAULT 1,
  lbw_name VARCHAR(50) NOT NULL,
  lbw_phone VARCHAR(20) NOT NULL,
  lbw_detail VARCHAR(200) NOT NULL,
  lbw_is_default TINYINT NOT NULL DEFAULT 0,
  lbw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_addresses (lbw_id, lbw_user_id, lbw_name, lbw_phone, lbw_detail, lbw_is_default, lbw_created_at) VALUES
(1, 1, '柳博文', '15700001647', '辽宁省大连市甘井子区凌海街道123号 乐学喵大厦10层', 1, '2026-09-01 10:00:00'),
(2, 1, '李四', '15900006666', '北京市海淀区中关村大街59号 人民大学家属区3号楼', 0, '2026-09-05 11:20:00'),
(3, 1, '王五', '18600003333', '上海市浦东新区张江高科技园区博云路2号 606室', 0, '2026-09-12 09:40:00'),
(4, 1, '赵敏', '13700001111', '广东省广州市天河区体育西路103号 维多利广场A座', 0, '2026-09-18 16:10:00'),
(5, 1, '钱多多', '13500002222', '江苏省南京市鼓楼区中山北路200号 南京工业大学', 0, '2026-09-25 13:25:00'),
(6, 1, '孙悦', '13600005555', '四川省成都市武侯区一环路南一段24号 四川大学', 0, '2026-10-03 10:05:00'),
(7, 1, '周杰', '18800009999', '湖北省武汉市洪山区珞喻路129号 华中师范大学', 0, '2026-10-11 15:50:00'),
(8, 1, '吴迪', '13900007777', '陕西省西安市雁塔区长安南路199号 陕西师范大学', 0, '2026-10-20 09:15:00');

-- 9. 我的下载表
CREATE TABLE IF NOT EXISTS lbw_downloads (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_user_id INT NOT NULL DEFAULT 1,
  lbw_file_name VARCHAR(150) NOT NULL,
  lbw_file_type VARCHAR(20) NOT NULL,
  lbw_size_text VARCHAR(30) NOT NULL,
  lbw_size_mb DECIMAL(8,1) NOT NULL DEFAULT 0,
  lbw_download_date DATE DEFAULT NULL,
  lbw_status VARCHAR(20) NOT NULL DEFAULT 'done',
  lbw_progress INT NOT NULL DEFAULT 100,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_downloads (lbw_id, lbw_user_id, lbw_file_name, lbw_file_type, lbw_size_text, lbw_size_mb, lbw_download_date, lbw_status, lbw_progress) VALUES
(1, 1, '逻辑系统课第1讲-形式逻辑.mp4', 'video', '128MB', 128.0, '2026-10-15', 'done', 100),
(2, 1, '数学高分指南-第3章.pdf', 'doc', '24.6MB', 24.6, '2026-10-14', 'done', 100),
(3, 1, '英语核心词汇Day23.mp3', 'audio', '15.2MB', 15.2, '2026-10-13', 'downloading', 68),
(4, 1, '写作批改课-论证有效性分析.mp4', 'video', '96MB', 96.0, '2026-10-12', 'done', 100),
(5, 1, '管综历年真题解析2024.pdf', 'doc', '45.8MB', 45.8, '2026-10-10', 'done', 100),
(6, 1, '逻辑系统课第2讲-三段论.mp4', 'video', '112MB', 112.0, '2026-10-08', 'done', 100),
(7, 1, '写作素材积累手册.pdf', 'doc', '18.4MB', 18.4, '2026-10-06', 'done', 100),
(8, 1, '英语二真题听力2018.mp3', 'audio', '32.5MB', 32.5, '2026-10-04', 'done', 100);

-- 10. 我的证书表
CREATE TABLE IF NOT EXISTS lbw_certificates (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_user_id INT NOT NULL DEFAULT 1,
  lbw_title VARCHAR(100) NOT NULL,
  lbw_name VARCHAR(100) NOT NULL,
  lbw_cover_emoji VARCHAR(10) NOT NULL DEFAULT '🏆',
  lbw_cover_class VARCHAR(30) NOT NULL DEFAULT 'lbw_cert-1',
  lbw_get_date DATE NOT NULL,
  lbw_cert_no VARCHAR(50) NOT NULL,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_certificates (lbw_id, lbw_user_id, lbw_title, lbw_name, lbw_cover_emoji, lbw_cover_class, lbw_get_date, lbw_cert_no, lbw_sort) VALUES
(1, 1, '基础阶段结业证书', '管综逻辑基础班结业', '🏆', 'lbw_cert-1', '2026-09-28', 'LEXM20260928001', 1),
(2, 1, '单词打卡挑战赛', '英语词汇打卡30天勋章', '🎖️', 'lbw_cert-2', '2026-09-15', 'LEXM20260915002', 2),
(3, 1, '模考优秀奖', '第4次万人模考管综前10%', '📜', 'lbw_cert-3', '2026-09-08', 'LEXM20260908003', 3),
(4, 1, '强化阶段结业证书', '管综数学强化班结业', '🏆', 'lbw_cert-1', '2026-10-20', 'LEXM20261020004', 4),
(5, 1, '连续打卡21天勋章', '学习打卡坚持奖', '🎖️', 'lbw_cert-2', '2026-10-01', 'LEXM20261001005', 5),
(6, 1, '模考进步奖', '第3次万人模考进步前50名', '📜', 'lbw_cert-3', '2026-09-30', 'LEXM20260930006', 6),
(7, 1, '写作训练营证书', '论证有效性分析训练营结业', '🏆', 'lbw_cert-1', '2026-08-25', 'LEXM20260825007', 7),
(8, 1, '暑期集训结业证书', '暑期强化集训营结业', '🎖️', 'lbw_cert-2', '2026-08-10', 'LEXM20260810008', 8);

-- 11. 分销收益明细表
CREATE TABLE IF NOT EXISTS lbw_distribution_records (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_user_id INT NOT NULL DEFAULT 1,
  lbw_friend_name VARCHAR(50) NOT NULL,
  lbw_action VARCHAR(20) NOT NULL,
  lbw_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
  lbw_commission DECIMAL(10,2) NOT NULL DEFAULT 0,
  lbw_status VARCHAR(20) NOT NULL DEFAULT 'settled',
  lbw_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_distribution_records (lbw_id, lbw_user_id, lbw_friend_name, lbw_action, lbw_amount, lbw_commission, lbw_status, lbw_created_at) VALUES
(1, 1, '小明同学', 'order', 1280.00, 192.00, 'settled', '2026-11-28 10:20:00'),
(2, 1, '考研小张', 'register', 0.00, 5.00, 'settled', '2026-11-26 09:10:00'),
(3, 1, '上岸学姐', 'order', 599.00, 89.85, 'settled', '2026-11-20 14:30:00'),
(4, 1, '努力的小王', 'second_order', 899.00, 26.97, 'pending', '2026-11-18 16:45:00'),
(5, 1, 'MPAcc小李', 'order', 1980.00, 297.00, 'settled', '2026-11-10 11:05:00'),
(6, 1, '英语二小陈', 'register', 0.00, 5.00, 'settled', '2026-11-05 08:50:00'),
(7, 1, '逻辑小赵', 'order', 680.00, 102.00, 'settled', '2026-10-30 19:20:00'),
(8, 1, '写作小周', 'order', 399.00, 59.85, 'settled', '2026-10-22 13:15:00'),
(9, 1, '择校小吴', 'second_order', 1280.00, 38.40, 'pending', '2026-10-15 10:40:00'),
(10, 1, '冲刺小郑', 'order', 2680.00, 402.00, 'settled', '2026-10-08 09:30:00');

-- 12. 图书表
CREATE TABLE IF NOT EXISTS lbw_books (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_title VARCHAR(150) NOT NULL,
  lbw_author VARCHAR(50) NOT NULL,
  lbw_cover_text VARCHAR(50) NOT NULL,
  lbw_cover_class VARCHAR(30) NOT NULL,
  lbw_sales_text VARCHAR(50) NOT NULL,
  lbw_price DECIMAL(8,2) NOT NULL,
  lbw_origin_price DECIMAL(8,2) NOT NULL,
  lbw_category VARCHAR(20) NOT NULL,
  lbw_is_hot TINYINT NOT NULL DEFAULT 0,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_books (lbw_id, lbw_title, lbw_author, lbw_cover_text, lbw_cover_class, lbw_sales_text, lbw_price, lbw_origin_price, lbw_category, lbw_is_hot, lbw_sort) VALUES
(1, '管综数学高分指南（2027版）', '陈剑 编著', '数学\n分册', 'lbw_cover-a', '已售 5.2万册', 59.80, 79.80, 'textbook', 1, 1),
(2, '逻辑精点（MBA/MPA/MPAcc）', '赵鑫全 编著', '逻辑\n精点', 'lbw_cover-b', '已售 4.8万册', 56.00, 68.00, 'textbook', 1, 2),
(3, '写作分册（第19版）', '王诚 编著', '写作\n攻略', 'lbw_cover-c', '已售 3.6万册', 48.50, 58.00, 'textbook', 1, 3),
(4, '英语二词汇速记手册', '刘晶 编著', '英语\n词汇', 'lbw_cover-d', '已售 6.1万册', 39.90, 49.90, 'textbook', 1, 4),
(5, '管综历年真题详解（2017-2026）', '乐学喵教研组', '历年\n真题', 'lbw_cover-a', '已售 2.9万册', 69.00, 89.00, 'exam', 0, 5),
(6, '英语二历年真题超精读', '刘晶 编著', '英语二\n真题', 'lbw_cover-b', '已售 2.2万册', 52.00, 66.00, 'exam', 0, 6),
(7, '考前冲刺押题密卷（管综）', '乐学喵教研组', '考前\n密卷', 'lbw_cover-c', '已售 1.8万册', 29.90, 39.90, 'predict', 0, 7),
(8, '管综备考全套（教材+真题+预测）', '乐学喵教研组', '备考\n全套', 'lbw_cover-d', '已售 1.1万套', 199.00, 299.00, 'set', 0, 8);

-- 13. 学习圈子表
CREATE TABLE IF NOT EXISTS lbw_circles (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_user_id INT NOT NULL DEFAULT 1,
  lbw_name VARCHAR(100) NOT NULL,
  lbw_avatar_text VARCHAR(5) NOT NULL,
  lbw_avatar_class VARCHAR(20) NOT NULL,
  lbw_member_text VARCHAR(50) NOT NULL,
  lbw_post_text VARCHAR(50) NOT NULL,
  lbw_is_joined TINYINT NOT NULL DEFAULT 0,
  lbw_is_recommend TINYINT NOT NULL DEFAULT 0,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_circles (lbw_id, lbw_user_id, lbw_name, lbw_avatar_text, lbw_avatar_class, lbw_member_text, lbw_post_text, lbw_is_joined, lbw_is_recommend, lbw_sort) VALUES
(1, 1, '管综上岸交流群', '管', 'lbw_ava-1', '2.3万人', '今日新帖36', 1, 0, 1),
(2, 1, '数学高分答疑圈', '数', 'lbw_ava-2', '8600人', '今日新帖12', 1, 0, 2),
(3, 1, '写作打卡互助圈', '写', 'lbw_ava-3', '5200人', '今日新帖8', 1, 0, 3),
(4, 1, '英语二单词打卡圈', '英', 'lbw_ava-4', '1.1万人', '今日新帖21', 1, 0, 4),
(5, 1, '逻辑思维训练圈', '逻', 'lbw_ava-5', '6800人', '每日一题', 0, 1, 5),
(6, 1, 'MPAcc择校交流圈', '面', 'lbw_ava-6', '9200人', '择校互助', 0, 1, 6),
(7, 1, '管综真题讨论圈', '真', 'lbw_ava-1', '7400人', '每日真题', 0, 1, 7),
(8, 1, '在职考研互助圈', '职', 'lbw_ava-2', '6100人', '经验分享', 0, 1, 8);

-- 14. 常见问题表
CREATE TABLE IF NOT EXISTS lbw_faqs (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_question VARCHAR(150) NOT NULL,
  lbw_answer VARCHAR(255) NOT NULL,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_faqs (lbw_id, lbw_question, lbw_answer, lbw_sort) VALUES
(1, '课程购买后可以退款吗？', '支持7天无理由退款，已开课且学习进度超过10%的课程除外，可在我的订单中申请。', 1),
(2, '如何查看我的学习进度？', '进入我的课程页面即可查看每门课的已学章节与进度百分比。', 2),
(3, '模考成绩如何查询和下载？', '考试结束24小时后在模考页面查看成绩报告，支持下载PDF版成绩单。', 3),
(4, '图书发货物流怎么查？', '图书下单后48小时内发货，可在我的订单中查看物流单号与配送进度。', 4),
(5, '如何开具发票？', '在我的订单中选择需要开票的订单，填写抬头与税号后提交，电子发票3个工作日内发送至邮箱。', 5),
(6, '课程有效期是多久？', '系统课与协议班有效期以课程详情页说明为准，免费课长期有效。', 6),
(7, '可以更换绑定手机号吗？', '可以，在设置中通过原手机号验证后更换，如原手机号停用请联系在线客服。', 7),
(8, '下载的视频可以离线观看吗？', '已下载完成的视频与音频支持离线观看，缓存文件可在我的下载中清理。', 8);

-- 15. 首页服务卡片表
CREATE TABLE IF NOT EXISTS lbw_home_cards (
  lbw_id INT NOT NULL AUTO_INCREMENT,
  lbw_title VARCHAR(50) NOT NULL,
  lbw_num_text VARCHAR(20) NOT NULL,
  lbw_card_class VARCHAR(30) NOT NULL,
  lbw_link_page VARCHAR(50) NOT NULL,
  lbw_sort INT NOT NULL DEFAULT 0,
  PRIMARY KEY (lbw_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lbw_home_cards (lbw_id, lbw_title, lbw_num_text, lbw_card_class, lbw_link_page, lbw_sort) VALUES
(1, '联考教材', '7', 'lbw_card-1', '我的课程.html', 1),
(2, '系统刷题', '800', 'lbw_card-2', '刷题.html', 2),
(3, '数逻高分', '400', 'lbw_card-3', '刷题.html', 3),
(4, '写作高分', '—', 'lbw_card-4', '刷题.html', 4),
(5, '冲刺模考', '—', 'lbw_card-5', '模考.html', 5),
(6, '考前押题', '—', 'lbw_card-6', '模考.html', 6),
(7, '讲义下载', '36', 'lbw_card-1', '我的下载.html', 7),
(8, '公开讲座', '12', 'lbw_card-2', '免费课.html', 8);
```
