import bcrypt from 'bcrypt';
import { initializeDatabase } from './config/database';
import db from './config/database';

const SALT_ROUNDS = 10;

async function seed(): Promise<void> {
  initializeDatabase();

  const userCount = (db.prepare('SELECT COUNT(*) as cnt FROM users').get() as { cnt: number }).cnt;
  if (userCount > 0) {
    console.log('数据库已有数据，跳过种子数据插入。');
    return;
  }

  console.log('开始插入种子数据...');

  const adminPassword = await bcrypt.hash('admin123', SALT_ROUNDS);
  const editor1Password = await bcrypt.hash('editor123', SALT_ROUNDS);
  const editor2Password = await bcrypt.hash('editor456', SALT_ROUNDS);

  const insertUser = db.prepare('INSERT INTO users (username, password, display_name, role) VALUES (?, ?, ?, ?)');
  insertUser.run('admin', adminPassword, '管理员', 'admin');
  insertUser.run('editor1', editor1Password, '张编辑', 'editor');
  insertUser.run('editor2', editor2Password, '李编导', 'editor');

  const insertProject = db.prepare('INSERT INTO projects (name, description, status, start_date, end_date, created_by) VALUES (?, ?, ?, ?, ?, ?)');
  insertProject.run('夏日美食探店系列', '2024年夏季美食探店短视频系列，覆盖本地10家热门餐厅', '进行中', '2024-06-01', '2024-08-31', 1);
  insertProject.run('科技数码测评专栏', '最新数码产品开箱与深度测评，月更4期', '进行中', '2024-05-15', '2024-12-31', 2);
  insertProject.run('城市生活Vlog', '记录城市日常生活的Vlog系列', '已完成', '2024-03-01', '2024-05-30', 3);
  insertProject.run('品牌联名推广-花西子', '花西子品牌联名推广视频制作', '已归档', '2024-01-10', '2024-02-28', 1);
  insertProject.run('旅行纪录片-云南行', '云南7天自驾旅行纪录片', '进行中', '2024-07-01', '2024-09-15', 2);

  const insertScript = db.prepare('INSERT INTO scripts (project_id, title, content, version, status, author_id) VALUES (?, ?, ?, ?, ?, ?)');
  insertScript.run(1, '第1期：老城区隐藏面馆', '开场：走在老城区的石板路上，镜头推进到一家不起眼的小店...\n\n场景1：店面外观特写，招牌"张记老面馆"\n场景2：店内环境，老板正在揉面\n场景3：招牌红烧牛肉面制作过程\n场景4：成品展示与试吃\n结尾：推荐指数与地址信息\n\n注意事项：\n- 拍摄前需提前与店主沟通\n- 注意店内光线较暗，需补光', 1, '已定稿', 2);
  insertScript.run(1, '第2期：网红咖啡店打卡', '开场：今天带大家来打卡小红书上超火的咖啡店...\n\n场景1：店铺外观与招牌\n场景2：室内装修风格展示\n场景3：特色饮品制作过程\n场景4：甜品搭配推荐\n场景5：拍照打卡点位推荐\n结尾：人均消费与推荐指数', 2, '审核中', 2);
  insertScript.run(2, 'iPhone 16 Pro 深度测评', '开场：iPhone 16 Pro 终于到手了，今天给大家做一个全面测评...\n\nPart1：外观与设计变化\nPart2：相机系统实测\nPart3：性能跑分与游戏测试\nPart4：续航与充电测试\nPart5：购买建议\n\n拍摄要求：\n- 需要准备跑分软件\n- 准备对比机型iPhone 15 Pro', 1, '已定稿', 3);
  insertScript.run(2, 'MacBook Air M4 上手体验', '开场：苹果最新MacBook Air搭载M4芯片，性能到底提升多少？\n\nPart1：开箱与外观\nPart2：M4芯片性能测试\nPart3：日常使用体验\nPart4：与M3版本对比\n结尾：适合哪些人群', 1, '草稿', 3);
  insertScript.run(3, '周末逛市集', '开场：周末好天气，带大家逛逛城市创意市集...\n\n场景1：市集入口与整体氛围\n场景2：特色摊位探访\n场景3：手工艺品展示\n场景4：美食区域\n结尾：市集信息汇总', 1, '已定稿', 2);
  insertScript.run(5, '大理古城漫步', '开场：云南之旅第一站，大理古城...\n\n场景1：古城南门入口\n场景2：人民路步行街\n场景3：特色小店探访\n场景4：洱海远眺\n场景5：古城夜景\n结尾：旅行小贴士', 1, '草稿', 3);

  const insertMaterial = db.prepare('INSERT INTO materials (project_id, name, file_type, file_path, file_size, description, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)');
  insertMaterial.run(1, '面馆外景参考.jpg', 'jpg', '/uploads/noodle-shop-ext.jpg', 2048000, '老城区面馆外观参考图', 2);
  insertMaterial.run(1, '美食BGM.mp3', 'mp3', '/uploads/food-bgm.mp3', 5242880, '美食视频背景音乐', 2);
  insertMaterial.run(2, 'iPhone16官方图.png', 'png', '/uploads/iphone16-official.png', 3072000, '苹果官方产品图', 3);
  insertMaterial.run(2, '跑分模板.psd', 'psd', '/uploads/benchmark-template.psd', 10485760, '跑分数据展示模板', 3);
  insertMaterial.run(3, '市集航拍素材.mp4', 'mp4', '/uploads/market-aerial.mp4', 52428800, '创意市集航拍素材', 2);
  insertMaterial.run(5, '大理古城地图.pdf', 'pdf', '/uploads/dali-map.pdf', 1048576, '大理古城游览地图', 3);
  insertMaterial.run(5, '云南旅行攻略.docx', 'docx', '/uploads/yunnan-guide.docx', 2097152, '云南7天行程攻略文档', 3);

  const insertStoryboard = db.prepare('INSERT INTO storyboards (project_id, script_id, scene_number, description, shot_type, duration, notes) VALUES (?, ?, ?, ?, ?, ?, ?)');
  insertStoryboard.run(1, 1, 1, '老城区石板路行走', '跟拍', '5s', '使用稳定器跟拍，自然光');
  insertStoryboard.run(1, 1, 2, '面馆招牌特写', '特写', '3s', '推镜头到招牌');
  insertStoryboard.run(1, 1, 3, '老板揉面过程', '中景', '8s', '侧面拍摄，展示手法');
  insertStoryboard.run(1, 1, 4, '牛肉面成品展示', '俯拍', '5s', '45度俯拍，搭配蒸汽效果');
  insertStoryboard.run(1, 1, 5, '试吃反应', '近景', '6s', '自然表情，不做作');
  insertStoryboard.run(1, 2, 1, '咖啡店外观', '全景', '4s', '晴天拍摄，展示门面');
  insertStoryboard.run(1, 2, 2, '室内装修', '摇镜头', '8s', '从左到右缓慢摇摄');
  insertStoryboard.run(1, 2, 3, '拉花制作过程', '特写', '10s', '微距拍摄拉花细节');
  insertStoryboard.run(2, 3, 1, 'iPhone开箱', '中景', '8s', '桌面固定机位开箱');
  insertStoryboard.run(2, 3, 2, '外观细节展示', '特写', '12s', '依次展示边框、摄像头、屏幕');
  insertStoryboard.run(2, 3, 3, '相机实拍样张', '分屏', '15s', '左实拍右参数');
  insertStoryboard.run(2, 3, 4, '游戏性能测试', '录屏', '20s', '原神最高画质帧率测试');
  insertStoryboard.run(5, 6, 1, '大理古城南门', '全景', '6s', '日出时分拍摄');
  insertStoryboard.run(5, 6, 2, '人民路街景', '跟拍', '10s', '手持稳定器漫步拍摄');
  insertStoryboard.run(5, 6, 3, '洱海远景', '远景', '8s', '使用长焦镜头压缩空间');

  const insertOrder = db.prepare('INSERT INTO orders (project_id, client_name, amount, status, due_date, notes) VALUES (?, ?, ?, ?, ?, ?)');
  insertOrder.run(4, '花西子品牌方', 50000, '已结算', '2024-02-15', '品牌联名推广视频，含2条短视频+1条长视频');
  insertOrder.run(1, '大众点评', 15000, '已确认', '2024-07-20', '美食探店系列冠名，每期片尾露出');
  insertOrder.run(2, '苹果经销商', 8000, '待确认', '2024-08-01', '产品测评视频，需在发布前审核');
  insertOrder.run(2, '京东数码', 12000, '待确认', '2024-09-15', '数码测评专栏季度合作');
  insertOrder.run(5, '云南文旅局', 25000, '已确认', '2024-09-01', '云南旅行纪录片推广合作');
  insertOrder.run(1, '美团外卖', 10000, '待确认', '2024-08-10', '美食探店系列第二期植入');

  console.log('种子数据插入完成！');
  console.log('默认账号：admin / admin123');
  console.log('编辑账号：editor1 / editor123');
  console.log('编辑账号：editor2 / editor456');
}

seed().catch(err => {
  console.error('种子数据插入失败：', err);
  process.exit(1);
});
