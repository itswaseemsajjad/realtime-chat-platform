const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')
const { Server } = require('socket.io')

const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()
const port = parseInt(process.env.PORT || '3000', 10)

app.prepare().then(() => {
  const httpServer = createServer((req: any, res: any) => {
    const parsedUrl = parse(req.url!, true)
    handle(req, res, parsedUrl)
  })

  const io = new Server(httpServer, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
  })

  io.on('connection', (socket: any) => {
    console.log('Client connected:', socket.id)

    socket.on('join-channel', (channelId: string) => {
      socket.join(`channel:${channelId}`)
    })

    socket.on('leave-channel', (channelId: string) => {
      socket.leave(`channel:${channelId}`)
    })

    socket.on('send-message', (data: { channelId: string; message: any }) => {
      io.to(`channel:${data.channelId}`).emit('new-message', data.message)
    })

    socket.on('typing-start', (data: { channelId: string; userName: string }) => {
      socket.to(`channel:${data.channelId}`).emit('user-typing', data.userName)
    })

    socket.on('typing-stop', (data: { channelId: string }) => {
      socket.to(`channel:${data.channelId}`).emit('user-stopped-typing')
    })

    socket.on('join-dm', (roomId: string) => {
      socket.join(`dm:${roomId}`)
    })

    socket.on('send-dm', (data: { roomId: string; message: any }) => {
      io.to(`dm:${data.roomId}`).emit('new-dm', data.message)
    })

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id)
    })
  })

  httpServer.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`)
  })
})