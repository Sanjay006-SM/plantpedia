// ─────────────────────────────────────────────────────────────────────────────
// chatbot.ts — Plant Q&A Assistant response logic for PlantPedia
//
// Current implementation: keyword/pattern matching against plant data fields.
// Responses are curated — not AI-generated.
//
// ─────────────────────────────────────────────────────────────────────────────
// TO PLUG IN A REAL LLM: Replace the keyword-matching logic in getBotResponse()
// below with an async call to your preferred API (OpenAI, Gemini, Anthropic, etc.).
// The function signature, Plant context shape, and string return type are
// intentionally stable — no UI changes needed in ChatBot.tsx.
//
// Example swap:
//   export async function getBotResponse(query: string, plantContext: Plant): Promise<string> {
//     const response = await openai.chat.completions.create({ ... });
//     return response.choices[0].message.content ?? "I'm not sure.";
//   }
// ─────────────────────────────────────────────────────────────────────────────

import { Plant } from "@/lib/types";

/**
 * Generates a response to a user query about a specific plant.
 *
 * @param query        - The user's free-text question
 * @param plantContext - The full Plant object for the currently viewed plant
 * @returns A string response to display in the ChatBot UI
 */
export function getBotResponse(query: string, plantContext: Plant): string {
  const q = query.toLowerCase().trim();
  const p = plantContext;

  // ── Native region / origin / habitat ────────────────────────────────────
  if (
    q.includes("native") ||
    q.includes("origin") ||
    q.includes("where") ||
    q.includes("habitat") ||
    q.includes("grow") ||
    q.includes("found") ||
    q.includes("from")
  ) {
    return `${p.commonName} is native to ${p.nativeRegion}. It thrives in tropical environments with high humidity and indirect light — conditions typical of its native forest habitat.`;
  }

  // ── Named after / etymology ──────────────────────────────────────────────
  if (
    q.includes("named") ||
    q.includes("name after") ||
    q.includes("who is") ||
    q.includes("burle") ||
    q.includes("marx") ||
    q.includes("named after") ||
    q.includes("etymology")
  ) {
    if (p.namedAfter && p.namedAfter !== "N/A") {
      return `${p.commonName} was named after ${p.namedAfter}. It is one of over 50 plants bearing their name — a tribute to their significant contributions.`;
    }
    return `The name of ${p.commonName} does not have a well-documented honorific origin in our records.`;
  }

  // ── Genus / taxonomy / classification ───────────────────────────────────
  if (
    q.includes("genus") ||
    q.includes("family") ||
    q.includes("taxon") ||
    q.includes("classif") ||
    q.includes("scientific") ||
    q.includes("botanic")
  ) {
    return `${p.commonName} belongs to the genus ${p.genus}. Its category is classified as "${p.category}".`;
  }

  // ── Growth type / habit / how it grows ──────────────────────────────────
  if (
    q.includes("growth") ||
    q.includes("habit") ||
    q.includes("climber") ||
    q.includes("climb") ||
    q.includes("trailing") ||
    q.includes("upright") ||
    q.includes("succulent") ||
    q.includes("how does it grow") ||
    q.includes("type of plant")
  ) {
    const habitDescriptions: Record<string, string> = {
      climber: "a climber that naturally ascends trees and structures in its native habitat, attaching itself with aerial roots. It benefits from a moss pole or trellis when grown indoors.",
      trailing: "a trailing plant whose stems cascade downward, making it ideal for hanging baskets or shelving where its foliage can drape naturally.",
      upright: "an upright grower that forms a bold, architectural presence. It grows best with good light and stable support.",
      succulent: "a succulent, storing water in its fleshy leaves and stems. It prefers well-draining soil and periods of drought between waterings.",
    };
    const description = habitDescriptions[p.growthType.toLowerCase()] ??
      `a ${p.growthType.toLowerCase()} plant with unique growing characteristics suited to its native environment.`;
    return `${p.commonName} is ${description}`;
  }

  // ── Description / about / general ───────────────────────────────────────
  if (
    q.includes("about") ||
    q.includes("describe") ||
    q.includes("what is") ||
    q.includes("tell me") ||
    q.includes("overview") ||
    q.includes("info") ||
    q.includes("information")
  ) {
    return p.description;
  }

  // ── Leaves / appearance / look ───────────────────────────────────────────
  if (
    q.includes("leaf") ||
    q.includes("leaves") ||
    q.includes("look") ||
    q.includes("appear") ||
    q.includes("color") ||
    q.includes("colour") ||
    q.includes("shape")
  ) {
    // Extract leaf-related sentences from description
    const leafSentences = p.description
      .split(".")
      .filter((s) => /leaf|leave|green|narrow|broad|oblong|oval|heart/i.test(s))
      .join(". ")
      .trim();
    if (leafSentences) {
      return `Regarding the appearance of ${p.commonName}: ${leafSentences}.`;
    }
    return `${p.commonName} has distinctive foliage characteristic of the ${p.genus} genus. Check the 3D model above for a detailed visual!`;
  }

  // ── Source / reference / read more ──────────────────────────────────────
  if (
    q.includes("source") ||
    q.includes("reference") ||
    q.includes("wikipedia") ||
    q.includes("read more") ||
    q.includes("learn more") ||
    q.includes("cite")
  ) {
    return `You can read more about ${p.commonName} on ${p.sourceLabel}: ${p.sourceUrl}`;
  }

  // ── 3D model / sketchfab ─────────────────────────────────────────────────
  if (
    q.includes("3d") ||
    q.includes("model") ||
    q.includes("sketchfab") ||
    q.includes("interactive") ||
    q.includes("rotate") ||
    q.includes("view")
  ) {
    return `The 3D model of ${p.commonName} above is interactive — you can click and drag to rotate it, and use your scroll wheel to zoom. It was created by ${p.modelCredit.authorName} on Sketchfab.`;
  }

  // ── Default / fallback ───────────────────────────────────────────────────
  return `That's a great question about ${p.commonName}! I don't have a specific answer for that yet. You can explore more on ${p.sourceLabel} (${p.sourceUrl}), or try asking about the plant's native region, growth type, genus, or appearance.`;
}

/**
 * Pre-seeded example questions for the ChatBot UI.
 * These are rendered as clickable chips to help users get started.
 */
export const SAMPLE_QUESTIONS: string[] = [
  "Where is this plant native to?",
  "Who is it named after?",
  "How does it grow?",
];
