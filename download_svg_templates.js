const fs = require('fs');
const https = require('https');
const path = require('path');

const templatesDir = path.join(__dirname, 'public', 'templates');
if (!fs.existsSync(templatesDir)) {
  fs.mkdirSync(templatesDir, { recursive: true });
}

const downloads = [
  { url: 'https://res.cloudinary.com/jpvad0av/image/upload/v1786516197/profile_frame.svg', file: 'profile_frame.svg' },
  { url: 'https://res.cloudinary.com/jpvad0av/image/upload/v1786516199/vip_builder_pass.svg', file: 'vip_builder_pass.svg' },
  { url: 'https://res.cloudinary.com/jpvad0av/image/upload/v1786516212/boardingpass.svg', file: 'boardingpass.svg' }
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
