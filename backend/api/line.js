const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

// 🔑 ใส่ Token ของคุณ
const LINE_TOKEN = 'GpH8DTB95mTzD8OfT3wRx31jSO0dSS2ALymsV+hDI8Rs3ji8aAY8w53JxiFHAGPkfLLCc3VAOY68ttsvnFEeUBZ1f7Z55c0AkDB30ABXoNM9Wrf8IJ60WUwcjf3ZObiCAu0+z+zH2ifFI17DUEvYKAdB04t89/1O/w1cDnyilFU=';

// ✅ Webhook
app.post('/webhook', async (req, res) => {
    try {
        const events = req.body.events;

        for (let event of events) {

            if (event.type === 'message' && event.message.type === 'text') {

                let userMsg = event.message.text;
                console.log('📩:', userMsg);

                // 🔥 1. เริ่มแจ้งปัญหา → แสดงปุ่มเลือก
                if (userMsg === 'แจ้งปัญหา') {

                    await axios.post('https://api.line.me/v2/bot/message/reply', {
                        replyToken: event.replyToken,
                        messages: [
                            {
                                type: 'text',
                                text: 'กรุณาเลือกหมวดหมู่ปัญหา',
                                quickReply: {
                                    items: [
                                        {
                                            type: 'action',
                                            action: {
                                                type: 'message',
                                                label: 'ไฟฟ้า',
                                                text: 'ไฟฟ้า'
                                            }
                                        },
                                        {
                                            type: 'action',
                                            action: {
                                                type: 'message',
                                                label: 'ถนน',
                                                text: 'ถนน'
                                            }
                                        },
                                        {
                                            type: 'action',
                                            action: {
                                                type: 'message',
                                                label: 'น้ำ',
                                                text: 'น้ำ'
                                            }
                                        },
                                        {
                                            type: 'action',
                                            action: {
                                                type: 'message',
                                                label: 'อื่นๆ',
                                                text: 'อื่นๆ'
                                            }
                                        }
                                    ]
                                }
                            }
                        ]
                    }, {
                        headers: {
                            'Authorization': `Bearer ${LINE_TOKEN}`,
                            'Content-Type': 'application/json'
                        }
                    });

                    return;
                }

                // 🔥 2. เลือกหมวดหมู่
                let replyText = '';

                if (userMsg === 'ไฟฟ้า') {
                    replyText = 'คุณเลือก: ไฟฟ้า ⚡ กรุณาพิมพ์รายละเอียดปัญหา';
                } 
                else if (userMsg === 'ถนน') {
                    replyText = 'คุณเลือก: ถนน 🛣️ กรุณาพิมพ์รายละเอียดปัญหา';
                } 
                else if (userMsg === 'น้ำ') {
                    replyText = 'คุณเลือก: น้ำ 💧 กรุณาพิมพ์รายละเอียดปัญหา';
                } 
                else if (userMsg === 'อื่นๆ') {
                    replyText = 'กรุณาพิมพ์รายละเอียดปัญหา';
                } 
                else if (userMsg === 'สถานะ') {
                    replyText = 'กำลังตรวจสอบสถานะ...';
                } 
                else {
                    replyText = 'พิมพ์ "แจ้งปัญหา" หรือ "สถานะ"';
                }

                console.log('📤:', replyText);

                // 🔹 ส่งข้อความกลับ
                await axios.post('https://api.line.me/v2/bot/message/reply', {
                    replyToken: event.replyToken,
                    messages: [
                        {
                            type: 'text',
                            text: replyText
                        }
                    ]
                }, {
                    headers: {
                        'Authorization': `Bearer ${LINE_TOKEN}`,
                        'Content-Type': 'application/json'
                    }
                });

                console.log('✅ ส่งสำเร็จ');
            }
        }

        res.sendStatus(200);

    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
        res.sendStatus(500);
    }
});

// ✅ หน้า test
app.get('/', (req, res) => {
    res.send('LINE Bot ทำงานแล้ว');
});

// ✅ start server
app.listen(3000, () => {
    console.log('🚀 Server running on port 3000');
});