/**
 * Detailed Reading Email Builder (HTML + Plain Text)
 * Generates a structured, self-reflective reading email for Stillness & Arcana.
 */

export function buildReadingEmail({
  mode = "tarot",
  primaryCard,
  comparisonCard = null,
  solarTerm = "Winter Solstice",
  email = "reader@example.com",
  contextQuestion = ""
}) {
  const isEastern = mode === "eastern";
  const subject = isEastern
    ? `Your Eastern Resonance & ${primaryCard.element} Balance Reading (${primaryCard.name})`
    : `Your Daily Tarot & Boundary Reading: ${primaryCard.name}`;

  const scenarioLine = contextQuestion
    ? `Focus Scenario: "${contextQuestion}"`
    : "Focus Scenario: General daily clarity & grounded boundaries.";

  const boundaryScript = isEastern
    ? `"I want to give this the attention it deserves. Let's review priorities tomorrow morning so we protect quality and bandwidth."`
    : `"I'm currently at capacity on my core deliverables today. I can pick this up on [Day/Time]—does that timeline work for you?"`;

  const comparisonBlockHtml = comparisonCard
    ? `<p><strong>Comparison Pull:</strong> ${comparisonCard.name} (${comparisonCard.isReversed ? "Reversed" : "Upright"}) — ${comparisonCard.sign}</p>`
    : "";

  const comparisonBlockText = comparisonCard
    ? `Comparison Pull: ${comparisonCard.name} (${comparisonCard.isReversed ? "Reversed" : "Upright"}) - ${comparisonCard.sign}\n`
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>${subject}</title></head>
<body style="font-family:Inter,Arial,sans-serif;background:#f7f4ef;color:#232220;padding:24px;line-height:1.6;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2ddd2;border-radius:10px;padding:28px;">
    <p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#c5a059;margin:0 0 8px;">Stillness &amp; Arcana</p>
    <h1 style="font-family:Georgia,serif;font-weight:400;font-size:22px;margin:0 0 12px;">${subject}</h1>
    <p style="font-size:14px;color:#5a5750;margin:0 0 18px;">${scenarioLine}</p>

    <h2 style="font-size:15px;border-bottom:1px solid #eee;padding-bottom:6px;">1. Current Snapshot</h2>
    <p><strong>Mode:</strong> ${isEastern ? "Eastern Resonance (Five Elements)" : "Daily Tarot"}<br/>
       <strong>Primary Anchor:</strong> ${primaryCard.name} (${primaryCard.sign})<br/>
       <strong>Solar Term &amp; Element:</strong> ${solarTerm} · ${primaryCard.element}</p>
    ${comparisonBlockHtml}

    <h2 style="font-size:15px;border-bottom:1px solid #eee;padding-bottom:6px;">2. Multi-Dimensional Reflection</h2>
    <p>${isEastern ? primaryCard.harmony : (primaryCard.isReversed ? primaryCard.reversed : primaryCard.upright)}</p>

    <h2 style="font-size:15px;border-bottom:1px solid #eee;padding-bottom:6px;">3. Copy-Ready Boundary Script</h2>
    <blockquote style="background:#f7f4ef;border-left:3px solid #c5a059;margin:0;padding:12px 14px;font-style:italic;">
      ${boundaryScript}
    </blockquote>

    <h2 style="font-size:15px;border-bottom:1px solid #eee;padding-bottom:6px;margin-top:18px;">4. 72-Hour Action Checklist</h2>
    <ul>
      <li><strong>Hour 0–24:</strong> ${primaryCard.action}</li>
      <li><strong>Hour 24–48:</strong> Audit one recurring calendar drain and decline or reschedule it.</li>
      <li><strong>Hour 48–72:</strong> Revisit your journal prompt before Sunday evening.</li>
    </ul>

    <h2 style="font-size:15px;border-bottom:1px solid #eee;padding-bottom:6px;">5. Journal Prompt</h2>
    <p>${primaryCard.prompt}</p>

    <hr style="border:none;border-top:1px solid #eee;margin:24px 0 14px;" />
    <p style="font-size:12px;color:#7a766e;">
      <strong>Disclaimer:</strong> This reading is provided strictly for entertainment, personal reflection, and mindfulness purposes only. It does not constitute medical, psychological, legal, or financial advice.<br/>
      Sent to ${email} · <a href="#unsubscribe" style="color:#7a766e;">Unsubscribe</a>
    </p>
  </div>
</body>
</html>`;

  const text = `${subject}
${scenarioLine}

1. CURRENT SNAPSHOT
Mode: ${isEastern ? "Eastern Resonance" : "Daily Tarot"}
Primary Anchor: ${primaryCard.name} (${primaryCard.sign})
Solar Term & Element: ${solarTerm} | ${primaryCard.element}
${comparisonBlockText}
2. MULTI-DIMENSIONAL REFLECTION
${isEastern ? primaryCard.harmony : (primaryCard.isReversed ? primaryCard.reversed : primaryCard.upright)}

3. COPY-READY BOUNDARY SCRIPT
${boundaryScript}

4. 72-HOUR ACTION CHECKLIST
- Hour 0-24: ${primaryCard.action}
- Hour 24-48: Audit one recurring calendar drain and decline or reschedule it.
- Hour 48-72: Revisit your journal prompt before Sunday evening.

5. JOURNAL PROMPT
${primaryCard.prompt}

---
Disclaimer: For entertainment, personal reflection, and mindfulness purposes only.
Sent to ${email} | Unsubscribe: {{UNSUBSCRIBE_URL}}
`;

  return { subject, html, text };
}
