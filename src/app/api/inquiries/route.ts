import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { car_id, name, email, phone, message } = await req.json();

  if (!car_id || !name || !email || !message)
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });

  const { error } = await supabaseAdmin.from('inquiries').insert({ car_id, name, email, phone, message });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Send email notification to admin
  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: process.env.ADMIN_EMAIL!,
    subject: `New Inquiry from ${name}`,
    html: `<p><b>From:</b> ${name} (${email})</p>
           <p><b>Phone:</b> ${phone || 'N/A'}</p>
           <p><b>Message:</b> ${message}</p>`,
  });

  return NextResponse.json({ success: true });
}
