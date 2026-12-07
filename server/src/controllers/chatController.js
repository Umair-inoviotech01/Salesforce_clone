import crypto from 'node:crypto';
import { ChatSession } from '../models/ChatSession.js';
import { CustomerStory } from '../models/CustomerStory.js';
import { Event } from '../models/Event.js';
import { Product } from '../models/Product.js';

const OPENING_MESSAGE =
  'Salesforce unifies data across sales, service, and marketing to automate workflows and deliver smarter experiences. What’s your biggest integration challenge?';

async function buildLiveContextSummary() {
  try {
    const [products, storyCount, eventCount] = await Promise.all([
      Product.find({}, { name: 1, href: 1 }).sort({ order: 1 }).limit(17).lean(),
      CustomerStory.countDocuments({ section: 'directory' }),
      Event.countDocuments(),
    ]);

    const productList = products.map((p) => `${p.name} (${p.href})`).join(', ');
    return [
      `Catalog products: ${productList || 'Agentforce, Data 360, Sales, Service, Marketing, Commerce, Tableau, Slack, MuleSoft, Platform'}.`,
      `Customer stories available at /customer-stories (${storyCount || 24} stories).`,
      `Featured events available at /events (${eventCount || 17} events including Dreamforce, Connections, World Tours).`,
      'Pricing starts with Starter Suite ($25 USD/user/mo) and Pro Suite ($100 USD/user/mo), detailed at /pricing.',
      'Free trial signup is at /get-started (Starter Suite) and /free-trial/sales (30-day Sales Enterprise Edition).',
      'Contact sales is at /contact or phone 1800-420-7332.',
    ].join('\n');
  } catch {
    return 'Products: Agentforce, Data 360, Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, Tableau, Slack. Starter Suite starts at $25/user/mo; Pro Suite at $100/user/mo. Free trial at /get-started; Contact at /contact.';
  }
}

async function generateOpenAiReply(historyMessages, userText, pagePath) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';
  const liveContext = await buildLiveContextSummary();

  const systemPrompt = [
    'You are Piper, the Salesforce AI SDR Agent embedded on Salesforce.com.',
    'Be concise, helpful, accurate, and conversational (2-4 sentences max, like a real Salesforce SDR).',
    'Answer product, pricing, Agentforce, Data 360, Slack, Tableau, industry, event, and customer story questions using the live site context below.',
    'When helpful, mention the relevant relative path (e.g., /pricing, /get-started, /contact, /customer-stories, /events) or ask a natural follow-up question to guide the visitor.',
    `Current visitor page: ${pagePath}`,
    '--- Live Site Context ---',
    liveContext,
  ].join('\n');

  const recentHistory = historyMessages.slice(-10).map((msg) => ({
    role: msg.from === 'visitor' ? 'user' : 'assistant',
    content: msg.text,
  }));

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 220,
      messages: [
        { role: 'system', content: systemPrompt },
        ...recentHistory,
        { role: 'user', content: userText },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API responded with status ${response.status}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content?.trim();
  return content || null;
}

async function generateFallbackReply(userText) {
  const lower = userText.toLowerCase();

  if (/starter|pro suite|price|pricing|cost|plan|edition/.test(lower)) {
    return 'Starter Suite starts at $25 USD/user/mo for essential sales, service, and marketing; Pro Suite is $100 USD/user/mo and adds deeper customization and automation. You can compare every tier at /pricing or launch a free trial at /get-started.';
  }

  if (/trial|free|demo|start|sign ?up/.test(lower)) {
    return 'You can launch a Starter Suite free trial in minutes at /get-started, or request a 30-day Sales Enterprise Edition trial at /free-trial/sales. Would you also like a sales specialist to reach out via /contact?';
  }

  if (/event|dreamforce|webinar|world tour|tdx|connections/.test(lower)) {
    const upcomingCount = await Event.countDocuments().catch(() => 17);
    return `We currently have ${upcomingCount || 17} featured Salesforce events and Agentforce World Tours live on /events — including Dreamforce, Connections, and on-demand Salesforce+ sessions.`;
  }

  if (/customer|story|stories|case study|wiley|fedex|pandora|genpact|indigo/.test(lower)) {
    const storyCount = await CustomerStory.countDocuments({ section: 'directory' }).catch(() => 24);
    return `Explore ${storyCount || 24} verified customer success stories at /customer-stories — filterable by Product, Industry, Business Size, and Topic to see how teams deploy Agentforce and Data 360.`;
  }

  if (/agentforce|agent|ai|piper|data 360|data cloud|slack|tableau|sales|service|marketing|commerce/.test(lower)) {
    const keyword =
      lower.match(/agentforce|data|slack|tableau|sales|service|marketing|commerce/)?.[0] ||
      'agentforce';
    const matched = await Product.findOne({ name: new RegExp(keyword, 'i') })
      .lean()
      .catch(() => null);
    if (matched) {
      return `${matched.name} helps your teams connect trusted data and autonomous AI agents in one unified CRM. ${matched.tagline || matched.description} Explore details at ${matched.href} or speak with our team at /contact.`;
    }
  }

  if (/contact|call|phone|support|help|rep|sales specialist/.test(lower)) {
    return 'You can request a callback from our sales team at /contact or call us directly at 1800-420-7332. For existing customer support and Success Plans, visit /support.';
  }

  return 'I can walk you through how Salesforce brings Agentforce, Data 360, Slack, and Customer 360 apps together for your business. Ask me about pricing, free trials, customer stories, upcoming events, or connect with a specialist at /contact.';
}

export async function postMessage(req, res, next) {
  try {
    const text = String(req.body?.message ?? '').trim();
    if (!text) {
      return res.status(400).json({
        success: false,
        message: 'Message text is required.',
      });
    }

    const sessionId =
      String(req.body?.sessionId ?? '').trim() || `piper_${crypto.randomUUID()}`;
    const pagePath = String(req.body?.pagePath ?? '/').trim();

    let session = await ChatSession.findOne({ sessionId });
    if (!session) {
      session = new ChatSession({
        sessionId,
        user: req.user?._id || null,
        pagePath,
        messages: [{ from: 'piper', text: OPENING_MESSAGE }],
      });
    } else if (req.user && !session.user) {
      session.user = req.user._id;
    }

    let replyText = null;
    let provider = 'fallback';
    try {
      replyText = await generateOpenAiReply(session.messages, text, pagePath);
      if (replyText) provider = 'openai';
    } catch (aiError) {
      console.warn('[Ask Piper] OpenAI fallback triggered:', aiError.message);
    }

    if (!replyText) {
      replyText = await generateFallbackReply(text);
    }

    session.pagePath = pagePath;
    session.messages.push({ from: 'visitor', text }, { from: 'piper', text: replyText });
    await session.save();

    return res.status(200).json({
      success: true,
      data: {
        sessionId: session.sessionId,
        provider,
        reply: { from: 'piper', text: replyText },
        messages: session.messages,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getSession(req, res, next) {
  try {
    const session = await ChatSession.findOne({
      sessionId: req.params.sessionId,
    }).lean();

    if (!session) {
      return res.status(200).json({
        success: true,
        data: {
          sessionId: req.params.sessionId,
          messages: [{ from: 'piper', text: OPENING_MESSAGE }],
        },
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        sessionId: session.sessionId,
        messages: session.messages,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteSession(req, res, next) {
  try {
    await ChatSession.findOneAndDelete({ sessionId: req.params.sessionId });
    return res.status(200).json({
      success: true,
      message: 'Chat session cleared.',
    });
  } catch (error) {
    return next(error);
  }
}
