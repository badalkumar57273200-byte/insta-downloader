const express = require('express');
const puppeteer = require('puppeteer');
const app = express();

app.get('/download', async (req, res) => {
    const reelUrl = req.query.url;
    if (!reelUrl) return res.json({ error: "URL do!" });

    try {
        const browser = await puppeteer.launch({
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();
        await page.goto(reelUrl);
        
        // Meta tag se video link nikalna
        const video = await page.$eval('meta[property="og:video"]', el => el.content);
        
        await browser.close();
        res.json({ success: true, video_url: video });
    } catch (e) {
        res.json({ success: false, error: e.message });
    }
});

app.listen(process.env.PORT || 3000, () => console.log('Server chal raha hai...'));
