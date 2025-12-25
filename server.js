const express = require('express');
const app = express();
const port = 3000;

// Middleware để parse JSON body từ request
app.use(express.json());

// Endpoint để nhận webhook
app.post('/webhook', (req, res) => {
  console.log('✅ Webhook received!');
  
  // In ra header của event từ GitHub
  const githubEvent = req.headers['x-github-event'];
  console.log(`Event Type: ${githubEvent}`);

  // In ra nội dung (payload) của webhook
  console.log('Payload:');
  console.log(JSON.stringify(req.body, null, 2));

  // Phản hồi lại cho GitHub rằng đã nhận được webhook
  res.status(200).send('Webhook received successfully.');
});

// Khởi động server
app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
  console.log('Ready to receive webhooks at http://localhost:3000/webhook');
});
