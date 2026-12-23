const bedrock = require('bedrock-protocol')
const express = require('express')

const app = express()
const PORT = process.env.PORT || 8000

app.get('/', (req, res) => {
  res.send('Mamne3_alams AFK Bot is running!')
})

app.listen(PORT, () => {
  console.log(`Web server listening on port ${PORT}`)
})

function startBot() {
  console.log('Connecting to Jujutsukaisenawaknin.aternos.me:19123...')

  const client = bedrock.createClient({
    host: 'Jujutsukaisenawaknin.aternos.me',
    port: 19123,
    username: 'Mamne3_alams',
    offline: true,
    connectTimeout: 10000,
    skipPing: true
  })

  let antiAfkInterval

  client.on('spawn', () => {
    console.log('Bot joined the server successfully!')

    antiAfkInterval = setInterval(() => {
      try {
        client.queue('text', {
          type: 'chat',
          needs_translation: false,
          source_name: client.username,
          xuid: '',
          platform_chat_id: '',
          filtered_message: '',
          message: '/me .'
        })
      } catch (err) {
        console.log('Anti-AFK tick error:', err.message)
      }
    }, 50000)
  })

  client.on('disconnect', (packet) => {
    console.log('Disconnected from server:', packet)
    clearInterval(antiAfkInterval)
    setTimeout(startBot, 10000)
  })

  client.on('error', (err) => {
    console.log('Connection error:', err.message)
    clearInterval(antiAfkInterval)
    setTimeout(startBot, 10000)
  })
}

startBot()
