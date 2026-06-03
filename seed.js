const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(DB_PATH);

const users = [
  { name: 'علی رضایی', email: 'ali@example.com' },
  { name: 'سارا احمدی', email: 'sara@example.com' },
  { name: 'محمد محمدی', email: 'mohammad@example.com' },
  { name: 'مریم حسینی', email: 'maryam@example.com' },
  { name: 'رضا کریمی', email: 'reza@example.com' }
];

const posts = [
  { userId: 1, title: 'اولین تجربه من با Node.js', content: 'نود جی اس واقعا قدرتمند است و یادگیری آن بسیار لذت‌بخش.' },
  { userId: 1, title: 'چرا SQLite عالی است؟', content: 'برای پروژه‌های کوچک و متوسط، SQLite بهترین گزینه است.' },
  { userId: 2, title: 'سفر به دور دنیا', content: 'همیشه آرزو داشتم به دور دنیا سفر کنم و فرهنگ‌های مختلف را ببینم.' },
  { userId: 2, title: 'هنر آشپزی ایرانی', content: 'غذاهای ایرانی با ادویه‌های متنوع و طعم‌های بی‌نظیرشان شناخته می‌شوند.' },
  { userId: 3, title: 'آینده هوش مصنوعی', content: 'هوش مصنوعی جهان را به شکلی که می‌شناسیم تغییر خواهد داد.' },
  { userId: 3, title: 'برنامه‌نویسی پایتون', content: 'پایتون زبانی ساده و در عین حال بسیار کاربردی برای تحلیل داده است.' },
  { userId: 4, title: 'کتاب‌هایی که باید خواند', content: 'مطالعه کتاب ذهن را باز می‌کند و دیدگاه‌های جدیدی به ما می‌دهد.' },
  { userId: 4, title: 'موسیقی سنتی ایران', content: 'تار و سه‌تار از زیباترین سازهای موسیقی اصیل ایرانی هستند.' },
  { userId: 5, title: 'ورزش و سلامتی', content: 'پیاده‌روی روزانه می‌تواند تاثیر زیادی بر سلامت جسم و روان داشته باشد.' },
  { userId: 5, title: 'تکنولوژی‌های وب در ۲۰۲۴', content: 'فریم‌ورک‌های جدید وب سرعت توسعه را بسیار بالا برده‌اند.' }
];

db.serialize(() => {
  // Clear existing data
  db.run('DELETE FROM posts');
  db.run('DELETE FROM users');
  db.run('DELETE FROM sqlite_sequence WHERE name IN ("posts", "users")');

  console.log('Database cleared.');

  const userStmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
  users.forEach(user => {
    userStmt.run(user.name, user.email);
  });
  userStmt.finalize();
  console.log('Users seeded.');

  const postStmt = db.prepare('INSERT INTO posts (userId, title, content) VALUES (?, ?, ?)');
  posts.forEach(post => {
    postStmt.run(post.userId, post.title, post.content);
  });
  postStmt.finalize();
  console.log('Posts seeded.');
});

db.close((err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Closed the database connection.');
});
