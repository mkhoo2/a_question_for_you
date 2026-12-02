import { Resend } from "resend";

type ConfirmationPayload = {
  name?: string;
  plan?: string;
  date?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_KEY?.trim();
  const recipient = process.env.EMAIL_TO?.trim();
  const from = process.env.RESEND_FROM?.trim() || "onboarding@resend.dev";

  if (!apiKey || !recipient) {
    return Response.json(
      { error: "Email configuration is incomplete." },
      { status: 500 },
    );
  }

  let payload: ConfirmationPayload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = payload.name?.trim() || "Alex";
  const plan = payload.plan?.trim() || "Date";
  const date = payload.date?.trim() || "A date";
  const safeName = escapeHtml(name);
  const safePlan = escapeHtml(plan);
  const safeDate = escapeHtml(date);

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: recipient,
      subject: `Date confirmation: ${plan}`,
      text: `${name} confirmed: ${plan} on ${date}.`,
      html: `<p><strong>${safeName}</strong> confirmed: ${safePlan} on ${safeDate}.</p>`,
    });

    if (error) {
      console.error("Resend rejected confirmation email", error);
      return Response.json(
        { error: "Failed to send confirmation email." },
        { status: 502 },
      );
    }

    return Response.json({ sent: true, id: data?.id });
  } catch (error) {
    console.error("Failed to send confirmation email", error);
    return Response.json(
      { error: "Failed to send confirmation email." },
      { status: 502 },
    );
  }
}
