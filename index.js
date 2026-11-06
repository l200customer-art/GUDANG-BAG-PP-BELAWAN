const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys')
const express = require('express')
const fs = require('fs')
const QRCode = require('qrcode')
const app = express()
app.use(express.static('public'))
let qrTerakhir = ''
let statusBot = 'Belum Scan'

function parsePesan(text){
  let t = text.toLowerCase()
  let angka = t.match(/(\d+)/)
  if(!angka) return null
  let jumlah = angka[1]
  if(t.includes('merdeka') && t.includes('spk')) return { produk:'Merdeka SPK Plastik', jumlah }
  if(t.includes('merdeka') || t.includes('mrdk')) return { produk:'Merdeka Plastik', jumlah }
  if(t.includes('dynamix') || t.includes('dyn') || t.includes('dmx')) return { produk:'Dynamix Plastik', jumlah }
  if(t.includes('andalas') || t.includes('and') || t.includes('als')){
    if(t.includes('kertas') || t.includes('krtas')) return { produk:'Andalas Kertas', jumlah }
    if(t.includes('plastik') || t.includes('plstik')) return { produk:'Andalas Plastik', jumlah }
    return { butuhTanya:true, produk:'Andalas', jumlah }
  }
  if(t.includes('padang') || t.includes('pdg')){
    if(t.includes('kertas') || t.includes('krtas')) return { produk:'Padang Kertas', jumlah }
    if(t.includes('plastik') || t.includes('plstik')) return { produk:'Padang Plastik', jumlah }
    return { butuhTanya:true, produk:'Padang', jumlah }
  }
  return null
}

async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('auth-bot')
  const sock = makeWASocket({ auth: state })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', async (u)=>{
    if(u.qr){ qrTerakhir = await QRCode.toDataURL(u.qr) }
    if(u.connection==='open'){ statusBot='TERHUBUNG - Bot Aktif'; qrTerakhir='' }
  })
  sock.ev.on('messages.upsert', async ({messages})=>{
    const msg = messages[0]
    if(!msg.message || msg.key.fromMe) return
    let caption = msg.message.conversation || msg.message.imageMessage?.caption || msg.message.extendedTextMessage?.text || ''
    let hasil = parsePesan(caption)
    if(!hasil) return
    if(hasil.butuhTanya){
      await sock.sendMessage(msg.key.remoteJid, { text: `${hasil.produk} ${hasil.jumlah} ini yang Plastik atau Kertas ya? Balas: plastik / kertas` })
      return
    }
    let data = []
    if(fs.existsSync('data.json')) data = JSON.parse(fs.readFileSync('data.json'))
    data.push({ tanggal: new Date().toLocaleString('id-ID'), produk: hasil.produk, jumlah: hasil.jumlah, satuan:'PC', pengirim: msg.pushName })
    fs.writeFileSync('data.json', JSON.stringify(data))
  })
}
start()

app.get('/qr', (req,res)=>{ res.send(`<h2>Scan pakai Nomor Bot</h2><p>Status: ${statusBot}</p>${qrTerakhir ? `<img src="${qrTerakhir}" width="300">` : '<p>Sudah tersambung / Tunggu QR baru, refresh halaman ini</p>'}`) })
app.get('/api/data', (req,res)=>{ try{ res.json(JSON.parse(fs.readFileSync('data.json','utf8'))) }catch(e){ res.json([]) } })
app.listen(10000, ()=> console.log('Jalan'))
