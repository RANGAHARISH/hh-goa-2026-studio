const fs = require('fs');
const https = require('https');
const path = require('path');

const templatesDir = path.join(__dirname, 'public', 'templates');
if (!fs.existsSync(templatesDir)) {
  fs.mkdirSync(templatesDir, { recursive: true });
}

const downloads = [
  { url: 'https://res.cloudinary.com/jpvad0av/image/upload/v1786484676/boardingpass.png', file: 'boardingpass.png' },
  { url: 'https://res.cloudinary.com/jpvad0av/image/upload/v1786484742/profile_frame.png', file: 'profile_frame.png' },
  { url: 'https://res.cloudinary.com/jpvad0av/image/upload/v1786484758/vip_builder_pass.png', file: 'vip_builder_pass.png' }
];

downloads.forEach(({ url, file }) => {
  const filePath = path.join(templatesDir, file);
  const fileStream = fs.createWriteStream(filePath);
  https.get(url, (response) => {
    response.pipe(fileStream);
    fileStream.on('finish', () => {
      fileStream.close();
      console.log(`Downloaded ${file} successfully.`);
    });
  }).on('error', (err) => {
    console.error(`Error downloading ${file}:`, err.message);
  });
});
