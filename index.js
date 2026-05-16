const express = require('express');
const cors = require('cors');
const { YoutubeTranscript } = require('youtube-transcript');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'YouTube Transcript Proxy is running.' });
});

app.get('/transcript', async (req, res) => {
  const videoId = req.query.videoId;

  if (!videoId) {
    return res.status(400).json({ error: 'videoId is required' });
  }

  try {
    const transcriptArray = await YoutubeTranscript.fetchTranscript(videoId);
    // Join the array of objects into a single string
    const transcriptText = transcriptArray.map(t => t.text).join(' ').replace(/\s+/g, ' ');
    
    res.json({
      success: true,
      videoId,
      transcript: transcriptText
    });
  } catch (error) {
    console.error(`Error fetching transcript for ${videoId}:`, error.message);
    res.status(500).json({
      success: false,
      videoId,
      error: error.message || 'Failed to fetch transcript'
    });
  }
});

app.listen(PORT, () => {
  console.log(`YouTube Proxy Server running on port ${PORT}`);
});
