import { Controller, Get, Post, Body } from '@nestjs/common';

class ChatDto {
  message: string;
}

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      message: 'Sunshine AI backend is running',
    };
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'sunshine-ai-backend',
    };
  }

  @Post('api/chat')
  chat(@Body() body: ChatDto) {
    console.log('📩 Incoming body:', body);

    const userText = (body?.message || '').toLowerCase().trim();

    let reply = "Hi, I'm your Sunshine A.I — happy to help with your needs.";

    if (userText.includes('price') || userText.includes('cost')) {
      reply =
        'Most clients start around $300–$500/month, depending on how many automations you want.';
    } else if (userText.includes('lawn') || userText.includes('yard')) {
      reply =
        'For lawn care businesses, Sunshine AI can answer FAQs, book estimates, and collect lead info 24/7.';
    } else if (userText.includes('how') && userText.includes('work')) {
      reply =
        'Sunshine AI sits on your website, chats with visitors, and sends you qualified leads by email or CRM.';
    }

    return { reply };
  }
}