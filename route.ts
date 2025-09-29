import { NextResponse } from 'next/server';
import vendors from '../../../data/vendors.json';

function categorize(prompt: string): {category: string, questions: string[]} {
  const p = prompt.toLowerCase();
  if (p.includes('flyer') || p.includes('print')) {
    return { category: 'Print & Design', questions: ['A4 or other size?', 'Quantity & paper finish?', 'Delivery location & deadline?', 'Do you have editable source files?'] };
  }
  if (p.includes('film') || p.includes('video') || p.includes('shoot')) {
    return { category: 'Corporate Film / Video', questions: ['Script or concept ready?', 'Shoot locations & talent?', 'Length & format?', 'Deadline & distribution channels?'] };
  }
  if (p.includes('social') && p.includes('campaign')) {
    return { category: 'Social Media Campaign', questions: ['Target platforms?', 'Budget for media vs. production?', 'Timeline & KPIs?', 'Do you have existing brand assets?'] };
  }
  if (p.includes('brand strategy') || p.includes('branding')) {
    return { category: 'Brand Strategy & Identity', questions: ['New brand or refresh?', 'Brand story & audience?', 'Deliverables (logo, guidelines, templates)?', 'Timeline & decision makers?'] };
  }
  if (p.includes('paid media') || p.includes('ads') || p.includes('performance')) {
    return { category: 'Paid Media / Performance', questions: ['Monthly budget?', 'Geo & audience?', 'Creative assets available?', 'Goals: leads, sales, awareness?'] };
  }
  if (p.includes('pr ') || p.startsWith('pr') || p.includes('public relations')) {
    return { category: 'PR', questions: ['Story angle?', 'Markets?', 'Spokespeople availability?', 'Press assets ready?'] };
  }
  return { category: 'General Marketing Support', questions: ['What outcome do you want?', 'Budget range?', 'Deadline?', 'Geography & language requirements?'] };
}

function estimateRange(category: string) {
  const AED = 'AED';
  switch(category) {
    case 'Print & Design': return { currency: AED, min: 800, max: 3500 };
    case 'Corporate Film / Video': return { currency: AED, min: 8000, max: 45000 };
    case 'Social Media Campaign': return { currency: AED, min: 5000, max: 30000 };
    case 'Brand Strategy & Identity': return { currency: AED, min: 12000, max: 60000 };
    case 'Paid Media / Performance': return { currency: AED, min: 3000, max: 100000 };
    case 'PR': return { currency: AED, min: 7000, max: 40000 };
    default: return { currency: AED, min: 3000, max: 25000 };
  }
}

function matchVendors(category: string) {
  return vendors
    .filter(v => v.categories.includes(category))
    .sort((a,b) => (b.rating||4.5) - (a.rating||4.5))
    .slice(0,3);
}

export async function POST(req: Request) {
  const { prompt } = await req.json();
  if (!prompt || typeof prompt !== 'string') return new NextResponse('Missing prompt', { status: 400 });

  const summary = categorize(prompt);
  const estimate = estimateRange(summary.category);
  const matches = matchVendors(summary.category);

  return NextResponse.json({ summary, estimate, matches });
}
