const https = require('https');
const fs = require('fs');
const path = require('path');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
      }
    }, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (Status: ${response.statusCode})`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

const images = [
  { url: 'https://images.pexels.com/photos/4449068/pexels-photo-4449068.jpeg?auto=compress&cs=tinysrgb&h=800', dest: 'public/images/products/samosas.png' },
  { url: 'https://images.pexels.com/photos/10390118/pexels-photo-10390118.jpeg?auto=compress&cs=tinysrgb&h=800', dest: 'public/images/products/rasmalai.png' }
];

async function run() {
  for (const img of images) {
    try {
      console.log(`Downloading ${img.dest}...`);
      await download(img.url, img.dest);
      console.log(`Finished ${img.dest}`);
    } catch (err) {
      console.error(`Error downloading ${img.dest}: ${err.message}`);
    }
  }
}

run();
